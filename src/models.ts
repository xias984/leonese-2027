import * as THREE from 'three';
import { cached } from './util';
import type { WeaponId } from './weapons';

/** Carrozzeria estrusa dal profilo laterale: niente scatole. Lunghezza lungo Z. */
function profile(pts: [number, number][], width: number, bevel = 0.09) {
  const sh = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: width - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 });
  g.translate(0, 0, -(width - bevel * 2) / 2);
  g.rotateY(-Math.PI / 2);
  return g;
}

/** Armi: canna lungo +Z, impugnatura all'origine. */
export const GUN_LEN: Record<string, number> = { pistola: 0.34, fucile: 0.75, pompa: 0.8, plasma: 0.82, multirazzo: 0.85, onda: 0.8, rpg: 0.95 };
export function gunModel(id: WeaponId | 'rpg'): THREE.Group {
  return cached('gun:' + id, (s) => {
    const D = 0x1b1d1f, G = 0x34383b;
    switch (id) {
      case 'pistola':
        s.box('metal', D, 0.035, 0.05, 0.25, 0, 0.06, 0.14);
        s.box('metal', G, 0.03, 0.03, 0.24, 0, 0.03, 0.14);
        s.box('matte', 0x121212, 0.034, 0.14, 0.055, 0, -0.04, 0.02, [0.2, 0, 0]);
        break;
      case 'fucile':
        s.box('metal', D, 0.05, 0.085, 0.34, 0, 0.05, 0.1);
        s.box('matte', 0x23262a, 0.055, 0.06, 0.24, 0, 0.055, 0.38);
        s.cyl('metal', D, 0.012, 0.012, 0.28, 0, 0.065, 0.62, [Math.PI / 2, 0, 0], 8);
        s.cyl('metal', D, 0.02, 0.02, 0.07, 0, 0.065, 0.73, [Math.PI / 2, 0, 0], 8);
        s.box('matte', 0x121212, 0.036, 0.13, 0.05, 0, -0.04, 0, [0.25, 0, 0]);
        s.box('metal', G, 0.034, 0.18, 0.07, 0, -0.07, 0.17, [-0.2, 0, 0]);
        s.box('matte', 0x23262a, 0.045, 0.1, 0.2, 0, 0.03, -0.18);
        s.box('metal', D, 0.03, 0.045, 0.13, 0, 0.125, 0.12);
        s.cyl('gloss', 0x7a2f22, 0.017, 0.017, 0.01, 0, 0.13, 0.19, [Math.PI / 2, 0, 0], 8);
        break;
      case 'pompa':
        s.box('metal', D, 0.05, 0.075, 0.26, 0, 0.05, 0.08);
        s.cyl('metal', D, 0.02, 0.02, 0.6, 0, 0.075, 0.48, [Math.PI / 2, 0, 0], 8);
        s.cyl('metal', G, 0.017, 0.017, 0.5, 0, 0.035, 0.44, [Math.PI / 2, 0, 0], 8);
        s.cyl('matte', 0x5a3a20, 0.034, 0.034, 0.18, 0, 0.035, 0.4, [Math.PI / 2, 0, 0], 8);
        s.box('matte', 0x5a3a20, 0.045, 0.1, 0.3, 0, 0, -0.18, [0.18, 0, 0]);
        break;
      case 'plasma':
        s.rbox('metal', 0x3c4650, 0.09, 0.12, 0.42, 0, 0.06, 0.1, 0.03);
        for (let i = 0; i < 5; i++) s.add('glow', new THREE.TorusGeometry(0.045, 0.01, 6, 14), 0x35e4ff, { p: [0, 0.07, 0.38 + i * 0.075] }, 3);
        s.cyl('metal', 0x59636e, 0.022, 0.026, 0.46, 0, 0.07, 0.54, [Math.PI / 2, 0, 0], 10);
        s.cyl('glow', 0x35e4ff, 0.03, 0.03, 0.2, 0, 0.14, 0.08, [Math.PI / 2, 0, 0], 10, 2.2);
        s.box('matte', 0x15181b, 0.045, 0.15, 0.06, 0, -0.05, 0, [0.25, 0, 0]);
        s.box('matte', 0x23282d, 0.06, 0.12, 0.18, 0, 0.03, -0.18);
        break;
      case 'multirazzo':
        for (const [a, b] of [[-0.06, 0.04], [0.06, 0.04], [-0.06, 0.16], [0.06, 0.16]]) {
          s.cyl('metal', 0x2b2e34, 0.056, 0.056, 0.95, a, b, 0.32, [Math.PI / 2, 0, 0], 12);
          s.cyl('matte', 0x090909, 0.045, 0.045, 0.02, a, b, 0.8, [Math.PI / 2, 0, 0], 12);
          s.cyl('gloss', 0xb33a22, 0.012, 0.04, 0.09, a, b, 0.79, [Math.PI / 2, 0, 0], 10);
        }
        s.box('matte', 0x17191d, 0.27, 0.28, 0.06, 0, 0.1, 0.1);
        s.box('matte', 0x17191d, 0.27, 0.28, 0.06, 0, 0.1, 0.6);
        s.box('matte', 0x121212, 0.045, 0.16, 0.06, 0, -0.09, 0);
        break;
      case 'onda':
        s.rbox('metal', 0x54402c, 0.12, 0.15, 0.44, 0, 0.06, 0.1, 0.04);
        s.cyl('metal', 0xb58a35, 0.19, 0.06, 0.24, 0, 0.07, 0.66, [Math.PI / 2, 0, 0], 20);
        s.cyl('glow', 0xffa02e, 0.13, 0.13, 0.02, 0, 0.07, 0.775, [Math.PI / 2, 0, 0], 20, 2.4);
        for (let i = 0; i < 3; i++) s.add('glow', new THREE.TorusGeometry(0.075, 0.012, 6, 16), 0xffa02e, { p: [0, 0.07, 0.36 + i * 0.07] }, 2.4);
        s.cyl('metal', 0x8a6b2c, 0.05, 0.05, 0.42, 0, 0.07, 0.42, [Math.PI / 2, 0, 0], 12);
        s.box('matte', 0x15181b, 0.045, 0.15, 0.06, 0, -0.06, 0, [0.25, 0, 0]);
        break;
      default:
        s.cyl('metal', 0x2b2e34, 0.055, 0.055, 1.1, 0, 0.1, 0.25, [Math.PI / 2, 0, 0], 12);
        s.cyl('matte', 0x5b3e23, 0.07, 0.07, 0.3, 0, 0.1, 0.15, [Math.PI / 2, 0, 0], 12);
        s.cyl('gloss', 0x6d6a3a, 0.01, 0.09, 0.22, 0, 0.1, 0.9, [Math.PI / 2, 0, 0], 12);
        s.box('matte', 0x121212, 0.04, 0.15, 0.05, 0, -0.03, 0);
    }
  });
}

