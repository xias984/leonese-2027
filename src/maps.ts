import * as THREE from 'three';
import { Colliders, Nav, type Box } from './physics';
import { RC, phase } from './roads';
import { CARS, paintFor, type CarKind } from './carmodels';
import { save } from './weapons';
import { MAT, Sculpt, instantiate, rng, tile, v3, type V3 } from './util';
import * as T from './textures';
import { Props, type PaneDef, type PropDef, type PropType } from './props';
import { outward, siteAt, type Door, type Ladder } from './sites';

export interface Parked { kind: CarKind; color: number; x: number; z: number; yaw: number }
type Quads = { p: number[]; u: number[] };
/** Fontana di piazza: vasca tonda in cui il giocatore nuota. Per nemici, passanti e auto resta l'ingombro pieno `box`. */
export interface Fountain {
  x: number; z: number;
  /** Raggio dell'acqua e raggio esterno del bordo; quote del bordo e del pelo dell'acqua. */
  r: number; out: number; rim: number; level: number;
  box: Box;
}
export interface GameMap {
  kind: 'citta' | 'piscina' | 'interno';
  group: THREE.Group;
  col: Colliders;
  nav: Nav;
  bx: number;
  bz: number;
  ground(x: number, z: number): number;
  inWater(x: number, z: number): boolean;
  place(x: number, z: number): string;
  lamps: V3[];
  facadeMats: THREE.MeshStandardMaterial[];
  signMat: THREE.MeshBasicMaterial;
  poolMat: THREE.MeshBasicMaterial;
  waters: THREE.MeshStandardMaterial[];
  mini: HTMLCanvasElement;
  miniScale: number;
  /** Posti auto: il gioco vi crea veicoli veri, tutti guidabili. */
  parks: Parked[];
  road?: THREE.MeshStandardMaterial;
  /** Luci dei semafori: [nord-sud, est-ovest] × [rosso, giallo, verde]. */
  signals?: THREE.MeshBasicMaterial[][];
  gate?: { mesh: THREE.Group; box: Box };
  /** Pali, panchine, cassonetti, vetrine: tutto ciò che un'auto può sfasciare. */
  props?: Props;
  /** Porte dei negozi e scale verso i tetti. */
  doors: Door[];
  ladders: Ladder[];
  /** Solo in città: la fontana di Piazza Leonardo, la stessa in ogni paese da conquistare. */
  fountain?: Fountain;
  rebake(): void;
}

export const HELIPAD = v3(87, 0.35, -87);
export const FORT = v3(-87, 0, -87);
export const PIAZZA = v3(-29, 0, -29);
/** Vasca della fontana: è scavata sotto il selciato, così un corpo intero ci sta dentro. `feet` è la quota dei piedi di chi galleggia. */
const BASIN = { r: 5.5, out: 6.1, rim: 0.875, level: 0.7, feet: -0.75, floor: -1 };
/** Luoghi delle attività: sul bordo strada, sempre liberi da auto parcheggiate. */
export const SPOTS = {
  officina: v3(52.6, 0, 36), gara: v3(5.6, 0, 84), furto: v3(63.4, 0, 24), scorta: v3(-52.6, 0, -24), corriere: v3(-32, 0, 63.4),
  bersaglio: v3(32, 0, -52.6), difesa: v3(-63.4, 0, 32), consegne: v3(-24, 0, 5.4), avamposto: v3(5.4, 0, -88), blindato: v3(92, 0, 63.4),
  piazza: v3(-26, 0, -12.5), pesca: v3(-20, 0, 121.4), jogging: v3(87, 0, 5.4), gatti: v3(-80, 0, 5.4),
};
const PITCH = 58, HB = 22;
const BC = [-87, -29, 29, 87];
const NS = ['Lungomare Ovest', 'Via della Roccaforte', 'Corso Leonese', 'Via dei Mille', 'Lungomare Est'];
const EW = ['Viale del Faro', 'Via Bastione', 'Via Vecchia', 'Via del Mercato', 'Banchina del Porto'];
/** Raccoglie la decorazione scartata, senza mai disegnarla. */
const WASTE = new Sculpt(true);
const ZONE: Record<string, string> = { '0,0': 'Roccaforte', '3,0': 'Eliporto', '1,1': 'Piazza Leonardo', '3,2': 'Parco delle Palme', '2,3': 'Scalo Merci' };

