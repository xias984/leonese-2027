import * as THREE from 'three';
import { Sculpt, cached } from './util';
import type { WeaponId } from './weapons';

/** Carrozzeria estrusa dal profilo laterale: niente scatole. Lunghezza lungo Z. */
function profile(pts: [number, number][], width: number, bevel = 0.09) {
  const sh = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: width - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 });
  g.translate(0, 0, -(width - bevel * 2) / 2);
  g.rotateY(-Math.PI / 2);
  return g;
}

export function carSculpt(out: Sculpt, x: number, z: number, yaw: number, color: number, type: number) {
  const place = (g: THREE.BufferGeometry, mat: 'gloss' | 'matte' | 'metal' | 'glow', c: number, gain = 1) => out.add(mat, g, c, { p: [x, 0, z], r: [0, yaw, 0] }, gain);
  const at = (g: THREE.BufferGeometry, a: number, b: number, c: number) => (g.translate(a, b, c), g);
  const van = type === 1;
  if (van) {
    place(profile([[-2.6, 0.45], [2.5, 0.45], [2.62, 0.95], [1.95, 1.2], [1.35, 2.15], [-2.5, 2.2], [-2.65, 1.2]], 1.95, 0.1), 'gloss', color);
    place(profile([[1.0, 1.28], [1.86, 1.28], [1.36, 2.0], [1.0, 2.02]], 1.99, 0.03), 'gloss', 0x0d1114);
    place(at(new THREE.BoxGeometry(1.55, 0.75, 0.05).rotateX(-0.56), 0, 1.66, 1.72), 'gloss', 0x0d1114);
  } else {
    place(profile([[-2.2, 0.38], [2.15, 0.38], [2.25, 0.62], [2.12, 0.82], [1.0, 0.98], [-1.55, 1.0], [-2.2, 0.94], [-2.28, 0.6]], 1.86, 0.1), 'gloss', color);
    place(profile([[-1.65, 0.98], [1.0, 0.96], [0.3, 1.42], [-0.95, 1.44]], 1.56, 0.08), 'gloss', 0x0c1013);
    place(profile([[-0.98, 1.4], [0.32, 1.38], [0.2, 1.48], [-0.85, 1.5]], 1.46, 0.05), 'gloss', color);
    for (const s of [-1, 1]) place(at(new THREE.BoxGeometry(0.05, 0.46, 0.09), s * 0.8, 1.2, -0.35), 'gloss', color);
  }
  const L = van ? 2.62 : 2.22, w = van ? 0.72 : 0.68, hy = van ? 0.82 : 0.68;
  for (const s of [-1, 1]) {
    place(at(new THREE.BoxGeometry(0.36, 0.15, 0.06), s * w, hy, L), 'metal', 0xd8d8cf);
    place(at(new THREE.BoxGeometry(0.34, 0.13, 0.06), s * w, hy + 0.05, -L - 0.03), 'gloss', 0x8a1410);
    place(at(new THREE.BoxGeometry(0.12, 0.13, 0.18), s * (van ? 1.08 : 0.98), van ? 1.35 : 1.02, 0.85), 'matte', 0x17191b);
    for (const wz of [van ? 1.65 : 1.38, van ? -1.6 : -1.36]) {
      place(at(new THREE.CylinderGeometry(0.44, 0.44, 0.06, 18).rotateZ(Math.PI / 2), s * 0.91, 0.42, wz), 'matte', 0x060606);
      place(at(new THREE.CylinderGeometry(0.35, 0.35, 0.24, 18).rotateZ(Math.PI / 2), s * 0.86, 0.35, wz), 'matte', 0x111213);
      place(at(new THREE.CylinderGeometry(0.21, 0.19, 0.26, 10).rotateZ(Math.PI / 2), s * 0.865, 0.35, wz), 'metal', 0x85888a);
    }
  }
  place(at(new THREE.BoxGeometry(1.7, 0.2, 0.12), 0, 0.44, L), 'matte', 0x1b1d1f);
  place(at(new THREE.BoxGeometry(1.7, 0.2, 0.12), 0, 0.44, -L - 0.03), 'matte', 0x1b1d1f);
  place(at(new THREE.BoxGeometry(0.7, 0.14, 0.05), 0, van ? 0.75 : 0.62, L + 0.05), 'matte', 0x08090a);
  place(at(new THREE.BoxGeometry(0.46, 0.11, 0.03), 0, 0.6, -L - 0.08), 'matte', 0xc9c8bb);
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
          s.cyl('metal', 0x4d5538, 0.056, 0.056, 0.95, a, b, 0.32, [Math.PI / 2, 0, 0], 12);
          s.cyl('matte', 0x090909, 0.045, 0.045, 0.02, a, b, 0.8, [Math.PI / 2, 0, 0], 12);
          s.cyl('gloss', 0xb33a22, 0.012, 0.04, 0.09, a, b, 0.79, [Math.PI / 2, 0, 0], 10);
        }
        s.box('matte', 0x23271c, 0.27, 0.28, 0.06, 0, 0.1, 0.1);
        s.box('matte', 0x23271c, 0.27, 0.28, 0.06, 0, 0.1, 0.6);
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
        s.cyl('metal', 0x4a5136, 0.055, 0.055, 1.1, 0, 0.1, 0.25, [Math.PI / 2, 0, 0], 12);
        s.cyl('matte', 0x5b3e23, 0.07, 0.07, 0.3, 0, 0.1, 0.15, [Math.PI / 2, 0, 0], 12);
        s.cyl('gloss', 0x6d6a3a, 0.01, 0.09, 0.22, 0, 0.1, 0.9, [Math.PI / 2, 0, 0], 12);
        s.box('matte', 0x121212, 0.04, 0.15, 0.05, 0, -0.03, 0);
    }
  });
}

