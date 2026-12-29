import * as THREE from 'three';
import type { Outfit } from './human';
import { clamp, lerp, rng, type Sculpt } from './util';

/*
 * Leonardo, dal disegno di Leonardo Sacchi: testa rasata a macchinetta con la ricrescita che si vede, barba di qualche
 * giorno, volto realistico e arrabbiato, maglia emo marrone e rosso sangue con la toppa scura sul petto, pantaloni e scarpe neri.
 * Volto e busto sono scolpiti con campi di distanza e "avvolti" una sola volta in una mesh, poi restano in memoria.
 */
type Field = (x: number, y: number, z: number) => number;
type P3 = [number, number, number];

const smin = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const smax = (a: number, b: number, k: number) => -smin(-a, -b, k);
const ball = (x: number, y: number, z: number, cx: number, cy: number, cz: number, r: number) => Math.hypot(x - cx, y - cy, z - cz) - r;
function egg(x: number, y: number, z: number, cx: number, cy: number, cz: number, a: number, b: number, c: number) {
  const px = (x - cx) / a, py = (y - cy) / b, pz = (z - cz) / c, k = Math.hypot(px, py, pz);
  return k < 1e-5 ? -Math.min(a, b, c) : (k * (k - 1)) / Math.hypot(px / a, py / b, pz / c);
}
function rod(x: number, y: number, z: number, a: P3, b: P3, ra: number, rb = ra) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2];
  const t = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz), 0, 1);
  return Math.hypot(px - dx * t, py - dy * t, pz - dz * t) - lerp(ra, rb, t);
}
const step = (x: number, a: number, b: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const near = (d: number, r: number) => Math.exp(-(d * d) / (r * r));

function normal(f: Field, p: P3, e = 0.0009): P3 {
  const [x, y, z] = p, a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(a, b, c) || 1;
  return [a / l, b / l, c / l];
}
/** Dalla sagoma verso l'interno: il primo punto della superficie lungo un raggio. */
function hit(f: Field, o: P3, d: P3, far: number): P3 {
  let t = far;
  for (let i = 0; i < 40; i++) {
    const s = f(o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t);
    if (Math.abs(s) < 3e-5) break;
    t = Math.max(0, t - s * 0.85);
  }
  return [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t];
}
/** Quanto un punto è incassato: gli incavi ricevono meno luce. */
function hollow(f: Field, p: P3, n: P3, size: number) {
  let o = 0;
  for (const h of [0.5, 1, 2]) { const d = h * size; o += Math.max(0, d - f(p[0] + n[0] * d, p[1] + n[1] * d, p[2] + n[2] * d)) / d / 3; }
  return 1 - 0.8 * clamp(o, 0, 1);
}

const tint = (hex: number) => new THREE.Color(hex);
const _c = new THREE.Color();

/** Griglia nu x nv di punti colorati; `out` dice da che parte sta il fuori. */
function grid(nu: number, nv: number, at: (i: number, j: number) => { p: P3; c: THREE.Color; n?: P3 }, out: P3) {
  const pos: number[] = [], col: number[] = [], idx: number[] = [], given: (P3 | undefined)[] = [];
  for (let j = 0; j <= nv; j++)
    for (let i = 0; i <= nu; i++) { const q = at(i, j); pos.push(...q.p); col.push(q.c.r, q.c.g, q.c.b); given.push(q.n); }
  const w = nu + 1;
  for (let j = 0; j < nv; j++)
    for (let i = 0; i < nu; i++) { const a = j * w + i, d = a + w; idx.push(a, a + 1, d, a + 1, d + 1, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const n = g.attributes.normal as THREE.BufferAttribute;
  let s = 0;
  for (let i = 0; i < n.count; i++) s += n.getX(i) * out[0] + n.getY(i) * out[1] + n.getZ(i) * out[2];
  if (s < 0) {
    for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 1]; idx[i + 1] = t; }
    g.setIndex(idx);
    g.computeVertexNormals();
  }
  given.forEach((q, i) => { if (q) (g.attributes.normal as THREE.BufferAttribute).setXYZ(i, ...q); });
  return g;
}
/** Avvolge un campo con meridiani e paralleli a passo libero, visto dal centro `o`. */
function wrap(f: Field, o: P3, th: number[], ph: number[], far: number, color: (p: P3, n: P3) => THREE.Color) {
  return grid(th.length - 1, ph.length - 1, (i, j) => {
    const s = Math.sin(ph[j]), p = hit(f, o, [Math.sin(th[i]) * s, Math.cos(ph[j]), Math.cos(th[i]) * s], far), n = normal(f, p);
    return { p, n, c: color(p, n) };
  }, [0, 0, 0]);
}
/** Le griglie chiuse non hanno un "fuori" unico: si orientano dal centro. */
function outward(g: THREE.BufferGeometry, o: P3) {
  const p = g.attributes.position, ix = g.index!.array, a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), q = new THREE.Vector3(...o);
  let s = 0;
  for (let i = 0; i < ix.length; i += 3) {
    a.fromBufferAttribute(p, ix[i]).sub(q); b.fromBufferAttribute(p, ix[i + 1]).sub(q); c.fromBufferAttribute(p, ix[i + 2]).sub(q);
    s += a.dot(b.cross(c));
  }
  if (s < 0) for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; }
  return g;
}
/** Angoli fitti dove serve dettaglio e radi altrove: coppie [fino a, numero di passi]. */
function spread(from: number, ...parts: [number, number][]) {
  const o = [from];
  for (const [to, n] of parts) { const a = o[o.length - 1]; for (let i = 1; i <= n; i++) o.push(a + ((to - a) * i) / n); }
  return o.map((d) => (d * Math.PI) / 180);
}

