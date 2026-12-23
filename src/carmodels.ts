import * as THREE from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { cached, clamp, type MatKey, type Sculpt } from './util';

export type CarKind = 'berlina' | 'sportiva' | 'furgone' | 'suv' | 'taxi' | 'blindata';
export interface CarSpec {
  name: string;
  /** Lunghezza, larghezza, altezza. */
  L: number; W: number; H: number;
  max: number; acc: number; grip: number; hp: number;
  /** Quanto la paga Mara. */
  value: number;
  /** Assali e raggio ruota. */
  zf: number; zr: number; wr: number;
}
export const CARS: Record<CarKind, CarSpec> = {
  berlina: { name: 'Marea Berlina', L: 4.6, W: 1.9, H: 1.46, max: 27, acc: 11, grip: 6.5, hp: 260, value: 600, zf: 1.42, zr: -1.4, wr: 0.34 },
  sportiva: { name: 'Falco GT', L: 4.5, W: 1.96, H: 1.24, max: 36, acc: 17, grip: 7.5, hp: 220, value: 1600, zf: 1.42, zr: -1.36, wr: 0.36 },
  furgone: { name: 'Mulo Cargo', L: 5.4, W: 2.06, H: 2.25, max: 22, acc: 8.5, grip: 5.5, hp: 380, value: 800, zf: 1.75, zr: -1.65, wr: 0.38 },
  suv: { name: 'Bastione 4x4', L: 4.8, W: 2.04, H: 1.82, max: 25, acc: 10.5, grip: 6, hp: 340, value: 1000, zf: 1.5, zr: -1.5, wr: 0.42 },
  taxi: { name: 'Taxi di Leonese', L: 4.6, W: 1.9, H: 1.46, max: 26, acc: 11, grip: 6.5, hp: 260, value: 700, zf: 1.42, zr: -1.4, wr: 0.34 },
  blindata: { name: 'Imperiale Blindata', L: 5.1, W: 2.02, H: 1.52, max: 28, acc: 11, grip: 6.5, hp: 700, value: 2200, zf: 1.6, zr: -1.55, wr: 0.37 },
};
export const PAINTS = [0x15171a, 0x6e1a17, 0x24405c, 0x9a9890, 0x55544a, 0xa8701c, 0x2c4434, 0x5d6268, 0x7f1f2a, 0xc9c5b8];
export const paintFor = (k: CarKind, r: number) => (k === 'taxi' ? 0xd99a1c : k === 'blindata' ? 0x101113 : k === 'furgone' ? [0xb9b5a8, 0x4d6070, 0x6a4a32][Math.floor(r * 3)] : PAINTS[Math.floor(r * PAINTS.length)]);

type P2 = [number, number];
/** Estrude un profilo laterale (z,y) e lo rastrema: muso e coda arrotondati, fianchi inclinati verso il tetto. */
function shell(pts: P2[] | THREE.Shape, W: number, L: number, belt: number, bevel = 0.07, tumble = 0.24, nose = 0.13) {
  const sh = pts instanceof THREE.Shape ? pts : new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: W - bevel * 2, bevelEnabled: true, bevelSize: bevel * 0.6, bevelOffset: -bevel * 0.6, bevelThickness: bevel, bevelSegments: 2, curveSegments: 8 });
  g.translate(0, 0, -(W - bevel * 2) / 2);
  g.rotateY(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), z = p.getZ(i), e = clamp((Math.abs(z) / (L / 2) - 0.62) / 0.38, 0, 1);
    p.setX(i, p.getX(i) * (1 - nose * e * e) * (1 - tumble * Math.max(0, y - belt)) * (1 - 0.06 * clamp((0.5 - y) / 0.3, 0, 1)));
  }
  return toCreasedNormals(g, 0.55);
}

