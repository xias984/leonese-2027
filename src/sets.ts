import * as THREE from 'three';
import type { GameMap } from './maps';
import { heliModel } from './models';
import { Colliders, Nav } from './physics';
import { facades, helipadTex, softDisc, textTexture } from './textures';
import { cached, rng, Sculpt, v3, type V3 } from './util';

/** Set dei film: stanze costruite a parte, in cui non si gioca. Bastano geometria e luci. */
function set(group: THREE.Group, lamps: V3[], facadeMats: THREE.MeshStandardMaterial[] = []): GameMap {
  const mini = document.createElement('canvas');
  mini.width = mini.height = 2;
  return {
    kind: 'interno', group, col: new Colliders(), nav: new Nav(8), bx: 9, bz: 9, ground: () => 0, inWater: () => false, place: () => '', lamps, facadeMats,
    signMat: new THREE.MeshBasicMaterial(), poolMat: new THREE.MeshBasicMaterial(), waters: [], mini, miniScale: 1, parks: [], doors: [], ladders: [], rebake: () => undefined,
  };
}
const still = (o: THREE.Object3D) => { o.traverse((q) => { q.castShadow = false; }); return o; };
function plane(w: number, h: number, map: THREE.Texture, x: number, y: number, z: number, yaw: number, gain = 1) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map }));
  m.material.color.setScalar(gain);
  m.position.set(x, y, z);
  m.rotation.y = yaw;
  return m;
}