const BLUR_G = new THREE.CircleGeometry(4.95, 40).rotateX(-Math.PI / 2), BLUR_M = new THREE.MeshBasicMaterial({ color: 0x0c0d0e, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false });
BLUR_G.userData.shared = BLUR_M.userData.shared = true;
export interface HeliModel { root: THREE.Group; rotor: THREE.Object3D; tail: THREE.Object3D; }
export function heliModel(hostile = false): HeliModel {
  const base = hostile ? 0x24272c : 0x15171c, trim = hostile ? 0x9be02a : 0xb58a35;
  const root = cached('heli:' + hostile, (s) => {
    s.sph('gloss', base, 1.15, 0, 1.75, 0.3, [0.95, 0.95, 1.75], 24);
    s.sph('gloss', 0x0b1216, 1.02, 0, 1.92, 1.15, [0.93, 0.86, 1.2], 24);
    s.box('gloss', base, 0.09, 1.5, 0.12, 0, 2.1, 2.05, [-0.75, 0, 0]);
    s.rbox('gloss', base, 1.1, 0.75, 2.2, 0, 2.85, -0.35, 0.3);
    s.cyl('gloss', base, 0.2, 0.55, 4.6, 0, 2.05, -3.7, [-Math.PI / 2, 0, 0], 14);
    s.box('gloss', trim, 0.5, 0.12, 4, 0, 2.02, -3.6);
    s.box('gloss', base, 0.12, 1.7, 0.75, 0, 2.75, -5.95, [-0.35, 0, 0]);
    s.box('gloss', trim, 0.14, 0.4, 0.75, 0, 3.4, -6.2, [-0.35, 0, 0]);
    s.box('gloss', base, 2.3, 0.08, 0.55, 0, 2.15, -5.2);
    s.cyl('metal', 0x2b2d2f, 0.09, 0.13, 0.7, 0, 3.5, -0.1);
    for (const sd of [-1, 1]) {
      s.cyl('metal', 0x17191a, 0.06, 0.06, 3.8, sd * 1.15, 0.08, 0.1, [Math.PI / 2, 0, 0], 8);
      s.cyl('metal', 0x17191a, 0.06, 0.06, 0.6, sd * 1.15, 0.24, 2.2, [0.95, 0, 0], 8);
      for (const zz of [-0.9, 1]) s.cyl('metal', 0x17191a, 0.05, 0.05, 1.05, sd * 0.93, 0.55, zz, [0, 0, sd * 0.45], 8);
      s.box('gloss', base, 1.1, 0.1, 0.8, sd * 1.4, 1.65, -0.2);
      s.cyl('metal', 0x22252a, 0.24, 0.24, 1.3, sd * 1.75, 1.4, 0, [Math.PI / 2, 0, 0], 14);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * 6.283;
        s.cyl('matte', 0x050505, 0.06, 0.06, 0.03, sd * 1.75 + Math.cos(a) * 0.13, 1.4 + Math.sin(a) * 0.13, 0.66, [Math.PI / 2, 0, 0], 8);
      }
      s.box('gloss', 0x0b1216, 0.06, 0.65, 0.95, sd * 1.06, 2.05, 0.05);
      s.box('glow', sd > 0 ? 0x33ff66 : 0xff3322, 0.12, 0.08, 0.12, sd * 1.97, 1.68, -0.2, undefined, 3);
    }
    s.cyl('metal', 0x1a1c1e, 0.05, 0.05, 1.1, 0, 0.85, 2, [Math.PI / 2, 0, 0], 8);
    s.sph('metal', 0x26292b, 0.2, 0, 0.88, 1.55);
    s.cyl('metal', 0x3b3d3f, 0.16, 0.2, 0.5, 0.4, 3, -1.5, [Math.PI / 2, 0, 0], 10);
    s.cyl('metal', 0x3b3d3f, 0.16, 0.2, 0.5, -0.4, 3, -1.5, [Math.PI / 2, 0, 0], 10);
  });
  const rotor = cached('rotor', (s) => {
    s.cyl('metal', 0x2b2d2f, 0.22, 0.22, 0.18, 0, 0, 0);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      s.box('matte', 0x17191a, 0.28, 0.045, 4.9, Math.sin(a) * 2.5, 0.03, Math.cos(a) * 2.5, [0, a, 0.05]);
      s.box('matte', 0xc9a03a, 0.285, 0.05, 0.35, Math.sin(a) * 4.8, 0.03, Math.cos(a) * 4.8, [0, a, 0.05]);
    }
  });
  rotor.position.set(0, 3.88, -0.1);
  const tail = cached('tailrotor', (s) => {
    for (let i = 0; i < 2; i++) s.box('matte', 0x17191a, 0.04, 1.7, 0.16, 0, 0, 0, [(i * Math.PI) / 2, 0, 0]);
  });
  tail.position.set(0.16, 2.7, -6);
  const blur = new THREE.Mesh(BLUR_G, BLUR_M);
  blur.name = 'blur';
  rotor.add(blur);
  root.add(rotor, tail);
  return { root, rotor, tail };
}

