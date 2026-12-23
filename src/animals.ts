import * as THREE from 'three';
import type { Game } from './game';
import { Actor } from './actors';
import { POOL } from './maps';
import { sfx } from './audio';
import { cached, clamp, damp, dampAng, dist2D, fin, lerp, loft, rand, v3, type V3 } from './util';

const WL = -0.28;

abstract class Animal extends Actor {
  yaw = rand(6.28);
  protected t = 0;
  protected state = '';
  protected st = 0;
  protected deadT = 0;
  protected set(s: string) {
    this.state = s;
    this.st = 0;
  }
  protected get prey() {
    return this.g.player;
  }
  protected bite(d: number, reach: number, y = 1.6) {
    const p = this.prey;
    if (p.dead || dist2D(p.pos, this.pos) > reach || Math.abs(p.pos.y - this.pos.y) > y) return false;
    p.hurt(d, this.pos);
    return true;
  }
  protected keepOut() {
    const p = this.pos;
    if (Math.abs(p.x) < POOL.x + this.r && Math.abs(p.z) < POOL.z + this.r) {
      if (POOL.x - Math.abs(p.x) < POOL.z - Math.abs(p.z)) p.x = Math.sign(p.x || 1) * (POOL.x + this.r);
      else p.z = Math.sign(p.z || 1) * (POOL.z + this.r);
    }
    this.g.map.col.resolve(p, this.r, this.h, 0.2);
    p.x = clamp(p.x, -this.g.map.bx + 1, this.g.map.bx - 1);
    p.z = clamp(p.z, -this.g.map.bz + 1, this.g.map.bz - 1);
  }
  protected steer(tx: number, tz: number, sp: number, turn: number, dt: number) {
    this.yaw = dampAng(this.yaw, Math.atan2(tx - this.pos.x, tz - this.pos.z), turn, dt);
    this.vel.set(Math.sin(this.yaw) * sp, 0, Math.cos(this.yaw) * sp);
    this.pos.addScaledVector(this.vel, dt);
  }
  /** Direzione che aggira la vasca quando il bersaglio è dall'altra parte. */
  protected around(tx: number, tz: number, sp: number, turn: number, dt: number) {
    const map = this.g.map;
    if (map.nav.reachable(this.pos.x, this.pos.z) && !map.col.los(v3(this.pos.x, 0.4, this.pos.z), v3(tx, 0.4, tz)) || this.crossesPool(tx, tz)) {
      const [dx, dz] = map.nav.dir(this.pos.x, this.pos.z);
      if (dx || dz) { tx = this.pos.x + dx * 4; tz = this.pos.z + dz * 4; }
    }
    this.steer(tx, tz, sp, turn, dt);
  }
  private crossesPool(tx: number, tz: number) {
    for (let k = 0.1; k < 1; k += 0.1) if (Math.abs(lerp(this.pos.x, tx, k)) < POOL.x && Math.abs(lerp(this.pos.z, tz, k)) < POOL.z) return true;
    return false;
  }
}