class Builder {
  g = new THREE.Group();
  col = new Colliders();
  s = new Sculpt();
  lamps: V3[] = [];
  walls: { p: number[]; n: number[]; u: number[] }[];
  signs: Quads;
  plates: Quads = { p: [], u: [] };
  tags: Quads = { p: [], u: [] };
  defs: PropDef[] = [];
  panes: PaneDef[] = [];
  models = new Map<string, Sculpt>();
  parks: Parked[] = [];
  doors: Door[] = [];
  ladders: Ladder[] = [];
  /** Preset basso: niente mappe delle normali. */
  fine = save.d.quality !== 'bassa';
  pools: THREE.BufferGeometry[] = [];
  mini: HTMLCanvasElement;
  mx: CanvasRenderingContext2D;
  r: () => number;
  constructor(seed: number, public half: number, public ms = 2) {
    this.r = rng(seed);
    this.walls = T.facades().map(() => ({ p: [], n: [], u: [] }));
    this.signs = { p: [], u: [] };
    this.mini = document.createElement('canvas');
    this.mini.width = this.mini.height = half * 2 * ms;
    this.mx = this.mini.getContext('2d')!;
  }
  mrect(c: string, cx: number, cz: number, w: number, d: number) {
    this.mx.fillStyle = c;
    this.mx.fillRect((cx - w / 2 + this.half) * this.ms, (cz - d / 2 + this.half) * this.ms, w * this.ms, d * this.ms);
  }
  solid(cx: number, cz: number, w: number, d: number, h: number, y0 = 0) {
    return this.col.add(cx, cz, w, d, y0, h);
  }
  /** Oggetto che può cedere: il modello, con la base nell'origine, si scolpisce una volta sola per chiave. */
  prop(t: PropType, key: string, x: number, y: number, z: number, yaw: number, box: Box, make: (s: Sculpt) => void, k = 1) {
    if (!this.models.has(key)) { const s = new Sculpt(); make(s); this.models.set(key, s); }
    const d: PropDef = { t, key, x, y, z, yaw, s: k, box };
    this.defs.push(d);
    return d;
  }
  /** Facciata con UV in metri. dir: 0 +z, 1 +x, 2 -z, 3 -x */
  wall(st: number, cx: number, cz: number, w: number, d: number, y0: number, y1: number, ou: number) {
    const W = this.walls[st];
    const quads: [number, number, number, number, number, number, number][] = [
      [cx - w / 2, cz + d / 2, cx + w / 2, cz + d / 2, 0, 1, w],
      [cx + w / 2, cz + d / 2, cx + w / 2, cz - d / 2, 1, 0, d],
      [cx + w / 2, cz - d / 2, cx - w / 2, cz - d / 2, 0, -1, w],
      [cx - w / 2, cz - d / 2, cx - w / 2, cz + d / 2, -1, 0, d],
    ];
    quads.forEach(([ax, az, bx, bz, nx, nz, len], k) => {
      // numero intero di campate: le finestre non vengono mai tagliate agli spigoli
      const u0 = (ou + k * 3) / 8, u1 = u0 + Math.max(1, Math.round(len / 3)) / 8, v0 = 0, v1 = Math.max(1, Math.round((y1 - y0) / 3.2)) / 8;
      W.p.push(ax, y0, az, bx, y0, bz, bx, y1, bz, ax, y0, az, bx, y1, bz, ax, y1, az);
      for (let i = 0; i < 6; i++) W.n.push(nx, 0, nz);
      W.u.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
    });
  }
  sign(i: number, x: number, y: number, z: number, w: number, h: number, dir: number, q: Quads = this.signs, n = T.SIGNS.length) {
    const rx = Math.cos((dir * Math.PI) / 2), rz = -Math.sin((dir * Math.PI) / 2);
    const v1 = 1 - i / n, v0 = 1 - (i + 1) / n;
    const a = [x - (rx * w) / 2, z - (rz * w) / 2], b = [x + (rx * w) / 2, z + (rz * w) / 2];
    q.p.push(a[0], y, a[1], b[0], y, b[1], b[0], y + h, b[1], a[0], y, a[1], b[0], y + h, b[1], a[0], y + h, a[1]);
    q.u.push(0, v0, 1, v0, 1, v1, 0, v0, 1, v1, 0, v1);
  }
  building(cx: number, cz: number, w: number, d: number, floors: number, st: number, shops = true) {
    const { s, r } = this;
    const base = 4.2, h = base + floors * 3.2;
    this.solid(cx, cz, w + 0.3, d + 0.3, h + 0.25);
    let ladder = false;
    this.mrect('#23262b', cx, cz, w, d);
    this.wall(st, cx, cz, w, d, base, h, Math.floor(r() * 8));
    const stone = [0x6d625a, 0x8a7458, 0x66645f, 0x85695a, 0x24282c, 0x80796a][st];
    s.box('matte', stone, w + 0.3, base, d + 0.3, cx, base / 2, cz);
    s.box('matte', 0x57534d, w + 0.8, 0.35, d + 0.8, cx, base, cz);
    s.box('matte', 0x59554e, w + 0.7, 0.45, d + 0.7, cx, h, cz);
    s.box('matte', 0x34332f, w - 0.4, 0.3, d - 0.4, cx, h + 0.1, cz);
    for (const [px, pz, pw, pd] of [[cx, cz - d / 2, w + 0.4, 0.3], [cx, cz + d / 2, w + 0.4, 0.3], [cx - w / 2, cz, 0.3, d], [cx + w / 2, cz, 0.3, d]])
      s.box('matte', 0x67625a, pw, 0.9, pd, px, h + 0.6, pz);
    for (let dir = 0; dir < 4; dir++) {
      const nx = [0, 1, 0, -1][dir], nz = [1, 0, -1, 0][dir];
      const len = dir % 2 ? d : w, off = (dir % 2 ? w : d) / 2 + 0.16;
      const at = (t: number, o: number): [number, number] => [cx + nx * (off + o) + nz * t, cz + nz * (off + o) - nx * t];
      const rot: [number, number, number] = [0, (dir * Math.PI) / 2, 0];
      // davanti a una vetrina o a una scala la decorazione casuale finisce in un blocco a perdere: la città resta identica
      const site = shops ? siteAt(cx, cz, w, d, dir) : null;
      const real = this.s, clear = (t: number, m: number) => { this.s = site && Math.abs(t - site.t) < m ? WASTE : real; return this.s; };
      if (site?.shop) this.front(site.shop, at, site.t, dir, rot);
      if (site?.view) { ladder = true; this.ladder(site.view, at, site.t, dir, rot, h); }
      const bays = Math.max(1, Math.floor(len / 4.6));
      for (let b = 0; b < bays; b++) {
        const t = (b + 0.5 - bays / 2) * (len / bays);
        const [x, z] = at(t, 0);
        const s = clear(t, 5.4);
        const k = r();
        const ww = len / bays - 1.1;
        if (k < 0.42) {
          if (s === real) this.panes.push({ x, y: 1.75, z, w: ww, h: 2.5, yaw: rot[1], shop: false });
          // vetrina illuminata dall'interno
          if (r() < 0.55) s.box('glow', [0xffc98a, 0xffe2b8, 0xa8d8ff][Math.floor(r() * 3)], ww - 0.5, 0.35, 0.06, ...((p: [number, number]) => [p[0], 2.72, p[1]] as [number, number, number])(at(t, 0.04)), rot, 0.55);
          s.box('matte', 0x2d2a27, ww + 0.2, 0.5, 0.2, x, 0.4, z, rot);
          s.box('matte', 0x2d2a27, 0.1, 2.5, 0.2, x, 1.75, z, rot);
        } else if (k < 0.75) {
          s.box('metal', [0x565b5e, 0x5e4a3a, 0x3f5148][Math.floor(r() * 3)], ww, 2.9, 0.12, x, 1.6, z, rot);
          for (let q = 0; q < 6; q++) s.box('matte', 0x2b2d2e, ww, 0.05, 0.16, x, 0.6 + q * 0.45, z, rot);
        } else {
          s.box('matte', 0x3a2a1e, 1.3, 2.5, 0.16, x, 1.4, z, rot);
          s.box('matte', 0x8c8478, 1.7, 0.2, 0.3, x, 2.75, z, rot);
        }
        if (shops && k < 0.42) {
          const [ax, az] = at(t, 0.6);
          const c = [0x7c2b22, 0x2b5141, 0x8a7a55, 0x34465c][Math.floor(r() * 4)];
          s.box('cloth', c, ww + 0.4, 0.07, 1.4, ax, 3.05, az, [0.32, rot[1], 0]);
        }
      }
      this.s = real;
      if (r() < 0.2) { const [x, z] = at((r() - 0.5) * len * 0.5, 0.1), k = Math.floor(r() * T.WALLS.length); if (!site) this.sign(k, x, 0.7, z, 5, 1.25, dir, this.tags, T.WALLS.length); }
      // pluviale: spezza le facciate e sporca lo spigolo
      { const [x, z] = at(len / 2 - 0.5, 0); s.cyl('metal', 0x4c4640, 0.07, 0.07, h - 0.4, x, h / 2, z, undefined, 6); }
      if (shops && r() < 0.62) {
        const [x, z] = at((r() - 0.5) * len * 0.3, 0.12);
        const sw = Math.min(7, len * 0.55), k = Math.floor(r() * T.SIGNS.length);
        if (!site) this.sign(k, x, 3.28, z, sw, 0.85, dir);
      }
      // balconi e climatizzatori
      if (st !== 4)
        for (let f = 0; f < floors; f++)
          for (let b = 0; b < Math.round(len / 3); b++) {
            const q = r();
            const t = (b + 0.5 - Math.round(len / 3) / 2) * (len / Math.round(len / 3));
            const y = base + f * 3.2, s = clear(t, site?.view ? 3 : 0);
            if (q < 0.07) {
              const [x, z] = at(t, 0.35);
              s.box('matte', 0x6c665c, 2.4, 0.14, 1, x, y + 0.25, z, rot);
              const [x2, z2] = at(t, 0.8);
              s.box('metal', 0x1d1f20, 2.4, 0.05, 0.05, x2, y + 1.2, z2, rot);
              for (let e = -5; e <= 5; e++) {
                const [x3, z3] = at(t + e * 0.23, 0.8);
                s.box('metal', 0x1d1f20, 0.03, 0.95, 0.03, x3, y + 0.75, z3, rot);
              }
            } else if (q < 0.12) {
              const [x, z] = at(t + 1.1, 0.05);
              s.box('matte', 0xa5a49d, 0.8, 0.55, 0.45, x, y + 0.5, z, rot);
            }
          }
    }
    // tetto
    const top = h + 0.25;
    if (ladder)
      for (const [px, pz, pw, pd] of [[cx, cz - d / 2, w + 0.4, 0.4], [cx, cz + d / 2, w + 0.4, 0.4], [cx - w / 2, cz, 0.4, d], [cx + w / 2, cz, 0.4, d]]) this.solid(px, pz, pw, pd, h + 1.05, h);
    const n = 2 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) {
      const x = cx + (r() - 0.5) * (w - 5), z = cz + (r() - 0.5) * (d - 5);
      const k = r();
      // sui tetti visitabili resta libero lo spazio per passeggiare
      const s = ladder ? WASTE : this.s;
      if (k < 0.4) {
        s.box('metal', 0x77797a, 2.2, 1.2, 1.6, x, top + 0.6, z);
        s.cyl('matte', 0x2a2a2a, 0.5, 0.5, 0.1, x, top + 1.24, z);
      } else if (k < 0.62) {
        for (const [a, b] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) s.box('matte', 0x3a3029, 0.16, 2.2, 0.16, x + a, top + 1.1, z + b);
        s.cyl('matte', 0x5b4433, 1.35, 1.35, 2.3, x, top + 3.2, z);
        s.cyl('matte', 0x3e3027, 0.1, 1.5, 0.8, x, top + 4.75, z);
      } else if (k < 0.82) {
        s.box('matte', 0x6f6a61, 3, 2.6, 3.4, x, top + 1.3, z);
        s.box('matte', 0x2c2723, 0.1, 2, 1, x + 1.52, top + 1, z);
      } else {
        s.cyl('metal', 0x44484a, 0.05, 0.08, 6, x, top + 3, z, undefined, 6);
        for (let q = 0; q < 4; q++) s.box('metal', 0x44484a, 1.8 - q * 0.35, 0.04, 0.04, x, top + 3.6 + q * 0.6, z);
      }
    }
    return h;
  }
  /** Vetrina moderna con pensilina, filo di luce e porta automatica. */
  private front(q: { id: Door['id']; sign: string; fg: string; bg: string }, at: (t: number, o: number) => [number, number], t: number, dir: number, rot: [number, number, number]) {
    const { s } = this, lit = new THREE.Color(q.fg).getHex();
    const box = (m: Parameters<Sculpt['box']>[0], c: number, w: number, h: number, d: number, l: number, y: number, o: number, gain = 1) => { const [x, z] = at(t + l, o); s.box(m, c, w, h, d, x, y, z, rot, gain); };
    box('matte', 0x15171a, 7, 4.1, 0.24, 0, 2.05, 0.02);
    for (const l of [-2.2, 2.2]) {
      const [gx, gz] = at(t + l, 0.31);
      this.panes.push({ x: gx, y: 1.62, z: gz, w: 2.4, h: 2.3, yaw: rot[1], shop: true });
      box('metal', 0x24272a, 2.5, 2.5, 0.05, l, 1.65, 0.13);
      box('glow', 0xffe9cc, 2.3, 2.2, 0.03, l, 1.62, 0.16, 0.5);
      box('glow', lit, 2.3, 0.06, 0.04, l, 2.68, 0.17, 1.8);
      box('metal', 0x24272a, 0.05, 2.2, 0.06, l, 1.62, 0.2);
      box('metal', 0x2c2f33, 2.5, 0.35, 0.3, l, 0.34, 0.2);
      // merce in controluce
      for (let i = -2; i <= 2; i++) { const q = 0.4 + ((i * 7 + 21) % 5) * 0.14; box('matte', [0x3a2a30, 0x26343c, 0x40382a][(i + 6) % 3], 0.26, q, 0.12, l + i * 0.42, 0.51 + q / 2, 0.22); }
    }
    box('metal', 0x34383c, 1.7, 2.9, 0.2, 0, 1.55, 0.1);
    box('glow', 0xffe2bd, 1.3, 2.5, 0.05, 0, 1.4, 0.2, 0.55);
    box('metal', 0x24272a, 0.05, 2.5, 0.08, 0, 1.4, 0.23);
    for (const l of [-0.74, 0.74]) box('glow', lit, 0.05, 2.7, 0.06, l, 1.5, 0.24, 2.2);
    box('matte', 0x1c1e21, 7.2, 0.26, 1.5, 0, 3.25, 0.8);
    box('glow', lit, 7.2, 0.05, 0.05, 0, 3.14, 1.54, 2.4);
    const [bx, bz] = at(t, 0.62), yaw = rot[1];
    this.board([q.sign], q.fg, q.bg, bx, 3.95, bz, 5.6, 1, yaw, 1.3);
    const [px, pz] = at(t, 1.35);
    this.doors.push({ id: q.id, p: v3(px, 0.16, pz), out: outward(dir), yaw });
    this.mrect(q.fg, px, pz, 5, 5);
  }
  /** Scala antincendio fino al tetto panoramico, con cannocchiale in cima. */
  private ladder(q: { id: string; name: string }, at: (t: number, o: number) => [number, number], t: number, dir: number, rot: [number, number, number], h: number) {
    const { s } = this;
    for (const l of [-0.32, 0.32]) { const [x, z] = at(t + l, 0.22); s.box('metal', 0xc9822a, 0.06, h + 1.3, 0.06, x, (h + 1.3) / 2 + 0.2, z, rot); }
    for (let y = 0.5; y < h + 1.2; y += 0.38) { const [x, z] = at(t, 0.22); s.box('metal', 0x8d6424, 0.62, 0.04, 0.05, x, y, z, rot); }
    { const [x, z] = at(t, 0.1); s.box('glow', 0xffc23c, 0.5, 0.5, 0.05, x, 2.9, z, [0, rot[1], Math.PI / 4], 1.3); }
    const top = h + 0.25, [bx, bz] = at(t, 0.62), [rx, rz] = at(t, -1.7), [sx, sz] = at(t + 2.2, -1.1), o = outward(dir);
    s.cyl('metal', 0x2f5a6b, 0.07, 0.13, 1.25, sx, top + 0.62, sz);
    s.cyl('metal', 0x3d7488, 0.1, 0.14, 0.62, sx, top + 1.36, sz, [Math.PI / 2 - 0.12, rot[1], 0]);
    for (const l of [-3, 5]) { const [x, z] = at(t + l, -1.4); s.box('matte', 0x5b4026, 1.8, 0.1, 0.5, x, top + 0.45, z, rot); s.box('metal', 0x24272a, 1.5, 0.4, 0.08, x, top + 0.22, z, rot); }
    this.ladders.push({ id: q.id, name: q.name, base: v3(bx, 0.16, bz), roof: v3(rx, top, rz), scope: v3(sx, top, sz), out: o, yaw: rot[1], top });
  }
  lamp(x: number, z: number, dx: number, dz: number) {
    const l = 1.7, d = this.prop('lampione', 'lampione', x, 0, z, Math.atan2(dx, dz), this.col.add(x, z, 0.3, 0.3, 0, 6.4), (s) => {
      s.cyl('metal', 0x23282a, 0.07, 0.12, 6.4, 0, 3.3, 0, undefined, 8);
      s.cyl('metal', 0x23282a, 0.2, 0.24, 0.7, 0, 0.4, 0, undefined, 8);
      s.box('metal', 0x23282a, 0.09, 0.09, l, 0, 6.45, l / 2);
      s.box('metal', 0x2c3133, 0.36, 0.14, 0.8, 0, 6.42, l);
      s.box('lamp', 0xffb765, 0.28, 0.05, 0.66, 0, 6.33, l);
    });
    d.lamp = this.lamps.length;
    this.lamps.push(v3(x + dx * l, 6.1, z + dz * l));
  }
  palm(x: number, z: number, h: number) {
    const { s, r } = this;
    const lean = (r() - 0.5) * 0.14;
    s.cyl('matte', 0x5e4a34, 0.15, 0.26, h, x + (lean * h) / 2, h / 2, z, [0, 0, -lean], 8);
    const tx = x + lean * h;
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * 6.283 + r() * 0.3;
      const g = new THREE.PlaneGeometry(0.7, 3.2, 2, 6);
      const p = g.attributes.position;
      for (let k = 0; k < p.count; k++) {
        const t = (p.getY(k) + 1.6) / 3.2, xx = p.getX(k) * (1 - t * 0.85) * (t < 0.1 ? 0.5 : 1);
        p.setXYZ(k, xx, Math.sin(t * 2.3) * 0.75 - t * t * 1.1 - Math.abs(xx) * 0.5, t * 2.9);
      }
      g.computeVertexNormals();
      const back = g.clone();
      back.index!.array.reverse();
      back.computeVertexNormals();
      s.add('matte', g, 0x3d5a2c, { p: [tx, h, z], r: [0, a, 0] });
      s.add('matte', back, 0x2c4422, { p: [tx, h, z], r: [0, a, 0] });
    }
    this.col.add(x, z, 0.5, 0.5, 0, h);
  }
  jersey(x: number, z: number, rot: boolean, len = 3) {
    this.prop('barriera', `barriera${len}`, x, 0, z, rot ? Math.PI / 2 : 0, this.solid(x, z, rot ? 0.65 : len, rot ? len : 0.65, 1.1), (s) => {
      s.box('matte', 0x8b8a84, len, 0.35, 0.65, 0, 0.18, 0);
      s.box('matte', 0x97958e, len, 0.8, 0.32, 0, 0.72, 0);
      s.box('matte', 0xa0432d, len * 0.96, 0.16, 0.34, 0, 0.9, 0);
    });
  }
  sandbags(x: number, z: number, rot: boolean, len = 4) {
    const { r } = this;
    // fioriera di cemento: stessa copertura di un muretto, ma da città
    this.prop('fioriera', `fioriera${len}`, x, 0, z, rot ? Math.PI / 2 : 0, this.solid(x, z, rot ? 0.65 : len, rot ? len : 0.65, 1.15), (s) => {
      s.box('matte', 0x6f7174, len, 0.72, 0.62, 0, 0.36, 0);
      s.box('matte', 0x2b2118, len - 0.14, 0.06, 0.48, 0, 0.73, 0);
      s.box('glow', 0xffb45a, len - 0.3, 0.025, 0.64, 0, 0.12, 0, undefined, 0.7);
      for (let i = 0; i < len / 0.42; i++) s.sph('matte', i % 3 ? 0x3e5e2e : 0x557538, 0.24 + ((i * 5) % 8) * 0.01, (i + 0.5) * 0.42 - len / 2, 0.92, 0, [1, 0.9, 1], 7);
    });
    // la sequenza casuale della città non deve cambiare
    for (let i = 0; i < len / 0.42; i++) { r(); r(); }
  }
  crate(x: number, z: number, k = 1.3, y = 0) {
    this.prop('cassa', 'cassa', x, y, z, 0, this.solid(x, z, k, k, y + k, y), (s) => {
      s.box('matte', 0x6a5638, 1, 1, 1, 0, 0.5, 0);
      for (const o of [-1, 1])
        for (const q of [-1, 1]) {
          s.box('matte', 0x4a3c27, 1.05, 0.1, 0.1, 0, 0.5 + o * 0.476, q * 0.5);
          s.box('matte', 0x4a3c27, 0.1, 0.1, 1.05, q * 0.5, 0.5 + o * 0.476, 0);
          s.box('matte', 0x4a3c27, 0.1, 1, 0.1, o * 0.5, 0.5, q * 0.5);
        }
    }, k);
  }
  /** Cassonetti e muretti sul bordo dei marciapiedi, lontano da porte, scale e luoghi delle attività. Sorteggio a parte: il resto della città non si sposta. */
  streetStuff() {
    const q = rng(77027), avoid = [...this.doors.map((d) => d.p), ...this.ladders.map((l) => l.base)], spots = Object.values(SPOTS);
    for (const bx of BC)
      for (const bz of BC) {
        if ((bx === -87 && bz === -87) || (bx === 87 && bz === -87) || (bx === 29 && bz === 87)) continue;
        for (let sd = 0; sd < 4; sd++)
          for (const half of [-1, 1]) {
            const k = q(), t = half * (3 + q() * 9), wall = k < 0.4, len = wall ? 3.2 : 1.9, o = wall ? 21.4 : 21;
            if (k > 0.72) continue;
            const vert = sd % 2 === 0, sg = sd < 2 ? 1 : -1, x = bx + (vert ? sg * o : t), z = bz + (vert ? t : sg * o);
            const w = (vert ? (wall ? 0.4 : 1.1) : len) / 2, d = (vert ? len : wall ? 0.4 : 1.1) / 2;
            if (avoid.some((p) => Math.hypot(p.x - x, p.z - z) < 6) || spots.some((p) => Math.hypot(p.x - x, p.z - z) < 8)) continue;
            if (this.col.boxes.some((b) => b.x0 < x + w + 0.9 && b.x1 > x - w - 0.9 && b.z0 < z + d + 0.9 && b.z1 > z - d - 0.9)) continue;
            const yaw = vert ? Math.PI / 2 : 0;
            if (wall)
              this.prop('muretto', 'muretto', x, 0.15, z, yaw, this.solid(x, z, w * 2, d * 2, 0.95, 0), (s) => {
                s.box('matte', 0x8f4c35, len, 0.66, 0.34, 0, 0.33, 0);
                for (const y of [0.17, 0.34, 0.51]) s.box('matte', 0x6d3a29, len + 0.01, 0.02, 0.35, 0, y, 0);
                s.box('matte', 0xa8a297, len + 0.08, 0.1, 0.44, 0, 0.71, 0);
              });
            else
              this.prop('cassonetto', k < 0.56 ? 'cassonettoV' : 'cassonettoG', x, 0.15, z, yaw, this.solid(x, z, w * 2, d * 2, 1.5, 0), (s) => {
                const c = k < 0.56 ? 0x2c5140 : 0x8f6a20;
                s.rbox('gloss', c, 1.86, 1, 1, 0, 0.68, 0, 0.07);
                s.rbox('gloss', 0x24282b, 1.9, 0.14, 1.06, 0, 1.24, 0, 0.05);
                s.box('metal', 0x5b6063, 1.98, 0.07, 0.07, 0, 0.98, 0.52);
                for (const a of [-0.75, 0.75]) for (const b of [-0.36, 0.36]) s.cyl('matte', 0x101112, 0.1, 0.1, 0.09, a, 0.1, b, [0, 0, Math.PI / 2], 8);
                s.box('matte', 0xd8d4c8, 0.4, 0.4, 0.02, 0, 0.72, 0.505);
              });
          }
      }
  }
  container(x: number, z: number, rot: boolean, c: number, y = 0) {
    const s = this.s, L = 6.2, W = 2.5, H = 2.6;
    s.box('matte', c, rot ? W : L, H, rot ? L : W, x, y + H / 2, z);
    for (let i = 0; i < 16; i++) {
      const t = (i / 15 - 0.5) * (L - 0.3);
      s.box('matte', c, rot ? W + 0.12 : 0.18, H - 0.3, rot ? 0.18 : W + 0.12, x + (rot ? 0 : t), y + H / 2, z + (rot ? t : 0));
    }
    this.solid(x, z, rot ? W : L, rot ? L : W, y + H, y);
  }
  /** Posto auto, saltato se cade su un luogo di attività o su un'altra copertura. */
  car(x: number, z: number, yaw: number) {
    const { r } = this, k = r(), kind: CarKind = k < 0.4 ? 'berlina' : k < 0.56 ? 'suv' : k < 0.72 ? 'furgone' : k < 0.84 ? 'taxi' : k < 0.95 ? 'sportiva' : 'blindata';
    const p = { kind, color: paintFor(kind, r()), x, z, yaw };
    if (Object.values(SPOTS).some((q) => Math.hypot(q.x - x, q.z - z) < 8)) return;
    const al = Math.abs(Math.sin(yaw)) > 0.7, L = CARS[kind].L / 2 + 0.3;
    if (this.col.boxes.some((b) => b.x0 < x + (al ? L : 1) && b.x1 > x - (al ? L : 1) && b.z0 < z + (al ? 1 : L) && b.z1 > z - (al ? 1 : L))) return;
    this.parks.push(p);
  }
  /** Cartello con scritta propria su due pali. */
  board(lines: string[], fg: string, bg: string, x: number, y: number, z: number, w: number, h: number, yaw: number, lit = 0.8) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.textTexture(lines, fg, bg, 1024, Math.round((1024 * h) / w)), color: new THREE.Color().setScalar(lit) }));
    m.position.set(x, y, z);
    m.rotation.y = yaw;
    this.g.add(m);
    this.s.box('metal', 0x2a2d30, w + 0.3, h + 0.3, 0.2, x - Math.sin(yaw) * 0.13, y, z - Math.cos(yaw) * 0.13, [0, yaw, 0]);
  }
  /** Cavo teso tra due punti, con la sua pancia. */
  cable(a: V3, b: V3, sag: number) {
    const n = 7, at = (t: number) => a.clone().lerp(b, t).setY(a.y + (b.y - a.y) * t - Math.sin(t * Math.PI) * sag);
    for (let i = 0; i < n; i++) {
      const p = at(i / n), q = at((i + 1) / n), l = p.distanceTo(q), m = p.clone().lerp(q, 0.5), d = q.clone().sub(p);
      this.s.box('matte', 0x0c0d0e, 0.035, 0.035, l, m.x, m.y, m.z, [-Math.asin(d.y / l), Math.atan2(d.x, d.z), 0]);
    }
  }
  /** Piano orizzontale; `hole` è un foro tondo in coordinate del mondo. */
  plane(mat: THREE.Material, w: number, d: number, x: number, y: number, z: number, rep: number, hole?: { x: number; z: number; r: number }) {
    let g: THREE.BufferGeometry;
    if (hole) {
      const q = new THREE.Shape([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => new THREE.Vector2((a * w) / 2, (b * d) / 2)));
      q.holes.push(new THREE.Path().absarc(hole.x - x, z - hole.z, hole.r, 0, Math.PI * 2, true));
      g = new THREE.ShapeGeometry(q, 24);
    } else g = new THREE.PlaneGeometry(w, d);
    g.rotateX(-Math.PI / 2);
    const uv = g.attributes.uv, p = g.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) + x) / rep, (p.getZ(i) + z) / rep);
    const m = new THREE.Mesh(g, mat);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    this.g.add(m);
    return m;
  }
  finish(kind: 'citta' | 'piscina', bx: number, bz: number, o: Pick<GameMap, 'ground' | 'inWater' | 'place' | 'waters' | 'road' | 'signals' | 'fountain'>, navBlock?: (x: number, z: number) => boolean): GameMap {
    const facadeMats = T.facades().map((f, i) => {
      const m = new THREE.MeshStandardMaterial({ map: f.map, emissiveMap: f.glow, emissive: 0xffffff, emissiveIntensity: 0.5, roughnessMap: f.surf, metalnessMap: f.surf, roughness: 1, metalness: 1, normalMap: this.fine ? f.normal : null });
      const W = this.walls[i];
      if (W.p.length) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(W.p, 3));
        g.setAttribute('normal', new THREE.Float32BufferAttribute(W.n, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(W.u, 2));
        const mesh = new THREE.Mesh(g, m);
        mesh.castShadow = mesh.receiveShadow = true;
        this.g.add(mesh);
      }
      return m;
    });
    const signMat = new THREE.MeshBasicMaterial({ map: T.signAtlas() });
    if (this.signs.p.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(this.signs.p, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(this.signs.u, 2));
      this.g.add(new THREE.Mesh(g, signMat));
    }
    const flat = (q: Quads, map: THREE.Texture, lit: boolean) => {
      if (!q.p.length) return null;
      const g = new THREE.BufferGeometry(), pos = new THREE.Float32BufferAttribute(q.p, 3);
      g.setAttribute('position', pos);
      g.setAttribute('uv', new THREE.Float32BufferAttribute(q.u, 2));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map, roughness: 0.8, transparent: !lit, depthWrite: lit, polygonOffset: true, polygonOffsetFactor: -2 }));
      m.receiveShadow = true;
      this.g.add(m);
      return pos;
    };
    const plates = flat(this.plates, T.plates([...NS, ...EW]), true);
    flat(this.tags, T.graffiti(), false);
    const poolMat = new THREE.MeshBasicMaterial({ map: T.softDisc(), color: 0xff9a45, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false });
    const disc = new THREE.InstancedMesh(new THREE.PlaneGeometry(13, 13).rotateX(-Math.PI / 2), poolMat, Math.max(1, this.lamps.length));
    this.lamps.forEach((l, i) => disc.setMatrixAt(i, new THREE.Matrix4().makeTranslation(l.x, 0.19, l.z)));
    disc.count = this.lamps.length;
    disc.frustumCulled = false;
    this.g.add(disc);
    const props = new Props(this.g, this.defs, this.panes, this.models, this.col, this.lamps, disc, plates);
    this.g.add(instantiate(tile(this.s.bake(), 58)));
    const nav = new Nav(this.half);
    const rebake = () => nav.bake(this.col, navBlock, bx, bz);
    rebake();
    return { kind, group: this.g, col: this.col, nav, bx, bz, lamps: this.lamps, facadeMats, signMat, poolMat, parks: this.parks, doors: this.doors, ladders: this.ladders, mini: this.mini, miniScale: this.ms, rebake, props, ...o };
  }
}

