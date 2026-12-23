import * as THREE from 'three';
import type { Game } from './game';
import type { Box, Colliders } from './physics';
import { instantiate, rand, Sculpt, v3, type V3 } from './util';
import { save } from './weapons';
import { sfx } from './audio';

/** Arredi della città che le auto possono piegare, spostare, abbattere o mandare in pezzi. */
export type PropType = 'lampione' | 'semaforo' | 'cestino' | 'idrante' | 'panchina' | 'cassa' | 'fioriera' | 'barriera' | 'cassonetto' | 'muretto';
interface Spec {
  /** Velocità d'urto (m/s) oltre la quale cede; sotto si piega o fa da muro. */
  brk: number;
  /** Quota di velocità che resta all'auto dopo averlo travolto. */
  keep: number;
  /** Quanto l'urto conta come danno per l'auto. */
  dmg: number;
  how: 'cade' | 'vola' | 'rompe' | 'scivola';
  /** Pezzi sparsi e loro colori. */
  bits: number;
  col: number[];
  h: number;
}
export const SPEC: Record<PropType, Spec> = {
  lampione: { brk: 7.5, keep: 0.66, dmg: 0.85, how: 'cade', bits: 5, col: [0x23282a, 0xffd9a0, 0x8fb0bd], h: 6.4 },
  semaforo: { brk: 5.5, keep: 0.78, dmg: 0.7, how: 'cade', bits: 6, col: [0x111416, 0xc23a22, 0x3aa05a, 0xd0a030], h: 4 },
  cestino: { brk: 2.5, keep: 0.93, dmg: 0.35, how: 'vola', bits: 7, col: [0x2f4a3b, 0xb9b5a8, 0x141517, 0x7c2b22], h: 1.1 },
  idrante: { brk: 4.5, keep: 0.82, dmg: 0.6, how: 'vola', bits: 3, col: [0x9c2a1f, 0x8d9092], h: 0.95 },
  panchina: { brk: 3.5, keep: 0.86, dmg: 0.5, how: 'vola', bits: 7, col: [0x5b4026, 0x6d4d2e, 0x222222], h: 0.95 },
  cassa: { brk: 3.5, keep: 0.88, dmg: 0.4, how: 'rompe', bits: 12, col: [0x6a5638, 0x4a3c27, 0x7d6846], h: 1.2 },
  fioriera: { brk: 9.5, keep: 0.5, dmg: 1, how: 'rompe', bits: 14, col: [0x6f7174, 0x5d5f61, 0x2b2118, 0x3e5e2e], h: 1.1 },
  barriera: { brk: 4.5, keep: 0.6, dmg: 0.8, how: 'scivola', bits: 4, col: [0x97958e, 0xa0432d], h: 1.1 },
  cassonetto: { brk: 3, keep: 0.76, dmg: 0.55, how: 'vola', bits: 8, col: [0x141517, 0x2c5140, 0xb9b5a8, 0x8a7a55], h: 1.35 },
  muretto: { brk: 8.5, keep: 0.52, dmg: 1, how: 'rompe', bits: 15, col: [0x9a5238, 0x85452f, 0xa8a297], h: 0.8 },
};
export interface PropDef {
  t: PropType;
  /** Chiave del modello: gli oggetti uguali condividono geometria e chiamata di disegno. */
  key: string;
  x: number; y: number; z: number; yaw: number; s: number;
  box: Box;
  /** Indice del lampione tra le luci della mappa. */
  lamp?: number;
  /** Luci del semaforo: [mesh, indice]. */
  bulbs?: [THREE.InstancedMesh, number][];
  /** Vertici delle targhe con il nome della via. */
  plate?: [number, number];
}
export interface PaneDef { x: number; y: number; z: number; w: number; h: number; yaw: number; shop: boolean }
interface Prop extends Omit<PropDef, 't'> {
  i: number;
  spec: Spec;
  state: 'ok' | 'piegato' | 'moto' | 'fermo' | 'via';
  home: { x0: number; x1: number; z0: number; z1: number };
  yaw0: number;
  p: V3;
  vel: V3;
  spin: V3;
  q: THREE.Quaternion;
  /** Caduta dei pali: direzione, angolo e velocità angolare. */
  dir: V3; tilt: number; tv: number;
  t: number;
  sink: number;
}
interface Pane extends PaneDef { i: number; hp: number; out: boolean; t: number; slot: number }
interface Batch { meshes: THREE.InstancedMesh[]; n: number }
interface Bit { p: V3; v: V3; r: THREE.Euler; w: V3; s: V3; t: number }

