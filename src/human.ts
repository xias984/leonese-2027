import * as THREE from 'three';
import { cached, clamp, damp, lerp, v3 } from './util';
import { GUN_LEN, gunModel } from './models';
import type { WeaponId } from './weapons';

export interface Outfit {
  id: string;
  skin: number;
  hair: number;
  top: number;
  trim: number;
  pants: number;
  boots: number;
  vest?: number;
  head: 'capelli' | 'casco' | 'basco' | 'berretto' | 'cappuccio' | 'cappello' | 'coda' | 'visiera';
  headColor?: number;
  scarf?: number;
  band?: number;
  goggles?: number;
  mask?: number;
  coat?: boolean;
  beard?: boolean;
  /** Abito elegante: camicia chiara e cravatta. */
  tie?: number;
  bulk?: number;
  scale?: number;
}

const base = { skin: 0xc08a66, hair: 0x1c1410, boots: 0x15120f };
export const OUTFITS = {
  leonardo: { ...base, id: 'leo', top: 0x4a3a30, trim: 0x6a5542, pants: 0x55534c, head: 'capelli', scarf: 0x9c1f1a, vest: 0x33383c, coat: true } as Outfit,
  alleato: { ...base, id: 'ally', top: 0x66734a, trim: 0x4d5636, pants: 0x5a5644, head: 'basco', headColor: 0x8a1f1a, vest: 0x434834, band: 0xb4231c } as Outfit,
  alleato2: { ...base, id: 'ally2', skin: 0x7d5238, top: 0x6f6b4c, trim: 0x545033, pants: 0x4c523f, head: 'casco', headColor: 0x3f4a2b, vest: 0x434834, band: 0xb4231c } as Outfit,
  fante: { ...base, id: 'fante', top: 0x6a7e90, trim: 0x4d5f70, pants: 0x46535f, head: 'casco', headColor: 0x3a4650, vest: 0x20262c, mask: 0x1a1d20 } as Outfit,
  corridore: { ...base, id: 'run', top: 0x3d3d46, trim: 0x26262c, pants: 0x303238, head: 'cappuccio', headColor: 0x1d1d22, goggles: 0xff3a20, mask: 0x0e0e10 } as Outfit,
  pesante: { ...base, id: 'heavy', top: 0x4a4038, trim: 0x2f2924, pants: 0x2b2723, head: 'casco', headColor: 0x35302b, vest: 0x5c5044, goggles: 0xffa020, mask: 0x1a1613, bulk: 1.3, scale: 1.12 } as Outfit,
  comandante: { ...base, id: 'cmd', hair: 0x8c8780, top: 0x2a1b1d, trim: 0xb58a35, pants: 0x1b1b1f, head: 'berretto', headColor: 0x2a1b1d, vest: 0x15161a, coat: true, bulk: 1.15, scale: 1.12, goggles: 0xff3a20 } as Outfit,
  tano: { ...base, id: 'tano', skin: 0xb98463, hair: 0xb9b5ac, top: 0x23242a, trim: 0x34363e, pants: 0x1f2026, head: 'cappello', headColor: 0x1b1c20, coat: true, beard: true, tie: 0x7c1c1c } as Outfit,
  nico: { ...base, id: 'nico', skin: 0xc99270, hair: 0x4a2c18, top: 0x8f2a22, trim: 0xd9d3c4, pants: 0x35445c, head: 'visiera', headColor: 0x22262c } as Outfit,
  mara: { ...base, id: 'mara', skin: 0xb77e5c, hair: 0x5a2517, top: 0x3d566e, trim: 0xc98a2c, pants: 0x3d566e, head: 'coda', band: 0xc98a2c } as Outfit,
  rocco: { ...base, id: 'rocco', skin: 0x7d5238, top: 0x4c5238, trim: 0x33382a, pants: 0x3a3c33, head: 'visiera', headColor: 0x39402c, vest: 0x2b2e25, beard: true, bulk: 1.2, scale: 1.06 } as Outfit,
  contabile: { ...base, id: 'conta', skin: 0xd0a184, hair: 0x2a2320, top: 0x6b6f76, trim: 0x50545b, pants: 0x5a5e65, head: 'capelli', coat: true, tie: 0x2c5a48 } as Outfit,
  civile1: { ...base, id: 'civ1', skin: 0xc99270, hair: 0x2b1d14, top: 0x4c6b58, trim: 0x36503f, pants: 0x3b4254, head: 'capelli' } as Outfit,
  civile2: { ...base, id: 'civ2', skin: 0xb77e5c, hair: 0x6b4a25, top: 0xb59a6a, trim: 0x8a744c, pants: 0x4a4038, head: 'coda' } as Outfit,
  civile3: { ...base, id: 'civ3', skin: 0x7d5238, top: 0x37465e, trim: 0x28344a, pants: 0x26282c, head: 'visiera', headColor: 0x7a2a22 } as Outfit,
  civile4: { ...base, id: 'civ4', skin: 0xd0a184, hair: 0xa8a49a, top: 0x7a6a5c, trim: 0x5c4f44, pants: 0x50504c, head: 'cappello', headColor: 0x4c443a, coat: true } as Outfit,
  barone: { ...base, id: 'baron', skin: 0xb07a58, hair: 0x0c0a09, top: 0xd9d3c4, trim: 0xb58a35, pants: 0xcfc8b8, boots: 0x3a2412, head: 'capelli', scarf: 0xb58a35, goggles: 0x35e4ff, vest: 0x7d1d18, coat: true, bulk: 1.35, scale: 1.2 } as Outfit,
};