function sculpt(s: Sculpt, k: CarKind, color: number) {
  const c = CARS[k], { L, W, H, zf, zr, wr } = c, h = L / 2;
  const add = (m: MatKey, g: THREE.BufferGeometry, col: number, gain = 1) => s.add(m, g, col, {}, gain);
  const van = k === 'furgone', suv = k === 'suv', sport = k === 'sportiva';
  const belt = van ? 1.18 : suv ? 1.12 : sport ? 0.8 : 0.94, sill = suv ? 0.42 : van ? 0.38 : 0.26, hood = van ? 1.12 : suv ? 1.06 : sport ? 0.72 : 0.86;
  // scocca con passaruota ricavati nel profilo
  const sh = new THREE.Shape(), ar = wr + 0.08;
  sh.moveTo(-h + 0.06, sill + 0.1);
  sh.lineTo(zr - ar, sill);
  sh.absarc(zr, wr, ar, Math.PI - Math.asin(clamp((sill - wr) / ar, -1, 1)), Math.asin(clamp((sill - wr) / ar, -1, 1)), true);
  sh.lineTo(zf - ar, sill);
  sh.absarc(zf, wr, ar, Math.PI - Math.asin(clamp((sill - wr) / ar, -1, 1)), Math.asin(clamp((sill - wr) / ar, -1, 1)), true);
  sh.lineTo(h - 0.08, sill + 0.06);
  sh.lineTo(h, sill + 0.24);
  sh.lineTo(h - 0.04, hood - 0.16);
  sh.quadraticCurveTo(h - 0.1, hood, h - 0.42, hood + 0.03);
  const cab: P2[] = van ? [[-h + 0.05, belt], [h - 0.75, belt], [h - 1.42, H - 0.04], [-h + 0.08, H]]
    : suv ? [[-h + 0.12, belt], [h - 1.42, belt], [h - 2.0, H - 0.05], [-h + 0.36, H - 0.03]]
    : sport ? [[-h + 0.55, belt + 0.06], [h - 1.55, belt - 0.02], [h - 2.5, H - 0.02], [-h + 1.45, H - 0.01]]
    : [[-h + 0.6, belt], [h - 1.32, belt - 0.01], [h - 2.05, H - 0.03], [-h + 1.2, H - 0.02]];
  sh.lineTo(cab[1][0] + 0.05, belt);
  sh.lineTo(cab[0][0], belt + (sport ? 0.06 : 0));
  sh.quadraticCurveTo(-h + 0.1, belt + (sport ? 0.1 : 0.01), -h, belt - 0.16);
  sh.closePath();
  add('paint', shell(sh, W, L, belt), color);
  if (van) {
    // cassone chiuso: vetri solo in cabina
    add('paint', shell([[-h + 0.06, belt - 0.02], [h - 1.75, belt - 0.02], [h - 1.75, H], [-h + 0.12, H]], W, L, belt, 0.07, 0.07, 0.04), color);
    add('glass', shell([[h - 1.78, belt], cab[1], cab[2], [h - 1.78, H - 0.05]], W - 0.05, L, belt, 0.05, 0.09, 0.08), 0x10171b);
    add('paint', shell([[h - 1.9, H - 0.08], [h - 1.36, H - 0.1], [h - 1.44, H], [h - 1.9, H]], W - 0.02, L, belt, 0.04, 0.09, 0.08), color);
    s.box('matte', 0x23262a, 0.02, H - belt - 0.2, 0.04, 0, belt + 0.4, -h + 0.03);
    for (const x of [-1, 1]) s.box('matte', 0xb3352a, 0.02, 0.22, 2.6, x * (W / 2 - 0.03), belt + 0.36, -0.9);
  } else {
    add('glass', shell(cab, W - 0.16, L, belt, 0.05), 0x10171b);
    const [rb, fb, ft, rt] = cab, roof = (z0: number, z1: number, y: number) => add('paint', shell([[z0, y - 0.07], [z1, y - 0.08], [z1 - 0.06, y], [z0 + 0.08, y + 0.01]], W - 0.14, L, belt, 0.04), color);
    roof(rt[0] - 0.03, ft[0] + 0.04, H);
    // montanti: anteriore, centrale, posteriore
    const at = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const pil = (b0: number, b1: number, t0: number, t1: number, inset = 0) => add('paint', shell([[at(rb, fb, b0)[0] + inset, belt - 0.01], [at(rb, fb, b1)[0] - inset, belt - 0.01], [at(rt, ft, t1)[0] - inset, H - 0.05], [at(rt, ft, t0)[0] + inset, H - 0.05]], W - 0.14, L, belt, 0.03), color);
    pil(0.955, 1, 0.93, 1, 0.012);
    pil(0.47, 0.51, 0.44, 0.5);
    pil(0, suv ? 0.05 : 0.16, 0, suv ? 0.06 : 0.12, 0.02);
    if (suv) pil(0.24, 0.27, 0.22, 0.26);
  }
  const lx = W * 0.35, hy = hood - 0.14;
  for (const x of [-1, 1]) {
    // fari incassati, frecce, luci di coda
    s.box('matte', 0x0b0c0d, 0.46, 0.19, 0.08, x * lx, hy, h - 0.075);
    s.box('glow', 0xfff0cf, 0.17, 0.1, 0.05, x * (lx - 0.08), hy, h - 0.045, undefined, 1.5);
    s.box('glow', 0xfff0cf, 0.12, 0.09, 0.05, x * (lx + 0.09), hy, h - 0.06, undefined, 1.1);
    s.box('glow', 0xff8a20, 0.05, 0.12, 0.05, x * (lx + 0.2), hy, h - 0.085, undefined, 0.7);
    s.box('matte', 0x1a0a09, 0.4, 0.17, 0.05, x * lx, belt - 0.14, -h + 0.06);
    s.box('glow', 0xff1c10, 0.32, 0.1, 0.05, x * lx, belt - 0.13, -h + 0.045, undefined, 0.8);
    s.rbox('matte', 0x141618, 0.2, 0.13, 0.09, x * (W / 2 + 0.04), belt + 0.07, cab[1][0] - 0.28, 0.03);
    // giunti porta, maniglie, sottoporta
    for (const z of van ? [h - 1.02, h - 1.86] : [cab[1][0] - 0.2, 0.02 + (cab[0][0] + cab[1][0]) / 2, cab[0][0] + 0.35]) s.box('matte', 0x08090a, 0.012, belt - sill - 0.12, 0.016, x * (W / 2 - 0.002), (belt + sill) / 2 + 0.02, z);
    s.box('metal', 0x8d9092, 0.03, 0.03, 0.16, x * (W / 2), belt - 0.14, (cab[0][0] + cab[1][0]) / 2 + 0.2);
    s.box('matte', 0x131415, 0.05, 0.09, zf - zr - ar * 2 - 0.06, x * (W / 2 - 0.05), sill + 0.03, (zf + zr) / 2);
    s.cyl('metal', 0x6d7073, 0.035, 0.035, 0.14, x * W * 0.28, sill + 0.02, -h + 0.02, [Math.PI / 2, 0, 0], 8);
  }
  // mascherina, paraurti, targhe, tergicristalli
  s.box('matte', 0x08090a, W * 0.42, 0.17, 0.05, 0, hy - 0.02, h - 0.04);
  for (let i = 0; i < 4; i++) s.box('metal', 0x7d8184, W * 0.4, 0.013, 0.03, 0, hy - 0.08 + i * 0.042, h - 0.01);
  s.rbox('matte', suv || van ? 0x191b1d : 0x1d1f21, W * 0.88, 0.17, 0.16, 0, sill + 0.14, h - 0.06, 0.05);
  s.rbox('matte', suv || van ? 0x191b1d : 0x1d1f21, W * 0.88, 0.17, 0.16, 0, sill + 0.16, -h + 0.06, 0.05);
  s.box('matte', 0xd6d3c6, 0.46, 0.11, 0.02, 0, sill + 0.17, h + 0.03);
  s.box('matte', 0xd6d3c6, 0.46, 0.11, 0.02, 0, sill + 0.19, -h - 0.03);
  s.box('matte', 0x0a0a0b, W * 0.8, 0.12, zf - zr, 0, sill + 0.02, 0);
  if (sport) {
    s.rbox('paint', color, W * 0.8, 0.04, 0.26, 0, belt + 0.27, -h + 0.22, 0.02);
    for (const x of [-0.55, 0.55]) s.box('matte', 0x111214, 0.04, 0.2, 0.12, x, belt + 0.16, -h + 0.24);
    s.box('matte', 0xd8d4c8, 0.2, 0.008, 1.05, 0, hood + 0.055, h - 0.98, [0.075, 0, 0]);
  }
  if (suv) {
    for (const x of [-1, 1]) s.box('metal', 0x2a2d2f, 0.05, 0.05, 2.1, x * 0.72, H + 0.05, -0.5);
    s.cyl('matte', 0x101112, 0.36, 0.36, 0.2, 0, belt - 0.1, -h - 0.08, [Math.PI / 2, 0, 0], 16);
  }
  if (k === 'taxi') {
    s.rbox('matte', 0x17181a, 0.6, 0.05, 0.24, 0, H + 0.03, -0.2, 0.02);
    s.box('glow', 0xffd98a, 0.54, 0.15, 0.18, 0, H + 0.12, -0.2, undefined, 1.3);
    for (const x of [-1, 1]) for (let i = 0; i < 12; i++) s.box('matte', i % 2 ? 0x111111 : 0xe9e5d8, 0.012, 0.09, 0.15, x * (W / 2 + 0.002), belt - 0.27, -0.85 + i * 0.15);
  }
  if (k === 'blindata') {
    s.box('metal', 0xc79a3c, 0.05, 0.1, 0.05, 0, hood + 0.07, h - 0.24);
    for (const x of [-1, 1]) s.box('metal', 0x9a9da0, 0.015, 0.03, L * 0.72, x * (W / 2 + 0.002), belt - 0.05, 0);
  }
}
function wheelPart(s: Sculpt, r: number, x: number, z: number, side: number, sport: boolean) {
  const R: [number, number, number] = [0, 0, Math.PI / 2];
  s.cyl('matte', 0x101011, r, r, 0.23, x, r, z, R, 18);
  s.cyl('metal', 0x2a2c2e, r * 0.68, r * 0.68, 0.235, x, r, z, R, 16);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * 6.283;
    s.box('metal', sport ? 0xc8a45a : 0xa9acae, 0.03, r * 0.62, 0.07, x + side * 0.112, r + Math.cos(a) * r * 0.33, z + Math.sin(a) * r * 0.33, [a, 0, 0]);
  }
  s.cyl('metal', 0x8d9092, r * 0.17, r * 0.17, 0.27, x, r, z, R, 8);
}

/** Auto ferma: scocca e ruote in una sola mesh. */
export const carWhole = (k: CarKind, color: number) =>
  cached(`car:${k}:${color}`, (s) => {
    sculpt(s, k, color);
    const c = CARS[k];
    for (const x of [-1, 1]) for (const z of [c.zf, c.zr]) wheelPart(s, c.wr, x * (c.W / 2 - 0.13), z, x, k === 'sportiva');
  });
/** Auto in moto: scocca e quattro ruote separate (avanti sx, avanti dx, dietro sx, dietro dx). */
export function carRig(k: CarKind, color: number) {
  const c = CARS[k];
  const body = cached(`carb:${k}:${color}`, (s) => sculpt(s, k, color));
  const wheels = [-1, 1].flatMap((x) => [c.zf, c.zr].map((z) => {
    const pivot = new THREE.Group();
    const w = cached(`wheel:${k}:${x}`, (s) => wheelPart(s, c.wr, 0, 0, x, k === 'sportiva'));
    w.children[0].position.y = -c.wr;
    pivot.position.set(x * (c.W / 2 - 0.13), c.wr, z);
    pivot.add(w);
    return { pivot, spin: w, front: z > 0 };
  }));
  return { body, wheels };
}