/** Postazioni delle gang rivali. `head` ruota verso il giocatore. */
export type StructKind = 'antiaerea' | 'radar' | 'motovedetta' | 'blindato' | 'generatore';
export function structModel(k: StructKind): { root: THREE.Group; head?: THREE.Object3D } {
  const root = new THREE.Group();
  let head: THREE.Object3D | undefined;
  if (k === 'antiaerea') {
    root.add(cached('aa', (s) => {
      s.cyl('matte', 0x24262b, 2, 2.3, 0.7, 0, 0.35, 0, undefined, 12);
      s.cyl('metal', 0x2b2e34, 0.7, 1, 0.8, 0, 1, 0);
    }));
    head = cached('aah', (s) => {
      s.rbox('metal', 0x1f2126, 1.7, 1, 1.7, 0, 0.4, 0, 0.12);
      for (const x of [-0.65, 0.65]) {
        s.box('metal', 0x2b2e34, 0.55, 0.55, 2.1, x * 1.6, 0.75, 0.2, [-0.45, 0, 0]);
        for (const q of [-0.12, 0.12]) s.cyl('metal', 0x15171a, 0.06, 0.08, 2.6, x * 1.6 + q, 1.45, 1.75, [Math.PI / 2 - 0.45, 0, 0], 8);
      }
      s.box('glow', 0xff3a22, 0.3, 0.12, 0.05, 0, 0.6, 0.87, undefined, 3);
    });
    head.position.y = 1.4;
  } else if (k === 'radar') {
    root.add(cached('radar', (s) => {
      s.box('metal', 0x1f2126, 3.4, 1.5, 5, 0, 1.2, 0);
      for (const x of [-1.6, 1.6]) for (const z of [-1.6, 0, 1.6]) s.cyl('matte', 0x111111, 0.5, 0.5, 0.4, x, 0.5, z, [0, 0, Math.PI / 2]);
      s.cyl('metal', 0x2b2d2f, 0.22, 0.3, 1.6, 0, 2.7, -0.6);
    }));
    head = cached('radarh', (s) => {
      s.add('metal', new THREE.SphereGeometry(2, 20, 10, 0, 6.283, 0, 0.95), 0xd6d8da, { r: [-Math.PI / 2 - 0.3, 0, 0], p: [0, 0.6, 1.2] });
      s.add('metal', new THREE.SphereGeometry(1.97, 20, 10, 0, 6.283, 0, 0.95).scale(-1, 1, 1), 0x9ea2a6, { r: [-Math.PI / 2 - 0.3, 0, 0], p: [0, 0.6, 1.2] });
      s.cyl('metal', 0x26292b, 0.04, 0.04, 1.5, 0, 0.8, 0.8, [1.3, 0, 0], 6);
      s.sph('glow', 0xff3a22, 0.12, 0, 1, 1.5, undefined, 8, 3);
    });
    head.position.set(0, 3.6, -0.6);
  } else if (k === 'motovedetta') {
    root.add(cached('boat', (s) => {
      const sh = new THREE.Shape([[-1.7, -5], [1.7, -5], [2, 1], [1.2, 4], [0, 6.2], [-1.2, 4], [-2, 1]].map(([a, b]) => new THREE.Vector2(a, b)));
      s.add('metal', new THREE.ExtrudeGeometry(sh, { depth: 1.7, bevelEnabled: false }).rotateX(Math.PI / 2), 0xd9dbdc, { p: [0, 1.3, 0], r: [0, 0, 0], s: [1, 1, 1] });
      s.rbox('metal', 0x1d1f24, 2.4, 1.8, 3, 0, 2.1, -1.4, 0.15);
      s.box('gloss', 0x0b1216, 2.45, 0.6, 2, 0, 2.5, -0.8);
      s.cyl('metal', 0x333333, 0.05, 0.05, 2.4, 0, 4.1, -2);
      s.box('glow', 0xff3a22, 0.2, 0.2, 0.2, 0, 5.3, -2, undefined, 3);
    }));
    head = cached('boath', (s) => {
      s.rbox('metal', 0x2b2e34, 1, 0.7, 1, 0, 0.35, 0, 0.1);
      s.cyl('metal', 0x15171a, 0.08, 0.1, 2, 0, 0.6, 1.1, [Math.PI / 2 - 0.4, 0, 0], 8);
    });
    head.position.set(0, 1.4, 2.2);
  } else if (k === 'blindato') {
    root.add(cached('apc', (s) => {
      // furgone portavalori rubato e dipinto di nero, con i neon della gang
      s.add('paint', profile([[-3.1, 0.55], [1.3, 0.55], [1.3, 2.35], [-3.1, 2.35]], 2.7, 0.1), 0x15171b);
      s.add('paint', profile([[1.35, 0.55], [3.1, 0.55], [3.1, 1.25], [2.35, 2.05], [1.35, 2.15]], 2.5, 0.1), 0x1c1f24);
      s.box('glass', 0x0b1216, 2.1, 0.62, 0.06, 0, 1.68, 2.78, [-0.75, 0, 0]);
      for (const x of [-1.3, 1.3]) {
        for (const z of [-2.1, 2.05]) { s.cyl('matte', 0x101112, 0.52, 0.52, 0.36, x * 0.96, 0.52, z, [0, 0, Math.PI / 2], 16); s.cyl('metal', 0x8d9092, 0.26, 0.26, 0.4, x * 0.96, 0.52, z, [0, 0, Math.PI / 2], 8); }
        s.box('glow', 0xb4ff2e, 0.03, 0.05, 4, x * 1.05, 1.1, -0.9, undefined, 1.6);
        s.box('matte', 0x08090a, 0.03, 0.4, 0.7, x * 1.05, 1.75, -0.6);
      }
      s.box('glow', 0xe8f4ff, 2, 0.06, 0.06, 0, 1.12, 3.2, undefined, 2);
      s.box('metal', 0x3a3e43, 2.6, 0.3, 0.22, 0, 0.62, 3.2);
    }));
    head = cached('apch', (s) => {
      s.cyl('metal', 0x3c3f38, 0.8, 1.1, 0.7, 0, 0.35, 0, undefined, 10);
      s.cyl('metal', 0x15171a, 0.07, 0.09, 2.6, 0, 0.42, 1.8, [Math.PI / 2, 0, 0], 10);
      s.box('glow', 0xff3a22, 0.35, 0.1, 0.06, 0, 0.5, 0.85, undefined, 3);
    });
    head.position.y = 2.15;
  } else {
    root.add(cached('gen', (s) => {
      s.rbox('metal', 0x25282d, 2.4, 1.9, 1.6, 0, 1, 0, 0.1);
      for (let i = 0; i < 4; i++) s.box('glow', 0xb4ff2e, 0.3, 1.1, 0.06, -0.8 + i * 0.53, 1.05, 0.82, undefined, 2);
      s.cyl('metal', 0x26292b, 0.14, 0.14, 1.2, 0.8, 2.4, 0);
      s.cyl('metal', 0x26292b, 0.14, 0.14, 1.2, -0.8, 2.4, 0);
    }));
  }
  if (head) root.add(head);
  return { root, head };
}