function waterMat(color: number, rep: number, opacity = 1) {
  const n = T.waterNormal().clone();
  n.userData = {};
  n.repeat.set(rep, rep);
  return new THREE.MeshStandardMaterial({ color, roughness: 0.12, metalness: 0.25, normalMap: n, normalScale: new THREE.Vector2(rep > 20 ? 0.22 : 0.5, rep > 20 ? 0.22 : 0.5), transparent: opacity < 1, opacity });
}

export function buildCity(): GameMap {
  const b = new Builder(2027, 130);
  const { s, r } = b;
  b.mx.fillStyle = '#4c5158';
  b.mx.fillRect(0, 0, 9999, 9999);
  const as = T.asphalt(), pv = T.paving(), fine = b.fine;
  const asphalt = new THREE.MeshStandardMaterial({ map: as.map, roughnessMap: T.wetness(), roughness: 0.92, metalness: 0.03, normalMap: fine ? as.normal : null, normalScale: new THREE.Vector2(0.8, 0.8) });
  const paving = new THREE.MeshStandardMaterial({ map: pv.map, roughness: 0.88, normalMap: fine ? pv.normal : null });
  const concrete = new THREE.MeshStandardMaterial({ map: T.concrete(), roughness: 0.92 });
  // sotto la fontana strada, selciato e zoccolo della città sono forati: lì c'è la vasca
  const pit = { x: PIAZZA.x, z: PIAZZA.z, r: BASIN.r + 0.2 };
  b.plane(asphalt, 260, 260, 0, 0, 0, 16, pit);
  {
    const e = 131, x0 = pit.x - pit.r, x1 = pit.x + pit.r, z0 = pit.z - pit.r, z1 = pit.z + pit.r;
    for (const [a, c, f, h] of [[-e, e, -e, z0], [-e, e, z1, e], [-e, x0, z0, z1], [x1, e, z0, z1]]) s.box('matte', 0x5b5851, c - a, 6, h - f, (a + c) / 2, -3.06, (f + h) / 2);
  }
  for (const q of [-129.5, 129.5]) {
    s.box('matte', 0x7b776d, 260, 1, 0.6, 0, 0.5, q);
    s.box('matte', 0x7b776d, 0.6, 1, 260, q, 0.5, 0);
  }

  // isolati e segnaletica
  for (const x of BC)
    for (const z of BC) {
      b.plane(paving, 44, 44, x, 0.15, z, 5, x === pit.x && z === pit.z ? pit : undefined);
      for (const q of [-22, 22]) {
        s.box('matte', 0x8d8a82, 44.3, 0.16, 0.3, x, 0.075, z + q);
        s.box('matte', 0x8d8a82, 0.3, 0.16, 44.3, x + q, 0.075, z);
      }
      b.mrect('#363a40', x, z, 44, 44);
    }
  const paint = 0xaaa89c;
  for (const c of RC) {
    for (let t = -124; t < 124; t += 6) {
      if (RC.some((q) => Math.abs(q - t - 1.5) < 11)) continue;
      s.box('matte', 0xb5953a, 0.16, 0.012, 3, c, 0.012, t + 1.5);
      s.box('matte', 0xb5953a, 3, 0.012, 0.16, t + 1.5, 0.012, c);
    }
    for (const q of RC)
      for (const sg of [-1, 1])
        for (let i = -5; i <= 5; i++) {
          if (Math.abs(q + sg * 9) > 126) continue;
          s.box('matte', paint, 0.55, 0.012, 2.6, c + i * 1.15, 0.012, q + sg * 9);
          s.box('matte', paint, 2.6, 0.012, 0.55, q + sg * 9, 0.012, c + i * 1.15);
        }
    // linee di bordo, linee d'arresto, tombini
    for (const q of BC) {
      for (const sd of [-4.35, 4.35]) {
        s.box('matte', 0x8f8d84, 0.12, 0.012, 34, c + sd, 0.012, q);
        s.box('matte', 0x8f8d84, 34, 0.012, 0.12, q, 0.012, c + sd);
      }
      for (const sd of [-1, 1]) {
        s.box('matte', paint, 3.6, 0.012, 0.4, c - sd * 2.5, 0.012, q + sd * 17.6);
        s.box('matte', paint, 0.4, 0.012, 3.6, q + sd * 17.6, 0.012, c + sd * 2.5);
        s.cyl('metal', 0x2a2b2c, 0.42, 0.42, 0.02, c + sd * 1.4, 0.008, q + r() * 24 - 12, undefined, 14);
        s.box('metal', 0x1d1e1f, 0.4, 0.02, 0.9, c + sd * 6.7, 0.01, q + r() * 24 - 12);
      }
    }
  }
  // semafori e targhe con i nomi delle vie
  const bulbs: [number, number, number, number][][] = [[], []], poles: PropDef[][] = [[], []];
  RC.forEach((c, i) => RC.forEach((q, j) => {
    for (const [sx, sz, vert, dir] of [[-1, -1, 1, 2], [1, 1, 1, 0], [1, -1, 0, 1], [-1, 1, 0, 3]] as const) {
      const x = c + sx * 7.8, z = q + sz * 7.8;
      if (Math.abs(x) > 123 || Math.abs(z) > 123) continue;
      const nx = [0, 1, 0, -1][dir], nz = [1, 0, -1, 0][dir];
      const pole = b.prop('semaforo', dir === 0 ? 'semaforoT' : 'semaforo', x, 0, z, (dir * Math.PI) / 2, b.col.add(x, z, 0.22, 0.22, 0, 4), (s) => {
        s.cyl('metal', 0x24292b, 0.06, 0.08, 3.9, 0, 2, 0, undefined, 7);
        s.rbox('matte', 0x111416, 0.34, 1, 0.3, 0, 3.5, 0.12, 0.06);
        for (let k = 0; k < 3; k++) s.box('matte', 0x111416, 0.26, 0.03, 0.16, 0, 3.95 - k * 0.3, 0.34);
        if (dir !== 0) return;
        s.box('metal', 0x8b8d8e, 0.03, 0.36, 1.7, 0, 2.85, 0.9);
        s.box('metal', 0x8b8d8e, 1.7, 0.36, 0.03, 0.9, 2.45, 0);
      });
      poles[vert ? 0 : 1].push(pole);
      for (let k = 0; k < 3; k++) bulbs[vert ? 0 : 1].push([x + nx * 0.28, 3.8 - k * 0.3, z + nz * 0.28, dir]);
      if (dir === 0) {
        const p0 = b.plates.p.length;
        for (const e of [1, 3]) b.sign(i, x + (e === 1 ? 0.03 : -0.03), 2.68, z + 0.9, 1.66, 0.34, e, b.plates, 10);
        for (const e of [0, 2]) b.sign(5 + j, x + 0.9, 2.28, z + (e ? -0.03 : 0.03), 1.66, 0.34, e, b.plates, 10);
        pole.plate = [p0, b.plates.p.length];
      }
    }
  }));
  const signals = bulbs.map((list, h) => [0, 1, 2].map((k) => {
    const m = new THREE.MeshBasicMaterial({ color: 0x111111 }), pick = list.filter((_, n) => n % 3 === k);
    const im = new THREE.InstancedMesh(new THREE.CircleGeometry(0.1, 12), m, pick.length);
    pick.forEach(([x, y, z, d], n) => im.setMatrixAt(n, new THREE.Matrix4().makeRotationY((d * Math.PI) / 2).setPosition(x, y, z)));
    poles[h].forEach((p, n) => (p.bulbs ??= []).push([im, n]));
    im.frustumCulled = false;
    b.g.add(im);
    return m;
  }));

  // edifici
  BC.forEach((x, i) =>
    BC.forEach((z, j) => {
      if (ZONE[`${i},${j}`]) return;
      const k = r();
      if (k < 0.2) b.building(x, z, 33, 33, 7 + Math.floor(r() * 3), 4);
      else if (k < 0.45) {
        b.building(x - 10.5, z, 15, 36, 3 + Math.floor(r() * 5), Math.floor(r() * 4));
        b.building(x + 9.5, z - 10, 17, 16, 3 + Math.floor(r() * 5), Math.floor(r() * 6));
        b.building(x + 9.5, z + 10, 17, 16, 2 + Math.floor(r() * 4), Math.floor(r() * 4));
      } else
        for (const a of [-10, 10])
          for (const c of [-10, 10]) b.building(x + a, z + c, 15 + r() * 1.6, 15 + r() * 1.6, 2 + Math.floor(r() * 7), Math.floor(r() * 6));
    }),
  );

  // lampioni
  for (const c of RC)
    for (const z of BC)
      for (const o of [-14.5, 14.5]) {
        const sd = o > 0 ? 1 : -1;
        if (Math.abs(c + sd * 7.7) < 123) b.lamp(c + sd * 7.7, z + o, -sd, 0);
        if (Math.abs(c - sd * 7.7) < 123 && Math.abs(o) > 0) b.lamp(z + o * 0.35, c - sd * 7.7, 0, sd);
      }

  // avamposti: coperture nella fascia di sosta, le corsie restano libere per guidare
  for (const [ox, oz] of [[0, 58], [58, 0], [58, -58], [-58, 0], [0, 0], [-58, 58]]) {
    b.sandbags(ox - 5.7, oz + 13, false, 2.4);
    b.jersey(ox + 5.7, oz + 14, false, 2.5);
    b.sandbags(ox + 13, oz + 5.7, true, 2.4);
    b.jersey(ox - 14, oz - 5.7, true, 2.5);
    b.crate(ox + 5.8, oz - 13, 1.25);
    b.crate(ox - 13, oz + 5.9, 1.2);
  }
  // l'Officina di Mara: tettoia, insegna, gomme e bidoni
  {
    const { x, z } = SPOTS.officina, ox = x - 4;
    s.box('metal', 0x57606a, 4.4, 0.18, 10, ox, 3.6, z, [0, 0, -0.06]);
    for (const q of [-4.6, 4.6]) { s.cyl('metal', 0x8a3a22, 0.1, 0.1, 3.5, ox + 1.9, 1.75, z + q); b.solid(ox + 1.9, z + q, 0.25, 0.25, 3.6); }
    b.board(['OFFICINA MARA'], '#ffd27a', '#1a2733', ox + 2.35, 4.2, z, 7.5, 1.1, Math.PI / 2, 1.25);
    for (let i = 0; i < 4; i++) s.add('matte', new THREE.TorusGeometry(0.27, 0.11, 8, 16), 0x121213, { p: [ox - 1.2, 0.28 + i * 0.21, z - 3.6], r: [Math.PI / 2, 0, 0] });
    b.solid(ox - 1.2, z - 3.6, 0.7, 0.7, 1.1);
    for (const q of [2.6, 3.4]) s.cyl('metal', q > 3 ? 0x8c2f22 : 0x2c5470, 0.29, 0.29, 0.88, ox - 1.2, 0.6, z + q);
    b.solid(ox - 1.2, z + 3, 0.6, 1.5, 1.05);
    s.box('metal', 0x7d1f18, 0.6, 1, 1.4, ox - 1.3, 0.66, z);
    for (const q of [-2.5, 2.5]) s.box('glow', 0xfff0cc, 0.12, 0.05, 1.2, ox, 3.46, z + q, undefined, 1.6);
  }
  // portali con le indicazioni, sopra le corsie
  for (const [x, z, yaw, l] of [[0, 29, 0, ['↑ PIAZZA LEONARDO', '← ROCCAFORTE']], [-29, 58, Math.PI / 2, ['↑ PORTO', '← VOLT MOTORS']], [58, -29, Math.PI, ['↑ OFFICINA MARA', '→ PIAZZA']], [29, -58, -Math.PI / 2, ['↑ ELIPORTO', '← FARO']]] as [number, number, number, string[]][]) {
    b.board(l, '#f3f1e6', '#1d5a3c', x, 6.4, z, 7, 1.9, yaw);
    for (const q of [-7.4, 7.4]) {
      const px = x + Math.cos(yaw) * q, pz = z - Math.sin(yaw) * q;
      s.cyl('metal', 0x5b6063, 0.13, 0.16, 7, px, 3.5, pz);
      b.solid(px, pz, 0.35, 0.35, 7);
    }
    s.box('metal', 0x5b6063, 15, 0.22, 0.22, x - Math.sin(yaw) * 0.35, 7, z - Math.cos(yaw) * 0.35, [0, yaw, 0]);
  }
  // cavi tra i palazzi
  for (let i = 0; i < 14; i++) {
    const c = RC[1 + (i % 3)], q = BC[Math.floor(i / 4)] + (r() - 0.5) * 22, y = 8 + r() * 3;
    b.cable(v3(c - 11.5, y, q), v3(c + 11.5, y + r() * 2 - 1, q + (r() - 0.5) * 8), 0.7 + r() * 0.6);
  }

  // auto parcheggiate
  for (const c of RC)
    for (const z of BC)
      for (const sd of [-1, 1]) {
        if (r() < 0.5) b.car(c + sd * 5.75, z + (r() - 0.5) * 24, sd > 0 ? Math.PI : 0);
        if (r() < 0.42) b.car(z + (r() - 0.5) * 24, c + sd * 5.75, (sd * Math.PI) / 2);
      }

  // arredo urbano
  for (const x of BC)
    for (const z of BC)
      for (let q = 0; q < 4; q++) {
        const px = x + (q % 2 ? 1 : -1) * 20.6, pz = z + (r() - 0.5) * 30;
        const k = r();
        if ([...b.doors.map((q) => q.p), ...b.ladders.map((q) => q.base)].some((q) => Math.hypot(q.x - px, q.z - pz) < 4.5)) continue;
        if (k < 0.35) {
          b.prop('cestino', 'cestino', px, 0.15, pz, 0, b.solid(px, pz, 0.6, 0.6, 1.1), (s) => {
            s.cyl('metal', 0x2f4a3b, 0.32, 0.28, 0.95, 0, 0.47, 0);
            s.cyl('metal', 0x1c2a22, 0.34, 0.34, 0.08, 0, 0.97, 0);
            for (const [ex, ez] of [[-0.25, 0.75], [0.2, 0.95], [0.1, 0.72]]) s.sph('gloss', 0x141517, 0.26, ex, 0.21, ez, [1, 0.85, 1], 8);
          });
          for (let e = 0; e < 6; e++) r();
        } else if (k < 0.55) {
          b.prop('idrante', 'idrante', px, 0.15, pz, 0, b.solid(px, pz, 0.4, 0.4, 0.95), (s) => {
            s.cyl('gloss', 0x9c2a1f, 0.15, 0.18, 0.7, 0, 0.35, 0);
            s.sph('gloss', 0x9c2a1f, 0.17, 0, 0.73, 0);
            for (const e of [-1, 1]) s.cyl('metal', 0x8d9092, 0.06, 0.06, 0.1, e * 0.19, 0.5, 0, [0, 0, Math.PI / 2], 8);
          });
        } else if (k < 0.75) {
          b.prop('panchina', 'panchina', px, 0.15, pz, q % 2 ? 0 : Math.PI, b.solid(px, pz, 0.55, 1.8, 0.9), (s) => {
            s.box('matte', 0x5b4026, 0.5, 0.08, 1.8, 0, 0.47, 0);
            s.box('matte', 0x5b4026, 0.07, 0.5, 1.8, -0.24, 0.8, 0);
            for (const e of [-0.7, 0.7]) s.box('metal', 0x222222, 0.45, 0.5, 0.07, 0, 0.23, e);
          });
        }
      }

  // Piazza Leonardo
  const pond = waterMat(0x2a93a5, 2, 0.6);
  let fountain: Fountain;
  {
    const { x, z } = PIAZZA, { r: R, rim, level, floor } = BASIN;
    b.mrect('#50535a', x, z, 40, 40);
    // vasca cava: parete esterna, bordo, interno piastrellato e pelo dell'acqua
    const turn = (...q: [number, number][]) => new THREE.LatheGeometry(q.map(([a, h]) => new THREE.Vector2(a, h)), 48);
    s.add('matte', turn([6.3, 0.1], [6, rim]), 0x8f897b, { p: [x, 0, z] });
    s.add('matte', turn([6, rim], [R, rim]), 0x8f897b, { p: [x, 0, z] });
    s.add('matte', turn([R, rim], [R, level - 0.04]), 0x8f897b, { p: [x, 0, z] });
    const tile = new THREE.MeshStandardMaterial({ map: T.tiles(), roughness: 0.3, emissive: 0x0d6f80, emissiveIntensity: 0.35 });
    const wall = turn([R, level], [R, floor]), uv = wall.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 12, uv.getY(i) * 0.6);
    const wm = new THREE.Mesh(wall, tile);
    wm.position.set(x, 0, z);
    b.g.add(wm);
    const bed = new THREE.CircleGeometry(R, 48).rotateX(-Math.PI / 2), bp = bed.attributes.position;
    for (let i = 0; i < bp.count; i++) bed.attributes.uv.setXY(i, bp.getX(i) / 2.9, bp.getZ(i) / 2.9);
    const bm = new THREE.Mesh(bed, tile);
    bm.position.set(x, floor, z);
    bm.receiveShadow = true;
    const top = new THREE.Mesh(new THREE.CircleGeometry(R, 48).rotateX(-Math.PI / 2), pond);
    top.position.set(x, level, z);
    b.g.add(bm, top);
    s.box('matte', 0x9a9484, 2.4, 3.55 - floor, 2.4, x, (3.55 + floor) / 2, z);
    s.box('matte', 0x84806f, 2.9, 0.35, 2.9, x, 3.6, z);
    // leone di bronzo, simbolo di Leonese
    s.cap('metal', 0x6b5227, 0.55, 1.5, x, 5.05, z, [Math.PI / 2, 0, 0]);
    s.sph('metal', 0x5c4520, 0.78, x, 5.75, z + 1.05, [1, 1, 0.7]);
    s.sph('metal', 0x7a5f30, 0.45, x, 5.8, z + 1.5);
    s.box('metal', 0x7a5f30, 0.34, 0.26, 0.4, x, 5.65, z + 1.9);
    for (const a of [-0.35, 0.35]) {
      s.cyl('metal', 0x6b5227, 0.16, 0.2, 1.3, x + a, 4.35, z + 0.8);
      s.cyl('metal', 0x6b5227, 0.2, 0.2, 1.3, x + a, 4.35, z - 0.8);
    }
    s.cyl('metal', 0x6b5227, 0.05, 0.07, 1.6, x, 5.6, z - 1.7, [-0.7, 0, 0]);
    fountain = { x, z, r: R, out: BASIN.out, rim, level, box: b.solid(x, z, 11.6, 11.6, 0.9) };
    b.solid(x, z, 2.6, 2.6, 6.4);
    for (const [a, c] of [[-14, -14], [14, -14], [-14, 14], [14, 14]]) {
      s.box('matte', 0x857f72, 4, 0.8, 4, x + a, 0.55, z + c);
      s.box('matte', 0x33431f, 3.6, 0.1, 3.6, x + a, 0.96, z + c);
      b.solid(x + a, z + c, 4, 4, 0.95);
      b.palm(x + a, z + c, 7.5);
    }
    b.sandbags(x - 12, z + 4, true);
    b.sandbags(x + 12, z - 4, true);
    b.jersey(x - 4, z + 13, false);
    b.jersey(x + 5, z - 13, false);
    for (const a of [-20, 20]) b.lamp(x + a * 0.5, z - 9, 0, 1), b.lamp(x + a * 0.5, z + 9, 0, -1);
  }

  // Parco delle Palme
  {
    const x = 87, z = 29;
    s.box('matte', 0x36432a, 38, 0.08, 38, x, 0.19, z);
    s.box('matte', 0x7d7462, 3.5, 0.1, 42, x, 0.21, z);
    s.box('matte', 0x7d7462, 42, 0.1, 3.5, x, 0.21, z);
    b.mrect('#2f4430', x, z, 38, 38);
    for (let i = 0; i < 16; i++) b.palm(x + (i % 4 - 1.5) * 9.4 + (r() - 0.5) * 3, z + (Math.floor(i / 4) - 1.5) * 9.4 + (r() - 0.5) * 3, 5.5 + r() * 4);
  }

  // Scalo merci e gru portuali
  {
    const x = 29, z = 87;
    b.mrect('#454037', x, z, 40, 40);
    const cc = [0x7a3322, 0x2c4a5c, 0x6b6a35, 0x4a5a3a, 0x8a5522];
    for (const [a, c, rot, n] of [[-14, -12, 0, 2], [-14, -8, 0, 1], [-3, -13, 1, 2], [6, -12, 1, 1], [14, -8, 1, 2], [-13, 4, 1, 1], [-4, 6, 0, 2], [6, 5, 0, 1], [14, 8, 1, 2], [-12, 14, 0, 2], [2, 15, 0, 1]])
      for (let k = 0; k < n; k++) b.container(x + a, z + c, !!rot, cc[Math.floor(r() * 5)], k * 2.62 + 0.15);
    for (const gx of [-60, 10, 80]) {
      const gz = 146;
      s.box('matte', 0x69655c, 50, 4, 28, gx, -2, 143);
      for (const [a, c] of [[-7, -6], [7, -6], [-7, 6], [7, 6]]) s.box('metal', 0xa34a22, 1.1, 26, 1.1, gx + a, 13, gz + c);
      s.box('metal', 0xa34a22, 16, 1.4, 14, gx, 26, gz);
      s.box('metal', 0xa34a22, 2.4, 2, 58, gx, 29, gz + 8);
      s.box('metal', 0x8f3f1d, 1, 14, 1, gx, 36, gz - 4);
      s.box('metal', 0x8f3f1d, 0.25, 0.25, 34, gx, 36.5, gz + 13, [0.42, 0, 0]);
      s.box('glow', 0xff3322, 0.5, 0.5, 0.5, gx, 43.4, gz - 4, undefined, 3);
    }
    // nave cargo
    s.box('matte', 0x5a2620, 90, 9, 16, -20, 1.5, 185);
    s.box('matte', 0x23262a, 91, 3, 16.6, -20, 6, 185);
    s.box('matte', 0xa9a79c, 12, 18, 13, -56, 15, 185);
    for (let i = 0; i < 10; i++) for (let k = 0; k < 2 + (i % 3); k++) s.box('matte', cc[(i + k) % 5], 6.2, 2.6, 13, -40 + i * 6.6, 8.8 + k * 2.7, 185);
  }

  // Eliporto
  {
    const { x, z } = HELIPAD;
    b.mrect('#5a5d60', x, z, 24, 24);
    b.plane(concrete, 40, 40, x, 0.18, z, 8);
    s.box('matte', 0x55575a, 20, 0.2, 20, x, 0.24, z);
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(19, 19).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: T.helipadTex(), roughness: 0.9 }));
    pad.position.set(x, 0.36, z);
    pad.receiveShadow = true;
    b.g.add(pad);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 6.283;
      s.sph('glow', 0x66ff99, 0.12, x + Math.cos(a) * 9.6, 0.42, z + Math.sin(a) * 9.6, undefined, 8, 2.5);
    }
    b.building(x + 14, z - 14, 11, 11, 1, 2, false);
    b.crate(x - 15, z - 14, 1.5);
    b.crate(x - 13, z - 15, 1.1);
    b.sandbags(x - 14, z + 13, false);
    b.sandbags(x + 14, z + 13, false);
  }

  // Roccaforte
  let gate: GameMap['gate'];
  {
    const { x, z } = FORT;
    const H = 6.5, wc = 0x66625a;
    b.plane(concrete, 42, 42, x, 0.17, z, 8);
    b.mrect('#57504a', x, z, 42, 42);
    const seg = (cx: number, cz: number, w: number, d: number) => {
      s.box('matte', wc, w, H, d, cx, H / 2, cz);
      s.box('matte', 0x504c46, w + 0.3, 0.6, d + 0.3, cx, 0.3, cz);
      const n = Math.floor(Math.max(w, d) / 1.8);
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5 - n / 2) * 1.8;
        s.box('matte', wc, w > d ? 0.9 : d === w ? 0.9 : 1.3, 0.9, w > d ? 1.3 : 0.9, cx + (w > d ? t : 0), H + 0.45, cz + (w > d ? 0 : t));
      }
      b.solid(cx, cz, w, d, H);
      b.mrect('#1c1e22', cx, cz, w, d);
    };
    seg(x, z - 20, 40, 1.3);
    seg(x, z + 20, 40, 1.3);
    seg(x - 20, z, 1.3, 40);
    seg(x + 20, z - 12, 1.3, 16);
    seg(x + 20, z + 12, 1.3, 16);
    for (const [a, c] of [[-20, -20], [20, -20], [-20, 20], [20, 20]]) {
      s.box('matte', 0x5d5952, 4.6, 11, 4.6, x + a, 5.5, z + c);
      s.box('matte', 0x4b4842, 5.4, 0.7, 5.4, x + a, 11, z + c);
      for (const [q, w] of [[-2.2, -2.2], [2.2, -2.2], [-2.2, 2.2], [2.2, 2.2]]) s.box('matte', 0x4b4842, 0.4, 2.6, 0.4, x + a + q, 12.6, z + c + w);
      s.cyl('matte', 0x3a2a26, 0.3, 4.2, 2, x + a, 14.8, z + c, [0, Math.PI / 4, 0], 4);
      s.box('glow', 0xffa64d, 0.3, 0.9, 4.7, x + a, 8, z + c, undefined, 0.9);
      s.box('glow', 0xffa64d, 4.7, 0.9, 0.3, x + a, 8, z + c, undefined, 0.9);
      b.solid(x + a, z + c, 4.6, 4.6, 14);
      b.mrect('#1c1e22', x + a, z + c, 5, 5);
    }
    // mastio
    const h = b.building(x - 11, z, 14, 20, 3, 2, false);
    s.box('matte', 0x4b4842, 7, 5, 7, x - 11, h + 2.5, z);
    s.cyl('metal', 0x2a2c2e, 0.1, 0.14, 9, x - 11, h + 9, z);
    for (const zz of [-6, 6]) {
      s.box('matte', 0x7c1c17, 0.12, 6.5, 2.2, x - 3.7, 7.5, z + zz);
      s.sph('matte', 0xd8a93c, 0.6, x - 3.62, 8.6, z + zz, [0.15, 1, 1]);
    }
    s.box('matte', 0x7a766d, 2.6, 0.5, 6, x - 2.6, 0.3, z);
    b.crate(x + 5, z - 9, 1.6);
    b.crate(x + 6.8, z - 9.4, 1.1);
    b.crate(x + 6, z + 10, 1.6);
    b.sandbags(x + 8, z - 3.8, true, 3);
    b.sandbags(x + 8, z + 4.2, true, 3);
    b.sandbags(x + 1, z + 9, false);
    b.jersey(x + 1.5, z - 10, false);
    // cancello distruttibile
    const g = new Sculpt();
    for (const sd of [-1, 1]) {
      g.box('metal', 0x3b332c, 0.35, 5.4, 3.9, 0, 2.7, sd * 1.98);
      for (let i = 0; i < 4; i++) g.box('metal', 0x5b4c3c, 0.5, 0.25, 3.9, 0, 0.7 + i * 1.35, sd * 1.98);
      g.box('matte', 0x7c1c17, 0.42, 1.4, 1.4, 0, 3.4, sd * 1.98, [Math.PI / 4, 0, 0]);
    }
    const mesh = g.build();
    mesh.position.set(x + 20, 0, z);
    b.g.add(mesh);
    gate = { mesh, box: b.solid(x + 20, z, 0.8, 8, 5.4) };
  }

  // montagne all'orizzonte
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * 6.283;
    if (Math.sin(a) > 0.55) continue;
    const d = 430 + r() * 130, h = 50 + r() * 100;
    const mt = new THREE.ConeGeometry(95 + r() * 75, h, 22, 7, true);
    const mp = mt.attributes.position, k1 = r() * 9, k2 = r() * 9;
    for (let q = 0; q < mp.count; q++) {
      // creste e valli: il rilievo segue l'angolo, così la cucitura resta chiusa
      const x = mp.getX(q), y = mp.getY(q), z = mp.getZ(q), t = 0.5 - y / h, an = Math.atan2(x, z);
      const w = 1 + 0.2 * Math.sin(an * 3 + k1) + 0.13 * Math.sin(an * 7 + k2 + t * 3);
      mp.setXYZ(q, x * w + Math.sin(k1) * 14 * (1 - t), y - h * 0.16 * Math.sin(t * Math.PI) - (t < 0.05 ? h * 0.05 : 0), z * w + Math.cos(k2) * 14 * (1 - t));
    }
    mt.computeVertexNormals();
    s.add('matte', mt, 0x3b3f3c, { p: [Math.cos(a) * d, h / 2 - 8, Math.sin(a) * d] });
  }
  const sea = waterMat(0x1a2f38, 34);
  const sm = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2), sea);
  sm.position.y = -1.7;
  b.g.add(sm);

  b.streetStuff();
  const inBlock = (x: number, z: number) => BC.some((c) => Math.abs(x - c) < HB) && BC.some((c) => Math.abs(z - c) < HB);
  const inPond = (x: number, z: number) => Math.hypot(x - PIAZZA.x, z - PIAZZA.z) < BASIN.r;
  const map = b.finish('citta', 124, 124, {
    waters: [sea, pond],
    road: asphalt,
    signals,
    fountain,
    inWater: inPond,
    ground: (x, z) => (inPond(x, z) ? BASIN.feet : Math.abs(x - HELIPAD.x) < 10 && Math.abs(z - HELIPAD.z) < 10 ? 0.35 : inBlock(x, z) ? 0.16 : 0),
    place(x, z) {
      const i = BC.findIndex((c) => Math.abs(x - c) < HB), j = BC.findIndex((c) => Math.abs(z - c) < HB);
      if (i >= 0 && j >= 0) return ZONE[`${i},${j}`] ?? ['Quartiere Bastione', 'Città Vecchia', 'Quartiere Mercato', 'Borgo Marinaro'][j];
      if (i < 0) return NS[Math.max(0, Math.min(4, Math.round(x / PITCH) + 2))];
      return EW[Math.max(0, Math.min(4, Math.round(z / PITCH) + 2))];
    },
  });
  map.gate = gate;
  return map;
}