// ---------- volto ----------
const EYE: P3 = [0.0315, 0.1285, 0.0655], EYE_R = 0.0126, LID_R = 0.0139;
const MOUTH = 0.0625;

/** Cranio, mandibola, zigomi, arcate, naso. Con `open` le orbite sono scavate per accogliere gli occhi. */
function skull(open: boolean): Field {
  return (x0, y, z) => {
    const x = Math.abs(x0);
    let d = egg(x, y, z, 0, 0.16, -0.012, 0.0765, 0.086, 0.099);
    d = smin(d, egg(x, y, z, 0, 0.106, 0.018, 0.0615, 0.092, 0.071), 0.03);
    // mandibola squadrata e mento
    d = smin(d, rod(x, y, z, [0.0435, 0.05, 0.002], [0.016, 0.026, 0.066], 0.0165, 0.0145), 0.028);
    d = smin(d, egg(x, y, z, 0, 0.0245, 0.0745, 0.019, 0.0145, 0.0145), 0.014);
    d = smin(d, egg(x, y, z, 0.0445, 0.103, 0.05, 0.02, 0.0155, 0.023), 0.024);
    d = smin(d, egg(x, y, z, 0.04, 0.076, 0.046, 0.0185, 0.026, 0.024), 0.03);
    // nuca e attacco del collo
    d = smin(d, rod(x, y, z, [0, 0.075, -0.028], [0, -0.003, -0.029], 0.053, 0.053), 0.03);
    // tempie
    d = smax(d, -egg(x, y, z, 0.094, 0.15, 0.052, 0.021, 0.03, 0.03), 0.02);
    // arcata sopraccigliare: bassa verso il naso, come in chi aggrotta la fronte
    d = smin(d, rod(x, y, z, [0.009, 0.1425, 0.0858], [0.047, 0.1515, 0.064], 0.011, 0.0085), 0.013);
    // rientranza attorno agli occhi
    d = smax(d, -egg(x, y, z, 0.032, 0.1285, 0.0985, 0.0175, 0.0115, 0.0205), 0.013);
    // zona della bocca, poi naso: dorso, punta, narici
    d = smin(d, egg(x, y, z, 0, MOUTH + 0.001, 0.066, 0.031, 0.023, 0.0255), 0.018);
    d = smin(d, rod(x, y, z, [0, 0.139, 0.0865], [0, 0.099, 0.1065], 0.0066, 0.0088), 0.011);
    d = smin(d, ball(x, y, z, 0, 0.0965, 0.1085, 0.0108), 0.007);
    d = smin(d, egg(x, y, z, 0.0118, 0.0915, 0.0965, 0.0072, 0.0068, 0.0102), 0.0055);
    d = smax(d, -egg(x, y, z, 0.0062, 0.0845, 0.1035, 0.0034, 0.0032, 0.0052), 0.003);
    // pieghe tra naso e bocca, solco sotto il labbro
    d = smax(d, -rod(x, y, z, [0.0185, 0.0925, 0.0955], [0.0325, 0.061, 0.0845], 0.0016, 0.0022), 0.009);
    d = smax(d, -rod(x, y, z, [0, 0.043, 0.0945], [0.014, 0.0435, 0.0895], 0.0026), 0.008);
    // rughe verticali tra le sopracciglia
    d = smax(d, -rod(x, y, z, [0.0052, 0.1405, 0.0985], [0.0072, 0.1555, 0.0955], 0.0009), 0.0045);
    if (open) d = smax(d, -ball(x, y, z, EYE[0], EYE[1], EYE[2] + 0.004, 0.0149), 0.002);
    return d;
  };
}

