import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { rand, setGrit, v3, type V3 } from './util';
import type { Quality } from './weapons';
import { setLights, type GameMap } from './maps';

export interface Env {
  top: number; mid: number; hor: number; glow: number; cloud: number;
  sun: [number, number, number]; sunC: number; sunI: number;
  amb: number; fog: number; exp: number; lamps: number; win: number;
  tint: [number, number, number]; sat: number; rain?: boolean;
}
export const ENVS: Record<string, Env> = {
  tramonto: { top: 0x47505c, mid: 0x8f8580, hor: 0xcfa57c, glow: 0xffbc78, cloud: 0x575150, sun: [-0.8, 0.36, 0.5], sunC: 0xffb574, sunI: 3.2, amb: 0.85, fog: 0.0062, exp: 1.35, lamps: 0.7, win: 0.6, tint: [1.02, 1, 0.94], sat: 0.7 },
  blackout: { top: 0x04070d, mid: 0x0a1119, hor: 0x141d26, glow: 0x26394a, cloud: 0x0a0f15, sun: [0.4, 0.7, -0.4], sunC: 0x7fa0c8, sunI: 0.35, amb: 1.6, fog: 0.024, exp: 1.9, lamps: 0, win: 0, tint: [0.92, 1, 1.08], sat: 0.7 },
  volo: { top: 0x5b6c7e, mid: 0xb3947a, hor: 0xe3a869, glow: 0xffc27a, cloud: 0x7a6c66, sun: [0.75, 0.4, 0.55], sunC: 0xffc78c, sunI: 3.4, amb: 0.95, fog: 0.0026, exp: 1.3, lamps: 0.5, win: 0.45, tint: [1.02, 1, 0.94], sat: 0.76 },
  piscina: { top: 0x232a44, mid: 0x7a4a56, hor: 0xd97a4c, glow: 0xff9a58, cloud: 0x3d3242, sun: [-0.6, 0.42, 0.6], sunC: 0xffa468, sunI: 2.4, amb: 0.8, fog: 0.0052, exp: 1.5, lamps: 1, win: 0.7, tint: [1.0, 1, 0.99], sat: 0.8 },
  notte: { top: 0x070c16, mid: 0x141c28, hor: 0x2c2a2c, glow: 0x5c4a3a, cloud: 0x10151d, sun: [0.4, 0.7, -0.4], sunC: 0x8fa9d0, sunI: 0.55, amb: 1.3, fog: 0.011, exp: 1.7, lamps: 1.15, win: 0.9, tint: [1, 1, 1.03], sat: 0.78 },
  assalto: { top: 0x22272c, mid: 0x4b4442, hor: 0x8c5a3e, glow: 0xb8643a, cloud: 0x23262a, sun: [0.7, 0.4, 0.3], sunC: 0xe09a70, sunI: 1.7, amb: 0.75, fog: 0.0095, exp: 1.6, lamps: 1, win: 0.6, tint: [1.0, 1, 0.97], sat: 0.66, rain: true },
  // la notte della sesta missione, la stanza d'ospedale e l'attico del 2033
  porto: { top: 0x0d131b, mid: 0x212b36, hor: 0x46505a, glow: 0x6d7074, cloud: 0x151a20, sun: [0.45, 0.6, -0.5], sunC: 0x9db2cc, sunI: 0.85, amb: 1.05, fog: 0.0105, exp: 1.65, lamps: 1.1, win: 0.7, tint: [0.96, 1, 1.05], sat: 0.62, rain: true },
  ospedale: { top: 0x9fb2c2, mid: 0xc2cdd2, hor: 0xe6e4da, glow: 0xfff0d2, cloud: 0xb9c4ca, sun: [0.85, 0.5, 0.25], sunC: 0xffe9c8, sunI: 2.2, amb: 0.5, fog: 0, exp: 0.95, lamps: 0.1, win: 0, tint: [0.98, 1, 1.03], sat: 0.7 },
  attico: { top: 0x0a1024, mid: 0x2c2848, hor: 0xb0583c, glow: 0xff8a40, cloud: 0x1a1a30, sun: [-0.85, 0.2, -0.62], sunC: 0xff9a58, sunI: 1.5, amb: 0.7, fog: 0.0015, exp: 1.4, lamps: 0.1, win: 1.5, tint: [1.02, 1, 1], sat: 0.92 },
  interno: { top: 0x8a8f98, mid: 0xb4b2ac, hor: 0xd8cfc0, glow: 0xffe6c0, cloud: 0x9a9a9a, sun: [0.2, 0.9, 0.3], sunC: 0xffffff, sunI: 0, amb: 0.62, fog: 0, exp: 1.05, lamps: 0.32, win: 0, tint: [1.01, 1, 0.98], sat: 0.95 },
  aperto: { top: 0x69747c, mid: 0x9c9d96, hor: 0xc4b49a, glow: 0xe8cfa2, cloud: 0x7c8084, sun: [0.55, 0.7, 0.4], sunC: 0xfff0d6, sunI: 2.5, amb: 0.95, fog: 0.0048, exp: 0.92, lamps: 0.25, win: 0.35, tint: [1.01, 1.0, 0.94], sat: 0.78 },
  Europa: { top: 0x596672, mid: 0x8d949a, hor: 0xb4b5b0, glow: 0xd8d8cc, cloud: 0x60676d, sun: [0.5, 0.6, 0.5], sunC: 0xe9eef2, sunI: 1.9, amb: 1, fog: 0.008, exp: 0.95, lamps: 0.6, win: 0.5, tint: [0.96, 1, 1.05], sat: 0.7, rain: true },
  Africa: { top: 0x8a8264, mid: 0xc9a266, hor: 0xe8bd7a, glow: 0xffe0a0, cloud: 0xb29a72, sun: [0.3, 0.85, 0.3], sunC: 0xffe6b8, sunI: 3.8, amb: 1, fog: 0.0095, exp: 0.85, lamps: 0, win: 0.05, tint: [1.1, 1, 0.8], sat: 0.85 },
  Asia: { top: 0x2b2340, mid: 0x6a3d62, hor: 0xc7605c, glow: 0xff8a6a, cloud: 0x3a2b45, sun: [-0.7, 0.36, 0.4], sunC: 0xff9a80, sunI: 2.2, amb: 0.85, fog: 0.0075, exp: 1.05, lamps: 1, win: 1.1, tint: [1.05, 0.95, 1.05], sat: 0.95 },
  'Nord America': { top: 0x0b1424, mid: 0x1d2b40, hor: 0x4a4e5c, glow: 0x7a7486, cloud: 0x151d2a, sun: [0.5, 0.6, -0.5], sunC: 0x9db8e0, sunI: 0.9, amb: 0.75, fog: 0.0072, exp: 1.2, lamps: 1.1, win: 1.2, tint: [0.95, 1, 1.08], sat: 0.85 },
  'Sud America': { top: 0x4f6a5c, mid: 0x93a97e, hor: 0xd4cf94, glow: 0xf4eab0, cloud: 0x6d7f6c, sun: [-0.4, 0.75, 0.4], sunC: 0xfff2c4, sunI: 2.9, amb: 0.95, fog: 0.009, exp: 0.9, lamps: 0.2, win: 0.3, tint: [1, 1.05, 0.88], sat: 0.95 },
  Oceania: { top: 0x3d7391, mid: 0x86b6c0, hor: 0xe3d8b8, glow: 0xfff0c4, cloud: 0xa8bcc0, sun: [0.6, 0.7, 0.4], sunC: 0xfff4dc, sunI: 3.4, amb: 1, fog: 0.004, exp: 0.88, lamps: 0, win: 0.1, tint: [1, 1.01, 1.02], sat: 1 },
};

