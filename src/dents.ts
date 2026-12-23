import * as THREE from 'three';
import { clamp } from './util';

/** Auto con la carrozzeria deformata presenti insieme: ognuna possiede la propria geometria. */
const MAX = 9;
const bent: Dents[] = [];

/** Ammaccature: al primo urto forte la scocca condivisa viene copiata e da lì in poi si accartoccia solo quella copia. */
export class Dents {
  private mesh: THREE.Mesh | null = null;
  private home: Float32Array | null = null;
  constructor(private body: THREE.Object3D) {}
  private own(force: boolean) {
    if (this.mesh) return true;
    if (bent.length >= MAX) {
      if (!force) return false;
      bent[0].heal();
    }
    const m = this.body.children.find((o) => (o as THREE.Mesh).isMesh && (o as THREE.Mesh).geometry.attributes.surf) as THREE.Mesh | undefined;
    if (!m) return false;
    this.shared = m.geometry;
    this.home = (m.geometry.attributes.position.array as Float32Array).slice();
    m.geometry = m.geometry.clone();
    m.geometry.userData = {};
    this.mesh = m;
    bent.push(this);
    return true;
  }
  private shared: THREE.BufferGeometry | null = null;
  /** Urto nel punto locale (x di lato, z verso il muso) con forza `v`; ritorna true se un faro si è spento. */
  hit(x: number, z: number, v: number, force: boolean): boolean {
    if (v < 4.5 || !this.own(force)) return false;
    const g = this.mesh!.geometry, p = g.attributes.position.array as Float32Array, c = g.attributes.color.array as Float32Array, n = g.attributes.normal.array as Float32Array, s = g.attributes.surf.array as Uint8Array, h = this.home!;
    const R = clamp(0.5 + v * 0.045, 0.6, 1.35), D = clamp(v * 0.02, 0.07, 0.34), l = Math.hypot(x, z) || 1, dx = -x / l, dz = -z / l;
    let dark = false;
    for (let i = 0, k = 0; i < p.length; i += 3, k += 4) {
      const ax = h[i] - x, ay = (h[i + 1] - 0.7) * 0.75, az = h[i + 2] - z, d = Math.sqrt(ax * ax + ay * ay + az * az);
      if (d > R) continue;
      const f = 1 - d / R, w = f * f * (3 - 2 * f);
      // la grinza dipende solo dalla posizione di partenza: i triangoli vicini restano uniti
      const q = Math.sin(h[i] * 9.1 + h[i + 1] * 13.7) * Math.cos(h[i + 2] * 8.3 + h[i + 1] * 5.1), m = D * w * (1 + q * 0.7);
      p[i] = h[i] + clamp(p[i] - h[i] + dx * m, -0.42, 0.42);
      p[i + 1] = h[i + 1] + clamp(p[i + 1] - h[i + 1] + q * D * w * 0.35, -0.2, 0.2);
      p[i + 2] = h[i + 2] + clamp(p[i + 2] - h[i + 2] + dz * m, -0.55, 0.55);
      n[i] += q * w * 0.7; n[i + 1] += q * w * 0.5; n[i + 2] -= q * w * 0.7;
      const e = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1;
      n[i] /= e; n[i + 1] /= e; n[i + 2] /= e;
      if (s[k + 2] > 100 && v > 7 && f > 0.25) { s[k + 2] = 0; c[i] = c[i + 1] = c[i + 2] = 0.03; dark = true; }
      else { const b = 1 - 0.3 * w; c[i] *= b; c[i + 1] *= b; c[i + 2] *= b; }
    }
    for (const a of ['position', 'color', 'normal', 'surf']) g.attributes[a].needsUpdate = true;
    return dark;
  }
  /** Torna alla scocca integra condivisa e libera la copia. */
  heal() {
    if (!this.mesh) return;
    this.mesh.geometry.dispose();
    this.mesh.geometry = this.shared!;
    this.drop();
  }
  /** L'auto è stata tolta dalla scena: la geometria viene liberata insieme a lei. */
  drop() {
    const i = bent.indexOf(this);
    if (i >= 0) bent.splice(i, 1);
    this.mesh = this.home = null;
  }
  static get count() { return bent.length; }
}
