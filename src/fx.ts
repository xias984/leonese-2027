import * as THREE from 'three';
import { rand, v3, type V3 } from './util';
import { softDisc } from './textures';

const VS = `attribute float size; attribute vec4 tint; varying vec4 vC;
void main(){ vC=tint; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=min(size*H/max(.1,-p.z),420.); gl_Position=projectionMatrix*p; }`;
const FS = `varying vec4 vC; void main(){ vec2 q=gl_PointCoord-.5; float d=dot(q,q)*4.; if(d>1.) discard; float a=(1.-d); gl_FragColor=vec4(vC.rgb, vC.a*a*a); }`;

class Particles {
  n: number;
  i = 0;
  pts: THREE.Points;
  p: Float32Array; v: Float32Array; c: Float32Array; s: Float32Array;
  life: Float32Array; max: Float32Array; grow: Float32Array; grav: Float32Array; a0: Float32Array;
  constructor(n: number, add: boolean) {
    this.n = n;
    const f = (k: number) => new Float32Array(n * k);
    this.p = f(3); this.v = f(3); this.c = f(4); this.s = f(1);
    this.life = f(1); this.max = f(1); this.grow = f(1); this.grav = f(1); this.a0 = f(1);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3));
    g.setAttribute('tint', new THREE.BufferAttribute(this.c, 4));
    g.setAttribute('size', new THREE.BufferAttribute(this.s, 1));
    const m = new THREE.ShaderMaterial({ vertexShader: VS.replace('H', '900.'), fragmentShader: FS, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending });
    this.pts = new THREE.Points(g, m);
    this.pts.frustumCulled = false;
  }
  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, r: number, g: number, b: number, a: number, size: number, life: number, grow = 0, grav = 0) {
    const i = this.i;
    this.i = (i + 1) % this.n;
    this.p.set([x, y, z], i * 3);
    this.v.set([vx, vy, vz], i * 3);
    this.c.set([r, g, b, a], i * 4);
    this.a0[i] = a; this.s[i] = size; this.life[i] = this.max[i] = life; this.grow[i] = grow; this.grav[i] = grav;
  }
  update(dt: number) {
    const { p, v, c, s, life, max } = this;
    for (let i = 0; i < this.n; i++) {
      if (life[i] <= 0) { s[i] = 0; continue; }
      life[i] -= dt;
      const j = i * 3;
      v[j + 1] -= this.grav[i] * dt;
      p[j] += v[j] * dt; p[j + 1] += v[j + 1] * dt; p[j + 2] += v[j + 2] * dt;
      if (this.grav[i] > 0 && p[j + 1] < 0.04) { p[j + 1] = 0.04; v[j + 1] *= -0.3; v[j] *= 0.6; v[j + 2] *= 0.6; }
      s[i] += this.grow[i] * dt;
      c[i * 4 + 3] = this.a0[i] * Math.max(0, life[i] / max[i]);
    }
    for (const k of ['position', 'tint', 'size']) this.pts.geometry.attributes[k].needsUpdate = true;
  }
  clear() {
    this.life.fill(0);
  }
}

export class FX {
  group = new THREE.Group();
  hot = new Particles(1400, true);
  smoke = new Particles(700, false);
  private tr: THREE.InstancedMesh;
  private trs: { a: V3; b: V3; t: number; m: number; w: number }[] = [];
  private flash: THREE.PointLight;
  private rings: { m: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>; t: number; dur: number; r: number; v: V3 }[] = [];
  private beam: THREE.Mesh;
  shake = 0;
  private skids: THREE.InstancedMesh;
  private skidI = 0;
  /** Ombre di contatto: ancorano persone e auto al terreno anche senza ombre definite. */
  private blobs: THREE.InstancedMesh;