/** Continenti a grandi linee [longitudine, latitudine]: bastano per una vecchia carta ingiallita. */
const LANDS: [number, number][][] = [
  [[-165, 65], [-130, 70], [-95, 72], [-82, 62], [-65, 58], [-55, 50], [-70, 43], [-80, 31], [-82, 25], [-97, 26], [-97, 18], [-87, 15], [-80, 8], [-95, 15], [-107, 23], [-117, 33], [-124, 42], [-130, 55], [-152, 59]],
  [[-80, 8], [-60, 10], [-50, 0], [-35, -7], [-40, -22], [-55, -35], [-66, -46], [-70, -54], [-75, -45], [-71, -20], [-81, -5]],
  [[-45, 60], [-22, 70], [-30, 82], [-60, 80], [-55, 68]],
  [[-10, 36], [-9, 43], [0, 48], [6, 53], [10, 58], [5, 61], [15, 69], [30, 70], [60, 68], [70, 73], [105, 77], [140, 72], [178, 68], [160, 60], [142, 53], [130, 42], [121, 38], [121, 28], [108, 20], [105, 9], [100, 14], [92, 22], [80, 14], [77, 8], [72, 20], [58, 25], [50, 28], [57, 20], [45, 13], [35, 29], [36, 36], [27, 37], [22, 38], [13, 45], [18, 40], [12, 42], [3, 43], [-2, 37]],
  [[-6, 35], [11, 37], [32, 31], [43, 11], [51, 11], [40, -5], [40, -16], [32, -28], [19, -34], [12, -17], [9, 3], [-8, 5], [-17, 14], [-13, 27]],
  [[114, -22], [122, -18], [131, -12], [142, -11], [153, -27], [148, -38], [136, -34], [116, -34]],
  [[96, 5], [104, -5], [106, -6], [100, 0]], [[110, 2], [118, 6], [116, -4], [111, -3]], [[131, -1], [148, -6], [144, -8], [134, -5]], [[-6, 50], [1, 52], [-3, 58]], [[131, 32], [140, 36], [143, 43], [137, 36]], [[47, -14], [50, -16], [45, -25]], [[173, -41], [178, -38], [170, -46]],
];
/** La mappa del mondo che Zio Tano teneva in tasca dal 1996: carta ingiallita, pieghe e un cerchio rosso su Leonese. */
function oldMap() {
  const W = 1024, H = 560, c = document.createElement('canvas'), r = rng(1996);
  c.width = W;
  c.height = H;
  const x = c.getContext('2d')!, at = ([a, b]: [number, number]): [number, number] => [((a + 180) / 360) * W, ((84 - b) / 144) * H];
  x.fillStyle = '#d9c597';
  x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(90,60,30,.22)';
  for (let i = 1; i < 12; i++) { x.beginPath(); x.moveTo((i * W) / 12, 0); x.lineTo((i * W) / 12, H); x.moveTo(0, (i * H) / 12); x.lineTo(W, (i * H) / 12); x.stroke(); }
  x.lineJoin = 'round';
  for (const l of LANDS) {
    x.beginPath();
    l.forEach((p, i) => { const [a, b] = at(p); if (i) x.lineTo(a, b); else x.moveTo(a, b); });
    x.closePath();
    x.fillStyle = '#a88350';
    x.fill();
    x.strokeStyle = '#5d3f20';
    x.lineWidth = 3;
    x.stroke();
  }
  for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(80,45,15,${r() * 0.07})`; x.beginPath(); x.arc(r() * W, r() * H, 10 + r() * 70, 0, 7); x.fill(); }
  // pieghe da tasca
  for (let i = 1; i < 4; i++) { x.fillStyle = 'rgba(60,35,10,.28)'; x.fillRect((i * W) / 4 - 1, 0, 3, H); x.fillStyle = 'rgba(255,245,215,.35)'; x.fillRect((i * W) / 4 + 2, 0, 2, H); }
  x.fillStyle = 'rgba(60,35,10,.28)';
  x.fillRect(0, H / 2, W, 3);
  const [a, b] = at([13, 38]);
  x.strokeStyle = '#b3211c';
  x.lineWidth = 6;
  x.beginPath();
  x.arc(a, b, 24, 0, 7);
  x.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Il borsalino di Zio Tano, senza Zio Tano. */
export const hatModel = () => cached('borsalino', (s) => {
  s.cyl('cloth', 0x1b1c20, 0.095, 0.122, 0.12, 0, 0.072, 0, undefined, 20);
  s.cyl('cloth', 0x6e1d1a, 0.1225, 0.1235, 0.035, 0, 0.028, 0, undefined, 20);
  s.cyl('cloth', 0x1b1c20, 0.2, 0.205, 0.014, 0, 0.007, 0, undefined, 28);
});

/** Sedia a rotelle su misura: telaio scuro, pelle, cerchi dorati. Fronte = +Z, seduta a 0,47 m. */
export const wheelchair = () => cached('carrozzina', (s) => {
  const dark = 0x15161a, gold = 0xc79a3c, hide = 0x2b1512, T = Math.PI / 2;
  s.rbox('cloth', hide, 0.46, 0.085, 0.46, 0, 0.445, 0.02, 0.035);
  s.rbox('cloth', hide, 0.45, 0.56, 0.075, 0, 0.78, -0.225, 0.035, [-0.1, 0, 0]);
  for (let i = 0; i < 3; i++) s.box('cloth', 0x1a0c0a, 0.4, 0.007, 0.012, 0, 0.64 + i * 0.13, -0.178 - i * 0.013, [-0.1, 0, 0]);
  s.rbox('metal', dark, 0.5, 0.03, 0.5, 0, 0.39, 0.02, 0.012);
  s.box('metal', gold, 0.28, 0.012, 0.012, 0, 1.07, -0.25);
  for (const x of [-1, 1]) {
    // ruota grande inclinata, corrimano e raggi
    const wx = x * 0.315, r: [number, number, number] = [0, T, x * 0.06];
    s.add('matte', new THREE.TorusGeometry(0.3, 0.017, 10, 40), 0x0b0b0c, { p: [wx, 0.317, -0.09], r });
    s.add('metal', new THREE.TorusGeometry(0.281, 0.009, 8, 40), gold, { p: [wx, 0.317, -0.09], r });
    s.add('metal', new THREE.TorusGeometry(0.258, 0.007, 8, 40), 0xd7dade, { p: [wx + x * 0.036, 0.317, -0.09], r });
    for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI; s.box('metal', 0xb9bdc2, 0.006, 0.55, 0.011, wx, 0.317, -0.09, [a, 0, 0]); }
    s.cyl('metal', gold, 0.032, 0.032, 0.05, wx, 0.317, -0.09, [0, 0, T], 18);
    // rotelle, montanti, braccioli, pedane, maniglie
    s.add('matte', new THREE.TorusGeometry(0.056, 0.016, 8, 20), 0x0b0b0c, { p: [x * 0.225, 0.072, 0.34], r: [0, T, 0] });
    s.cyl('metal', gold, 0.018, 0.018, 0.03, x * 0.225, 0.072, 0.34, [0, 0, T], 12);
    s.cyl('metal', dark, 0.013, 0.013, 0.27, x * 0.225, 0.25, 0.3, [-0.2, 0, 0], 10);
    s.cyl('metal', dark, 0.014, 0.014, 0.52, x * 0.235, 0.385, 0.03, [T, 0, 0], 10);
    s.cyl('metal', dark, 0.014, 0.014, 0.72, x * 0.225, 0.72, -0.235, [-0.1, 0, 0], 10);
    s.cyl('metal', dark, 0.012, 0.012, 0.25, x * 0.245, 0.55, 0.16, undefined, 10);
    s.rbox('cloth', hide, 0.052, 0.032, 0.32, x * 0.25, 0.69, 0.04, 0.014);
    s.box('metal', gold, 0.054, 0.008, 0.325, x * 0.25, 0.672, 0.04);
    s.cyl('matte', 0x0d0d0e, 0.016, 0.016, 0.13, x * 0.225, 1.055, -0.32, [T, 0, 0], 12);
    s.cyl('metal', dark, 0.011, 0.011, 0.36, x * 0.115, 0.22, 0.44, [-0.5, 0, 0], 10);
    s.rbox('metal', 0x24262b, 0.13, 0.014, 0.24, x * 0.105, 0.062, 0.53, 0.006, [-0.06, 0, 0]);
  }
});

const chair = () => cached('poltrona', (s) => {
  const hide = 0x33211a, gold = 0xb98d38;
  s.rbox('cloth', hide, 0.54, 0.1, 0.52, 0, 0.42, 0.02, 0.045);
  s.rbox('cloth', hide, 0.52, 0.68, 0.09, 0, 0.8, -0.25, 0.045, [-0.09, 0, 0]);
  s.box('metal', gold, 0.4, 0.01, 0.012, 0, 1.1, -0.243, [-0.09, 0, 0]);
  for (const x of [-1, 1]) { s.rbox('cloth', hide, 0.05, 0.05, 0.34, x * 0.275, 0.635, 0.01, 0.022); s.box('metal', gold, 0.018, 0.22, 0.03, x * 0.275, 0.52, 0.06); }
  s.cyl('metal', gold, 0.03, 0.036, 0.3, 0, 0.24, 0, undefined, 12);
  for (let i = 0; i < 4; i++) s.box('metal', gold, 0.05, 0.03, 0.29, Math.sin((i * Math.PI) / 2 + 0.78) * 0.14, 0.07, Math.cos((i * Math.PI) / 2 + 0.78) * 0.14, [0, (i * Math.PI) / 2 + 0.78, 0]);
});

const bucket = () => cached('secchiello', (s) => {
  s.cyl('metal', 0xd9dde1, 0.115, 0.085, 0.2, 0, 0.1, 0, undefined, 26);
  s.add('metal', new THREE.TorusGeometry(0.115, 0.007, 8, 28), 0xe9c465, { p: [0, 0.2, 0], r: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 9; i++) s.rbox('gloss', 0xdfeef5, 0.045, 0.045, 0.045, Math.sin(i * 2.4) * 0.066, 0.195, Math.cos(i * 2.4) * 0.066, 0.01, [i, i * 2, 0]);
  bottle(s, 0.02, 0.1, 0, 0.24);
});
/** Bottiglia di champagne: vetro verde scuro, etichetta e capsula dorata. */
function bottle(s: Sculpt, x: number, y: number, z: number, lean = 0) {
  const r: [number, number, number] = [0, 0, -lean], p = (h: number): [number, number, number] => [x + Math.sin(lean) * h, y + Math.cos(lean) * h, z];
  s.cyl('gloss', 0x10301d, 0.043, 0.043, 0.18, ...p(0.09), r, 18);
  s.cyl('gloss', 0x10301d, 0.017, 0.043, 0.075, ...p(0.217), r, 18);
  s.cyl('gloss', 0xd8a93c, 0.0165, 0.0185, 0.1, ...p(0.3), r, 14);
  s.cyl('cloth', 0xf0e3bd, 0.0438, 0.0438, 0.075, ...p(0.1), r, 18);
}

export interface Penthouse { map: GameMap; seats: { x: number; z: number; yaw: number }[]; boss: V3; hat: V3; table: number }
/** L'attico in cima al grattacielo della Nova Leone: vetrate, tavolo lungo e tutta Leonese ai piedi. Il capotavola è verso -Z. */
export function penthouse(): Penthouse {
  const g = new THREE.Group(), s = new Sculpt(), r = rng(2033), X = 6.5, Z = 8, H = 3.7, gold = 0xc79a3c, iron = 0x17181c, T = Math.PI / 2;
  // pavimento di marmo scuro, tappeto, soffitto con gole luminose
  for (let i = 0; i < 10; i++) for (let j = 0; j < 12; j++) s.box('gloss', (i + j) % 2 ? 0x26211f : 0x2f2926, 1.292, 0.04, 1.326, -X + 0.65 + i * 1.3, -0.02, -Z + 0.667 + j * 1.3334);
  s.box('metal', iron, X * 2 + 0.5, 0.3, Z * 2 + 0.5, 0, -0.2, 0);
  s.rbox('cloth', 0x4c1719, 4.3, 0.024, 10.4, 0, 0.012, -0.3, 0.01);
  for (const x of [-2.02, 2.02]) s.box('cloth', gold, 0.05, 0.004, 10.1, x, 0.026, -0.3);
  for (const z of [-5.32, 4.72]) s.box('cloth', gold, 4.09, 0.004, 0.05, 0, 0.026, z);
  s.box('matte', 0x8d8478, X * 2 + 0.4, 0.12, Z * 2 + 0.4, 0, H + 0.06, 0);
  s.box('metal', iron, X * 2 + 1, 0.34, Z * 2 + 1, 0, H + 0.29, 0);
  for (const x of [-2.6, 2.6]) { s.box('matte', 0x3a2618, 0.7, 0.09, Z * 2 - 1.4, x, H - 0.04, 0); s.box('glow', 0xffc987, 0.09, 0.03, Z * 2 - 1.8, x + 0.38, H - 0.03, 0, undefined, 1.15); s.box('glow', 0xffc987, 0.09, 0.03, Z * 2 - 1.8, x - 0.38, H - 0.03, 0, undefined, 1.15); }
  // lampada sospesa sul tavolo
  s.box('metal', gold, 0.07, 0.05, 5.6, 0, 2.78, 0.3);
  s.box('glow', 0xffe2b4, 0.045, 0.02, 5.5, 0, 2.748, 0.3, undefined, 1.7);
  for (const z of [-2.2, 2.8]) s.cyl('metal', iron, 0.008, 0.008, H - 2.8, 0, (H + 2.8) / 2, z, undefined, 6);
  // vetrate a tutta altezza: davanti (-Z) e a destra (+X)
  for (let i = 0; i <= 5; i++) { const x = -X + (i * X * 2) / 5; s.box('metal', iron, i % 5 ? 0.06 : 0.16, H, 0.14, x, H / 2, -Z); }
  for (let i = 0; i <= 6; i++) { const z = -Z + (i * Z * 2) / 6; s.box('metal', iron, 0.14, H, i % 6 ? 0.06 : 0.16, X, H / 2, z); }
  s.box('metal', iron, X * 2, 0.1, 0.16, 0, 0.05, -Z);
  s.box('metal', iron, 0.16, 0.1, Z * 2, X, 0.05, 0);
  s.box('glow', 0xffb765, X * 2 - 0.4, 0.02, 0.03, 0, 0.115, -Z + 0.06, undefined, 0.8);
  const pane = new THREE.MeshBasicMaterial({ color: 0x8fa4bd, transparent: true, opacity: 0.05, depthWrite: false, side: THREE.DoubleSide });
  const p1 = new THREE.Mesh(new THREE.PlaneGeometry(X * 2, H), pane), p2 = new THREE.Mesh(new THREE.PlaneGeometry(Z * 2, H), pane);
  p1.position.set(0, H / 2, -Z);
  p2.position.set(X, H / 2, 0);
  p2.rotation.y = -T;
  g.add(p1, p2);
  // parete di legno con la vecchia mappa del mondo incorniciata
  for (let i = 0; i < 12; i++) { s.box('gloss', i % 2 ? 0x3a2417 : 0x422a1b, 0.12, H, Z / 6 - 0.03, -X, H / 2, -Z + (i + 0.5) * (Z / 6)); s.box('metal', gold, 0.02, H, 0.014, -X + 0.055, H / 2, -Z + (i + 1) * (Z / 6)); }
  s.box('metal', gold, 0.05, 1.86, 3.2, -X + 0.1, 1.95, -2.2);
  s.box('matte', 0x1a120c, 0.055, 1.76, 3.1, -X + 0.105, 1.95, -2.2);
  g.add(plane(2.96, 1.62, oldMap(), -X + 0.14, 1.95, -2.2, T, 0.62));
  s.box('metal', iron, 0.12, 0.05, 1.6, -X + 0.24, 3.0, -2.2);
  s.box('glow', 0xffe0b0, 0.07, 0.02, 1.5, -X + 0.24, 2.97, -2.2, undefined, 1.6);
  // fondo della sala: mobile bar, bottiglie e insegna
  for (let i = 0; i < 10; i++) s.box('gloss', i % 2 ? 0x35200f : 0x3d2716, X / 5 - 0.03, H, 0.14, -X + (i + 0.5) * (X / 5), H / 2, Z);
  s.rbox('gloss', 0x1b1512, 5.4, 0.95, 0.6, 0, 0.475, Z - 0.5, 0.04);
  s.box('gloss', 0xd9d2c4, 5.5, 0.05, 0.68, 0, 0.97, Z - 0.5);
  for (let i = 0; i < 9; i++) bottle(s, -2.3 + i * 0.3 + (i > 4 ? 2.1 : 0), 0.995, Z - 0.55);
  g.add(plane(4.6, 0.86, textTexture(['NOVA LEONE'], '#f0c25a', '#24160d', 1024, 192), 0, 2.45, Z - 0.09, Math.PI));
  // piante negli angoli
  for (const [x, z] of [[-X + 0.7, -Z + 0.8], [X - 0.8, Z - 0.9], [-X + 0.7, Z - 0.9]]) {
    s.cyl('gloss', 0x1d1b1a, 0.26, 0.2, 0.55, x, 0.275, z, undefined, 18);
    for (let i = 0; i < 11; i++) { const a = i * 2.4, l = 0.5 + r() * 0.35; s.add('cloth', new THREE.SphereGeometry(1, 8, 6), i % 2 ? 0x2c4a30 : 0x37593a, { p: [x + Math.sin(a) * 0.26, 0.95 + r() * 0.55, z + Math.cos(a) * 0.26], r: [0.75, a, 0], s: [0.075, l * 0.62, 0.014] }); }
  }
  // tavolo rettangolare: noce lucido, filo dorato e basi massicce
  const L = 7.5;
  s.rbox('gloss', 0x3a2013, 1.5, 0.055, L, 0, 0.7325, 0, 0.02);
  s.box('metal', gold, 1.47, 0.014, L - 0.03, 0, 0.7, 0);
  for (const z of [-2.5, 0, 2.5]) { s.rbox('gloss', 0x22130b, 0.55, 0.68, 0.5, 0, 0.35, z, 0.03); s.box('metal', gold, 0.6, 0.03, 0.55, 0, 0.03, z); }
  s.box('cloth', 0x7b1e20, 0.34, 0.004, L - 0.9, 0, 0.762, 0);
  for (const z of [-1.8, 0.9, 2.9]) { const b = bucket(); b.position.set(0, 0.76, z); g.add(b); }
  bottle(s, -0.14, 0.762, 0.35);
  bottle(s, -0.12, 0.762, 1.45);
  for (const z of [-0.5, 1.9]) { s.cyl('gloss', 0xf0ece2, 0.055, 0.04, 0.12, 0.02, 0.82, z, undefined, 16); for (let i = 0; i < 9; i++) s.sph('cloth', i % 3 ? 0xc8322e : 0xefe6d6, 0.036, 0.02 + Math.sin(i * 2.4) * 0.06, 0.9 + (i % 3) * 0.022, z + Math.cos(i * 2.4) * 0.06, undefined, 8); }
  // posti a sedere: quattro per lato, guardando il centro del tavolo
  const seats = [-1, 1].flatMap((x) => [-2.75, -0.95, 0.85, 2.65].map((z) => ({ x: x * 1.13, z, yaw: -x * T })));
  for (const q of seats) {
    const c = chair();
    c.position.set(q.x, 0, q.z);
    c.rotation.y = q.yaw + Math.sign(q.x) * 0.2;
    g.add(c);
    const e = Math.sign(q.x);
    s.box('cloth', 0xe9e4d8, 0.2, 0.004, 0.3, e * 0.55, 0.762, q.z + 0.12, [0, r() * 0.2 - 0.1, 0]);
    s.cyl('gloss', 0x101114, 0.004, 0.004, 0.14, e * 0.42, 0.768, q.z + 0.12, [T, 0, 0.3], 6);
  }
  // tetto: eliporto con la Gina, antenna; facciata: insegna e bordi luminosi
  const roof = H + 0.47;
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 10.5).rotateX(-T), new THREE.MeshStandardMaterial({ map: helipadTex(), roughness: 0.9 }));
  pad.position.set(0, roof + 0.02, 1.6);
  g.add(pad);
  const heli = heliModel();
  heli.root.position.set(0, roof + 0.03, 2.6);
  heli.root.rotation.y = 2.5;
  g.add(still(heli.root));
  s.cyl('metal', 0x2b2d31, 0.05, 0.12, 8, -5.8, roof + 4, 7, undefined, 8);
  s.sph('glow', 0xff3a22, 0.16, -5.8, roof + 8.1, 7, undefined, 8, 3);
  for (const y of [roof - 0.02, -0.4]) { for (const z of [-Z - 0.53, Z + 0.53]) s.box('glow', 0xffa84a, X * 2 + 1.1, 0.07, 0.05, 0, y, z, undefined, 1.8); for (const x of [-X - 0.53, X + 0.53]) s.box('glow', 0xffa84a, 0.05, 0.07, Z * 2 + 1.1, x, y, 0, undefined, 1.8); }
  g.add(s.build());

  // città vista dall'alto: palazzi con le finestre accese, strade illuminate e mare all'orizzonte
  const base = -96, styles = facades(), mats = styles.map((f) => new THREE.MeshStandardMaterial({ map: f.map, emissiveMap: f.glow, emissive: 0xffffff, emissiveIntensity: 1, roughnessMap: f.surf, metalnessMap: f.surf, roughness: 1, metalness: 1 }));
  const q = styles.map(() => ({ p: [] as number[], n: [] as number[], u: [] as number[] })), tops = new Sculpt();
  const tower = (k: number, x: number, z: number, w: number, d: number, y1: number) => {
    const o = q[k], u0 = Math.floor(r() * 8) / 8, v0 = Math.floor(r() * 8) / 8;
    for (const [nx, nz, len] of [[0, 1, w], [1, 0, d], [0, -1, w], [-1, 0, d]]) {
      const cx = x + (nx * w) / 2, cz = z + (nz * d) / 2, tx = nz, tz = -nx, a = -len / 2, b = len / 2, U = Math.max(1, Math.round(len / 3)) / 8, V = (y1 - base) / 25.6;
      const P = (t: number, y: number) => [cx + tx * t, y, cz + tz * t];
      o.p.push(...P(a, base), ...P(b, base), ...P(b, y1), ...P(a, base), ...P(b, y1), ...P(a, y1));
      for (let i = 0; i < 6; i++) o.n.push(nx, 0, nz);
      o.u.push(u0, v0, u0 + U, v0, u0 + U, v0 + V, u0, v0, u0 + U, v0 + V, u0, v0 + V);
    }
    tops.box('matte', 0x26282d, w + 0.3, 0.8, d + 0.3, x, y1, z);
    if (y1 > -40 && (x || z)) tops.sph('glow', 0xff3a22, 0.32, x, y1 + 1.6, z, undefined, 6, 3);
  };
  tower(4, 0, 0, X * 2 + 0.6, Z * 2 + 0.6, -0.42);
  // i grattacieli più alti chiudono l'orizzonte dietro il capotavola
  for (let i = 0; i < 34; i++) { const d = 95 + r() * 190, a = -Math.PI / 2 + (r() - 0.5) * 2.3; tower(r() < 0.6 ? 4 : 2, Math.cos(a) * d, Math.sin(a) * d, 13 + r() * 7, 13 + r() * 7, -8 + r() * (d > 150 ? 44 : 20)); }
  for (let i = 0; i < 210; i++) {
    const a = r() * 6.283, d = 34 + Math.pow(r(), 0.75) * 330, x = Math.round((Math.cos(a) * d) / 17) * 17, z = Math.round((Math.sin(a) * d) / 17) * 17;
    if (Math.max(Math.abs(x), Math.abs(z)) < 30 || z < -290) continue;
    let y1 = base + 14 + Math.pow(r(), 2.1) * 108 * Math.max(0.35, 1 - d / 520);
    // davanti alla telecamera che inquadra la torre resta sgombro
    if (x > -20 && z < 16 && d < 150) y1 = Math.min(y1, -30 - r() * 16);
    tower(r() < 0.45 ? 4 : Math.floor(r() * 6), x, z, 10 + r() * 4, 10 + r() * 4, Math.min(y1, 9));
  }
  q.forEach((o, i) => {
    if (!o.p.length) return;
    const b = new THREE.BufferGeometry();
    b.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3));
    b.setAttribute('normal', new THREE.Float32BufferAttribute(o.n, 3));
    b.setAttribute('uv', new THREE.Float32BufferAttribute(o.u, 2));
    g.add(new THREE.Mesh(b, mats[i]));
  });
  g.add(still(tops.build(false)));
  g.add(streets(base, r));
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(2400, 1000).rotateX(-T), new THREE.MeshStandardMaterial({ color: 0x1a2436, roughness: 0.28, metalness: 0.75 }));
  sea.position.set(0, base + 0.6, -800);
  g.add(sea);
  for (let i = 0; i < 6; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(), color: 0xffd9a0, blending: THREE.AdditiveBlending, depthWrite: false })); m.position.set(-190 + i * 74 + r() * 30, base + 5, -340 - r() * 130); m.scale.setScalar(9); g.add(m); }

  const map = set(g, [[0, -3.2], [0, 0.4], [0, 3.6], [-4.4, -4.5], [4.4, -4.5], [-4.4, 4]].map(([x, z]) => v3(x, 2.6, z)), mats);
  return { map, seats, boss: v3(0, 0, -L / 2 - 0.36), hat: v3(0.5, 0.766, -2.75), table: 0.76 };
}
/** Piano stradale: isolati scuri, viali con lampioni e scie di fari. */
function streets(y: number, r: () => number) {
  const N = 1024, c = document.createElement('canvas');
  c.width = c.height = N;
  const x = c.getContext('2d')!;
  x.fillStyle = '#0c0e14';
  x.fillRect(0, 0, N, N);
  for (let i = 0; i < 16; i++) {
    const p = i * 64 + 32, big = i % 4 === 0;
    x.fillStyle = big ? 'rgba(255,170,90,.34)' : 'rgba(255,160,80,.13)';
    x.fillRect(p - (big ? 6 : 3), 0, big ? 12 : 6, N);
    x.fillRect(0, p - (big ? 6 : 3), N, big ? 12 : 6);
    for (let k = 0; k < 64; k++) { x.fillStyle = `rgba(255,205,140,${0.5 + r() * 0.5})`; x.fillRect(p - 4, k * 16, 3, 3); x.fillRect(k * 16, p + 2, 3, 3); }
    if (big) for (let k = 0; k < 40; k++) { x.fillStyle = k % 2 ? '#fff2d0' : '#ff4a30'; x.fillRect(p + (k % 2 ? 3 : -5), r() * N, 2, 5); x.fillRect(r() * N, p + (k % 2 ? 3 : -5), 5, 2); }
  }
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.8 ? '255,200,130' : '150,200,255'},${r() * 0.55})`; x.fillRect(r() * N, r() * N, 2, 2); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 2.6);
  t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1088, 707).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: t }));
  m.material.color.setScalar(1.5);
  m.position.set(0, y + 0.2, 53);
  return m;
}