function part(o: Outfit, name: string): THREE.Group {
  const k = o.bulk ?? 1;
  return cached(`h:${o.id}:${name}`, (s) => {
    switch (name) {
      case 'pelvis':
        s.rbox('cloth', o.pants, 0.33 * k, 0.22, 0.22 * k, 0, 0, 0, 0.08);
        s.box('cloth', 0x17130f, 0.35 * k, 0.055, 0.235 * k, 0, 0.1, 0);
        s.box('metal', 0xa08a52, 0.06, 0.045, 0.01, 0, 0.1, 0.12 * k);
        if (o.vest) for (const x of [-0.18, 0.18]) s.rbox('cloth', o.vest, 0.06, 0.13, 0.12, x * k, 0.03, 0.02, 0.02);
        if (o.coat)
          for (const x of [-1, 1]) {
            s.box('cloth', o.top, 0.17 * k, 0.5, 0.03, x * 0.09 * k, -0.17, -0.135 * k, [0.1, 0, 0]);
            s.box('cloth', o.top, 0.03, 0.44, 0.2 * k, x * 0.19 * k, -0.14, -0.03, [0, 0, x * 0.1]);
          }
        break;
      case 'thigh':
        s.cap('cloth', o.pants, 0.088 * (0.5 + k / 2), 0.29, 0, -0.21, 0);
        if (o.bulk) s.rbox('cloth', o.trim, 0.17, 0.24, 0.08, 0, -0.2, 0.07, 0.03);
        break;
      case 'shin':
        s.cap('cloth', o.pants, 0.07 * (0.5 + k / 2), 0.26, 0, -0.17, 0);
        s.cap('cloth', o.boots, 0.076, 0.13, 0, -0.3, 0);
        s.rbox('cloth', o.boots, 0.115, 0.1, 0.28, 0, -0.41, 0.055, 0.04);
        s.box('cloth', 0x090807, 0.12, 0.03, 0.29, 0, -0.455, 0.055);
        s.rbox('cloth', o.trim, 0.13, 0.13, 0.07, 0, 0, 0.055, 0.03);
        break;
      case 'torso': {
        s.rbox('cloth', o.top, 0.35 * k, 0.32, 0.22 * k, 0, 0.17, 0, 0.09);
        s.rbox('cloth', o.top, 0.42 * k, 0.3, 0.26 * k, 0, 0.38, 0, 0.11);
        s.cyl('skin', o.skin, 0.058, 0.068, 0.13, 0, 0.57, 0);
        for (const x of [-1, 1]) s.sph('cloth', o.top, 0.078 * (0.4 + k * 0.6), x * 0.2 * k, 0.455, 0);
        if (o.vest) {
          s.rbox('cloth', o.vest, 0.37 * k, 0.36, 0.3 * k, 0, 0.31, 0.005, 0.07);
          for (const x of [-0.11, 0, 0.11]) s.rbox('cloth', o.trim, 0.085, 0.13, 0.06, x * k, 0.2, 0.155 * k, 0.015);
          for (const x of [-0.12, 0.12]) s.box('cloth', o.vest, 0.055, 0.05, 0.3 * k, x * k, 0.5, 0);
        }
        if (o.coat) {
          for (const x of [-1, 1]) {
            s.box('cloth', o.trim, 0.09, 0.24, 0.02, x * 0.1, 0.42, 0.152 * k, [-0.05, 0, x * 0.35]);
            s.box('metal', o.trim, 0.1, 0.025, 0.12, x * 0.2 * k, 0.535, 0, [0, 0, -x * 0.3]);
          }
          s.box('cloth', o.top, 0.3 * k, 0.1, 0.06, 0, 0.56, -0.1 * k, [0.25, 0, 0]);
        }
        if (o.tie !== undefined) {
          s.box('cloth', 0xd8d4c8, 0.13, 0.26, 0.02, 0, 0.42, 0.13 * k, [-0.06, 0, 0]);
          s.box('cloth', o.tie, 0.04, 0.25, 0.02, 0, 0.4, 0.143 * k, [-0.06, 0, 0]);
        }
        if (!o.coat && o.vest) {
          s.rbox('cloth', o.trim, 0.27, 0.34, 0.13, 0, 0.32, -0.2 * k, 0.04);
          s.cyl('cloth', o.vest, 0.05, 0.05, 0.3, 0, 0.53, -0.2 * k, [0, 0, Math.PI / 2]);
        }
        if (o.scarf) {
          s.add('cloth', new THREE.TorusGeometry(0.088, 0.04, 8, 16), o.scarf, { p: [0, 0.55, 0.012], r: [Math.PI / 2 - 0.15, 0, 0] });
          s.box('cloth', o.scarf, 0.09, 0.24, 0.03, 0.05, 0.43, 0.165 * k, [-0.1, 0, 0.12]);
        }
        break;
      }
      case 'head': {
        s.sph('skin', o.skin, 0.112, 0, 0.13, 0.005, [0.86, 1.12, 1], 18);
        s.rbox('skin', o.skin, 0.125, 0.09, 0.13, 0, 0.055, 0.03, 0.04);
        s.cyl('skin', o.skin, 0.01, 0.018, 0.045, 0, 0.115, 0.115, [-0.25, 0, 0], 8);
        for (const x of [-1, 1]) {
          s.sph('skin', o.skin, 0.024, x * 0.1, 0.12, 0, [0.5, 1.2, 0.9], 8);
          s.sph('gloss', 0xe6e2da, 0.0145, x * 0.038, 0.142, 0.099, [1, 0.62, 0.6], 8);
          s.sph('gloss', 0x1a100a, 0.008, x * 0.038, 0.142, 0.107, undefined, 6);
          s.box('cloth', o.hair, 0.04, 0.01, 0.014, x * 0.038, 0.166, 0.106, [0, x * 0.2, -x * 0.12]);
        }
        s.box('skin', 0x8a5545, 0.048, 0.009, 0.01, 0, 0.066, 0.099);
        if (o.id === 'leo' || o.id === 'baron' || o.beard) s.rbox('cloth', o.hair, 0.128, 0.065, 0.12, 0, 0.032, 0.028, 0.03);
        if (o.mask !== undefined) s.sph('cloth', o.mask, 0.12, 0, 0.075, 0.012, [0.88, 0.72, 1], 14);
        if (o.head === 'capelli') {
          s.sph('cloth', o.hair, 0.12, 0, 0.165, -0.018, [0.92, 0.95, 1.02], 16);
          s.sph('cloth', o.hair, 0.09, 0.02, 0.232, 0.035, [1.05, 0.5, 0.95], 12);
          s.rbox('cloth', o.hair, 0.18, 0.11, 0.09, 0, 0.09, -0.07, 0.04);
        } else if (o.head === 'casco') {
          s.add('cloth', new THREE.SphereGeometry(0.142, 18, 10, 0, 6.283, 0, 1.7), o.headColor!, { p: [0, 0.155, -0.005], s: [0.95, 0.96, 1.08] });
          s.box('cloth', 0x14161a, 0.2, 0.02, 0.05, 0, 0.17, 0.145);
          for (const x of [-1, 1]) s.box('cloth', 0x14161a, 0.02, 0.12, 0.03, x * 0.105, 0.09, 0.02);
        } else if (o.head === 'basco') {
          s.sph('cloth', o.hair, 0.115, 0, 0.14, -0.02, [0.92, 0.95, 1], 14);
          s.sph('cloth', o.headColor!, 0.145, 0.025, 0.225, -0.005, [1, 0.38, 1], 16);
          s.box('metal', 0xd2a83c, 0.03, 0.035, 0.012, -0.05, 0.215, 0.13);
        } else if (o.head === 'cappello') {
          // borsalino: cupola, nastro e falda larga
          s.sph('cloth', o.hair, 0.117, 0, 0.13, -0.02, [0.92, 0.95, 1], 14);
          s.cyl('cloth', o.headColor!, 0.095, 0.122, 0.12, 0, 0.27, -0.005, [0.06, 0, 0], 18);
          s.cyl('cloth', 0x6e1d1a, 0.1225, 0.1235, 0.035, 0, 0.225, -0.003, [0.06, 0, 0], 18);
          s.cyl('cloth', o.headColor!, 0.2, 0.205, 0.014, 0, 0.205, 0, [0.09, 0, 0], 24);
        } else if (o.head === 'coda') {
          s.sph('cloth', o.hair, 0.121, 0, 0.16, -0.02, [0.94, 0.98, 1.02], 16);
          s.sph('cloth', o.hair, 0.075, 0, 0.215, 0.05, [1.3, 0.5, 0.8], 10);
          s.cap('cloth', o.hair, 0.038, 0.17, 0, 0.08, -0.17, [0.25, 0, 0]);
          s.cyl('cloth', 0xc98a2c, 0.034, 0.034, 0.03, 0, 0.17, -0.135, [1.2, 0, 0]);
        } else if (o.head === 'visiera') {
          s.sph('cloth', o.hair, 0.117, 0, 0.125, -0.02, [0.92, 0.92, 1], 14);
          s.add('cloth', new THREE.SphereGeometry(0.13, 18, 9, 0, 6.283, 0, 1.5), o.headColor!, { p: [0, 0.165, -0.008], s: [0.95, 0.86, 1.04] });
          s.rbox('cloth', o.headColor!, 0.17, 0.016, 0.12, 0, 0.185, 0.155, 0.007, [0.14, 0, 0]);
        } else if (o.head === 'berretto') {
          s.sph('cloth', o.hair, 0.117, 0, 0.13, -0.02, [0.92, 0.95, 1], 14);
          s.cyl('cloth', o.headColor!, 0.165, 0.12, 0.08, 0, 0.255, -0.005, [0.1, 0, 0], 20);
          s.cyl('metal', 0xb58a35, 0.121, 0.121, 0.03, 0, 0.21, 0, undefined, 20);
          s.box('gloss', 0x0c0c0e, 0.16, 0.012, 0.09, 0, 0.198, 0.135, [0.3, 0, 0]);
          s.sph('metal', 0xd2a83c, 0.025, 0, 0.255, 0.135);
        } else {
          s.sph('cloth', o.headColor!, 0.142, 0, 0.14, -0.025, [0.95, 1.12, 1.02], 16);
          s.cyl('cloth', o.headColor!, 0.09, 0.14, 0.1, 0, 0, -0.02);
        }
        if (o.goggles !== undefined) {
          s.rbox('cloth', 0x101113, 0.17, 0.055, 0.06, 0, 0.142, 0.092, 0.02);
          for (const x of [-1, 1]) s.box('glow', o.goggles, 0.055, 0.026, 0.01, x * 0.042, 0.142, 0.124, undefined, 2.6);
        }
        break;
      }
      case 'upper':
        s.cap('cloth', o.top, 0.057 * (0.4 + k * 0.6), 0.2, 0, -0.13, 0);
        if (o.band) s.cyl('cloth', o.band, 0.063, 0.063, 0.075, 0, -0.13, 0);
        if (o.bulk) s.rbox('cloth', o.trim, 0.17, 0.15, 0.19, 0, -0.03, 0, 0.05);
        break;
      case 'lower':
        s.cap('cloth', o.top, 0.053 * (0.4 + k * 0.6), 0.17, 0, -0.11, 0);
        s.cyl('cloth', o.trim, 0.056, 0.056, 0.05, 0, -0.2, 0);
        s.rbox('cloth', 0x151312, 0.07, 0.1, 0.085, 0, -0.27, 0.01, 0.03);
        break;
    }
  });
}

