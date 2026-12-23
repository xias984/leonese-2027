import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const V3 = THREE.Vector3;
export type V3 = THREE.Vector3;
export const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const damp = (a: number, b: number, k: number, dt: number) => lerp(a, b, 1 - Math.exp(-k * dt));
export const rand = (a = 1, b?: number) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const pick = <T>(a: readonly T[]): T => a[Math.floor(Math.random() * a.length)];
export const euro = (n: number) => '$ ' + Math.round(n).toLocaleString('it-IT');

export function angDiff(a: number, b: number) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}
export const dampAng = (a: number, b: number, k: number, dt: number) => a + angDiff(a, b) * (1 - Math.exp(-k * dt));
export const dist2D = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z);

/** Generatore deterministico: la città è identica a ogni avvio. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Superfici: ruvidità, metallo, luce propria, sporco (0-255). Viaggiano nei vertici insieme al colore. */
const SURF = {
  matte: [217, 5, 0, 255],
  gloss: [66, 100, 0, 50],
  paint: [74, 70, 0, 26],
  glass: [14, 40, 0, 0],
  metal: [112, 200, 0, 140],
  skin: [128, 0, 0, 0],
  cloth: [225, 0, 0, 90],
  glow: [255, 0, 255, 0],
  lamp: [255, 0, 0, 0],
};
export type MatKey = keyof typeof SURF;
/** Un solo materiale per quasi tutto: una mesh per oggetto invece di quattro, vitale su smartphone. */
const uber = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1 });
uber.onBeforeCompile = (sh) => {
  sh.vertexShader = 'attribute vec4 surf; varying vec4 vSurf; varying vec3 vLoc;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSurf = surf; vLoc = position;');
  sh.fragmentShader = `varying vec4 vSurf; varying vec3 vLoc;
  float gh(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float gn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
    return mix(mix(mix(gh(i),gh(i+vec3(1,0,0)),f.x),mix(gh(i+vec3(0,1,0)),gh(i+vec3(1,1,0)),f.x),f.y),mix(mix(gh(i+vec3(0,0,1)),gh(i+vec3(1,0,1)),f.x),mix(gh(i+vec3(0,1,1)),gh(i+vec3(1,1,1)),f.x),f.y),f.z); }
  ` + sh.fragmentShader
    .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 glowC = diffuseColor.rgb * vSurf.z; float grit = .5;
      #ifdef GRIT
        // macchie larghe, grana fine e colature verticali: niente superfici "di plastica"
        grit = gn(vLoc * .8) * .45 + gn(vLoc * vec3(3.1, .7, 3.1)) * .35 + gn(vLoc * 17.) * .2;
      #endif
      diffuseColor.rgb *= mix(1., .62 + .76 * grit, vSurf.w) * (1. - vSurf.z);`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vSurf.x + (grit - .5) * .35 * vSurf.w, .05, 1.);')
    .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vSurf.y;')
    .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += glowC;');
};
export const MAT = { uber, lamp: new THREE.MeshBasicMaterial({ vertexColors: true }) };
for (const m of Object.values(MAT)) m.userData.shared = true;
/** Dettaglio procedurale delle superfici: spento nel preset basso. */
export function setGrit(on: boolean) {
  if (!!uber.defines!.GRIT === on) return;
  if (on) uber.defines!.GRIT = 1;
  else delete uber.defines!.GRIT;
  uber.needsUpdate = true;
}

export interface Xf {
  p?: [number, number, number];
  r?: [number, number, number];
  s?: [number, number, number];
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();

/** Accumula primitive colorate e le fonde in una mesh per materiale. */
export class Sculpt {
  private parts = new Map<keyof typeof MAT, THREE.BufferGeometry[]>();
  constructor(private waste = false) {}

  add(mat: MatKey, geo: THREE.BufferGeometry, color: number, x: Xf = {}, gain = 1) {
    if (this.waste) return this;
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k);
    const p = x.p ?? [0, 0, 0], r = x.r ?? [0, 0, 0], s = x.s ?? [1, 1, 1];
    _m.compose(v3(...p), _q.setFromEuler(_e.set(...r)), v3(...s));
    g.applyMatrix4(_m);
    if (!g.attributes.color) {
      const c = new THREE.Color(color).multiplyScalar(gain);
      const n = g.attributes.position.count;
      const a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
      g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    }
    const m = g.attributes.position.count, sf = new Uint8Array(m * 4);
    for (let i = 0; i < m; i++) sf.set(SURF[mat], i * 4);
    g.setAttribute('surf', new THREE.BufferAttribute(sf, 4, true));
    const key = mat === 'lamp' ? 'lamp' : 'uber';
    if (!this.parts.has(key)) this.parts.set(key, []);
    this.parts.get(key)!.push(g);
    return this;
  }
  box(mat: MatKey, c: number, w: number, h: number, d: number, x: number, y: number, z: number, r?: [number, number, number], gain = 1) {
    return this.add(mat, new THREE.BoxGeometry(w, h, d), c, { p: [x, y, z], r }, gain);
  }
  rbox(mat: MatKey, c: number, w: number, h: number, d: number, x: number, y: number, z: number, rad = 0.05, r?: [number, number, number]) {
    return this.add(mat, new RoundedBoxGeometry(w, h, d, 2, Math.min(rad, w / 2.01, h / 2.01, d / 2.01)), c, { p: [x, y, z], r });
  }
  cyl(mat: MatKey, c: number, r0: number, r1: number, h: number, x: number, y: number, z: number, r?: [number, number, number], seg = 12, gain = 1) {
    return this.add(mat, new THREE.CylinderGeometry(r0, r1, h, seg), c, { p: [x, y, z], r }, gain);
  }
  sph(mat: MatKey, c: number, r: number, x: number, y: number, z: number, s?: [number, number, number], seg = 14, gain = 1) {
    return this.add(mat, new THREE.SphereGeometry(r, seg, Math.ceil(seg * 0.7)), c, { p: [x, y, z], s }, gain);
  }
  cap(mat: MatKey, c: number, r: number, len: number, x: number, y: number, z: number, rot?: [number, number, number], s?: [number, number, number]) {
    return this.add(mat, new THREE.CapsuleGeometry(r, len, 4, 10), c, { p: [x, y, z], r: rot, s });
  }
  bake(): Baked {
    const out: Baked = [];
    for (const [k, gs] of this.parts) out.push({ mat: k, geo: mergeGeometries(gs, false)! });
    return out;
  }
  build(shadow = true) {
    return instantiate(this.bake(), shadow);
  }
}
export type Baked = { mat: keyof typeof MAT; geo: THREE.BufferGeometry }[];

export function instantiate(b: Baked, shadow = true) {
  const g = new THREE.Group();
  for (const { mat, geo } of b) {
    const m = new THREE.Mesh(geo, MAT[mat]);
    const lit = mat !== 'lamp';
    m.castShadow = shadow && lit;
    m.receiveShadow = lit;
    g.add(m);
  }
  return g;
}

const bakeCache = new Map<string, Baked>();
export function cached(key: string, make: (s: Sculpt) => void, shadow = true) {
  let b = bakeCache.get(key);
  if (!b) {
    const s = new Sculpt();
    make(s);
    b = s.bake();
    for (const x of b) x.geo.userData.shared = true;
    bakeCache.set(key, b);
  }
  return instantiate(b, shadow);
}

/** Superficie organica per sezioni ellittiche lungo Z, dalla testa (Z alto) alla coda (dorso e ventre di colore diverso). */
export function loft(
  sec: { z: number; w: number; h: number; y?: number }[],
  top: number,
  belly: number,
  split = -0.15,
  seg = 14,
  pattern?: (z: number, a: number) => number,
) {
  const pos: number[] = [], col: number[] = [], idx: number[] = [];
  const ct = new THREE.Color(top), cb = new THREE.Color(belly), c = new THREE.Color();
  for (const s of sec)
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2, sy = Math.sin(a);
      pos.push(Math.cos(a) * s.w, (s.y ?? 0) + sy * s.h, s.z);
      c.copy(sy > split ? ct : cb);
      if (pattern) c.multiplyScalar(pattern(s.z, a));
      col.push(c.r, c.g, c.b);
    }
  const n = seg + 1;
  for (let j = 0; j < sec.length - 1; j++)
    for (let i = 0; i < seg; i++) {
      const a = j * n + i, b = a + 1, d = a + n, e = d + 1;
      idx.push(a, d, b, b, d, e);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Lamina triangolare con spessore: pinne, pale, denti. */
export function fin(pts: [number, number][], thick: number) {
  const s = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false });
  g.translate(0, 0, -thick / 2);
  return g;
}

/** Libera un materiale e le texture che possiede; quelle condivise (`userData.shared`) restano in memoria. */
function freeMaterial(m: THREE.Material) {
  if (m.userData.shared) return;
  for (const v of Object.values(m)) if (v instanceof THREE.Texture && !v.userData.shared) v.dispose();
  m.dispose();
}
export function disposeTree(root: THREE.Object3D) {
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.geometry && !m.geometry.userData.shared && !(o as THREE.Sprite).isSprite) m.geometry.dispose();
    if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose();
    for (const k of Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) freeMaterial(k);
  });
}

/** Divide geometrie statiche in riquadri: ciò che è fuori vista non viene disegnato, neppure nelle ombre. */
export function tile(b: Baked, cell: number): Baked {
  const out: Baked = [];
  for (const { mat, geo } of b) {
    const src = ['position', 'normal', 'color'].map((k) => geo.attributes[k].array as Float32Array);
    const surf = geo.attributes.surf.array as Uint8Array;
    const groups = new Map<number, number[]>();
    const p = src[0];
    for (let i = 0; i < p.length; i += 9) {
      const k = Math.floor((p[i] + p[i + 3] + p[i + 6]) / 3 / cell) * 1000 + Math.floor((p[i + 2] + p[i + 5] + p[i + 8]) / 3 / cell);
      let l = groups.get(k);
      if (!l) groups.set(k, (l = []));
      l.push(i);
    }
    for (const l of groups.values()) {
      const g = new THREE.BufferGeometry();
      ['position', 'normal', 'color'].forEach((k, n) => {
        const a = new Float32Array(l.length * 9);
        l.forEach((i, j) => a.set(src[n].subarray(i, i + 9), j * 9));
        g.setAttribute(k, new THREE.BufferAttribute(a, 3));
      });
      const sf = new Uint8Array(l.length * 12);
      l.forEach((i, j) => sf.set(surf.subarray((i / 3) * 4, (i / 3) * 4 + 12), j * 12));
      g.setAttribute('surf', new THREE.BufferAttribute(sf, 4, true));
      out.push({ mat, geo: g });
    }
    geo.dispose();
  }
  return out;
}