const BITS = 90, HOLES = 26;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _y = v3(0, 1, 0), _s = v3(), _p = v3(), _a = v3(), _c = new THREE.Color(), _z = new THREE.Matrix4().makeScale(0, 0, 0);

/** Vetro rotto: fondo buio e schegge rimaste nella cornice. */
function hole() {
  const s = new Sculpt(), pos: number[] = [];
  s.box('matte', 0x08090b, 1, 1, 0.5, 0, 0, 0);
  const tri = (ax: number, ay: number, bx: number, by: number, cx: number, cy: number) => { pos.push(ax, ay, 0.4, bx, by, 0.4, cx, cy, 0.4, cx, cy, 0.4, bx, by, 0.4, ax, ay, 0.4); };
  const L = [0.24, 0.13, 0.31, 0.1, 0.2, 0.28, 0.15];
  L.forEach((l, i) => {
    const a = i / 7 - 0.5, b = (i + 1) / 7 - 0.5, k = L[(i + 3) % 7] * 0.7;
    tri(a, -0.5, b, -0.5, (a + b) / 2 + 0.03, -0.5 + l);
    tri(b, 0.5, a, 0.5, (a + b) / 2 - 0.03, 0.5 - k);
    if (i % 2) { tri(-0.5, b, -0.5, a, -0.5 + k * 0.5, (a + b) / 2); tri(0.5, a, 0.5, b, 0.5 - l * 0.4, (a + b) / 2); }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  s.add('glass', g, 0x7f9aa6);
  return s;
}

export class Props {
  list: Prop[] = [];
  panes: Pane[] = [];
  private sets = new Map<string, Batch>();
  private live = new Set<Prop>();
  private bits: THREE.InstancedMesh;
  private bit: Bit[] = [];
  private bitI = 0;
  private bitOn = 0;
  private glassM: THREE.InstancedMesh | null = null;
  private holes: THREE.InstancedMesh[] = [];
  private holeI = 0;
  private slots: (Pane | null)[] = Array.from({ length: HOLES }, () => null);
  private checkT = 0;
  private plates: THREE.BufferAttribute | null = null;
  private plate0: Float32Array | null = null;

  constructor(group: THREE.Group, defs: PropDef[], panes: PaneDef[], models: Map<string, Sculpt>, private col: Colliders, private lamps: V3[], private disc: THREE.InstancedMesh | null, plates: THREE.BufferAttribute | null) {
    const inst = (s: Sculpt, n: number) => instantiate(s.bake()).children.map((o) => {
      const src = o as THREE.Mesh, m = new THREE.InstancedMesh(src.geometry, src.material, n);
      m.castShadow = src.castShadow;
      m.receiveShadow = src.receiveShadow;
      m.frustumCulled = false;
      group.add(m);
      return m;
    });
    for (const [k, s] of models) { const n = defs.filter((d) => d.key === k).length; if (n) this.sets.set(k, { meshes: inst(s, n), n: 0 }); }
    for (const d of defs) {
      const q = this.sets.get(d.key)!, b = d.box;
      const p: Prop = { ...d, i: q.n++, spec: SPEC[d.t], yaw0: d.yaw, state: 'ok', home: { x0: b.x0, x1: b.x1, z0: b.z0, z1: b.z1 }, p: v3(d.x, d.y, d.z), vel: v3(), spin: v3(), q: new THREE.Quaternion(), dir: v3(), tilt: 0, tv: 0, t: 0, sink: 0 };
      b.prop = this.list.length;
      this.list.push(p);
      this.place(p);
    }
    if (panes.length) {
      const g = new Sculpt();
      g.box('glass', 0x1a2228, 1, 1, 1, 0, 0, 0);
      this.glassM = inst(g, panes.length)[0];
      this.glassM.castShadow = false;
      this.holes = inst(hole(), HOLES);
      for (const h of this.holes) { h.castShadow = false; for (let i = 0; i < HOLES; i++) h.setMatrixAt(i, _z); }
      panes.forEach((d, i) => { this.panes.push({ ...d, i, hp: 2, out: false, t: 0, slot: -1 }); this.glassM!.setMatrixAt(i, d.shop ? _z : this.paneM(d)); });
    }
    this.plates = plates;
    this.plate0 = plates ? (plates.array as Float32Array).slice() : null;
    this.bits = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.75, metalness: 0.1 }), BITS);
    this.bits.frustumCulled = false;
    this.bits.visible = false;
    for (let i = 0; i < BITS; i++) { this.bit.push({ p: v3(), v: v3(), r: new THREE.Euler(), w: v3(), s: v3(), t: 0 }); this.bits.setMatrixAt(i, _z); this.bits.setColorAt(i, _c.set(0xffffff)); }
    group.add(this.bits);
  }
  private paneM(d: PaneDef) {
    return _m.compose(_p.set(d.x, d.y, d.z), _q.setFromAxisAngle(_y, d.yaw), _s.set(d.w, d.h, 0.1));
  }
  /** Scrive la posizione di un oggetto nella sua mesh. */
  private place(p: Prop) {
    const q = this.sets.get(p.key)!;
    if (p.state === 'via') _m.copy(_z);
    else if (p.spec.how === 'cade') {
      _q.setFromAxisAngle(_y, p.yaw);
      if (p.tilt) _q.premultiply(_r.setFromAxisAngle(_a.set(p.dir.z, 0, -p.dir.x), p.tilt));
      _m.compose(_p.set(p.x, p.y - p.sink, p.z), _q, _s.setScalar(p.s));
    } else {
      // gli oggetti volanti ruotano attorno al proprio centro
      const h = (p.spec.h * p.s) / 2;
      _q.copy(p.q).multiply(_r.setFromAxisAngle(_y, p.yaw));
      _a.set(0, h, 0).applyQuaternion(_q);
      _m.compose(_p.set(p.p.x - _a.x, p.p.y + h - _a.y - p.sink, p.p.z - _a.z), _q, _s.setScalar(p.s));
    }
    for (const m of q.meshes) {
      // un lampione abbattuto resta spento
      m.setMatrixAt(p.i, m.material instanceof THREE.MeshBasicMaterial && p.state !== 'ok' && p.state !== 'piegato' ? _z : _m);
      m.instanceMatrix.needsUpdate = true;
    }
  }
  /** Luci, alone a terra e targhe seguono la sorte del palo. */
  private lights(p: Prop, on: boolean) {
    if (p.lamp !== undefined && this.disc) {
      const l = this.lamps[p.lamp];
      if (on !== l.x < 5000) l.x += on ? -1e4 : 1e4;
      this.disc.setMatrixAt(p.lamp, on ? _m.makeTranslation(l.x, 0.19, l.z) : _z);
      this.disc.instanceMatrix.needsUpdate = true;
    }
    for (const [m, n] of p.bulbs ?? []) {
      const all = (m.userData.home ??= (m.instanceMatrix.array as Float32Array).slice()) as Float32Array;
      m.setMatrixAt(n, on ? _m.fromArray(all, n * 16) : _z);
      m.instanceMatrix.needsUpdate = true;
    }
    if (p.plate && this.plates && this.plate0) {
      const a = this.plates.array as Float32Array;
      for (let i = p.plate[0]; i < p.plate[1]; i++) a[i] = on ? this.plate0[i] : 0;
      this.plates.needsUpdate = true;
    }
  }
  private get lite() { return save.d.quality === 'bassa'; }

  // ---------- urti ----------
  /** Urto debole: i pali si piegano, il resto trema. */
  bend(p: Prop, dx: number, dz: number, v: number) {
    if (p.spec.how !== 'cade' || v < 2.5 || p.state === 'moto') return;
    p.state = 'piegato';
    p.dir.set(dx, 0, dz).normalize();
    p.tilt = Math.min(0.26, p.tilt + v * 0.022);
    this.place(p);
  }
  /** Travolto a velocità (vx, vz): cade, vola, scivola o va in pezzi. `quiet`: replica di un urto avvenuto sull'altro telefono. */
  smash(g: Game, i: number, vx: number, vz: number, quiet = false) {
    const p = this.list[i];
    if (!p) return;
    const again = p.state === 'fermo' && p.spec.how === 'scivola';
    if (!again && (p.state === 'moto' || p.state === 'fermo' || p.state === 'via')) return;
    const v = Math.hypot(vx, vz) || 1, sp = p.spec, slide = sp.how === 'scivola' && v < 13, at = v3(p.x, p.y + Math.min(0.8, sp.h / 2), p.z);
    if (!quiet) g.coop?.prop(i, vx, vz);
    const d = at.distanceTo(g.stage.cam.position), near = d < 90 && !g.inside;
    if (!slide) this.col.remove(p.box);
    this.lights(p, false);
    p.state = 'moto';
    p.t = p.sink = 0;
    if (!again) p.p.set(p.x, p.y, p.z);
    p.q.identity();
    p.dir.set(vx / v, 0, vz / v);
    this.live.add(p);
    if (sp.how === 'cade') p.tv = Math.min(3.4, 0.7 + v * 0.13);
    else if (sp.how === 'vola') {
      const k = p.spec === SPEC.cassonetto ? 0.7 : 1;
      p.vel.set(vx * k * rand(0.75, 1.05), Math.min(6, 1.2 + v * 0.22) * k, vz * k * rand(0.75, 1.05));
      p.spin.set((vz / v) * rand(2, 5), rand(-4, 4), (-vx / v) * rand(2, 5)).multiplyScalar(Math.min(1.6, v / 9) * k);
    } else if (slide) { p.vel.set(vx * 0.62, 0, vz * 0.62); p.spin.set(0, rand(-0.7, 0.7), 0); }
    else p.state = 'via';
    this.place(p);
    if (!near) return;
    sfx.crash(Math.min(0.9, 0.25 + v / 26), d);
    g.fx.sparks(at, sp.how === 'rompe' ? 4 : 10, 0xffc070, 5);
    g.fx.dust(at, sp.how === 'rompe' ? 9 : 4);
    this.burst(at, sp.bits, sp.col, vx * 0.55, vz * 0.55, sp.how === 'rompe' ? 0.34 : 0.17);
    if (sp === SPEC.lampione) sfx.glass(d);
  }
  /** Pezzi che schizzano via: un numero fisso, riciclato, che svanisce in pochi secondi. */
  burst(at: V3, n: number, cols: number[], vx: number, vz: number, size: number, glass = false) {
    if (this.lite) n = Math.ceil(n / 2);
    for (let k = 0; k < n; k++) {
      const b = this.bit[this.bitI];
      b.p.set(at.x + rand(-0.4, 0.4), at.y + rand(-0.2, 0.4), at.z + rand(-0.4, 0.4));
      b.v.set(vx * rand(0.4, 1.2) + rand(-2.4, 2.4), rand(1.5, 5), vz * rand(0.4, 1.2) + rand(-2.4, 2.4));
      b.r.set(rand(6), rand(6), rand(6));
      b.w.set(rand(-9, 9), rand(-9, 9), rand(-9, 9));
      if (glass) b.s.set(size * rand(0.5, 1.4), 0.012, size * rand(0.4, 1.2));
      else b.s.set(size * rand(0.5, 1.5), size * rand(0.3, 0.9), size * rand(0.5, 1.2));
      b.t = rand(3, 5.5);
      this.bits.setColorAt(this.bitI, _c.set(cols[k % cols.length]));
      this.bitI = (this.bitI + 1) % BITS;
    }
    this.bits.instanceColor!.needsUpdate = true;
    this.bits.visible = true;
    this.bitOn = 1;
  }
  /** Vetrate entro `r` metri dal punto: vanno in frantumi. Con `hit` è un singolo proiettile. */
  glass(g: Game, x: number, y: number, z: number, r: number, hit = false, quiet = false) {
    for (const p of this.panes) {
      if (p.out) continue;
      const dx = x - p.x, dz = z - p.z;
      if (dx * dx + dz * dz > (r + 5) * (r + 5)) continue;
      const c = Math.cos(p.yaw), s = Math.sin(p.yaw), t = dx * c - dz * s, o = dx * s + dz * c;
      if (Math.abs(o) > r || Math.abs(t) > p.w / 2 + r * 0.6 || Math.abs(y - p.y) > p.h / 2 + r) continue;
      if (hit && --p.hp > 0) continue;
      this.shatter(g, p, quiet);
    }
  }
  shatter(g: Game, p: Pane, quiet = false) {
    if (p.out) return;
    p.out = true;
    p.t = 0;
    if (!quiet) g.coop?.pane(p.i);
    if (!p.shop) { this.glassM!.setMatrixAt(p.i, _z); this.glassM!.instanceMatrix.needsUpdate = true; }
    // i vetri rotti visibili sono pochi e a rotazione: il più vecchio torna intero
    const old = this.slots[this.holeI];
    if (old) this.mend(old);
    this.slots[(p.slot = this.holeI)] = p;
    for (const h of this.holes) { h.setMatrixAt(p.slot, this.paneM(p)); h.instanceMatrix.needsUpdate = true; }
    this.holeI = (this.holeI + 1) % HOLES;
    const d = Math.hypot(p.x - g.stage.cam.position.x, p.z - g.stage.cam.position.z);
    if (d > 80 || g.inside) return;
    sfx.glass(d);
    const nx = Math.sin(p.yaw), nz = Math.cos(p.yaw);
    this.burst(v3(p.x + nx * 0.3, p.y, p.z + nz * 0.3), 12, [0xa9c6d2, 0xd4e6ec, 0x7f9aa6], nx * 3, nz * 3, 0.2, true);
    g.fx.sparks(v3(p.x + nx * 0.3, p.y, p.z + nz * 0.3), 8, 0xbfe4f2, 3);
  }
  private mend(p: Pane) {
    p.out = false;
    p.hp = 2;
    if (p.slot >= 0) { for (const h of this.holes) { h.setMatrixAt(p.slot, _z); h.instanceMatrix.needsUpdate = true; } this.slots[p.slot] = null; }
    p.slot = -1;
    if (!p.shop) { this.glassM!.setMatrixAt(p.i, this.paneM(p)); this.glassM!.instanceMatrix.needsUpdate = true; }
  }
  /** Esplosione: abbatte ciò che è vicino e fa saltare i vetri. */
  blast(g: Game, p: V3, r: number, quiet = false) {
    if (p.y > 7) return;
    this.list.forEach((q, i) => {
      const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz);
      if (d > r * 0.85 || q.state === 'moto') return;
      const v = 4 + 11 * (1 - d / r);
      if (v >= q.spec.brk) this.smash(g, i, (dx / (d || 1)) * v, (dz / (d || 1)) * v, quiet);
    });
    this.glass(g, p.x, 1.7, p.z, r * 0.95, false, quiet);
  }

  // ---------- ciclo ----------
  update(dt: number, g: Game) {
    for (const p of this.live) if (p.state === 'moto') this.move(p, dt, g);
    if (this.bitOn) this.shards(dt);
    if ((this.checkT -= dt) > 0) return;
    this.checkT = 1;
    // gli arredi tornano al loro posto quando nessuno è nei paraggi
    for (const p of this.live) {
      if (p.state !== 'moto') p.t += 1;
      if (p.state === 'fermo' && p.t > 22 && p.spec.how !== 'scivola') { p.state = 'via'; p.t = 22; this.place(p); }
      if (p.t > 45 && g.far(p) > 88 && !g.cars.some((c) => Math.abs(c.pos.x - p.x) < 4 && Math.abs(c.pos.z - p.z) < 4)) this.restore(p);
    }
    for (const p of this.slots) if (p && (p.t += 1) > 60 && g.far(p) > 88) this.mend(p);
  }
  private move(p: Prop, dt: number, g: Game) {
    const how = p.spec.how;
    p.t += dt;
    if (p === this.jet?.p) this.water(dt, g);
    else if (p.spec === SPEC.idrante && p.t < 0.1) this.jet = { p, t: 7 };
    if (how === 'cade') {
      const max = 1.5;
      p.tv += Math.sin(Math.max(0.12, p.tilt)) * 5.2 * dt;
      p.tilt += p.tv * dt;
      if (p.tilt >= max) {
        p.tilt = max;
        if (p.tv > 1.2) {
          const e = v3(p.x + p.dir.x * p.spec.h, 0.3, p.z + p.dir.z * p.spec.h), d = e.distanceTo(g.stage.cam.position);
          if (d < 80) { g.fx.dust(e, 5); g.fx.sparks(e, 6, 0xffc070, 3); sfx.crash(0.35, d); }
        }
        p.tv *= -0.22;
        if (Math.abs(p.tv) < 0.35) this.rest(p);
      }
    } else {
      const fly = how === 'vola', gy = g.map.ground(p.p.x, p.p.z), v = p.vel;
      if (fly) v.y -= 17 * dt;
      p.p.addScaledVector(v, dt);
      if (fly) {
        const w = p.spin.length();
        if (w > 0.01) p.q.premultiply(_r.setFromAxisAngle(_a.copy(p.spin).divideScalar(w), w * dt));
      } else p.yaw += p.spin.y * dt * 2;
      const x0 = p.p.x, z0 = p.p.z;
      if (this.col.resolve(p.p, 0.45, 1, 0.3, false, (b) => b === p.box || !!b.car)) {
        const nx = p.p.x - x0, nz = p.p.z - z0, l = Math.hypot(nx, nz) || 1, vn = (v.x * nx + v.z * nz) / l;
        if (vn < 0) { v.x -= (nx / l) * vn * 1.4; v.z -= (nz / l) * vn * 1.4; }
      }
      if (!fly || p.p.y <= gy) {
        p.p.y = gy;
        const k = Math.exp(-(fly ? 3.4 : 2.6) * dt);
        v.x *= k; v.z *= k;
        p.spin.multiplyScalar(Math.exp(-(fly ? 5 : 4) * dt));
        if (v.y < 0) v.y = v.y < -2.5 ? v.y * -0.32 : 0;
        if (Math.hypot(v.x, v.z) < 0.35 && Math.abs(v.y) < 0.4) this.rest(p);
      }
      if (!fly) { const b = p.box, dx = p.p.x - p.x, dz = p.p.z - p.z; b.x0 = p.home.x0 + dx; b.x1 = p.home.x1 + dx; b.z0 = p.home.z0 + dz; b.z1 = p.home.z1 + dz; }
    }
    this.place(p);
  }
  private jet: { p: Prop; t: number } | null = null;
  private water(dt: number, g: Game) {
    const j = this.jet!;
    j.t -= dt;
    for (let i = 0; i < 2; i++) if (Math.random() < dt * 34) g.fx.smoke.emit(j.p.x, 0.3, j.p.z, rand(-1, 1), rand(7, 10), rand(-1, 1), 0.72, 0.86, 0.95, 0.5, 0.2, 1.1, 0.5, 11);
    if (j.t <= 0) this.jet = null;
  }
  private rest(p: Prop) {
    // l'idrante divelto continua a zampillare anche da fermo
    if (this.jet?.p === p && this.jet.t > 0) { p.vel.set(0, 0, 0); p.spin.set(0, 0, 0); return; }
    p.state = 'fermo';
    p.t = 0;
  }
  private restore(p: Prop) {
    Object.assign(p.box, p.home);
    if (!this.col.boxes.includes(p.box)) this.col.boxes.push(p.box);
    p.state = 'ok';
    p.p.set(p.x, p.y, p.z);
    p.q.identity();
    p.vel.set(0, 0, 0);
    p.tilt = p.sink = p.t = 0;
    p.yaw = p.yaw0;
    this.lights(p, true);
    this.place(p);
    this.live.delete(p);
  }
  private shards(dt: number) {
    let on = 0;
    for (let i = 0; i < BITS; i++) {
      const b = this.bit[i];
      if (b.t <= 0) continue;
      b.t -= dt;
      on++;
      if (b.v.lengthSq() > 0.01) {
        b.v.y -= 15 * dt;
        b.p.addScaledVector(b.v, dt);
        b.r.x += b.w.x * dt; b.r.y += b.w.y * dt; b.r.z += b.w.z * dt;
        if (b.p.y < 0.2) {
          b.p.y = 0.2;
          b.v.y = b.v.y < -2 ? b.v.y * -0.3 : 0;
          b.v.x *= 0.7; b.v.z *= 0.7;
          b.w.multiplyScalar(0.6);
          if (Math.hypot(b.v.x, b.v.z) < 0.3) b.v.set(0, 0, 0);
        }
      }
      this.bits.setMatrixAt(i, b.t <= 0 ? _z : _m.compose(b.p, _q.setFromEuler(b.r), _s.copy(b.s).multiplyScalar(Math.min(1, b.t * 2))));
    }
    this.bits.instanceMatrix.needsUpdate = true;
    this.bitOn = on;
    this.bits.visible = on > 0;
  }
  /** Quanti oggetti stanno costando lavoro in questo momento (per i controlli automatici). */
  get busy() { let n = 0; for (const p of this.live) if (p.state === 'moto') n++; return { moto: n, fuori: this.live.size, pezzi: this.bitOn, vetri: this.slots.filter(Boolean).length }; }
  /** Li toglie senza effetti: erano già rotti prima di entrare nella partita. */
  hide(l: number[]) {
    for (const i of l) {
      const p = this.list[i];
      if (!p || p.state !== 'ok' || p.spec.how === 'scivola') continue;
      this.col.remove(p.box);
      this.lights(p, false);
      p.state = 'via';
      p.t = 0;
      this.live.add(p);
      this.place(p);
    }
  }
  /** Oggetti fuori posto, per chi entra nella partita a metà. */
  broken() { return [...this.live].filter((p) => p.state !== 'ok').map((p) => this.list.indexOf(p)); }
  /** Riporta la città allo stato iniziale. */
  reset() {
    for (const p of this.list) if (p.state !== 'ok') this.restore(p);
    for (const p of this.panes) { if (p.out) this.mend(p); p.hp = 2; }
    this.live.clear();
    this.jet = null;
    for (const b of this.bit) b.t = 0;
    for (let i = 0; i < BITS; i++) this.bits.setMatrixAt(i, _z);
    this.bits.instanceMatrix.needsUpdate = true;
    this.bits.visible = false;
    this.bitOn = 0;
  }
}
const _r = new THREE.Quaternion();