export function pickupModel(kind: 'medikit' | 'corazza') {
  return cached('pick:' + kind, (s) => {
    if (kind === 'medikit') {
      s.rbox('matte', 0xe4e2da, 0.6, 0.4, 0.42, 0, 0, 0, 0.06);
      s.box('glow', 0xff3b30, 0.3, 0.09, 0.44, 0, 0, 0, undefined, 1.6);
      s.box('glow', 0xff3b30, 0.09, 0.28, 0.44, 0, 0, 0, undefined, 1.6);
    } else {
      s.rbox('matte', 0x2b3a4a, 0.5, 0.55, 0.22, 0, 0, 0, 0.08);
      s.box('glow', 0x4aa8ff, 0.34, 0.08, 0.24, 0, 0.08, 0, undefined, 2);
      s.box('glow', 0x4aa8ff, 0.34, 0.08, 0.24, 0, -0.1, 0, undefined, 2);
    }
  });
}

/** Oggetti da raccogliere o da difendere. */
export type PropKind = 'cassa' | 'fusibile' | 'borsa' | 'pizza' | 'centralina' | 'valvola' | 'galleggiante' | 'gatto';
export function propModel(k: PropKind) {
  return cached('prop:' + k, (s) => {
    if (k === 'galleggiante') {
      s.sph('gloss', 0xe8412c, 0.16, 0, 0, 0);
      s.sph('gloss', 0xf4f0e6, 0.155, 0, -0.05, 0, [1, 0.8, 1]);
      s.cyl('glow', 0xffe066, 0.02, 0.02, 0.4, 0, 0.3, 0, undefined, 6, 2);
    } else if (k === 'gatto') {
      s.cap('cloth', 0xc9762c, 0.1, 0.24, 0, 0.24, 0, [Math.PI / 2, 0, 0]);
      s.sph('cloth', 0xd98838, 0.1, 0, 0.36, 0.22);
      for (const x of [-0.05, 0.05]) { s.cyl('cloth', 0xc9762c, 0.005, 0.035, 0.08, x, 0.47, 0.21, undefined, 6); s.sph('glow', 0x9dff7a, 0.014, x * 0.8, 0.38, 0.31, undefined, 6, 1.4); for (const z of [-0.14, 0.14]) s.cyl('cloth', 0xe6d8c0, 0.025, 0.03, 0.22, x * 1.3, 0.11, z, undefined, 6); }
      s.cyl('cloth', 0xc9762c, 0.02, 0.03, 0.36, 0, 0.42, -0.24, [-0.35, 0, 0], 6);
    } else if (k === 'cassa') {
      s.rbox('matte', 0x2a2d33, 0.9, 0.55, 0.6, 0, 0, 0, 0.05);
      for (const x of [-0.3, 0.3]) s.box('metal', 0x101214, 0.07, 0.58, 0.63, x, 0, 0);
      s.box('glow', 0xffc23c, 0.24, 0.1, 0.62, 0, 0.02, 0, undefined, 1.6);
    } else if (k === 'fusibile') {
      s.cyl('glass', 0x9fd0e0, 0.13, 0.13, 0.5, 0, 0, 0, undefined, 14);
      s.cyl('glow', 0x58d8ff, 0.05, 0.05, 0.46, 0, 0, 0, undefined, 8, 3);
      for (const y of [-0.27, 0.27]) s.cyl('metal', 0xb58a35, 0.15, 0.15, 0.12, 0, y, 0, undefined, 14);
    } else if (k === 'borsa') {
      s.rbox('cloth', 0x2b2320, 0.7, 0.38, 0.34, 0, 0, 0, 0.12);
      s.box('metal', 0xc79a3c, 0.5, 0.03, 0.36, 0, 0.12, 0);
      s.box('glow', 0x7ddc5a, 0.2, 0.16, 0.35, 0, -0.02, 0, undefined, 1.4);
    } else if (k === 'pizza') {
      for (let i = 0; i < 3; i++) s.box('cloth', i % 2 ? 0xd9cdb0 : 0xe6dcc4, 0.52, 0.07, 0.52, 0, i * 0.08 - 0.08, 0);
      s.box('glow', 0xff5a3c, 0.3, 0.02, 0.3, 0, 0.13, 0, undefined, 1.3);
    } else if (k === 'centralina') {
      s.rbox('metal', 0x5d6b62, 1.5, 2, 0.8, 0, 1, 0, 0.05);
      s.box('matte', 0x23282a, 0.02, 1.7, 0.02, 0, 1, 0.41);
      s.box('glow', 0xffc23c, 0.4, 0.36, 0.03, -0.37, 1.4, 0.41, undefined, 1.2);
      for (let i = 0; i < 4; i++) s.box('glow', i % 2 ? 0xff3a22 : 0x4dff88, 0.07, 0.07, 0.03, 0.2 + i * 0.12, 1.5, 0.41, undefined, 2);
      s.cyl('metal', 0x2c3032, 0.06, 0.06, 2, 0.5, 2.6, 0);
    } else {
      s.cyl('metal', 0x8b4a2a, 0.13, 0.17, 0.9, 0, 0.45, 0);
      s.add('metal', new THREE.TorusGeometry(0.34, 0.045, 8, 20), 0xc23a22, { p: [0, 0.95, 0], r: [Math.PI / 2, 0, 0] });
      for (const a of [0, 1.05, 2.1]) s.box('metal', 0xc23a22, 0.66, 0.04, 0.05, 0, 0.95, 0, [0, a, 0]);
      s.sph('glow', 0xffc23c, 0.07, 0, 0.99, 0, undefined, 8, 2);
    }
  });
}
