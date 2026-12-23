import { v3, type V3 } from './util';

/** Facciata riservata: isolato (0-3, 0-3), lato (0 +z, 1 +x, 2 -z, 3 -x) e scostamento dal centro. */
export interface Face { i: number; j: number; dir: number; t: number }
export type ShopId = 'armeria' | 'vestiti' | 'motori' | 'cibo' | 'bar' | 'tech';
export interface ShopSite extends Face { id: ShopId; sign: string; fg: string; bg: string }
export interface ViewSite extends Face { id: string; name: string }

export const SHOP_SITES: ShopSite[] = [
  { id: 'armeria', sign: 'ARSENALE 27', fg: '#ff6a55', bg: '#170c0b', i: 2, j: 1, dir: 3, t: 10 },
  { id: 'vestiti', sign: 'DROP/27', fg: '#f4f0ff', bg: '#241338', i: 1, j: 2, dir: 2, t: -10 },
  { id: 'motori', sign: 'VOLT MOTORS', fg: '#58e0ff', bg: '#08202b', i: 2, j: 2, dir: 1, t: -10 },
  { id: 'cibo', sign: 'FRESCO 24H', fg: '#c6ff7a', bg: '#12240a', i: 1, j: 2, dir: 0, t: 10 },
  { id: 'bar', sign: 'NEON BAR', fg: '#ff7ad0', bg: '#2a0c20', i: 2, j: 1, dir: 0, t: 10 },
  { id: 'tech', sign: 'BYTELAB', fg: '#8fb4ff', bg: '#0b1330', i: 0, j: 1, dir: 1, t: -10 },
];
export const VIEW_SITES: ViewSite[] = [
  { id: 'faro', name: 'Tetto del Faro', i: 0, j: 2, dir: 1, t: -10 },
  { id: 'bastione', name: 'Terrazza Bastione', i: 2, j: 0, dir: 0, t: 10 },
  { id: 'mille', name: 'Attico dei Mille', i: 3, j: 1, dir: 3, t: 10 },
  { id: 'marinaro', name: 'Tetto di Borgo Marinaro', i: 0, j: 3, dir: 1, t: -10 },
  { id: 'mercato', name: 'Tetto del Mercato', i: 1, j: 3, dir: 2, t: 10 },
];
/** Punto davanti alla porta; `out` è la direzione che esce dal muro. */
export interface Door { id: ShopId; p: V3; out: V3; yaw: number }
export interface Ladder { id: string; name: string; base: V3; roof: V3; scope: V3; out: V3; yaw: number; top: number }

const BC = [-87, -29, 29, 87];
type Any = { shop?: ShopSite; view?: ViewSite; t: number };
/** Cosa ospita questo lato di un edificio: serve la facciata più esterna dell'isolato. */
export function siteAt(cx: number, cz: number, w: number, d: number, dir: number): Any | null {
  const nx = [0, 1, 0, -1][dir], nz = [1, 0, -1, 0][dir];
  const test = (f: Face) => {
    if (f.dir !== dir) return null;
    const bx = BC[f.i], bz = BC[f.j];
    if (Math.abs(cx - bx) > 21 || Math.abs(cz - bz) > 21) return null;
    if ((cx - bx) * nx + (cz - bz) * nz + (nx ? w : d) / 2 < 14) return null;
    const u = nx ? bz + f.t : bx + f.t, off = nx ? u - cz : u - cx;
    if (Math.abs(off) > (nx ? d : w) / 2 - 3.4) return null;
    return dir === 0 || dir === 3 ? off : -off;
  };
  for (const s of SHOP_SITES) { const t = test(s); if (t !== null) return { shop: s, t }; }
  for (const v of VIEW_SITES) { const t = test(v); if (t !== null) return { view: v, t }; }
  return null;
}
export const outward = (dir: number) => v3([0, 1, 0, -1][dir], 0, [1, 0, -1, 0][dir]);