export interface HeliModel { root: THREE.Group; rotor: THREE.Object3D; tail: THREE.Object3D; }
export function heliModel(hostile = false): HeliModel {
  const base = hostile ? 0x5a2723 : 0x2f3a33, trim = hostile ? 0x1e1e20 : 0xb58a35;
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
      s.cyl('metal', 0x3c4036, 0.24, 0.24, 1.3, sd * 1.75, 1.4, 0, [Math.PI / 2, 0, 0], 14);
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
  const blur = new THREE.Mesh(new THREE.CircleGeometry(4.95, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x0c0d0e, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
  blur.name = 'blur';
  rotor.add(blur);
  root.add(rotor, tail);
  return { root, rotor, tail };
}

/** Bersagli militari. `head` ruota verso il giocatore. */
export type StructKind = 'antiaerea' | 'radar' | 'motovedetta' | 'blindato' | 'generatore';
export function structModel(k: StructKind): { root: THREE.Group; head?: THREE.Object3D } {
  const root = new THREE.Group();
  let head: THREE.Object3D | undefined;
  if (k === 'antiaerea') {
    root.add(cached('aa', (s) => {
      s.cyl('matte', 0x4f4b40, 2, 2.3, 0.7, 0, 0.35, 0, undefined, 12);
      s.cyl('metal', 0x3a3f36, 0.7, 1, 0.8, 0, 1, 0);
    }));
    head = cached('aah', (s) => {
      s.rbox('metal', 0x4a5140, 1.7, 1, 1.7, 0, 0.4, 0, 0.12);
      for (const x of [-0.65, 0.65]) {
        s.box('metal', 0x3a3f36, 0.55, 0.55, 2.1, x * 1.6, 0.75, 0.2, [-0.45, 0, 0]);
        for (const q of [-0.12, 0.12]) s.cyl('metal', 0x15171a, 0.06, 0.08, 2.6, x * 1.6 + q, 1.45, 1.75, [Math.PI / 2 - 0.45, 0, 0], 8);
      }
      s.box('glow', 0xff3a22, 0.3, 0.12, 0.05, 0, 0.6, 0.87, undefined, 3);
    });
    head.position.y = 1.4;
  } else if (k === 'radar') {
    root.add(cached('radar', (s) => {
      s.box('metal', 0x4a5140, 3.4, 1.5, 5, 0, 1.2, 0);
      for (const x of [-1.6, 1.6]) for (const z of [-1.6, 0, 1.6]) s.cyl('matte', 0x111111, 0.5, 0.5, 0.4, x, 0.5, z, [0, 0, Math.PI / 2]);
      s.cyl('metal', 0x2b2d2f, 0.22, 0.3, 1.6, 0, 2.7, -0.6);
    }));
    head = cached('radarh', (s) => {
      s.add('metal', new THREE.SphereGeometry(2, 20, 10, 0, 6.283, 0, 0.95), 0x8c9187, { r: [-Math.PI / 2 - 0.3, 0, 0], p: [0, 0.6, 1.2] });
      s.add('metal', new THREE.SphereGeometry(1.97, 20, 10, 0, 6.283, 0, 0.95).scale(-1, 1, 1), 0x6c7168, { r: [-Math.PI / 2 - 0.3, 0, 0], p: [0, 0.6, 1.2] });
      s.cyl('metal', 0x26292b, 0.04, 0.04, 1.5, 0, 0.8, 0.8, [1.3, 0, 0], 6);
      s.sph('glow', 0xff3a22, 0.12, 0, 1, 1.5, undefined, 8, 3);
    });
    head.position.set(0, 3.6, -0.6);
  } else if (k === 'motovedetta') {
    root.add(cached('boat', (s) => {
      const sh = new THREE.Shape([[-1.7, -5], [1.7, -5], [2, 1], [1.2, 4], [0, 6.2], [-1.2, 4], [-2, 1]].map(([a, b]) => new THREE.Vector2(a, b)));
      s.add('metal', new THREE.ExtrudeGeometry(sh, { depth: 1.7, bevelEnabled: false }).rotateX(Math.PI / 2), 0x4b5459, { p: [0, 1.3, 0], r: [0, 0, 0], s: [1, 1, 1] });
      s.rbox('metal', 0x69737a, 2.4, 1.8, 3, 0, 2.1, -1.4, 0.15);
      s.box('gloss', 0x0b1216, 2.45, 0.6, 2, 0, 2.5, -0.8);
      s.cyl('metal', 0x333333, 0.05, 0.05, 2.4, 0, 4.1, -2);
      s.box('glow', 0xff3a22, 0.2, 0.2, 0.2, 0, 5.3, -2, undefined, 3);
    }));
    head = cached('boath', (s) => {
      s.rbox('metal', 0x3d4549, 1, 0.7, 1, 0, 0.35, 0, 0.1);
      s.cyl('metal', 0x15171a, 0.08, 0.1, 2, 0, 0.6, 1.1, [Math.PI / 2 - 0.4, 0, 0], 8);
    });
    head.position.set(0, 1.4, 2.2);
  } else if (k === 'blindato') {
    root.add(cached('apc', (s) => {
      s.add('metal', profile([[-3, 0.7], [2.6, 0.7], [3.2, 1.3], [2.2, 2], [-2.8, 2.1], [-3.2, 1.4]], 2.8, 0.1), 0x4a4d45);
      for (const x of [-1.4, 1.4]) for (const z of [-2.1, -0.7, 0.8, 2.2]) {
        s.cyl('matte', 0x121314, 0.58, 0.58, 0.45, x, 0.58, z, [0, 0, Math.PI / 2], 16);
        s.cyl('metal', 0x4c4f48, 0.28, 0.28, 0.48, x, 0.58, z, [0, 0, Math.PI / 2], 8);
      }
      s.box('matte', 0x7c1c17, 2.84, 0.3, 1.2, 0, 1.6, -1);
      for (const x of [-0.95, 0.95]) s.box('glow', 0xffe2a8, 0.3, 0.18, 0.08, x, 1.35, 3.18, undefined, 2);
    }));
    head = cached('apch', (s) => {
      s.cyl('metal', 0x3c3f38, 0.8, 1.1, 0.7, 0, 0.35, 0, undefined, 10);
      s.cyl('metal', 0x15171a, 0.07, 0.09, 2.6, 0, 0.42, 1.8, [Math.PI / 2, 0, 0], 10);
      s.box('glow', 0xff3a22, 0.35, 0.1, 0.06, 0, 0.5, 0.85, undefined, 3);
    });
    head.position.y = 2.15;
  } else {
    root.add(cached('gen', (s) => {
      s.rbox('metal', 0x5b5140, 2.4, 1.9, 1.6, 0, 1, 0, 0.1);
      for (let i = 0; i < 4; i++) s.box('glow', 0xff5a2a, 0.3, 1.1, 0.06, -0.8 + i * 0.53, 1.05, 0.82, undefined, 2);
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