/** Stanza d'ospedale: letto con la testiera a -Z, finestra a destra, monitor e la sedia di chi ha aspettato. */
export function hospital(): GameMap {
  const g = new THREE.Group(), s = new Sculpt(), X = 3.1, Z = 2.7, H = 2.9;
  s.box('gloss', 0xaebbbd, X * 2, 0.04, Z * 2, 0, -0.02, 0);
  s.box('matte', 0xdfe3e0, X * 2, 0.1, Z * 2, 0, H + 0.05, 0);
  const wall = (x: number, z: number, w: number, d: number) => { s.box('matte', 0xcfd9d8, w, H, d, x, H / 2, z); s.box('matte', 0x7fa3a4, w + 0.02, 1.05, d + 0.02, x, 0.525, z); s.box('matte', 0xe9ecea, w + 0.03, 0.05, d + 0.03, x, 1.07, z); };
  wall(0, -Z, X * 2, 0.12);
  wall(0, Z, X * 2, 0.12);
  wall(-X, 0, 0.12, Z * 2);
  // parete della finestra: il sole entra attraverso le veneziane
  s.box('matte', 0x7fa3a4, 0.12, 0.95, Z * 2, X, 0.475, 0);
  s.box('matte', 0xcfd9d8, 0.12, 0.5, Z * 2, X, H - 0.25, 0);
  for (const z of [-2.1, 2.1]) s.box('matte', 0xcfd9d8, 0.12, H, 1.2, X, H / 2, z);
  s.box('gloss', 0xf1f3f1, 0.2, 0.05, 3.1, X - 0.05, 0.96, 0);
  for (let i = 0; i < 13; i++) s.box('matte', 0xeef0ec, 0.05, 0.012, 3, X - 0.09, 1.12 + i * 0.1, 0, [0, 0, 0.7]);
  const sky = plane(9, 5, textTexture([''], '#fff', '#dfe6e2', 8, 8), X + 2.4, 1.6, 0, -Math.PI / 2, 1.25);
  g.add(sky);
  // letto: materasso inclinato, sponde, coperta sulle gambe immobili
  const y = 0.62;
  s.box('metal', 0xaab4b8, 1, 0.07, 2.1, 0, 0.42, 0.05);
  for (const x of [-0.42, 0.42]) for (const z of [-0.85, 0.95]) { s.cyl('metal', 0x8d979b, 0.022, 0.022, 0.4, x, 0.22, z); s.cyl('matte', 0x22262a, 0.05, 0.05, 0.04, x, 0.05, z, [0, 0, Math.PI / 2], 14); }
  s.rbox('cloth', 0xe8ecec, 0.94, 0.15, 1.24, 0, y - 0.09, 0.48, 0.05);
  s.rbox('cloth', 0xe8ecec, 0.94, 0.14, 0.95, 0, y + 0.16, -0.5, 0.05, [0.62, 0, 0]);
  s.rbox('cloth', 0xf6f7f5, 0.62, 0.15, 0.36, 0, y + 0.52, -0.86, 0.07, [0.62, 0, 0]);
  s.rbox('cloth', 0x8fb0bd, 0.98, 0.13, 1.12, 0, y + 0.075, 0.55, 0.06);
  for (const x of [-0.1, 0.1]) { s.cap('cloth', 0x8fb0bd, 0.095, 0.74, x, y + 0.13, 0.5, [Math.PI / 2, 0, 0]); s.sph('cloth', 0x8fb0bd, 0.085, x, y + 0.18, 0.93, [0.8, 1.3, 0.8]); }
  s.rbox('cloth', 0xf6f7f5, 0.99, 0.05, 0.16, 0, y + 0.13, 0.02, 0.02);
  s.rbox('metal', 0xdfe5e6, 1.02, 0.6, 0.05, 0, 0.72, 1.14, 0.02);
  s.rbox('metal', 0xdfe5e6, 1.02, 0.95, 0.05, 0, 0.85, -1.14, 0.02);
  for (const x of [-0.52, 0.52]) { s.cyl('metal', 0xb9c3c7, 0.013, 0.013, 0.8, x, y + 0.3, 0.1, [Math.PI / 2, 0, 0]); for (const z of [-0.28, 0.1, 0.48]) s.cyl('metal', 0xb9c3c7, 0.009, 0.009, 0.28, x, y + 0.16, z); }
  // monitor del cuore, flebo, comodino con la mappa e il cappello
  s.cyl('metal', 0xb9c3c7, 0.018, 0.018, 1.5, -0.98, 0.75, -0.85);
  s.cyl('metal', 0x5b6468, 0.2, 0.22, 0.04, -0.98, 0.03, -0.85, undefined, 16);
  s.rbox('gloss', 0x1a1e22, 0.46, 0.34, 0.09, -0.98, 1.5, -0.85, 0.03, [0, 0.75, 0]);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 176;
  const q = c.getContext('2d')!;
  q.fillStyle = '#04100c';
  q.fillRect(0, 0, 256, 176);
  q.lineWidth = 4;
  for (const [col, yy, k] of [['#5dffa0', 52, 30], ['#58c8ff', 118, 10]] as const) { q.strokeStyle = col; q.beginPath(); for (let i = 0; i <= 256; i += 2) { const f = (i % 64) / 64; q.lineTo(i, yy - (k > 20 ? (f > 0.4 && f < 0.46 ? k : f > 0.46 && f < 0.52 ? -k * 0.5 : 0) : Math.sin(f * 6.28) * k)); } q.stroke(); }
  q.fillStyle = '#5dffa0';
  q.font = '700 34px Arial';
  q.fillText('72', 206, 166);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const scr = plane(0.4, 0.28, t, -0.947, 1.5, -0.816, 0.75, 1.5);
  g.add(scr);
  s.cyl('metal', 0xc9d2d5, 0.012, 0.012, 1.9, 0.86, 0.95, -1.0);
  s.rbox('glass', 0xbcd8e0, 0.13, 0.22, 0.05, 0.86, 1.78, -0.97, 0.02);
  s.cyl('gloss', 0xe2f0f3, 0.004, 0.004, 0.95, 0.68, 1.3, -0.78, [0.35, 0, -0.42], 6);
  s.rbox('matte', 0xe6e2d6, 0.5, 0.62, 0.42, 0.98, 0.31, -0.45, 0.03);
  s.box('matte', 0xb9b3a2, 0.52, 0.03, 0.44, 0.98, 0.635, -0.45);
  const m = plane(0.36, 0.2, oldMap(), 0.92, 0.654, -0.36, 0);
  m.rotation.set(-Math.PI / 2, 0, 0.25);
  g.add(m);
  const hat = hatModel();
  hat.position.set(1.06, 0.655, -0.56);
  g.add(hat);
  s.cyl('gloss', 0xd9e8ea, 0.03, 0.026, 0.1, 0.8, 0.7, -0.56, undefined, 14);
  // sedia della veglia, con la coperta di chi ci ha dormito
  s.rbox('cloth', 0x4d6b70, 0.56, 0.12, 0.54, -1.9, 0.42, 0.9, 0.05);
  s.rbox('cloth', 0x4d6b70, 0.12, 0.62, 0.54, -2.15, 0.74, 0.9, 0.05);
  s.rbox('cloth', 0xb0563a, 0.4, 0.07, 0.42, -1.86, 0.51, 0.9, 0.03);
  for (const a of [-0.2, 0.2]) for (const b of [-0.2, 0.2]) s.cyl('metal', 0x6d777b, 0.014, 0.014, 0.38, -1.9 + a, 0.19, 0.9 + b);
  s.rbox('gloss', 0xdfe3df, 0.06, 2.15, 1, -X + 0.08, 1.08, 1.4, 0.02);
  s.sph('metal', 0x9aa4a8, 0.03, -X + 0.14, 1.02, 1.75);
  s.box('glow', 0xf4f8ff, 1.2, 0.03, 0.3, 0, H - 0.03, 0.7, undefined, 1.1);
  g.add(s.build());
  return set(g, [v3(0, 2.5, 0.7), v3(-1.6, 2.4, 1.4), v3(1.6, 2.2, 1.2), v3(0, 2.4, -1.6)]);
}