/** Grande squalo bianco: pattuglia la vasca, punta chi nuota o si sporge dal bordo e balza fuori. */
export class Shark extends Animal {
  private tail: THREE.Object3D;
  private jaw: THREE.Object3D;
  private a = rand(6.28);
  private pitch = 0;
  private cd = 3;
  constructor(g: Game) {
    super(g, 'e');
    this.name = 'Grande squalo bianco';
    this.hp = this.maxHp = 520;
    this.bounty = 900;
    this.r = 1.3; this.h = 1.7;
    const body = cached('shark', (s) => {
      const T = 0x59656c, B = 0xd9dcd8;
      s.add('skin', loft([{ z: 2.75, w: 0.04, h: 0.04, y: 0.12 }, { z: 2.5, w: 0.24, h: 0.2, y: 0.1 }, { z: 2, w: 0.46, h: 0.44, y: 0.04 }, { z: 1.2, w: 0.64, h: 0.68 }, { z: 0.2, w: 0.7, h: 0.76 }, { z: -0.8, w: 0.54, h: 0.6 }, { z: -1.6, w: 0.32, h: 0.38, y: 0.04 }], T, B, -0.12, 20), T);
      s.add('skin', fin([[-0.75, 0], [0.6, 0], [-0.35, 1.05], [-0.6, 0.95]], 0.09), T, { p: [0, 0.6, 0.1], r: [0, -Math.PI / 2, 0] });
      for (const x of [-1, 1]) {
        s.add('skin', fin([[-0.35, 0], [0.55, 0], [-0.55, 1.35], [-0.72, 1.2]], 0.07).rotateY(-Math.PI / 2).rotateZ(x * -2), T, { p: [x * 0.5, -0.3, 0.75] });
        s.sph('gloss', 0x050505, 0.065, x * 0.36, 0.2, 2.05);
        for (let i = 0; i < 5; i++) s.box('skin', 0x363f45, 0.03, 0.42, 0.035, x * 0.625, 0.02, 1.25 - i * 0.12, [0, 0, x * 0.1]);
      }
      for (let i = -5; i <= 5; i++) s.add('skin', new THREE.ConeGeometry(0.035, 0.11, 4), 0xf4f2ea, { p: [i * 0.062, -0.18 + Math.abs(i) * 0.008, 2.28 - i * i * 0.017], r: [Math.PI, 0, 0] });
    });
    this.jaw = cached('sharkjaw', (s) => {
      s.add('skin', loft([{ z: 0.72, w: 0.05, h: 0.03 }, { z: 0.5, w: 0.3, h: 0.08 }, { z: 0, w: 0.46, h: 0.16 }], 0x7a2f33, 0xd9dcd8, 0.35), 0);
      for (let i = -4; i <= 4; i++) s.add('skin', new THREE.ConeGeometry(0.03, 0.1, 4), 0xf4f2ea, { p: [i * 0.065, 0.1, 0.52 - i * i * 0.02] });
    });
    this.jaw.position.set(0, -0.32, 1.62);
    this.tail = cached('sharktail', (s) => {
      const T = 0x59656c;
      s.add('skin', loft([{ z: 0, w: 0.32, h: 0.38 }, { z: -0.7, w: 0.17, h: 0.22, y: 0.04 }, { z: -1.2, w: 0.08, h: 0.12, y: 0.07 }], T, 0xd9dcd8, -0.12), 0);
      s.add('skin', fin([[-1.05, 0], [-1.25, 0], [-1.95, 1.25], [-1.78, 1.28], [-0.95, 0.15]], 0.06), T, { r: [0, -Math.PI / 2, 0] });
      s.add('skin', fin([[-1, 0.12], [-1.25, 0.1], [-1.7, -0.8], [-1.55, -0.82]], 0.06), T, { r: [0, -Math.PI / 2, 0] });
    });
    this.tail.position.set(0, 0.04, -1.55);
    this.root.add(body, this.jaw, this.tail);
    this.pos.set(-8, -1.3, 0);
    this.set('ronda');
  }
  update(dt: number) {
    this.t += dt; this.st += dt; this.cd -= dt;
    const g = this.g, p = this.pos, pl = this.prey;
    if (this.dead) {
      this.deadT += dt;
      p.y = damp(p.y, -0.7, 2, dt);
      this.root.rotation.z = damp(this.root.rotation.z, Math.PI, 1.5, dt);
      this.root.position.copy(p);
      return;
    }
    const swim = g.map.inWater(pl.pos.x, pl.pos.z) && pl.pos.y < 0;
    const ex = clamp(pl.pos.x, -POOL.x, POOL.x), ez = clamp(pl.pos.z, -POOL.z, POOL.z);
    const edge = Math.hypot(pl.pos.x - ex, pl.pos.z - ez);
    let sp = 4.5, turn = 1.6;
    if (this.state === 'ronda') {
      this.a += dt * 0.32;
      this.steer(Math.cos(this.a) * 15, Math.sin(this.a) * 6, sp, turn, dt);
      p.y = damp(p.y, -0.95, 2, dt);
      if (swim || (edge < 3.6 && this.cd <= 0)) this.set('caccia');
    } else if (this.state === 'caccia') {
      sp = swim ? 7.5 : 8.5; turn = 4;
      this.steer(ex, ez, sp, turn, dt);
      p.y = damp(p.y, -0.8, 3, dt);
      const d = dist2D(p, { x: ex, z: ez });
      if (swim && d < 2.6 && this.cd <= 0) {
        this.bite(24, 3.4, 3);
        this.cd = 1.7;
        g.fx.splash(pl.pos, 22, 1.4);
        sfx.splash();
        this.set('giro');
      } else if (!swim && d < 3 && edge < 3.6) {
        this.set('balzo');
        this.vel.y = 6.6;
        g.fx.splash(p, 34, 1.8);
        sfx.splash();
        sfx.growl(0.7);
      } else if (!swim && edge > 6) this.set('ronda');
    } else if (this.state === 'balzo') {
      const dx = Math.sin(this.yaw), dz = Math.cos(this.yaw);
      p.x += dx * 7 * dt; p.z += dz * 7 * dt;
      p.x = clamp(p.x, -POOL.x - 1.2, POOL.x + 1.2);
      p.z = clamp(p.z, -POOL.z - 1.2, POOL.z + 1.2);
      this.vel.y -= 13 * dt;
      p.y += this.vel.y * dt;
      if (this.cd <= 0 && this.bite(30, 3, 2.6)) { this.cd = 1; g.player.push.set(dx, 0, dz).multiplyScalar(11); }
      if (this.vel.y < 0 && p.y < -0.6) { g.fx.splash(p, 40, 2); sfx.splash(); this.cd = 5; this.set('giro'); }
    } else {
      this.steer(0, 0, 6, 2, dt);
      p.y = damp(p.y, -1.3, 3, dt);
      if (this.st > 1.8) this.set('ronda');
    }
    if (this.state !== 'balzo') { p.x = clamp(p.x, -POOL.x + 1.4, POOL.x - 1.4); p.z = clamp(p.z, -POOL.z + 1.4, POOL.z - 1.4); }
    this.pitch = damp(this.pitch, this.state === 'balzo' ? clamp(-this.vel.y * 0.12, -0.8, 0.9) : 0, 6, dt);
    const f = this.t * (this.state === 'caccia' ? 11 : 5);
    this.tail.rotation.y = Math.sin(f) * 0.45;
    this.jaw.rotation.x = damp(this.jaw.rotation.x, this.state === 'balzo' || (this.state === 'caccia' && swim) ? 0.75 : 0.06, 8, dt);
    this.root.position.set(p.x, p.y + 0.35, p.z);
    this.root.rotation.set(this.pitch, this.yaw + Math.sin(f - 1) * 0.06, 0, 'YXZ');
    if (p.y > -1.2 && this.state !== 'balzo' && Math.random() < dt * 9) g.fx.smoke.emit(p.x, WL + 0.05, p.z, rand(-0.5, 0.5), 0.3, rand(-0.5, 0.5), 0.8, 0.95, 1, 0.3, 0.4, 0.9, 0.8);
  }
}

