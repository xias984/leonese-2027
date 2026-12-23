import { v3, type V3 } from './util';

/** Rete stradale: 5 vie verticali × 5 orizzontali. Si guida a destra. */
export const RC = [-116, -58, 0, 58, 116];
export const LANE = 2.7;
/** Distanza dal centro dell'incrocio alla linea d'arresto. */
export const STOP = 8.5;

export const nearestRC = (v: number) => RC.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));

/** Proiezione sulla strada più vicina: asse verticale (x fisso) oppure orizzontale (z fisso). */
export function snap(p: { x: number; z: number }) {
  const x = nearestRC(p.x), z = nearestRC(p.z);
  const vert = Math.abs(p.x - x) <= Math.abs(p.z - z);
  const c = (v: number) => Math.max(-116, Math.min(116, v));
  return { vert, at: vert ? v3(x, 0, c(p.z)) : v3(c(p.x), 0, z) };
}
/** Le due estremità (incroci) del tratto su cui cade il punto. */
function ends(s: ReturnType<typeof snap>): V3[] {
  const v = s.vert ? s.at.z : s.at.x;
  const lo = Math.max(...RC.filter((c) => c <= v + 0.01)), hi = Math.min(...RC.filter((c) => c >= v - 0.01));
  return [...new Set([lo, hi])].map((c) => (s.vert ? v3(s.at.x, 0, c) : v3(c, 0, s.at.z)));
}
/** Percorso più breve lungo le strade, al centro della carreggiata. */
export function route(from: { x: number; z: number }, to: { x: number; z: number }): V3[] {
  const a = snap(from), b = snap(to);
  const same = a.vert === b.vert && (a.vert ? a.at.x === b.at.x : a.at.z === b.at.z);
  if (same) return [a.at, b.at];
  let best: V3[] = [], bd = 1e9;
  for (const p of ends(a))
    for (const q of ends(b)) {
      const d = a.at.distanceTo(p) + Math.abs(p.x - q.x) + Math.abs(p.z - q.z) + q.distanceTo(b.at);
      if (d >= bd) continue;
      bd = d;
      // si prosegue sull'asse di partenza e si svolta una volta sola
      const mid = a.vert ? v3(p.x, 0, q.z) : v3(q.x, 0, p.z);
      best = [a.at, p];
      const nodes = [mid, q];
      let cur = p;
      for (const n of nodes) {
        const dx = Math.sign(n.x - cur.x), dz = Math.sign(n.z - cur.z);
        if (!dx && !dz) continue;
        for (const c of RC.filter((k) => (dx ? (k - cur.x) * dx > 0 && (n.x - k) * dx >= 0 : (k - cur.z) * dz > 0 && (n.z - k) * dz >= 0)).sort((u, w) => (u - w) * (dx || dz))) best.push(dx ? v3(c, 0, cur.z) : v3(cur.x, 0, c));
        cur = n;
      }
      best.push(b.at);
    }
  // punti doppi e inversioni banali
  const out: V3[] = [];
  for (const p of best) if (!out.length || out[out.length - 1].distanceTo(p) > 0.5) out.push(p);
  return out;
}
export const length = (p: V3[]) => p.reduce((s, q, i) => (i ? s + q.distanceTo(p[i - 1]) : 0), 0);

/** Un punto della corsia; `node` se precede un incrocio (dove si rispetta il semaforo). */
export interface Way { x: number; z: number; node?: V3 }
/** Dal centro strada alla corsia di destra, con gli attraversamenti degli incroci. */
export function lane(path: V3[], off = LANE): Way[] {
  const w: Way[] = [];
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i], b = path[i + 1], l = a.distanceTo(b);
    if (l < 1) continue;
    const dx = (b.x - a.x) / l, dz = (b.z - a.z) / l, rx = -dz * off, rz = dx * off;
    const s = i ? Math.min(STOP, l / 2) : 0, e = i < path.length - 2 ? Math.min(STOP, l / 2) : 0;
    w.push({ x: a.x + dx * s + rx, z: a.z + dz * s + rz });
    w.push({ x: b.x - dx * e + rx, z: b.z - dz * e + rz, node: i < path.length - 2 ? b : undefined });
  }
  return w;
}
/** Prosegue a caso da un incrocio, senza inversioni a U e senza uscire dalla città. */
export function wander(prev: V3, at: V3, straight = 0.5): V3 {
  const dx = Math.sign(at.x - prev.x), dz = Math.sign(at.z - prev.z);
  const opt = [[dx, dz], [-dz, dx], [dz, -dx]].map(([a, b]) => v3(at.x + a * 58, 0, at.z + b * 58)).filter((p) => Math.abs(p.x) <= 116.5 && Math.abs(p.z) <= 116.5);
  if (Math.random() < straight && opt[0] && Math.abs(at.x + dx * 58) <= 116.5 && Math.abs(at.z + dz * 58) <= 116.5) return opt[0];
  return opt[Math.floor(Math.random() * opt.length)];
}
/** Semafori sincronizzati: 0 verde nord-sud, 1 giallo, 2 verde est-ovest, 3 giallo. */
export function phase(t: number) {
  const k = t % 20;
  return k < 8 ? 0 : k < 10 ? 1 : k < 18 ? 2 : 3;
}
export const green = (t: number, vert: boolean) => phase(t) === (vert ? 0 : 2);