// ---------- capelli rasati e barba corta ----------
/** Centro del cranio: da qui si misurano gli angoli attorno alla testa (0 = fronte, 180 = nuca). */
const CROWN: P3 = [0, 0.15, -0.012];
/** Attaccatura dei capelli: angolo in gradi e quota. Stempiatura leggera, basette davanti all'orecchio, nuca sfumata. */
const HAIRLINE: [number, number][] = [[0, 0.2005], [11, 0.2015], [24, 0.2075], [33, 0.2035], [41, 0.187], [50, 0.1745], [58, 0.156], [64, 0.128], [69, 0.1], [82, 0.0985], [89, 0.141], [101, 0.153], [113, 0.138], [122, 0.103], [140, 0.079], [180, 0.073]];
const BEANIE: [number, number][] = [[0, 0.1765], [50, 0.17], [90, 0.147], [180, 0.127]];
/** Quota di una linea tracciata attorno alla testa, uguale a destra e a sinistra. */
function level(line: [number, number][], th: number) {
  const a = (Math.abs(Math.atan2(Math.sin(th), Math.cos(th))) * 180) / Math.PI;
  let i = 0;
  while (i < line.length - 2 && a > line[i + 1][0]) i++;
  const [a0, y0] = line[i], [a1, y1] = line[i + 1];
  return lerp(y0, y1, step(a, a0, a1));
}
const ray = (th: number, ph: number): P3 => [Math.sin(th) * Math.sin(ph), Math.cos(ph), Math.cos(th) * Math.sin(ph)];
/** Calotta aderente al cranio, dalla cima fino a una linea; `at` riceve quanto si è lontani dal bordo, in metri. */
function calotte(f: Field, line: [number, number][], nu: number, nv: number, at: (p: P3, n: P3, edge: number, v: number) => { h: number; c: THREE.Color }) {
  const end: number[] = [];
  for (let i = 0; i <= nu; i++) {
    const th = (i / nu) * Math.PI * 2 - Math.PI, y = level(line, th);
    let a = 0.2, b = 2.5;
    for (let k = 0; k < 13; k++) { const m = (a + b) / 2; if (hit(f, CROWN, ray(th, m), 0.2)[1] > y) a = m; else b = m; }
    end.push(a);
  }
  return outward(grid(nu, nv, (i, j) => {
    const th = (i / nu) * Math.PI * 2 - Math.PI, v = j / nv, u = 1 - (1 - v) ** 1.35, p = hit(f, CROWN, ray(th, end[i] * u + 0.0001), 0.2), n = normal(f, p), q = at(p, n, end[i] * (1 - u) * 0.095, v);
    return { p: [p[0] + n[0] * q.h, p[1] + n[1] * q.h, p[2] + n[2] * q.h] as P3, n, c: q.c };
  }, [0, 0, 0]), CROWN);
}
/** Dove cresce la barba: basette, mascella, mento, sotto il mento e sopra il labbro. Le labbra restano libere. */
function beardAt(x0: number, y: number, z: number) {
  const x = Math.abs(x0), cheek = lerp(0.101, 0.071, step(z, 0.012, 0.074));
  const jaw = step(y, cheek + 0.006, cheek - 0.01) * step(z, -0.022, 0.006) * step(y, 0.004, 0.022);
  const lips = 1 - step(Math.hypot(x / 0.0285, (y - MOUTH + 0.0008) / 0.0082), 1.02, 1.3);
  const lip = step(y, 0.0835, 0.0795) * step(y, 0.066, 0.0695) * step(x, 0.029, 0.021) * step(z, 0.066, 0.08);
  return clamp(Math.max(jaw * (1 - 0.35 * near(Math.hypot(x - 0.043, y - 0.08), 0.012)), lip) * (1 - lips), 0, 1);
}
/** Peli corti e singoli: triangolini che danno grana alla ricrescita invece di una tinta piatta. */
function bristles(f: Field, o: P3, n: number, rnd: () => number, where: (p: P3) => number, long: [number, number], stand: number, tones: THREE.Color[]) {
  const pos: number[] = [], col: number[] = [], nor: number[] = [];
  for (let i = 0, tries = 0; i < n && tries < n * 9; tries++) {
    const cy = rnd() * 2 - 1, a = rnd() * Math.PI * 2, r = Math.sqrt(1 - cy * cy), p = hit(f, o, [Math.sin(a) * r, cy, Math.cos(a) * r], 0.2);
    if (rnd() > where(p)) continue;
    i++;
    const m = normal(f, p), c = tones[Math.floor(rnd() * tones.length)], L = lerp(long[0], long[1], rnd());
    // verso naturale: in avanti sulla fronte, in giù sui lati e sulla nuca
    const t = new THREE.Vector3((rnd() - 0.5) * 0.7, -0.75 + (rnd() - 0.5) * 0.4, p[2] > 0 && p[1] > 0.17 ? 0.8 : 0.1), N = new THREE.Vector3(...m);
    t.addScaledVector(N, -t.dot(N)).normalize();
    const d = t.clone().multiplyScalar(1 - stand).addScaledVector(N, stand).normalize().multiplyScalar(L), w = t.cross(N).multiplyScalar(0.00034), b = new THREE.Vector3(...p).addScaledVector(N, 0.0004);
    // il lato visibile è quello che guarda fuori
    for (const q of [b.clone().sub(w), b.clone().add(w), b.clone().add(d)]) { pos.push(q.x, q.y, q.z); col.push(c.r, c.g, c.b); nor.push(...m); }
    const k = pos.length - 9, A = new THREE.Vector3(pos[k], pos[k + 1], pos[k + 2]), B = new THREE.Vector3(pos[k + 3], pos[k + 4], pos[k + 5]), C = new THREE.Vector3(pos[k + 6], pos[k + 7], pos[k + 8]);
    if (B.clone().sub(A).cross(C.clone().sub(A)).dot(N) < 0) { pos.splice(k, 6, B.x, B.y, B.z, A.x, A.y, A.z); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
}
/** Berretta di maglia su misura: segue il cranio rasato e lascia liberi occhi e orecchie. */
export function leoBeanie(s: Sculpt, color: number) {
  const f = skull(false), main = tint(color), dark = tint(color).multiplyScalar(0.62);
  s.add('cloth', calotte(f, BEANIE, 48, 16, (_p, n, _e, v) => ({ h: 0.0085 + 0.013 * step(n[1], 0.5, 1), c: main.clone().lerp(dark, v > 0.9 ? 0.5 : 0) })), 0);
  // risvolto a coste
  s.add('cloth', outward(grid(72, 5, (i, j) => {
    const th = (i / 72) * Math.PI * 2 - Math.PI, y = level(BEANIE, th) + lerp(0.031, -0.002, j / 5), p = hit(f, [0, y, -0.012], [Math.sin(th), 0, Math.cos(th)], 0.2), n = normal(f, p), h = j % 5 ? 0.0135 + (i % 2) * 0.0012 : j ? 0.002 : 0.008;
    return { p: [p[0] + n[0] * h, p[1], p[2] + n[2] * h] as P3, c: main.clone().lerp(dark, i % 2 ? 0 : 0.45) };
  }, [0, 0, 0]), [0, 0.16, -0.012]), 0);
}

type Piece = Parameters<Sculpt['add']>;
let kept: Piece[] | null = null;
/** Il volto è lo stesso con tutti i vestiti: si scolpisce una volta sola. */
function face(s: Sculpt, o: Outfit) {
  if (!kept) { const l: Piece[] = []; carve({ add: (...a: Piece) => { l.push(a); } }, o); kept = l; }
  for (const a of kept) s.add(...a);
}
function carve(s: { add: (...a: Piece) => void }, o: Outfit) {
  const solid = skull(false), open = skull(true), rnd = rng(27);
  const front = (x: number, y: number): P3 => hit(solid, [x, y, 0], [0, 0, 1], 0.17);
  const skin = tint(o.skin), beard = tint(0x3b2f2a), blood = tint(0xb0523c), dark = tint(0x4a2618), brow = tint(o.hair), lip = tint(0x96543f);
  /** Carnagione: guance e naso più caldi, ombra di barba rasata, incavi più scuri. */
  const flesh = (p: P3, n: P3) => {
    const [x0, y, z] = p, x = Math.abs(x0);
    const warm = 0.2 * near(Math.hypot(x - 0.043, y - 0.098), 0.02) + 0.34 * near(Math.hypot(x, y - 0.096, z - 0.115), 0.017);
    const stubble = beardAt(x0, y, z);
    const socket = near(Math.hypot((x - 0.031) * 0.75, y - 0.128), 0.0145) * step(z, 0.03, 0.06);
    _c.copy(skin).lerp(blood, warm).lerp(beard, stubble * (0.52 + rnd() * 0.12)).lerp(dark, socket * 0.3);
    return _c.multiplyScalar(hollow(solid, p, n, 0.012) * (0.97 + rnd() * 0.06));
  };
  const th = spread(-180, [-60, 9], [-30, 11], [30, 32], [60, 11], [180, 9]), ph = spread(0, [55, 6], [74, 7], [138, 36], [160, 5], [172, 1]);
  s.add('skin', outward(wrap(open, [0, 0.125, 0], th, ph, 0.2, flesh), [0, 0.125, 0]), 0);

  // rasatura a macchinetta: ombra grigio-bruna opaca con un'attaccatura riconoscibile, più rada su tempie e nuca
  const shade = tint(0x40352f), grey = tint(0x6a5f58);
  s.add('cloth', calotte(solid, HAIRLINE, 84, 26, (p, n, edge) => {
    const k = step(edge + (rnd() - 0.5) * 0.005, 0.0005, 0.0125), side = step(p[1], 0.215, 0.13);
    const c = shade.clone().lerp(grey, 0.2 + 0.3 * side + rnd() * 0.22).lerp(skin, 0.17 + 0.2 * side);
    return { h: lerp(-0.0006, 0.0008, k), c: flesh(p, n).clone().lerp(c, k) };
  }), 0);
  const onScalp = (p: P3) => { const d = p[1] - level(HAIRLINE, Math.atan2(p[0], p[2] - CROWN[2])); return step(d, -0.002, 0.013); };
  s.add('cloth', bristles(solid, CROWN, 3600, rnd, onScalp, [0.0026, 0.0042], 0.46, [tint(0x1f1815), tint(0x2f2621), tint(0x574b44), tint(0x85776d)]), 0);
  s.add('cloth', bristles(solid, [0, 0.066, 0.02], 2200, rnd, (p) => beardAt(p[0], p[1], p[2]) * 0.95, [0.0012, 0.0021], 0.36, [tint(0x2a201a), tint(0x40322a), tint(0x64544a)]), 0);

  for (const g of [-1, 1]) {
    const cx = EYE[0] * g, W = 0.0143;
    // bulbo, iride e pupilla: calotte concentriche che guardano avanti e un filo verso il centro
    const cap = (a: number, b: number, r: number, mat: 'gloss' | 'skin', c: number, n = 1) =>
      s.add(mat, new THREE.SphereGeometry(r, 16, n, 0, Math.PI * 2, a, b - a), c, { p: [cx, EYE[1] - 0.0006, EYE[2]], r: [Math.PI / 2 - 0.02, 0, g * 0.03] });
    cap(0.44, 1.7, EYE_R, 'skin', 0xd9cfc4, 6);
    cap(0.38, 0.46, EYE_R + 0.00005, 'skin', 0x140b06);
    cap(0.17, 0.39, EYE_R + 0.0001, 'gloss', 0x5b3417);
    cap(0, 0.18, EYE_R + 0.00015, 'gloss', 0x050303);

    // palpebre: anello di pelle dalla fessura a mandorla fino all'orbita; quella di sopra scende verso il naso
    const N = 32, B = [-0.12, 0, 0.1, 0.24, 0.4, 0.6, 0.8, 1];
    s.add('skin', grid(N, B.length - 1, (i, j) => {
      const a = (i / N) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), up = sa > 0, k = Math.pow(Math.max(0, 1 - ca * ca), 0.62), b = Math.max(0, B[j]);
      // ca > 0: angolo esterno dell'occhio
      const ix = W * ca, iy = up ? k * (0.0027 + 0.0016 * ca) : -k * 0.0049;
      const ox = ca * 0.0218, oy = sa * (up ? 0.0145 : 0.0168);
      const dx = lerp(ix, ox, b), dy = lerp(iy, oy, b) + 0.0009 * ca;
      const x = cx + dx * g, y = EYE[1] + dy, fz = front(x, y), r2 = LID_R * LID_R - dx * dx - dy * dy;
      const ball0 = EYE[2] + Math.sqrt(Math.max(0, r2)), over = smax(ball0, fz[2], 0.004);
      const crease = up ? 0.0017 * near(b - 0.36, 0.1) : 0.0008 * near(b - 0.45, 0.13);
      let z = lerp(over, fz[2], step(b, 0.3, 1)) - crease * k;
      if (B[j] < 0) z -= 0.0022;
      // il bordo esterno si infila appena sotto la pelle del viso
      else z += b >= 1 ? -0.0007 : b > 0.7 ? 0.0003 : 0;
      const n = b > 0.7 ? normal(solid, fz) : undefined;
      const c = flesh([x, y, z], normal(solid, fz)).clone();
      if (up) c.lerp(dark, 0.55 * near(b - 0.36, 0.1) * k);
      else c.lerp(dark, 0.3 * near(b - 0.5, 0.2) * k);
      if (B[j] < 0) c.copy(up ? brow : blood).multiplyScalar(up ? 0.7 : 0.8);
      else if (!B[j]) c.lerp(up ? brow : blood, up ? 0.8 : 0.35);
      return { p: [x, y, z] as P3, c, n };
    }, [0, 0, 1]), 0);

    // sopracciglia: base sottile e peli singoli, inclinate verso il naso
    const line = (t: number): [number, number] => [lerp(0.0088, 0.0515, t), 0.1405 + 0.0132 * Math.min(1, t * 1.34) + 0.0012 * Math.sin(Math.min(1, t * 1.34) * Math.PI) - 0.0062 * step(t, 0.66, 1.05)];
    const wide = (t: number) => 0.0046 * step(t, -0.14, 0.12) * (1 - 0.74 * step(t, 0.5, 1));
    s.add('skin', grid(18, 4, (i, j) => {
      const t = i / 18, v = j / 2 - 1, [x, y] = line(t), q = front(x * g, y + v * wide(t));
      q[2] += 0.0002 + 0.0012 * (1 - v * v);
      return { p: q, c: brow.clone().lerp(skin, 0.1 + 0.32 * v * v) };
    }, [0, 0, 1]), 0);
    const hair: number[] = [];
    for (let i = 0; i < 90; i++) {
      const t = rnd(), v = rnd() * 2 - 1, [x, y] = line(t), y0 = y + v * wide(t), lean = lerp(1.25, 0.2, step(t, 0, 0.5)) - v * 0.4, L = 0.0045 + rnd() * 0.003;
      const a = front(x * g, y0), x1 = x + Math.cos(lean) * L, y1 = y0 + Math.sin(lean) * L, b = front(x1 * g, y1), w = 0.00042;
      const nx = -Math.sin(lean) * w * g, ny = Math.cos(lean) * w;
      const A = [a[0] + nx, a[1] + ny, a[2] + 0.0011], C = [a[0] - nx, a[1] - ny, a[2] + 0.0011], D = [b[0], b[1], b[2] + 0.0017];
      hair.push(...(g > 0 ? [...A, ...C, ...D] : [...C, ...A, ...D]));
    }
    const hg = new THREE.BufferGeometry();
    hg.setAttribute('position', new THREE.Float32BufferAttribute(hair, 3));
    hg.computeVertexNormals();
    s.add('cloth', hg, o.hair);

    // orecchie: elice, antelice, conca e lobo
    const ear = (back: boolean) => grid(20, 7, (i, j) => {
      const a = (i / 20) * Math.PI * 2, r = j / 7, up = Math.sin(a), fw = Math.cos(a);
      const w = 0.0165 * (1 + 0.16 * up) * (fw > 0 ? 0.8 : 1.08), h = up > 0 ? 0.0285 : 0.0305 - 0.004 * Math.abs(fw);
      const rim = 0.0052 * near(r - 0.86, 0.13) * step(up + fw * -0.8, -0.75, 0), anti = 0.0034 * near(r - 0.53, 0.14) * step(-fw, -0.35, 0.4), deep = -0.0062 * near(r, 0.36);
      const t = back ? -0.0052 * (1 - r * r) : rim + anti + deep + 0.0012;
      const z = fw * w * r, y = up * h * r, flare = 0.0085 * step(-z, -0.012, 0.018);
      const c = skin.clone().lerp(blood, 0.24 + 0.22 * r).multiplyScalar(back ? 0.86 : 1 - 0.5 * near(r, 0.38) - 0.22 * near(r - 0.7, 0.08));
      return { p: [g * (0.0695 + flare + t - 0.007 * step(-y, 0, 0.03)), 0.12 + y + z * -0.18, -0.008 + z], c };
    }, [back ? -g : g, 0, 0]);
    s.add('skin', ear(false), 0);
    s.add('skin', ear(true), 0);
  }

  // bocca serrata con gli angoli verso il basso
  const LIP = 0.0262;
  s.add('skin', grid(26, 10, (i, j) => {
    const a = (i / 26) * 2 - 1, v = 1 - (j / 10) * 2, m = Math.pow(Math.max(0, 1 - a * a), 0.55), bow = 1 - 0.28 * near(a, 0.13) + 0.16 * near(Math.abs(a) - 0.24, 0.16);
    const mid = MOUTH - 0.0052 * Math.pow(Math.abs(a), 2.6) + 0.0006 * near(a, 0.25);
    const y = mid + (v > 0 ? v * 0.0052 * bow : v * 0.0066) * m, q = front(a * LIP, y), t = Math.abs(v);
    q[2] += 0.0003 + m * (v > 0 ? 0.0015 : 0.0023) * Math.sin(Math.PI * Math.min(1, 0.16 + t * 0.84)) - 0.0012 * near(t, 0.12);
    const n = normal(solid, front(a * LIP, y)), c = flesh(q, n).clone();
    c.lerp(lip, 0.66 * (1 - step(t, 0.62, 1)) * step(m, 0.05, 0.4)).multiplyScalar(v > 0 ? 0.86 : 1.02);
    c.lerp(tint(0x2a100b), 0.92 * near(t, 0.1) * step(1.02 - Math.abs(a), 0, 0.12));
    return { p: q, c, n: t === 1 || Math.abs(a) === 1 ? n : undefined };
  }, [0, 0, 1]), 0);
}

// ---------- vestito ----------
const PATCH = 0x15151a;

/** Busto con spalle vere: gabbia toracica, trapezi, pettorali. */
const chest: Field = (x0, y, z) => {
  const x = Math.abs(x0);
  const a = lerp(0.182, 0.175, step(y, -0.05, 0.3)) - 0.015 * near(y - 0.09, 0.1), b = lerp(0.122, 0.12, step(y, 0, 0.34)) - 0.012 * near(y - 0.09, 0.1);
  let d = smax((Math.hypot(x / a, (z + 0.004) / b) - 1) * b, y - 0.435, 0.09);
  d = smin(d, rod(x, y, z, [0.03, 0.445, -0.01], [0.208, 0.447, -0.002], 0.07, 0.0655), 0.05);
  d = smin(d, rod(x, y, z, [0.02, 0.545, -0.022], [0.155, 0.482, -0.014], 0.036, 0.03), 0.05);
  // la maglia sale dietro il collo
  d = smin(d, rod(x, y, z, [0, 0.47, -0.026], [0, 0.528, -0.036], 0.06, 0.05), 0.04);
  d = smin(d, egg(x, y, z, 0.072, 0.385, 0.062, 0.078, 0.06, 0.056), 0.04);
  // pieghe della maglia in vita
  return d + 0.0026 * Math.sin(y * 74 + x0 * 13 + Math.sin(z * 31) * 1.3) * near(y - 0.03, 0.1);
};

/** Striscia di stoffa cucita sulla superficie, lungo una linea vista da davanti (o da dietro). */
function ribbon(f: Field, path: [number, number, number][], side: 1 | -1, color: number, lift = 0.003, n = 22) {
  const c = tint(color), last = path.length - 1;
  const at = (t: number): [number, number, number] => { const u = clamp(t * last, 0, last - 1e-6), k = Math.floor(u), q = u - k, A = path[k], B = path[k + 1]; return [lerp(A[0], B[0], q), lerp(A[1], B[1], q), lerp(A[2], B[2], q)]; };
  return grid(3, n, (i, j) => {
    const [x, y, w] = at(j / n), v = (i / 3) * 2 - 1, p = hit(f, [x + v * w, y, 0], [0, 0, side], 0.3), m = normal(f, p, 0.002);
    const h = Math.abs(v) === 1 ? lift * 0.2 : lift;
    return { p: [p[0] + m[0] * h, p[1] + m[1] * h, p[2] + m[2] * h], c };
  }, [0, 0, side]);
}

/** Tubo a sezione tonda lungo -Y, diviso in fasce colorate: maniche e gambe. */
function sleeve(s: Sculpt, prof: [number, number][], bands: [number, number][]) {
  const rad = (y: number) => { let i = 0; while (i < prof.length - 2 && y < prof[i + 1][0]) i++; const [a, ra] = prof[i], [b, rb] = prof[i + 1]; return lerp(ra, rb, step(clamp((a - y) / (a - b), 0, 1), 0, 1)); };
  let y = prof[0][0];
  for (const [end, color] of bands) {
    const n = Math.max(2, Math.ceil((y - end) / 0.035)), pts: THREE.Vector2[] = [];
    for (let i = n; i >= 0; i--) { const v = lerp(y, end, i / n); pts.push(new THREE.Vector2(rad(v), v)); }
    s.add('cloth', new THREE.LatheGeometry(pts, 12), color);
    y = end;
  }
}

/** Mano nuda scolpita: `g` vale -1 per la destra e 1 per la sinistra. */
export function hand(s: Sculpt, o: Outfit, g: number) {
  // palmo verso la coscia, pollice in avanti, dita socchiuse
  const cap = (r: number, L: number, x: number, y: number, z: number, a: number, b: number) => s.add('skin', new THREE.CapsuleGeometry(r, L, 2, 7), o.skin, { p: [x, y, z], r: [a, 0, b] });
  s.sph('skin', o.skin, 0.03, 0, -0.213, 0.001, [0.76, 1.2, 0.94], 10);
  s.sph('skin', o.skin, 0.042, 0, -0.252, 0.003, [0.4, 1.12, 0.94], 14);
  s.sph('skin', o.skin, 0.024, -g * 0.004, -0.242, 0.026, [0.68, 1.2, 0.8], 9);
  for (let i = 0; i < 4; i++) {
    const z = -0.0265 + i * 0.0183, L = [0.02, 0.027, 0.03, 0.026][i], y = [-0.283, -0.29, -0.291, -0.286][i];
    cap(0.0092, L, -g * 0.004, y - 0.008, z, (1.5 - i) * 0.05, -g * 0.22);
    cap(0.0082, L * 0.8, -g * 0.0155, y - 0.036 - L * 0.35, z * 0.94, 0, -g * 0.6);
  }
  cap(0.0105, 0.03, -g * 0.006, -0.256, 0.043, -0.5, -g * 0.25);
  cap(0.0092, 0.02, -g * 0.012, -0.284, 0.053, -0.12, -g * 0.3);
}

/** Pezzo del corpo di Leonardo, oppure false se quel vestito usa la sagoma comune. */
export function leoPart(s: Sculpt, o: Outfit, name: string): boolean {
  if (name === 'head') { face(s, o); return false; }
  if (!o.emo || o.puffer) return false;
  const red = o.trim, collar = o.scarf ?? o.trim;
  switch (name) {
    case 'pelvis':
      s.rbox('cloth', o.pants, 0.285, 0.21, 0.168, 0, -0.02, -0.012, 0.08);
      return true;
    case 'torso': {
      const main = tint(o.top), dark = tint(o.top).multiplyScalar(0.55), c: P3 = [0, 0.3, 0], LOW = -0.125, N = 36;
      const wool = (p: P3, n: P3) => _c.copy(main).lerp(dark, 1 - hollow(chest, p, n, 0.03));
      const around = (y: number, i: number) => { const a = (i / N) * Math.PI * 2 - Math.PI; return hit(chest, [0, y, 0], [Math.sin(a), 0, Math.cos(a)], 0.32); };
      // spalle e petto a raggiera, poi la maglia scende dritta fin sotto la vita
      s.add('cloth', outward(wrap(chest, c, spread(-180, [180, N]), spread(0, [40, 6], [90, 12]), 0.36, wool), c), 0);
      s.add('cloth', outward(grid(N, 17, (i, j) => {
        const p = around(Math.max(LOW, lerp(0.3, LOW, j / 16)), i), n = normal(chest, p);
        return j > 16 ? { p: [0, LOW + 0.02, 0] as P3, c: tint(0x050505) } : { p, n, c: wool(p, n) };
      }, [0, 0, 0]), [0, 0.1, 0]), 0);
      // bordo in fondo
      s.add('cloth', outward(grid(N, 3, (i, j) => {
        const p = around(lerp(LOW + 0.034, LOW - 0.002, j / 3), i), n = normal(chest, p), h = j % 3 ? 0.0035 : 0.0005;
        return { p: [p[0] + n[0] * h, p[1], p[2] + n[2] * h], n, c: tint(red) };
      }, [0, 0, 0]), [0, LOW + 0.015, 0]), 0);
      // collo e scollo a V
      const neck: Field = (x, y, z) => smin(rod(x, y, z, [0, 0.47, -0.012], [0, 0.63, -0.03], 0.05, 0.0492), rod(Math.abs(x), y, z, [0.009, 0.5, 0.034], [0.04, 0.61, -0.012], 0.0085, 0.01), 0.022);
      s.add('skin', outward(grid(20, 6, (i, j) => {
        const y = lerp(0.47, 0.645, j / 6), a = (i / 20) * Math.PI * 2, p = hit(neck, [0, y, -0.022], [Math.sin(a), 0, Math.cos(a)], 0.12), n = normal(neck, p);
        return { p, n, c: tint(o.skin).multiplyScalar(lerp(0.96, 0.84, j / 6)) };
      }, [0, 0, 0]), [0, 0.55, -0.022]), 0);
      const V: [number, number][] = [[0, 0.45], [0.022, 0.476], [0.043, 0.503], [0.058, 0.53]];
      // pelle dello scollo: una superficie sola che raccorda petto e collo
      const throat: Field = (x, y, z) => smin(chest(x, y, z), neck(x, y, z), 0.035);
      s.add('skin', grid(12, 14, (i, j) => {
        const y = lerp(0.447, 0.6, j / 14), w = y < 0.532 ? lerp(0, 0.061, (y - 0.447) / 0.085) : lerp(0.061, 0.03, (y - 0.532) / 0.068), p = hit(throat, [(i / 6 - 1) * w, y, 0], [0, 0, 1], 0.3);
        p[2] += lerp(0.0022, 0.0006, step(y, 0.54, 0.6));
        return { p, n: normal(throat, p, 0.003), c: tint(o.skin).multiplyScalar(0.92) };
      }, [0, 0.3, 1]), 0);
      const pts = V.map(([x, y]) => { const p = hit(chest, [x, y, 0], [0, 0, 1], 0.3); return new THREE.Vector3(p[0], p[1], p[2] + 0.004); });
      const side = [new THREE.Vector3(0.068, 0.555, -0.012), new THREE.Vector3(0.051, 0.57, -0.06), new THREE.Vector3(-0.004, 0.575, -0.083)];
      const half = [...pts, ...side], flip = (v: THREE.Vector3) => new THREE.Vector3(-v.x, v.y, v.z);
      for (const h of [half, half.map(flip)]) s.add('cloth', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(h), 20, 0.0112, 6), collar);
      s.sph('cloth', collar, 0.0114, pts[0].x, pts[0].y, pts[0].z, undefined, 8);
      // cuciture rosso sangue: dallo scollo alle ascelle e giù lungo i fianchi
      for (const x of [-1, 1]) for (const d of [1, -1] as const)
        s.add('cloth', ribbon(chest, [[x * 0.066, 0.525, 0.007], [x * 0.104, 0.468, 0.008], [x * 0.126, 0.4, 0.01], [x * 0.137, 0.3, 0.011], [x * 0.139, 0.16, 0.011], [x * 0.146, 0.02, 0.011], [x * 0.155, -0.105, 0.01]], d, red), 0);
      // toppa rettangolare scura, cucita con filo rosso
      const T = { y: 0.352, w: 0.053, h: 0.062 };
      s.add('cloth', grid(8, 8, (i, j) => {
        const x = (i / 4 - 1) * T.w, y = T.y + (1 - j / 4) * T.h, edge = !(i % 8) || !(j % 8), p = hit(chest, [x, y, 0], [0, 0, 1], 0.3);
        p[2] += edge ? 0.0005 : 0.0046;
        return { p, c: tint(PATCH) };
      }, [0, 0, 1]), 0);
      const stitch = (x: number, y: number, up: boolean) => { const p = hit(chest, [x, y, 0], [0, 0, 1], 0.3), n = normal(chest, p, 0.004); s.box('cloth', red, up ? 0.0022 : 0.0085, up ? 0.0085 : 0.0022, 0.002, x, y, p[2] + 0.0052, [-n[1], n[0], 0]); };
      for (let i = 0; i < 6; i++) for (const q of [-1, 1]) {
        stitch((i / 5 - 0.5) * 1.55 * T.w, T.y + q * T.h * 0.84, false);
        stitch(q * T.w * 0.82, T.y + (i / 5 - 0.5) * 1.5 * T.h, true);
      }
      return true;
    }
    case 'upper':
      s.sph('cloth', o.top, 0.0605, 0, 0, 0, undefined, 12);
      sleeve(s, [[0, 0.0605], [-0.09, 0.058], [-0.2, 0.05], [-0.28, 0.0485]], [[-0.1, o.top], [-0.135, red], [-0.175, o.top], [-0.21, red], [-0.28, o.top]]);
      s.sph('cloth', o.top, 0.0485, 0, -0.28, 0, undefined, 12);
      return true;
    case 'lower':
    case 'lower2':
      s.sph('cloth', o.top, 0.0482, 0, 0, 0, undefined, 12);
      sleeve(s, [[0, 0.0482], [-0.07, 0.0475], [-0.17, 0.039], [-0.205, 0.038]], [[-0.03, o.top], [-0.065, red], [-0.1, o.top], [-0.135, red], [-0.175, o.top], [-0.205, red]]);
      s.cyl('cloth', red, 0.0365, 0.0365, 0.004, 0, -0.204, 0, undefined, 14);
      hand(s, o, name === 'lower' ? -1 : 1);
      return true;
    case 'thigh':
      s.sph('cloth', o.pants, 0.075, 0, 0, 0, undefined, 12);
      sleeve(s, [[0, 0.075], [-0.1, 0.077], [-0.28, 0.067], [-0.44, 0.0605]], [[-0.44, o.pants]]);
      s.sph('cloth', o.pants, 0.0605, 0, -0.44, 0, undefined, 12);
      return true;
    case 'shin':
      sleeve(s, [[0, 0.0605], [-0.12, 0.0585], [-0.28, 0.051], [-0.33, 0.054], [-0.355, 0.05], [-0.395, 0.0575]], [[-0.395, o.pants]]);
      // scarpe tutte nere, suola compresa
      s.rbox('cloth', o.boots, 0.1, 0.085, 0.15, 0, -0.41, -0.002, 0.036);
      s.rbox('cloth', o.boots, 0.098, 0.062, 0.2, 0, -0.424, 0.085, 0.03);
      s.rbox('cloth', 0x0d0d0d, 0.094, 0.034, 0.075, 0, -0.436, 0.153, 0.016);
      s.rbox('cloth', 0x050505, 0.108, 0.026, 0.285, 0, -0.457, 0.052, 0.012);
      for (let i = 0; i < 4; i++) s.box('cloth', 0x161616, 0.052, 0.006, 0.008, 0, -0.383 - i * 0.0055, 0.07 + i * 0.021, [0.25, 0, 0]);
      return true;
  }
  return false;
}