const DOWN = v3(0, -1, 0);
const A = 0.28, B = 0.27;
const _d = v3(), _p = v3(), _e = v3(), _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion();

export type Pose = 'mira' | 'riposo' | 'seduto';

/** Manichino articolato con cinematica inversa delle braccia sull'arma. Fronte = +Z. */
export class Human {
  root = new THREE.Group();
  body = new THREE.Group();
  torso = new THREE.Group();
  head = new THREE.Group();
  gunMount = new THREE.Group();
  muzzleL = v3();
  private pelvis: THREE.Group;
  private legs: { t: THREE.Group; s: THREE.Group }[] = [];
  private arms: { u: THREE.Group; l: THREE.Group; s: THREE.Vector3 }[] = [];
  private phase = Math.random() * 6;
  private aim = 0;
  private crouch = 0;
  private recoil = 0;
  private dead = 0;
  private fall = Math.random() > 0.5 ? 1 : -1;
  private gunLen = 0.7;
  private twoHand = true;
  private armed = false;
  private talk = 0;
  private lookX = 0;
  private still = Math.random() * 9;

  constructor(public o: Outfit, gun?: WeaponId | 'rpg') {
    const k = o.bulk ?? 1;
    this.root.add(this.body);
    this.pelvis = part(o, 'pelvis');
    this.pelvis.position.y = 0.95;
    this.body.add(this.pelvis);
    for (const x of [-1, 1]) {
      const t = part(o, 'thigh'), s = part(o, 'shin');
      t.position.set(x * 0.095 * k, -0.04, 0);
      s.position.y = -0.44;
      t.add(s);
      this.pelvis.add(t);
      this.legs.push({ t, s });
    }
    this.torso.position.y = 0.07;
    this.torso.add(part(o, 'torso'));
    this.pelvis.add(this.torso);
    this.head.position.y = 0.6;
    this.head.add(part(o, 'head'));
    this.torso.add(this.head);
    for (const x of [-1, 1]) {
      const u = part(o, 'upper'), l = part(o, 'lower');
      l.position.y = -A;
      u.add(l);
      const s = v3(x * 0.222 * k, 0.45, 0);
      u.position.copy(s);
      this.torso.add(u);
      this.arms.push({ u, l, s });
    }
    this.torso.add(this.gunMount);
    this.root.scale.setScalar(o.scale ?? 1);
    if (gun) this.setGun(gun);
  }
  setGun(g: WeaponId | 'rpg') {
    this.armed = true;
    this.gunMount.clear();
    this.gunMount.add(gunModel(g));
    this.gunLen = GUN_LEN[g];
    this.twoHand = g !== 'pistola';
  }
  kick(a = 1) {
    this.recoil = Math.min(1.4, this.recoil + a);
  }
  muzzle(out: THREE.Vector3) {
    this.gunMount.updateWorldMatrix(true, false);
    return this.gunMount.localToWorld(out.set(0, 0.07, this.gunLen));
  }
  private reach(i: number, t: THREE.Vector3) {
    const a = this.arms[i];
    _d.copy(t).sub(a.s);
    const L = clamp(_d.length(), 0.12, A + B - 0.005);
    _d.normalize();
    _p.set(i ? 0.6 : -0.6, -1, -0.25);
    _p.addScaledVector(_d, -_p.dot(_d)).normalize();
    const c = clamp((A * A + L * L - B * B) / (2 * A * L), -1, 1);
    _e.copy(_d).multiplyScalar(c).addScaledVector(_p, Math.sqrt(1 - c * c));
    a.u.quaternion.copy(_q1.setFromUnitVectors(DOWN, _e));
    _p.copy(a.s).addScaledVector(_d, L).sub(_e.multiplyScalar(A).add(a.s)).normalize();
    a.l.quaternion.copy(_q1.invert()).multiply(_q2.setFromUnitVectors(DOWN, _p));
  }
  /** fwd/side: velocità locale in m/s. */
  update(dt: number, fwd: number, side: number, opt: { aiming?: boolean; pitch?: number; crouch?: boolean; air?: boolean; swim?: boolean; dead?: boolean; talk?: boolean; panic?: boolean } = {}) {
    if (opt.dead) {
      this.dead = Math.min(1, this.dead + dt * 2.2);
      const e = 1 - Math.pow(1 - this.dead, 3);
      this.body.rotation.set(-e * 1.5, 0, this.fall * e * 0.25);
      this.body.position.y = e * 0.14;
      this.legs[0].t.rotation.x = -e * 0.35;
      this.legs[0].s.rotation.x = e * 0.7;
      return;
    }
    const sp = Math.hypot(fwd, side);
    this.still += dt;
    this.talk = damp(this.talk, opt.talk ? 1 : 0, 6, dt);
    this.aim = damp(this.aim, opt.aiming ? 1 : 0, 14, dt);
    this.crouch = damp(this.crouch, opt.crouch ? 1 : 0, 9, dt);
    this.recoil = damp(this.recoil, 0, 13, dt);
    this.phase += dt * (sp > 0.2 ? 3 + sp * 1.35 : 1.4) * (opt.swim ? 0.7 : 1);
    const run = clamp(sp / 6.5, 0, 1), ph = this.phase, dir = fwd < -0.3 ? -1 : 1;
    const amp = sp > 0.2 ? lerp(0.35, 0.95, run) : 0;
    const strafe = clamp(side / 4, -1, 1);
    this.legs.forEach((l, i) => {
      const p = ph + i * Math.PI, sw = Math.sin(p) * amp * dir;
      let th = -sw, kn = Math.max(0, Math.cos(p * 1)) * amp * 1.35 + 0.04;
      if (opt.air) { th = i ? -0.7 : 0.25; kn = i ? 1 : 0.5; }
      if (opt.swim) { th = Math.sin(p * 2) * 0.4 + 0.3; kn = 0.4; }
      th -= this.crouch * 1.05;
      kn += this.crouch * 1.7;
      l.t.rotation.set(th * (1 - Math.abs(strafe) * 0.4), 0, -strafe * Math.sin(p) * 0.3);
      l.s.rotation.x = kn;
    });
    if (sp < 0.2 && !opt.crouch && !opt.air) {
      // peso su una gamba: chi sta fermo non è mai immobile
      const w = Math.sin(this.still * 0.5) * 0.05;
      this.legs[0].t.rotation.z = -0.05 - w;
      this.legs[1].t.rotation.z = 0.05 - w;
      this.pelvis.position.x = w * 0.45;
    } else this.pelvis.position.x = 0;
    const bob = sp > 0.2 ? Math.abs(Math.sin(ph)) * 0.05 * (0.4 + run) : Math.sin(ph) * 0.006;
    this.pelvis.position.y = 0.95 - this.crouch * 0.36 - run * 0.03 + bob;
    this.pelvis.rotation.y = Math.sin(ph) * amp * 0.16;
    this.pelvis.rotation.z = Math.cos(ph) * amp * 0.045 - strafe * 0.05;
    const pitch = opt.pitch ?? 0;
    this.torso.rotation.set(lerp(run * 0.24 * dir, -pitch * 0.75, this.aim) + this.crouch * 0.18, -this.pelvis.rotation.y * 1.9 + this.aim * 0.12, -this.pelvis.rotation.z * 1.3 + Math.sin(this.still * 0.5) * 0.012);
    // sguardo che vaga, cenni del capo quando parla
    this.lookX = damp(this.lookX, sp < 0.3 && !this.talk ? Math.sin(this.still * 0.37) * Math.sin(this.still * 0.23) * 0.5 : 0, 3, dt);
    const nod = Math.sin(this.still * 7.3) * 0.05 + Math.sin(this.still * 3.1) * 0.05;
    this.head.rotation.set(lerp(-run * 0.15, -pitch * 0.25, this.aim) + nod * this.talk, (this.lookX + Math.sin(this.still * 2.2) * 0.08 * this.talk) * (1 - this.aim) - this.aim * 0.1, Math.sin(this.still * 1.7) * 0.05 * this.talk);
    if (!this.armed) {
      // mani libere: braccia che oscillano, gesti all'italiana mentre parla
      for (const i of [0, 1]) {
        const sd = i ? 1 : -1, sw = Math.sin(ph + (i ? 0 : Math.PI)) * amp, tk = this.talk * (i ? 1 : 0.55), q = this.still * (i ? 5.1 : 4.3);
        const t = _t.set(sd * (0.27 + 0.02 * k0(this.o)), -0.06 + run * 0.12 + Math.abs(sw) * 0.05, 0.05 + sw * 0.32 + run * 0.08);
        t.x += (sd * (0.2 + Math.sin(q) * 0.05) - t.x) * tk;
        t.y += (0.24 + Math.sin(q * 1.3) * 0.08 - t.y) * tk;
        t.z += (0.32 + Math.cos(q) * 0.05 - t.z) * tk;
        if (opt.panic) t.set(sd * 0.2, 0.75, 0.12 + Math.sin(ph * 2 + i) * 0.06);
        this.reach(i, t);
      }
      return;
    }
    // arma
    const g = this.gunMount, a = this.aim, rc = this.recoil;
    const sway = Math.sin(ph) * 0.025 * (amp + 0.1) * (1 - a);
    g.position.set(lerp(-0.12, -0.115, a) + sway, lerp(0.18, 0.44, a), lerp(0.24, this.twoHand ? 0.23 : 0.42, a) - rc * 0.05);
    g.rotation.set(lerp(0.55, -pitch * 0.25, a) - rc * 0.07, lerp(0.62, -this.aim * 0.12, a), 0);
    g.updateMatrix();
    this.reach(0, _t.set(0, -0.02, -0.01).applyMatrix4(g.matrix));
    if (this.twoHand) this.reach(1, _t.set(0.01, 0.01, 0.34).applyMatrix4(g.matrix));
    else if (a > 0.3) this.reach(1, _t.set(0.03, -0.03, 0.02).applyMatrix4(g.matrix));
    else this.reach(1, _t.set(0.27, -0.06, 0.06 + Math.sin(ph) * amp * 0.28));
  }
  sit() {
    this.legs.forEach((l) => { l.t.rotation.x = -1.4; l.s.rotation.x = 1.4; });
    this.reach(0, _t.set(-0.14, 0.12, 0.36));
    this.reach(1, _t.set(0.14, 0.12, 0.36));
  }
}
const _t = v3();
const k0 = (o: Outfit) => o.bulk ?? 1;