  constructor() {
    this.group.add(this.hot.pts, this.smoke.pts);
    const flat = (n: number, geo: THREE.BufferGeometry, m: THREE.Material) => {
      const q = new THREE.InstancedMesh(geo, m, n);
      q.frustumCulled = false;
      for (let i = 0; i < n; i++) q.setMatrixAt(i, _m.makeScale(0, 0, 0));
      this.group.add(q);
      return q;
    };
    this.skids = flat(260, new THREE.PlaneGeometry(0.22, 0.75).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x050505, transparent: true, opacity: 0.5, depthWrite: false }));
    this.blobs = flat(90, new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: softDisc(), color: 0x000000, transparent: true, opacity: 0.62, depthWrite: false }));
    const g = new THREE.BoxGeometry(1, 1, 1);
    this.tr = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), 90);
    this.tr.frustumCulled = false;
    for (let i = 0; i < 90; i++) {
      this.trs.push({ a: v3(), b: v3(), t: 0, m: 1, w: 0.02 });
      this.tr.setMatrixAt(i, _m.makeScale(0, 0, 0));
      this.tr.setColorAt(i, _c.set(0xffffff));
    }
    this.flash = new THREE.PointLight(0xffb060, 0, 26, 1.6);
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>(new THREE.TorusGeometry(1, 0.06, 8, 48), new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      m.visible = false;
      this.rings.push({ m, t: 0, dur: 1, r: 1, v: v3() });
      this.group.add(m);
    }
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 60, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xffc23c, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, fog: false }));
    const disc = new THREE.Mesh(new THREE.PlaneGeometry(9, 9).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: softDisc(), color: 0xffc23c, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
    disc.position.y = -29.7;
    this.beam.add(disc);
    this.beam.visible = false;
    this.group.add(this.tr, this.flash, this.beam);
  }
  skid(x: number, y: number, z: number, yaw: number) {
    this.skids.setMatrixAt(this.skidI, _m.makeRotationY(yaw).setPosition(x, y + 0.012, z));
    this.skidI = (this.skidI + 1) % 260;
    this.skids.instanceMatrix.needsUpdate = true;
  }
  shade(list: { x: number; y: number; z: number; w: number; l: number; yaw: number }[]) {
    const n = Math.min(90, list.length);
    for (let i = 0; i < n; i++) {
      const b = list[i];
      this.blobs.setMatrixAt(i, _m.compose(_v.set(b.x, b.y + 0.025, b.z), _q.setFromAxisAngle(_up, b.yaw), _s.set(b.w, 1, b.l)));
    }
    this.blobs.count = n;
    this.blobs.instanceMatrix.needsUpdate = true;
  }
  /** La colonna di luce si dirada quando ci si arriva sotto, per non coprire la vista. */
  fade(eye: V3) {
    if (this.beam.visible) (this.beam.material as THREE.MeshBasicMaterial).opacity = (this.beam.scale.x > 2 ? 0.55 : 1) * (0.03 + 0.17 * Math.min(1, Math.max(0, Math.hypot(eye.x - this.beam.position.x, eye.z - this.beam.position.z) - 6) / 30));
  }
  marker(p: V3 | null, color = 0xffc23c, r = 1) {
    this.beam.visible = !!p;
    (this.beam.material as THREE.MeshBasicMaterial).color.set(color);
    ((this.beam.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial).color.set(color);
    this.beam.scale.set(r, 1, r);
    if (p) this.beam.position.set(p.x, p.y + 30, p.z);
  }
  tracer(a: V3, b: V3, color = 0xffd08a, w = 0.022, m = 0.07) {
    let k = 0;
    for (let i = 0; i < 90; i++) if (this.trs[i].t < this.trs[k].t) k = i;
    const t = this.trs[k];
    t.a.copy(a); t.b.copy(b); t.t = t.m = m; t.w = w;
    this.tr.setColorAt(k, _c.set(color).multiplyScalar(2.4));
    this.tr.instanceColor!.needsUpdate = true;
  }
  light(p: V3, color: number, i: number) {
    this.flash.position.copy(p);
    this.flash.color.set(color);
    this.flash.intensity = Math.max(this.flash.intensity, i);
  }
  muzzle(p: V3, color = 0xffc070, k = 1) {
    _c.set(color);
    this.hot.emit(p.x, p.y, p.z, 0, 0, 0, _c.r * 2.5, _c.g * 2.5, _c.b * 2.5, 1, 0.5 * k, 0.05);
    this.smoke.emit(p.x, p.y, p.z, rand(-0.2, 0.2), 0.5, rand(-0.2, 0.2), 0.5, 0.5, 0.5, 0.16, 0.12, 0.6, 0.6);
    this.light(p, color, 14 * k);
  }
  sparks(p: V3, n = 7, color = 0xffb050, sp = 4) {
    _c.set(color);
    for (let i = 0; i < n; i++) this.hot.emit(p.x, p.y, p.z, rand(-sp, sp), rand(0, sp), rand(-sp, sp), _c.r * 2, _c.g * 2, _c.b * 2, 1, rand(0.04, 0.1), rand(0.2, 0.5), 0, 12);
  }
  dust(p: V3, n = 4) {
    for (let i = 0; i < n; i++) this.smoke.emit(p.x, p.y, p.z, rand(-0.8, 0.8), rand(0.2, 1.2), rand(-0.8, 0.8), 0.42, 0.39, 0.35, 0.3, 0.2, rand(0.5, 1), 0.9);
  }
  splash(p: V3, n = 14, k = 1, y = -0.2) {
    for (let i = 0; i < n; i++) this.smoke.emit(p.x + rand(-0.5, 0.5) * k, y, p.z + rand(-0.5, 0.5) * k, rand(-2, 2) * k, rand(2, 6) * k, rand(-2, 2) * k, 0.75, 0.92, 0.96, 0.6, rand(0.1, 0.3) * k, rand(0.5, 1), 0.3, 11);
  }
  trail(p: V3, color = 0xffa040, sm = true) {
    _c.set(color);
    this.hot.emit(p.x, p.y, p.z, 0, 0, 0, _c.r * 2, _c.g * 2, _c.b * 2, 0.9, 0.34, 0.14);
    if (sm) this.smoke.emit(p.x, p.y, p.z, rand(-0.3, 0.3), 0.3, rand(-0.3, 0.3), 0.5, 0.48, 0.46, 0.35, 0.22, 0.8, 0.9);
  }
  explosion(p: V3, r = 4, color = 0xff8a30) {
    _c.set(color);
    const k = r / 4;
    this.hot.emit(p.x, p.y + 0.4, p.z, 0, 0, 0, 3, 2.6, 1.8, 1, r * 2.2, 0.12);
    for (let i = 0; i < 22; i++) {
      const a = rand(6.28), s = rand(1, 7) * k;
      this.hot.emit(p.x, p.y + 0.4, p.z, Math.cos(a) * s, rand(1, 7) * k, Math.sin(a) * s, _c.r * 2.2, _c.g * rand(1, 2.2), _c.b * 2, 0.9, rand(0.7, 1.7) * k, rand(0.25, 0.6), 1.5);
    }
    for (let i = 0; i < 14; i++) {
      const a = rand(6.28), s = rand(0.5, 3) * k, g = rand(0.07, 0.17);
      this.smoke.emit(p.x + rand(-1, 1) * k, p.y + 0.6, p.z + rand(-1, 1) * k, Math.cos(a) * s, rand(1, 4), Math.sin(a) * s, g, g, g, 0.62, rand(1, 2) * k, rand(1, 2.4), 1.6 * k);
    }
    this.sparks(p, 16, 0xffc060, 9 * k);
    this.ring(p, r * 1.4, color, 0.45);
    this.light(v3(p.x, p.y + 1.5, p.z), color, 130 * k);
    this.shake = Math.min(1, this.shake + 0.35 * k);
  }
  /** Anello d'urto; con `dir` avanza come fronte sonico. */
  ring(p: V3, r: number, color: number, dur = 0.5, dir?: V3) {
    const q = this.rings.reduce((a, b) => (a.t < b.t ? a : b));
    q.t = q.dur = dur;
    q.r = r;
    q.m.position.copy(p);
    q.m.material.color.set(color).multiplyScalar(2);
    q.m.rotation.set(Math.PI / 2, 0, 0);
    q.v.set(0, 0, 0);
    if (dir) {
      q.m.lookAt(p.x + dir.x, p.y + dir.y, p.z + dir.z);
      q.v.copy(dir).multiplyScalar(26);
    }
    q.m.visible = true;
  }
  update(dt: number, cam: THREE.Camera) {
    this.hot.update(dt);
    this.smoke.update(dt);
    this.flash.intensity *= Math.exp(-14 * dt);
    this.shake = Math.max(0, this.shake - dt * 1.6);
    for (const q of this.rings) {
      if (q.t <= 0) continue;
      q.t -= dt;
      const k = 1 - Math.max(0, q.t) / q.dur;
      q.m.scale.setScalar(0.2 + q.r * (1 - (1 - k) * (1 - k)));
      q.m.position.addScaledVector(q.v, dt);
      q.m.material.opacity = (1 - k) * 0.7;
      if (q.t <= 0) q.m.visible = false;
    }
    this.trs.forEach((t, i) => {
      if (t.t <= 0 && t.m === 0) return;
      t.t -= dt;
      if (t.t <= 0) { this.tr.setMatrixAt(i, _m.makeScale(0, 0, 0)); t.m = 0; t.t = 0; return; }
      const l = t.a.distanceTo(t.b);
      _q.setFromUnitVectors(_z, _v.copy(t.b).sub(t.a).normalize());
      const w = t.w * (t.t / t.m) * Math.max(1, cam.position.distanceTo(t.b) * 0.03);
      this.tr.setMatrixAt(i, _m.compose(_v.copy(t.a).lerp(t.b, 0.5), _q, _s.set(w, w, l)));
    });
    this.tr.instanceMatrix.needsUpdate = true;
    if (this.beam.visible) this.beam.rotation.y += dt;
  }
  clear() {
    this.hot.clear();
    this.smoke.clear();
    this.trs.forEach((t) => (t.t = 0));
    this.marker(null);
    for (let i = 0; i < 260; i++) this.skids.setMatrixAt(i, _m.makeScale(0, 0, 0));
    this.skids.instanceMatrix.needsUpdate = true;
    this.blobs.count = 0;
  }
}
const _m = new THREE.Matrix4(), _c = new THREE.Color(), _q = new THREE.Quaternion(), _v = v3(), _s = v3(), _z = v3(0, 0, 1), _up = v3(0, 1, 0);