export const POOL = { x: 21, z: 11 };
export function buildArena(): GameMap {
  const b = new Builder(77, 60, 4);
  const { s, r } = b;
  const BX = 41, BZ = 33;
  b.mx.fillStyle = '#23262b';
  b.mx.fillRect(0, 0, 9999, 9999);
  b.mrect('#5d5850', 0, 0, BX * 2, BZ * 2);
  b.mrect('#1f7486', 0, 0, POOL.x * 2, POOL.z * 2);
  const deck = new THREE.MeshStandardMaterial({ map: T.paving().map, color: 0xe9d9bd, roughness: 0.7 });
  const tile = new THREE.MeshStandardMaterial({ map: T.tiles(), roughness: 0.3, emissive: 0x0d6f80, emissiveIntensity: 0.35 });
  const dz = 60 - POOL.z, dx = 60 - POOL.x;
  b.plane(deck, 120, dz, 0, 0, POOL.z + dz / 2, 6);
  b.plane(deck, 120, dz, 0, 0, -POOL.z - dz / 2, 6);
  b.plane(deck, dx, POOL.z * 2, POOL.x + dx / 2, 0, 0, 6);
  b.plane(deck, dx, POOL.z * 2, -POOL.x - dx / 2, 0, 0, 6);
  b.plane(tile, POOL.x * 2, POOL.z * 2, 0, -3.4, 0, 4);
  for (const [w, x, z, ry] of [[POOL.x * 2, 0, -POOL.z, 0], [POOL.x * 2, 0, POOL.z, Math.PI], [POOL.z * 2, -POOL.x, 0, Math.PI / 2], [POOL.z * 2, POOL.x, 0, -Math.PI / 2]]) {
    const g = new THREE.PlaneGeometry(w, 3.4);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * w) / 4, (uv.getY(i) * 3.4) / 4);
    const m = new THREE.Mesh(g, tile);
    m.position.set(x, -1.7, z);
    m.rotation.y = ry;
    b.g.add(m);
  }
  for (const q of [-1, 1]) {
    s.rbox('matte', 0xcfc6b2, POOL.x * 2 + 1.6, 0.22, 0.8, 0, 0.05, q * (POOL.z + 0.4), 0.08);
    s.rbox('matte', 0xcfc6b2, 0.8, 0.22, POOL.z * 2, q * (POOL.x + 0.4), 0.05, 0, 0.08);
    for (let i = -3; i <= 3; i++) s.box('glow', 0x7ff4ff, 1, 0.35, 0.08, i * 6, -1.1, q * (POOL.z - 0.05), undefined, 1.6);
  }
  const water = waterMat(0x2a93a5, 5, 0.72);
  const wm = new THREE.Mesh(new THREE.PlaneGeometry(POOL.x * 2, POOL.z * 2).rotateX(-Math.PI / 2), water);
  wm.position.y = -0.28;
  b.g.add(wm);

  // muri con lesene
  const wc = 0x9b8765;
  for (const q of [-1, 1]) {
    s.box('matte', wc, BX * 2 + 4, 6, 1.4, 0, 3, q * (BZ + 1.2));
    s.box('matte', wc, 1.4, 6, BZ * 2 + 4, q * (BX + 1.2), 3, 0);
    s.box('matte', 0x5e4d38, BX * 2 + 5, 0.5, 2, 0, 6.1, q * (BZ + 1.2));
    s.box('matte', 0x5e4d38, 2, 0.5, BZ * 2 + 5, q * (BX + 1.2), 6.1, 0);
    b.solid(0, q * (BZ + 1.2), BX * 2 + 4, 1.4, 7);
    b.solid(q * (BX + 1.2), 0, 1.4, BZ * 2 + 4, 7);
    for (let i = -4; i <= 4; i++) {
      s.box('matte', 0xb49d76, 1, 6, 0.5, i * 9, 3, q * (BZ + 0.4));
      s.box('glow', 0xffb060, 0.3, 0.7, 0.2, i * 9, 3.8, q * (BZ + 0.1), undefined, 2);
    }
  }
  // colonne, fioriere, palme, lettini
  for (const x of [-30, -15, 15, 30])
    for (const z of [-20, 20]) {
      s.box('matte', 0xc4b79c, 1.8, 0.5, 1.8, x, 0.25, z);
      s.cyl('matte', 0xd3c7ac, 0.58, 0.7, 5, x, 3, z, undefined, 16);
      s.box('matte', 0xc4b79c, 1.7, 0.5, 1.7, x, 5.7, z);
      s.sph('metal', 0xb58a35, 0.55, x, 6.4, z);
      b.solid(x, z, 1.6, 1.6, 6);
    }
  for (const [x, z, w, d] of [[-22, 17, 5, 1.6], [0, 19, 6, 1.6], [22, 17, 5, 1.6], [-27, 0, 1.6, 6], [27, 0, 1.6, 6], [-22, -17, 5, 1.6], [22, -17, 5, 1.6]]) {
    s.box('matte', 0x857354, w, 1.05, d, x, 0.52, z);
    for (let i = 0; i < 7; i++) s.sph('matte', 0x3c5a2a, 0.55, x + (r() - 0.5) * (w - 0.8), 1.15, z + (r() - 0.5) * (d - 0.8), [1, 0.6, 1], 8);
    b.solid(x, z, w, d, 1.25);
  }
  for (const x of [-36, 36]) for (const z of [-27, -9, 9, 27]) b.palm(x, z, 7 + r() * 2);
  for (const x of [-9, -5, 5, 9]) {
    s.box('matte', 0xe8e2d2, 0.9, 0.14, 2.1, x, 0.42, 25);
    s.box('matte', 0xe8e2d2, 0.9, 0.14, 0.9, x, 0.72, 26.2, [-0.7, 0, 0]);
    s.cyl('matte', 0xa83226, 0.05, 1.7, 0.6, x + 1.6, 2.7, 26, undefined, 10);
    s.cyl('metal', 0x999999, 0.04, 0.04, 2.6, x + 1.6, 1.3, 26);
  }
  // palco e trono del Barone
  s.box('matte', 0x6d5538, 16, 1, 7, 0, 0.5, -28.5);
  s.box('matte', 0x8a1f1a, 5, 0.08, 7.1, 0, 1.02, -28.5);
  s.box('metal', 0xb58a35, 2.2, 0.6, 1.8, 0, 1.4, -30);
  s.box('metal', 0xb58a35, 2.2, 3.2, 0.4, 0, 2.8, -31);
  s.box('matte', 0x8a1f1a, 1.6, 2.4, 0.2, 0, 2.8, -30.75);
  b.solid(0, -28.5, 16, 7, 1);
  b.solid(0, -31, 2.2, 0.6, 4);
  for (const x of [-32, -11, 11, 32]) b.lamp(x, 15, 0, -1), b.lamp(x, -15, 0, 1);
  // palazzi fuori dal muro
  for (let i = -2; i <= 2; i++) {
    b.building(i * 21, -48, 17, 15, 3 + Math.floor(r() * 5), Math.floor(r() * 6), false);
    b.building(i * 21, 49, 17, 15, 2 + Math.floor(r() * 4), Math.floor(r() * 4), false);
  }
  const pool = (x: number, z: number) => Math.abs(x) < POOL.x && Math.abs(z) < POOL.z;
  return b.finish('piscina', BX, BZ, {
    waters: [water],
    inWater: pool,
    ground: (x, z) => (pool(x, z) ? -1.25 : 0),
    place: (x, z) => (pool(x, z) ? 'In acqua!' : 'Villa del Barone'),
  }, (x, z) => pool(x * 0.97, z * 0.97));
}

/** Imposta l'accensione di lampioni, finestre e insegne. */
export function setLights(m: GameMap, lamps: number, windows: number) {
  MAT.lamp.color.setScalar(lamps > 0 ? 1 + lamps * 3 : 0.12);
  m.poolMat.opacity = lamps * 0.34;
  m.poolMat.visible = lamps > 0;
  m.signMat.color.setScalar(lamps > 0 ? 0.6 + lamps * 0.7 : 0.1);
  for (const f of m.facadeMats) f.emissiveIntensity = windows;
}
const LIT = [new THREE.Color(5, 0.35, 0.15), new THREE.Color(4.5, 2.2, 0.2), new THREE.Color(0.3, 4, 1.2)], OFF = new THREE.Color(0x0c0d0e);
/** Aggiorna i semafori; senza corrente restano spenti. */
export function setSignals(m: GameMap, t: number, power: boolean) {
  const p = phase(t);
  m.signals?.forEach((l, h) => {
    const on = p === (h ? 2 : 0) ? 2 : p === (h ? 3 : 1) ? 1 : 0;
    l.forEach((q, k) => q.color.copy(power && k === on ? LIT[k] : OFF));
  });
}