const SKY_V = `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position.z = gl_Position.w*.99999; }`;
const SKY_F = `
varying vec3 vD; uniform vec3 top,mid,hor,glow,cloud,sun; uniform float t;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<OCT;i++){ s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
void main(){
  vec3 d=normalize(vD); float y=max(d.y,0.);
  vec3 c=mix(hor,mid,smoothstep(0.,.22,y)); c=mix(c,top,smoothstep(.16,.75,y));
  float s=max(dot(d,normalize(sun)),0.);
  vec2 q=d.xz/(y+.13)*1.1+vec2(t*.006,t*.002);
  float f=fbm(q+fbm(q*1.7)*.7);
  float cover=smoothstep(.34,.72,f)*smoothstep(.015,.2,y);
  vec3 cc=mix(cloud, mix(hor,glow,.5)*1.05, smoothstep(.62,.36,f)*.65+pow(s,5.)*.4);
  c+=glow*(pow(s,7.)*.32+pow(s,70.)*.7);
  c=mix(c,cc,cover*.88);
  c+=glow*pow(s,240.)*1.2*(1.-cover*.75);
  gl_FragColor=vec4(c,1.);
}`;

const GRADE = {
  uniforms: { tDiffuse: { value: null }, t: { value: 0 }, exposure: { value: 1 }, px: { value: new THREE.Vector2(1, 1) }, tint: { value: new THREE.Vector3(1, 1, 1) }, sat: { value: 1 }, hurt: { value: 0 }, sepia: { value: 0 }, vig: { value: 1 } },
  vertexShader: `varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `varying vec2 u; uniform sampler2D tDiffuse; uniform float t,sat,hurt,sepia,vig,exposure; uniform vec3 tint; uniform vec2 px;
  // ACES + sRGB + gradazione colore in un solo passaggio: sui telefoni ogni passaggio a tutto schermo costa
  vec3 aces(vec3 c){
    c*=exposure/.6;
    c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;
    c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);
    return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
  vec3 srgb(vec3 c){ return mix(1.055*pow(c,vec3(.41666))-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308)))); }
  float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
  void main(){
    vec3 c=texture2D(tDiffuse,u).rgb;
    #ifdef SHARP
      vec3 b=texture2D(tDiffuse,u+vec2(px.x,0.)).rgb+texture2D(tDiffuse,u-vec2(px.x,0.)).rgb+texture2D(tDiffuse,u+vec2(0.,px.y)).rgb+texture2D(tDiffuse,u-vec2(0.,px.y)).rgb;
      c=max(c+clamp((c-b*.25)*.45,-.12,.12),0.);
    #endif
    c=srgb(aces(c)); float l=dot(c,vec3(.299,.587,.114));
    c=mix(vec3(l),c,sat)*tint; c=mix(c,c*c*(3.-2.*c),.3);
    // ombre verde-petrolio e luci ambrate: la tavolozza urbana sporca
    c+=mix(vec3(-.012,.006,.012),vec3(.03,.012,-.026),smoothstep(.12,.75,l));
    c=mix(c,vec3(l*1.12,l*.93,l*.68),sepia);
    vec2 q=u-.5; float v=dot(q,q); c*=1.-v*.85*vig;
    c=mix(c,vec3(.55,.03,.02),clamp(hurt*(v*2.4-.12),0.,.75));
    c+=(h(u*917.+fract(t)*13.)-.5)*.02;
    gl_FragColor=vec4(c,1.);
  }`,
};

export class Stage {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  cam = new THREE.PerspectiveCamera(60, 1, 0.15, 1500);
  sun = new THREE.DirectionalLight(0xffffff, 1);
  /** Luce di riempimento fredda: stacca i personaggi dalle ombre. */
  private fill = new THREE.HemisphereLight(0xb4c6dc, 0x6b6258, 0.6);
  private composer: EffectComposer;
  private bloom: UnrealBloomPass;
  grade: ShaderPass;
  private sky: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  private skyScene = new THREE.Scene();
  private pm: THREE.PMREMGenerator;
  private envRT?: THREE.WebGLRenderTarget;
  private bulbs: THREE.PointLight[] = [];
  private rain: THREE.LineSegments;
  private rainOn = false;
  private sunDir = v3();
  private lampPower = 0;
  private lampT = 0;
  /** Scena buia: si accendono i fari delle auto. */
  dark = false;
  time = 0;
  private frames = 0;
  private span = 0;
  private scale = 1;
  private ratio = 1;

  constructor(host: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    host.appendChild(this.renderer.domElement);
    this.pm = new THREE.PMREMGenerator(this.renderer);
    this.renderer.shadowMap.autoUpdate = false;
    const u = () => ({ value: new THREE.Color() });
    this.sky = new THREE.Mesh(
      new THREE.SphereGeometry(900, 32, 20),
      new THREE.ShaderMaterial({ defines: { OCT: 5 }, side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: SKY_V, fragmentShader: SKY_F, uniforms: { top: u(), mid: u(), hor: u(), glow: u(), cloud: u(), sun: { value: v3(0, 1, 0) }, t: { value: 0 } } }),
    );
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -10;
    this.scene.add(this.sky, this.sun, this.sun.target, this.fill);
    this.scene.fog = new THREE.FogExp2(0x888888, 0.005);
    const sh = this.sun.shadow;
    this.sun.castShadow = true;
    sh.mapSize.set(2048, 2048);
    sh.camera.left = sh.camera.bottom = -48;
    sh.camera.right = sh.camera.top = 48;
    sh.camera.near = 1;
    sh.camera.far = 260;
    sh.bias = -0.0004;
    sh.normalBias = 0.05;
    for (let i = 0; i < 6; i++) {
      const p = new THREE.PointLight(0xffab5a, 0, 18, 1.7);
      this.bulbs.push(p);
      this.scene.add(p);
    }
    const n = 1400, a = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) {
      const x = rand(-22, 22), y = rand(0, 22), z = rand(-22, 22);
      a.set([x, y, z, x + 0.04, y + 0.75, z], i * 6);
    }
    const rg = new THREE.BufferGeometry();
    rg.setAttribute('position', new THREE.BufferAttribute(a, 3));
    this.rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xb8c4cc, transparent: true, opacity: 0.22, depthWrite: false }));
    this.rain.frustumCulled = false;
    this.scene.add(this.rain);

    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 2 });
    this.composer = new EffectComposer(this.renderer, rt);
    this.composer.addPass(new RenderPass(this.scene, this.cam));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.42, 0.6, 1.0);
    this.composer.addPass(this.bloom);
    this.grade = new ShaderPass(GRADE);
    this.composer.addPass(this.grade);
    addEventListener('resize', () => this.resize());
    // iOS aggiorna le dimensioni solo a rotazione conclusa
    addEventListener('orientationchange', () => setTimeout(() => this.resize(), 300));
  }
  /** Le ombre si ridisegnano a fotogrammi alterni nei preset leggeri. */
  private shadowEvery = 1;
  private tick = 0;
  quality(q: Quality) {
    const hi = q === 'alta', low = q === 'bassa', phone = matchMedia('(pointer: coarse)').matches;
    this.ratio = Math.min(devicePixelRatio, hi ? 1.5 : low ? (phone ? 1.25 : 0.75) : phone ? 1.5 : 1);
    this.scale = this.cap = 1;
    this.auto = this.slowT = this.fastT = 0;
    this.bloom.enabled = !low;
    this.shadowEvery = hi ? 1 : 2;
    setGrit(!low);
    const sky = this.sky.material, g = this.grade.material as THREE.ShaderMaterial;
    sky.defines.OCT = low ? 3 : 5;
    sky.needsUpdate = true;
    if (hi) g.defines.SHARP = 1;
    else delete g.defines.SHARP;
    g.needsUpdate = true;
    this.sun.shadow.mapSize.setScalar(low ? 1024 : 2048);
    this.sun.shadow.map?.dispose();
    this.sun.shadow.map = null;
    this.resize();
  }
  /** Riduzioni automatiche già applicate (0 = nessuna): si resetta cambiando qualità dal menu. */
  auto = 0;
  private slowT = 0;
  private fastT = 0;
  /** Scala a cui il gioco ha già rallentato: non ci si riprova di continuo. */
  private cap = 1;
  /**
   * Mantiene fluido il gioco: prima abbassa la risoluzione, poi spegne gli effetti più pesanti.
   * Ogni cambio di risoluzione rialloca i buffer, perciò si agisce solo su cali confermati e si risale con prudenza.
   */
  adapt(dt: number) {
    this.frames++;
    this.span += dt;
    if (this.span < 1) return;
    const ms = (this.span / this.frames) * 1000;
    this.span = this.frames = 0;
    this.slowT = ms > 22 ? this.slowT + 1 : 0;
    this.fastT = ms < 18 ? this.fastT + 1 : 0;
    if (this.slowT >= 2) {
      this.slowT = 0;
      if (this.scale > 0.62) {
        this.cap = this.scale - 0.01;
        this.scale = Math.max(0.6, this.scale * (ms > 32 ? 0.75 : 0.87));
        this.resize();
      } else if (this.auto < 3) { this.auto++; this.trim(); }
    } else if (this.fastT >= 12 && this.scale * 1.1 <= this.cap) {
      this.fastT = 0;
      this.scale = Math.min(1, this.scale * 1.1);
      this.resize();
    }
  }
  /** Applica i livelli automatici: 1 niente alone, 2 ombre leggere, 3 superfici semplici e folla ridotta. */
  private trim() {
    if (this.auto >= 1) this.bloom.enabled = false;
    if (this.auto >= 2) {
      this.shadowEvery = 3;
      this.sun.shadow.mapSize.setScalar(1024);
      this.sun.shadow.map?.dispose();
      this.sun.shadow.map = null;
    }
    if (this.auto >= 3) setGrit(false);
  }
  /** In verticale allarga il campo visivo: altrimenti ai lati non si vedrebbe nulla. */
  fit(fov: number) {
    const a = this.cam.aspect;
    return a >= 1 ? fov : (Math.atan(Math.tan((fov * Math.PI) / 360) / Math.sqrt(a)) * 360) / Math.PI;
  }
  resize() {
    const w = Math.max(1, innerWidth), h = Math.max(1, innerHeight);
    this.renderer.setPixelRatio(this.ratio * this.scale);
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(w, h);
    this.grade.uniforms.px.value.set(1 / (w * this.renderer.getPixelRatio()), 1 / (h * this.renderer.getPixelRatio()));
    this.cam.aspect = w / h;
    this.cam.updateProjectionMatrix();
  }
  apply(e: Env, map: GameMap) {
    const u = this.sky.material.uniforms;
    u.top.value.set(e.top);
    u.mid.value.set(e.mid);
    u.hor.value.set(e.hor);
    u.glow.value.set(e.glow);
    u.cloud.value.set(e.cloud);
    this.sunDir.set(...e.sun).normalize();
    u.sun.value.copy(this.sunDir);
    this.sun.color.set(e.sunC);
    this.sun.intensity = e.sunI;
    const f = this.scene.fog as THREE.FogExp2;
    f.color.set(e.hor).lerp(new THREE.Color(e.mid), 0.45);
    f.density = e.fog;
    this.grade.uniforms.exposure.value = e.exp;
    this.dark = e.exp > 1.4 || e.lamps >= 1;
    if (map.road) { map.road.roughness = e.rain ? 0.5 : 0.92; map.road.metalness = e.rain ? 0.12 : 0.03; }
    this.fill.intensity = 0.35 + e.amb * 0.55;
    this.grade.uniforms.tint.value.set(...e.tint);
    this.grade.uniforms.sat.value = e.sat;
    this.lampPower = e.lamps;
    this.rainOn = !!e.rain;
    setLights(map, e.lamps, e.win);
    // illuminazione ambientale ricavata dal cielo stesso
    this.skyScene.add(this.sky);
    this.envRT?.dispose();
    this.envRT = this.pm.fromScene(this.skyScene, 0.02, 0.1, 2000);
    this.scene.add(this.sky);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = e.amb;
    this.lampT = 0;
  }
  update(dt: number, focus: V3, map: GameMap) {
    this.time += dt;
    this.sky.material.uniforms.t.value = this.time;
    this.grade.uniforms.t.value = this.time;
    this.sky.position.copy(this.cam.position);
    // aggancio ai texel: evita lo sfarfallio delle ombre
    const st = 96 / 2048 * 4;
    const fx = Math.round(focus.x / st) * st, fz = Math.round(focus.z / st) * st;
    this.sun.target.position.set(fx, 0, fz);
    this.sun.position.set(fx, 0, fz).addScaledVector(this.sunDir, 130);
    for (const w of map.waters) {
      w.normalMap!.offset.x = this.time * 0.02;
      w.normalMap!.offset.y = this.time * 0.013;
    }
    this.rain.visible = this.rainOn;
    if (this.rainOn) {
      this.rain.position.set(this.cam.position.x, this.cam.position.y - 11 - ((this.time * 26) % 5.5), this.cam.position.z);
    }
    if ((this.lampT -= dt) <= 0) {
      this.lampT = 0.35;
      const near = this.lampPower > 0 ? [...map.lamps].sort((a, b) => a.distanceToSquared(focus) - b.distanceToSquared(focus)) : [];
      this.bulbs.forEach((b, i) => {
        if (near[i]) b.position.copy(near[i]);
        b.intensity = near[i] ? this.lampPower * 34 : 0;
      });
    }
  }
  render() {
    if (this.tick++ % this.shadowEvery === 0) this.renderer.shadowMap.needsUpdate = true;
    this.composer.render();
  }
}