/** Coccodrillo marino: resta sommerso vicino al bordo, scatta a terra, morde e torna in acqua. */
export class Croc extends Animal {
  private jaw: THREE.Object3D;
  private tails: THREE.Object3D[] = [];
  private legs: THREE.Object3D[] = [];
  private cd = 2;
  constructor(g: Game) {
    super(g, 'e');
    this.name = 'Coccodrillo marino';
    this.hp = this.maxHp = 460;
    this.bounty = 800;
    this.r = 1.1; this.h = 0.95;
    const T = 0x4a5234, B = 0xa39a70;
    const body = cached('croc', (s) => {
      s.add('matte', loft([{ z: 1.35, w: 0.3, h: 0.22 }, { z: 0.9, w: 0.46, h: 0.3 }, { z: 0, w: 0.62, h: 0.36 }, { z: -0.9, w: 0.48, h: 0.32 }, { z: -1.4, w: 0.34, h: 0.27 }], T, B, -0.35, 16, (z, a) => 0.8 + 0.25 * Math.sin(z * 17) * Math.sin(a * 6)), 0);
      for (let i = 0; i < 11; i++) for (const x of [-0.27, -0.09, 0.09, 0.27]) s.add('matte', new THREE.ConeGeometry(0.06, 0.13, 4), 0x373d26, { p: [x, 0.34 - Math.abs(x) * 0.2, 1 - i * 0.22] });
      // cranio e mascella
      s.add('matte', loft([{ z: 2.95, w: 0.13, h: 0.07, y: 0.1 }, { z: 2.75, w: 0.2, h: 0.1, y: 0.1 }, { z: 2.1, w: 0.19, h: 0.1, y: 0.1 }, { z: 1.75, w: 0.32, h: 0.17, y: 0.1 }, { z: 1.3, w: 0.32, h: 0.21, y: 0.03 }], T, 0x9b5a50, -0.3, 14), 0);
      for (const x of [-1, 1]) {
        s.sph('matte', T, 0.09, x * 0.17, 0.27, 1.72);
        s.sph('glow', 0xffd23a, 0.045, x * 0.215, 0.285, 1.77, undefined, 8, 1.6);
        s.sph('matte', T, 0.05, x * 0.07, 0.19, 2.85);
        for (let i = 0; i < 9; i++) s.add('matte', new THREE.ConeGeometry(0.024, 0.1, 4), 0xf0ead6, { p: [x * (0.18 - (i % 3) * 0.008), 0, 2.05 + i * 0.1], r: [Math.PI, 0, 0] });
      }
    });
    this.jaw = cached('crocjaw', (s) => {
      s.add('matte', loft([{ z: 1.3, w: 0.11, h: 0.05 }, { z: 1, w: 0.17, h: 0.06 }, { z: 0.4, w: 0.18, h: 0.07 }, { z: 0, w: 0.3, h: 0.1 }], 0x9b5a50, B, 0.3, 12), 0);
      for (const x of [-1, 1]) for (let i = 0; i < 9; i++) s.add('matte', new THREE.ConeGeometry(0.022, 0.09, 4), 0xf0ead6, { p: [x * 0.155, 0.08, 0.38 + i * 0.1] });
    });
    this.jaw.position.set(0, -0.08, 1.6);
    this.root.add(body, this.jaw);
    let par: THREE.Object3D = this.root, z = -1.3;
    for (let i = 0; i < 4; i++) {
      const w = 0.33 - i * 0.075, seg = cached('croctail' + i, (s) => {
        s.add('matte', loft([{ z: 0.05, w, h: w * 0.95 }, { z: -0.75, w: Math.max(0.02, w - 0.08), h: Math.max(0.03, (w - 0.06) * 0.95) }], T, B, -0.35), 0);
        for (let k = 0; k < 3; k++) s.add('matte', new THREE.ConeGeometry(0.06, 0.2, 4), 0x373d26, { p: [0, w * 0.95 + 0.04, -0.1 - k * 0.25] });
      });
      seg.position.z = z;
      z = -0.7;
      par.add(seg);
      par = seg;
      this.tails.push(seg);
    }
    for (const [x, zz] of [[-1, 0.85], [1, 0.85], [-1, -0.85], [1, -0.85]]) {
      const l = cached('crocleg' + x, (s) => {
        s.cap('matte', T, 0.11, 0.28, x * 0.2, -0.04, 0, [0, 0, x * 1.2]);
        s.cap('matte', T, 0.085, 0.24, x * 0.38, -0.2, 0.03, [0, 0, x * 0.2]);
        s.rbox('matte', 0x373d26, 0.2, 0.07, 0.3, x * 0.4, -0.37, 0.09, 0.03);
      });
      l.position.set(x * 0.42, -0.02, zz);
      this.root.add(l);
      this.legs.push(l);
    }
    this.pos.set(12, -0.6, 6);
    this.set('agguato');
  }
  update(dt: number) {
    this.t += dt; this.st += dt; this.cd -= dt;
    const g = this.g, p = this.pos, pl = this.prey;
    if (this.dead) {
      this.root.rotation.z = damp(this.root.rotation.z, Math.PI * 0.95, 3, dt);
      this.root.position.y = damp(this.root.position.y, g.map.inWater(p.x, p.z) ? -0.4 : 0.35, 3, dt);
      return;
    }
    const wet = g.map.inWater(p.x, p.z);
    const ex = clamp(pl.pos.x, -POOL.x + 1.2, POOL.x - 1.2), ez = clamp(pl.pos.z, -POOL.z + 1.2, POOL.z - 1.2);
    const edge = Math.hypot(pl.pos.x - ex, pl.pos.z - ez), d = dist2D(p, pl.pos);
    let sp = 0;
    if (this.state === 'agguato') {
      const de = dist2D(p, { x: ex, z: ez });
      sp = de > 1 ? 4 : 0;
      if (sp) this.steer(ex, ez, sp, 2.5, dt);
      else this.yaw = dampAng(this.yaw, Math.atan2(pl.pos.x - p.x, pl.pos.z - p.z), 4, dt);
      if (this.cd <= 0 && edge < 9 && de < 3) { this.set('scatto'); sfx.growl(0.8); g.fx.splash(p, 26, 1.4); sfx.splash(); }
    } else if (this.state === 'scatto') {
      sp = 8.6;
      this.steer(pl.pos.x, pl.pos.z, sp, 3.4, dt);
      if (d < 2.9 && this.cd <= 0) {
        if (this.bite(26, 3)) g.player.push.set(Math.sin(this.yaw), 0, Math.cos(this.yaw)).multiplyScalar(8);
        this.cd = 1.3;
      }
      if (this.st > 3.2) this.set('ritorno');
    } else {
      sp = 4.2;
      this.steer(clamp(p.x, -POOL.x + 3, POOL.x - 3), clamp(p.z, -POOL.z + 3, POOL.z - 3), sp, 3, dt);
      if (wet && this.st > 0.8) { this.cd = rand(1.8, 3.4); this.set('agguato'); }
    }
    p.x = clamp(p.x, -39, 39);
    p.z = clamp(p.z, -31, 31);
    if (!wet) g.map.col.resolve(p, 0.8, 0.9, 0.2);
    p.y = damp(p.y, wet ? -0.55 : 0, 8, dt);
    const w = this.t * (sp > 5 ? 13 : 6), am = sp > 0 ? 1 : 0.2;
    this.tails.forEach((s, i) => (s.rotation.y = Math.sin(w * 0.7 - i * 0.8) * 0.24 * am));
    this.legs.forEach((l, i) => (l.rotation.y = Math.sin(w + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.5 * am));
    const open = this.state === 'scatto' ? 0.32 + 0.3 * Math.abs(Math.sin(this.t * 7)) : 0.03;
    this.jaw.rotation.x = damp(this.jaw.rotation.x, open, 14, dt);
    this.root.position.set(p.x, p.y + 0.44, p.z);
    this.root.rotation.set(0, this.yaw + Math.sin(w * 0.7) * 0.05 * am, 0);
  }
}

/** Cobra reale: striscia a zigzag, si erge aprendo il cappuccio, sputa veleno e morde da vicino. */
export class Cobra extends Animal {
  private segs: THREE.Object3D[] = [];
  private headG: THREE.Object3D;
  private trail: V3[] = [];
  private rise = 0;
  private cd = 2;
  private lunge = 0;
  constructor(g: Game, x: number, z: number) {
    super(g, 'e');
    this.name = 'Cobra reale';
    this.hp = this.maxHp = 150;
    this.bounty = 500;
    this.r = 0.6; this.h = 1.7;
    this.pos.set(x, 0, z);
    for (let i = 0; i < 34; i++) this.trail.push(v3(x, 0.13, z - i * 0.13));
    for (let i = 0; i < 34; i++) {
      const r = 0.135 * (i < 6 ? 0.8 + i * 0.035 : 1 - ((i - 6) / 30) * 0.85);
      const s = cached('cob' + i, (q) => {
        q.sph('skin', i % 4 < 1 ? 0xc9b56a : 0x3a3520, r, 0, 0, 0, [1, 0.92, 1.25], 12);
        q.sph('skin', 0xb7a766, r * 0.86, 0, -r * 0.2, 0, [0.9, 0.9, 1.2], 10);
      });
      this.segs.push(s);
      this.root.add(s);
    }
    this.headG = cached('cobhead', (s) => {
      s.add('skin', loft([{ z: 0.42, w: 0.03, h: 0.03 }, { z: 0.34, w: 0.1, h: 0.065 }, { z: 0.12, w: 0.145, h: 0.095 }, { z: -0.08, w: 0.1, h: 0.09 }], 0x3a3520, 0xc9b56a, -0.25), 0);
      for (const x of [-1, 1]) {
        s.sph('glow', 0xff5a1a, 0.024, x * 0.115, 0.04, 0.22, undefined, 8, 2);
        s.add('skin', new THREE.ConeGeometry(0.012, 0.085, 5), 0xf4efe0, { p: [x * 0.045, -0.09, 0.32], r: [Math.PI, 0, 0] });
        s.box('skin', 0xb01c2a, 0.012, 0.006, 0.12, x * 0.014, -0.035, 0.48, [0, x * 0.25, 0]);
      }
    });
    const hood = cached('cobhood', (s) => {
      s.sph('skin', 0x3a3520, 0.3, 0, -0.32, -0.07, [1, 1.35, 0.2], 18);
      s.sph('skin', 0xc9b56a, 0.27, 0, -0.32, -0.045, [0.95, 1.3, 0.18], 18);
      for (let i = 0; i < 4; i++) s.box('skin', 0x3a3520, 0.3 - Math.abs(i - 1.5) * 0.05, 0.03, 0.02, 0, -0.52 + i * 0.12, 0.008);
      for (const x of [-1, 1]) s.add('skin', new THREE.TorusGeometry(0.055, 0.014, 6, 14), 0xe8dba0, { p: [x * 0.09, -0.24, -0.135] });
    });
    hood.name = 'hood';
    this.headG.add(hood);
    this.root.add(this.headG);
  }
  update(dt: number) {
    this.t += dt; this.cd -= dt;
    const g = this.g, p = this.pos, pl = this.prey, d = dist2D(p, pl.pos);
    if (this.dead) {
      this.rise = damp(this.rise, 0, 5, dt);
      this.place();
      if ((this.deadT += dt) > 8) this.gone = true;
      return;
    }
    const see = g.map.col.los(v3(p.x, 1.2, p.z), pl.center(v3()));
    if (d > 10 || !see) {
      const zig = Math.sin(this.t * 3) * 3.2, a = Math.atan2(pl.pos.x - p.x, pl.pos.z - p.z);
      this.around(pl.pos.x + Math.cos(a) * zig, pl.pos.z - Math.sin(a) * zig, 4.4, 4.5, dt);
      this.rise = damp(this.rise, 0.12, 4, dt);
    } else {
      this.rise = damp(this.rise, 1, 5, dt);
      this.yaw = dampAng(this.yaw, Math.atan2(pl.pos.x - p.x, pl.pos.z - p.z), 6, dt);
      if (d > 4) { p.x += Math.sin(this.yaw) * 1.3 * dt; p.z += Math.cos(this.yaw) * 1.3 * dt; }
      if (this.cd <= 0) {
        this.lunge = 1;
        if (d < 2.7) { this.bite(17, 3); this.cd = 1.3; }
        else {
          const m = v3(p.x, 1.35, p.z);
          for (const k of [-0.1, 0, 0.1]) {
            const e = pl.center(v3()).sub(m).normalize().applyAxisAngle(UP, k);
            g.shootProjectile('veleno', m.clone().addScaledVector(e, 0.5), e, 17, 9, 0, 'e');
          }
          this.cd = 2.3;
        }
        sfx.hiss();
      }
    }
    this.lunge = damp(this.lunge, 0, 6, dt);
    this.keepOut();
    // il corpo segue la scia della testa
    let prev = v3(p.x - Math.sin(this.yaw) * 0.5 * this.rise, 0.13, p.z - Math.cos(this.yaw) * 0.5 * this.rise);
    for (let i = 0; i < this.trail.length; i++) {
      const q = this.trail[i], l = q.distanceTo(prev), s = 0.128;
      if (i === 0) q.copy(prev);
      else if (l > s) q.lerp(prev, (l - s) / l);
      prev = q;
    }
    this.place();
  }
  private place() {
    const N = 10, fx = Math.sin(this.yaw), fz = Math.cos(this.yaw), base = this.trail[0];
    const H = 1.35 * this.rise, L = this.lunge * 0.9;
    for (let i = 0; i < this.segs.length; i++) {
      const s = this.segs[i];
      if (i < N) {
        // tratto eretto a S: 0 = collo, N = base
        const k = 1 - i / N, sw = Math.sin(this.t * 2) * 0.07 * k * this.rise;
        const f = (Math.sin(k * Math.PI) * -0.16 + k * k * 0.3) * this.rise + k * (1 - this.rise) * 1.15 + k * k * L;
        s.position.set(base.x + fx * f + fz * sw, 0.13 + H * Math.pow(k, 0.85) - k * k * L * 0.5, base.z + fz * f - fx * sw);
      } else {
        const t = this.trail[i - N + 1];
        const w = Math.sin(this.t * 6 - i * 0.6) * 0.05;
        s.position.set(t.x + w, t.y - i * 0.002, t.z + w);
      }
    }
    for (let i = 0; i < this.segs.length; i++) {
      const a = this.segs[Math.max(0, i - 1)].position, b = this.segs[Math.min(33, i + 1)].position;
      if (a.distanceToSquared(b) > 1e-6) this.segs[i].lookAt(a.x * 2 - b.x, a.y * 2 - b.y, a.z * 2 - b.z);
    }
    const n = this.segs[0].position;
    this.headG.position.set(n.x + fx * 0.1, n.y + 0.07, n.z + fz * 0.1);
    this.headG.rotation.set(0.1, this.yaw, 0, 'YXZ');
    const hood = this.headG.getObjectByName('hood')!;
    hood.scale.set(0.2 + this.rise * 0.8, 1, 0.5 + this.rise * 0.5);
    hood.visible = this.rise > 0.3;
  }
}
const UP = v3(0, 1, 0);

/** Pantera nera: gira attorno alla preda a distanza, poi balza, graffia e si ritira. */
export class Panther extends Animal {
  private legs: { a: THREE.Object3D; b: THREE.Object3D; f: boolean; i: number }[] = [];
  private tails: THREE.Object3D[] = [];
  private headG: THREE.Object3D;
  private jaw: THREE.Object3D;
  private side = Math.random() > 0.5 ? 1 : -1;
  private wait = rand(2, 4);
  private hitDone = false;
  private spd = 0;
  constructor(g: Game, x: number, z: number) {
    super(g, 'e');
    this.name = 'Pantera nera';
    this.hp = this.maxHp = 250;
    this.bounty = 700;
    this.r = 0.75; this.h = 1.15;
    this.pos.set(x, 0, z);
    const C = 0x17171c, D = 0x0e0e12;
    const body = cached('pan', (s) => {
      s.add('gloss', loft([{ z: 0.85, w: 0.1, h: 0.14, y: 0.1 }, { z: 0.62, w: 0.19, h: 0.26, y: 0.02 }, { z: 0.3, w: 0.235, h: 0.29, y: -0.02 }, { z: -0.15, w: 0.2, h: 0.225, y: 0.02 }, { z: -0.55, w: 0.215, h: 0.26, y: 0.01 }, { z: -0.82, w: 0.1, h: 0.15, y: 0.05 }], C, D, -0.3, 18), 0);
      for (const x2 of [-1, 1]) {
        s.sph('gloss', C, 0.19, x2 * 0.13, -0.02, 0.52, [0.65, 1.25, 1], 12);
        s.sph('gloss', C, 0.21, x2 * 0.13, -0.03, -0.55, [0.65, 1.25, 1.1], 12);
      }
    });
    this.root.add(body);
    this.headG = cached('panhead', (s) => {
      s.sph('gloss', C, 0.18, 0, 0, 0, [0.95, 0.9, 1.05], 16);
      s.add('gloss', loft([{ z: 0.31, w: 0.06, h: 0.045, y: -0.03 }, { z: 0.24, w: 0.095, h: 0.075, y: -0.03 }, { z: 0.08, w: 0.13, h: 0.11, y: -0.02 }], C, D, -0.3), 0);
      s.sph('gloss', 0x050505, 0.032, 0, 0, 0.305, [1.2, 0.8, 0.7], 8);
      for (const x2 of [-1, 1]) {
        s.sph('gloss', C, 0.06, x2 * 0.12, 0.16, -0.03, [1, 1.1, 0.45], 10);
        s.sph('glow', 0xb8ff3a, 0.028, x2 * 0.076, 0.052, 0.158, [1.2, 0.75, 0.6], 8, 2.4);
        s.add('gloss', new THREE.ConeGeometry(0.014, 0.075, 5), 0xf4efe0, { p: [x2 * 0.045, -0.115, 0.255], r: [Math.PI, 0, 0] });
      }
    });
    this.headG.position.set(0, 0.24, 1.02);
    this.jaw = cached('panjaw', (s) => {
      s.add('gloss', loft([{ z: 0.24, w: 0.045, h: 0.02 }, { z: 0, w: 0.09, h: 0.04 }], 0x7a2a30, D, 0.4), 0);
      for (const x2 of [-1, 1]) s.add('gloss', new THREE.ConeGeometry(0.012, 0.06, 5), 0xf4efe0, { p: [x2 * 0.03, 0.035, 0.2] });
    });
    this.jaw.position.set(0, -0.1, 0.04);
    this.headG.add(this.jaw);
    this.root.add(this.headG);
    let i = 0;
    for (const f of [true, false]) for (const x2 of [-1, 1]) {
      const a = cached('panA' + f, (s) => s.cap('gloss', C, f ? 0.075 : 0.1, 0.24, 0, -0.17, 0));
      const b = cached('panB', (s) => {
        s.cap('gloss', C, 0.052, 0.26, 0, -0.15, 0);
        s.rbox('gloss', D, 0.125, 0.075, 0.18, 0, -0.32, 0.045, 0.035);
        for (const q of [-0.035, 0, 0.035]) s.add('gloss', new THREE.ConeGeometry(0.009, 0.045, 4), 0xd8d2c0, { p: [q, -0.335, 0.15], r: [Math.PI / 2, 0, 0] });
      });
      a.position.set(x2 * 0.15, -0.1, f ? 0.5 : -0.58);
      b.position.y = -0.34;
      a.add(b);
      this.root.add(a);
      this.legs.push({ a, b, f, i: i++ });
    }
    let par: THREE.Object3D = this.root, z0 = -0.82;
    for (let k = 0; k < 6; k++) {
      const s = cached('pant' + k, (q) => q.cap('gloss', C, 0.038 - k * 0.002, 0.17, 0, 0, -0.1, [Math.PI / 2, 0, 0]));
      s.position.set(0, k ? 0 : 0.08, z0);
      z0 = -0.2;
      par.add(s);
      par = s;
      this.tails.push(s);
    }
    this.set('caccia');
  }
  update(dt: number) {
    this.t += dt; this.st += dt;
    const g = this.g, p = this.pos, pl = this.prey, d = dist2D(p, pl.pos);
    if (this.dead) {
      this.deadT += dt;
      this.root.rotation.z = damp(this.root.rotation.z, 1.45, 5, dt);
      this.root.position.y = damp(this.root.position.y, 0.25, 6, dt);
      if (this.deadT > 8) this.gone = true;
      return;
    }
    let sp = 0, air = false;
    if (this.state === 'caccia') {
      if (d > 13) { sp = 7.2; this.around(pl.pos.x, pl.pos.z, sp, 5, dt); }
      else {
        sp = 3.3;
        const a = Math.atan2(p.x - pl.pos.x, p.z - pl.pos.z) + this.side * 0.5;
        this.steer(pl.pos.x + Math.sin(a) * 9.5, pl.pos.z + Math.cos(a) * 9.5, sp, 4, dt);
        this.wait -= dt;
        if (this.wait <= 0 && g.map.col.los(v3(p.x, 0.8, p.z), v3(pl.pos.x, pl.pos.y + 0.8, pl.pos.z))) { this.set('carica'); sfx.growl(1.2); }
      }
    } else if (this.state === 'carica') {
      this.yaw = dampAng(this.yaw, Math.atan2(pl.pos.x - p.x, pl.pos.z - p.z), 9, dt);
      if (this.st > 0.55) {
        this.set('balzo');
        this.hitDone = false;
        const k = clamp(d / 0.62, 6, 19);
        this.vel.set(Math.sin(this.yaw) * k, 5.2, Math.cos(this.yaw) * k);
      }
    } else if (this.state === 'balzo') {
      air = true;
      sp = 8;
      this.vel.y -= 16 * dt;
      p.addScaledVector(this.vel, dt);
      if (!this.hitDone && this.bite(20, 1.7)) { this.hitDone = true; g.player.push.set(this.vel.x, 0, this.vel.z).normalize().multiplyScalar(7); }
      if (p.y <= 0) { p.y = 0; this.set('ritiro'); this.side *= -1; }
    } else {
      sp = 6.5;
      this.steer(p.x + (p.x - pl.pos.x), p.z + (p.z - pl.pos.z), sp, 3, dt);
      if (this.st > 1.1) { this.wait = rand(1.4, 3); this.set('caccia'); }
    }
    this.keepOut();
    this.spd = damp(this.spd, sp, 6, dt);
    const w = this.t * (3 + this.spd * 1.5), am = clamp(this.spd / 6, 0.05, 0.85);
    const low = this.state === 'carica' ? 0.17 : this.spd < 4 ? 0.06 : 0;
    for (const l of this.legs) {
      const ph = w + (l.i === 0 || l.i === 3 ? 0 : Math.PI) + (this.spd > 5 && !l.f ? 1 : 0);
      l.a.rotation.x = air ? (l.f ? -1.25 : 1) : Math.sin(ph) * am - low * 2;
      l.b.rotation.x = air ? 0.25 : Math.max(0, Math.cos(ph)) * am * 1.1 + low * 4;
    }
    this.tails.forEach((s, i) => { s.rotation.y = Math.sin(this.t * 2.5 - i * 0.6) * 0.2; s.rotation.x = i < 2 ? 0.38 : -0.24; });
    this.jaw.rotation.x = damp(this.jaw.rotation.x, this.state === 'carica' || air ? 0.7 : 0.05, 10, dt);
    this.headG.rotation.y = this.state === 'caccia' && d < 14 ? clamp(Math.sin(Math.atan2(pl.pos.x - p.x, pl.pos.z - p.z) - this.yaw), -0.9, 0.9) : 0;
    this.root.position.set(p.x, p.y + 0.84 - low + Math.abs(Math.sin(w)) * am * 0.05, p.z);
    this.root.rotation.set(air ? clamp(-this.vel.y * 0.09, -0.5, 0.5) : 0, this.yaw, 0, 'YXZ');
  }
}

