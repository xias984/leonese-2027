import * as THREE from 'three';
import type { Game } from './game';
import { Actor } from './actors';
import { Car } from './car';
import { Civil } from './civil';
import { Human } from './human';
import { leoFit } from './looks';
import { fallDamage, rules, SAFE_FALL } from './rules';
import type { Fountain } from './maps';
import type { Box } from './physics';
import type { Ladder } from './sites';
import { heliModel } from './models';
import { angDiff, clamp, damp, dampAng, dist2D, rand, v3, type V3 } from './util';
import { save, W, WEAPONS, type WeaponId } from './weapons';
import { sfx } from './audio';
import { Gearbox } from './dash';
import { followHeli } from './coop';

/** Azione disponibile in questo momento: un solo tasto (E o il pulsante giallo) per tutto. */
export interface Use { label: string; run: () => void }
const ease = (t: number) => t * t * (3 - 2 * t);
/** Metri liberi attorno a chi nuota disteso nella fontana. */
const REACH = 0.9;

/** Elicottero pilotabile. È un veicolo: subisce danni attraverso il giocatore. */
export class Heli {
  m = heliModel(false);
  pos = v3();
  vel = v3();
  yaw = Math.PI;
  power = 0;
  landed = true;
  hp = 420;
  maxHp = 420;
  rockets = 8;
  /** Pilotato dall'altro giocatore: posizione, assetto, velocità e giri ricevuti. */
  friend = false;
  net: number[] | null = null;
  private pitch = 0;
  private roll = 0;
  get tilt(): [number, number] { return [this.pitch, this.roll]; }
  set tilt([a, b]: [number, number]) { this.pitch = a; this.roll = b; }
  private gunCd = 0;
  private rkCd = 0;
  private side = 1;
  private pilot = new Human(leoFit(), 'pistola');

  constructor(public g: Game, x: number, y: number, z: number) {
    this.pos.set(x, y, z);
    this.pilot.sit();
    this.pilot.gunMount.visible = false;
    this.pilot.root.position.set(-0.35, 0.95, 0.85);
    this.pilot.root.visible = false;
    this.m.root.add(this.pilot.root);
    this.sync();
  }
  board(on: boolean) {
    this.pilot.root.visible = on;
  }
  private surface() {
    const { map } = this.g;
    const { x, z, y } = this.pos;
    const sea = map.kind === 'citta' && (Math.abs(x) > 130 || Math.abs(z) > 130);
    return Math.max(sea ? -1.2 : map.ground(x, z), map.col.top(x, z, y + 0.6, 1));
  }
  get altitude() {
    return this.pos.y - this.surface();
  }
  private sync() {
    this.m.root.position.copy(this.pos);
    this.m.root.rotation.set(this.pitch, this.yaw, this.roll, 'YXZ');
    this.m.rotor.rotation.y += this.power * 0.5;
    this.m.tail.rotation.x += this.power * 0.6;
    (this.m.rotor.getObjectByName('blur') as THREE.Mesh).visible = this.power > 0.5;
  }
  update(dt: number, piloted: boolean) {
    const g = this.g, i = g.input, p = this.pos;
    if (this.friend && this.net) { followHeli(this, dt); this.board(true); this.sync(); return; }
    if (!piloted && this.pilot.root.visible) this.board(false);
    this.power = damp(this.power, piloted ? 1 : 0, piloted ? 1.6 : 0.6, dt);
    if (!piloted) {
      if (!this.landed) {
        this.vel.y = damp(this.vel.y, -5, 1, dt);
        p.y += this.vel.y * dt;
      }
    } else {
      const cy = g.player.yaw, fx = Math.sin(cy), fz = Math.cos(cy);
      const f = i.fwd, s = i.side, u = +i.key('KeyE') - +i.key('KeyQ');
      const lift = this.power > 0.6 ? 1 : 0;
      if (u > 0 && lift) this.landed = false;
      const boost = i.run ? 1.45 : 1;
      if (!this.landed) {
        this.vel.x += (fx * f * 21 * boost - fz * s * 16) * dt;
        this.vel.z += (fz * f * 21 * boost + fx * s * 16) * dt;
        const k = Math.exp(-0.95 * dt);
        this.vel.x *= k;
        this.vel.z *= k;
        this.vel.y = damp(this.vel.y, u * 12, 2.6, dt);
        this.yaw = dampAng(this.yaw, cy, 2.6, dt);
        const lf = this.vel.x * fx + this.vel.z * fz, ls = -this.vel.x * fz + this.vel.z * fx;
        this.pitch = damp(this.pitch, clamp(lf * 0.011 + f * 0.1, -0.3, 0.38), 3, dt);
        this.roll = damp(this.roll, clamp(ls * 0.014 + s * 0.12 - angDiff(this.yaw, cy) * 0.25, -0.42, 0.42), 3, dt);
        p.addScaledVector(this.vel, dt);
        if (p.y > 80) { p.y = 80; this.vel.y = Math.min(0, this.vel.y); }
        p.x = clamp(p.x, -205, 205);
        p.z = clamp(p.z, -205, 205);
        const q = v3(p.x, p.y + 0.2, p.z), sp = Math.hypot(this.vel.x, this.vel.z);
        if (g.map.col.resolve(q, 2.3, 3.6, 0.3)) {
          const nx = q.x - p.x, nz = q.z - p.z, l = Math.hypot(nx, nz) || 1;
          p.x = q.x; p.z = q.z;
          const vn = (this.vel.x * nx + this.vel.z * nz) / l;
          if (vn < 0) {
            this.vel.x -= (nx / l) * vn * 1.4;
            this.vel.z -= (nz / l) * vn * 1.4;
            if (sp > 7) { g.player.hurt(-vn * 1.6, q); g.fx.sparks(v3(p.x - (nx / l) * 2.3, p.y + 1.5, p.z - (nz / l) * 2.3), 14, 0xffc070, 7); g.fx.shake = 0.6; }
          }
        }
      }
    }
    const ground = this.surface();
    if (p.y <= ground + 0.02) {
      if (!this.landed && this.vel.y < -8 && piloted) { g.player.hurt(20, p); g.fx.shake = 0.6; }
      p.y = ground;
      if (this.vel.y <= 0) {
        this.vel.y = 0;
        this.vel.x *= Math.exp(-4 * dt);
        this.vel.z *= Math.exp(-4 * dt);
        this.landed = !(piloted && i.key('KeyE'));
      }
    }
    if (this.landed) {
      this.pitch = damp(this.pitch, 0, 6, dt);
      this.roll = damp(this.roll, 0, 6, dt);
      this.vel.set(0, 0, 0);
    }
    if (piloted && this.altitude < 9 && this.power > 0.5 && Math.random() < dt * 40) {
      const a = rand(6.28);
      g.fx.smoke.emit(p.x + Math.cos(a) * 4, ground + 0.2, p.z + Math.sin(a) * 4, Math.cos(a) * 7, 0.4, Math.sin(a) * 7, 0.45, 0.42, 0.38, 0.22, 0.8, 0.9, 2);
    }
    if (piloted && this.hp < this.maxHp * 0.35 && Math.random() < dt * 25) g.fx.smoke.emit(p.x, p.y + 3, p.z, 0, 1.5, 0, 0.08, 0.08, 0.08, 0.5, 0.7, 1.6, 1.6);
    this.rockets = Math.min(8, this.rockets + dt * 0.75);
    this.sync();
  }
  weapons(dt: number, aim: V3) {
    const g = this.g, i = g.input;
    this.gunCd -= dt;
    this.rkCd -= dt;
    if (this.power < 0.6) return;
    if (i.btn[0] && this.gunCd <= 0) {
      this.gunCd = 0.075;
      const m = this.m.root.localToWorld(v3(0, 0.85, 2.7));
      const dir = v3().copy(aim).sub(m).normalize().add(v3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(0.007)).normalize();
      const h = g.hitscan(m, dir, 270, 'a', 1.5);
      if (h.actor) { h.actor.hurt(15, this.pos, true); g.fx.sparks(h.point, 4); }
      else if (h.wall) { g.fx.dust(h.point, 2); g.fx.sparks(h.point, 2); }
      g.coop?.fire('colpo', m, [h.point]);
      g.fx.tracer(m, h.point, 0xffd070, 0.045);
      g.fx.muzzle(m, 0xffc070, 1.4);
      sfx.shot('colpo', 3);
    }
    if (i.btn[2] && this.rkCd <= 0 && this.rockets >= 1) {
      this.rkCd = 0.32;
      this.rockets--;
      this.side *= -1;
      const m = this.m.root.localToWorld(v3(this.side * 1.75, 1.4, 1.1));
      g.shootProjectile('razzo', m, v3().copy(aim).sub(m).normalize(), 85, 135, 6.5, 'a', true);
      sfx.shot('razzo', 2);
    }
  }
}

export class Player extends Actor {
  hu = new Human(leoFit(), 'fucile');
  yaw = Math.PI;
  pitch = -0.06;
  private face = Math.PI;
  weapon: WeaponId = 'fucile';
  ammo: Partial<Record<WeaponId, number>> = {};
  armor = 0;
  push = v3();
  vehicle: Heli | null = null;
  car: Car | null = null;
  /** Auto dell'amico su cui si viaggia da passeggero. */
  passenger: Car | null = null;
  get ride() { return this.car ?? this.passenger; }
  /** Marce e giri simulati dell'auto su cui si viaggia; metri percorsi da quando si è al volante. */
  readonly gear = new Gearbox();
  trip = 0;
  /** Visuale scelta (tasto V o pulsante Visuale): vale fino a quando si scende. */
  private cockpit = false;
  /** Si sta guardando la strada dal posto di guida. */
  get dash() { return this.cockpit && !!this.car && !this.glide && !this.dead; }
  /** Auto di cui si vedono gli interni. */
  private seen: Car | null = null;
  private lookT = 0;
  torch = false;
  aiming = false;
  reloadT = 0;
  bloom = 0;
  private spot = new THREE.SpotLight(0xfff1d8, 0, 52, 0.46, 0.55, 1.35);
  private vy = 0;
  private grounded = true;
  private cd = 0;
  private sinceHurt = 9;
  private sinceShot = 9;
  private dist = 3.4;
  private shoulder = 0.55;
  private swim = false;
  private stepT = 0;
  private shotQueued = 0;
  readonly aimPoint = v3();
  /** Solo touch: la visuale rallenta quando il mirino è su un nemico. */
  private onTarget = false;
  /** Azione contestuale, ricalcolata a ogni fotogramma. */
  use: Use | null = null;
  /** Bonus temporaneo del bar: corsa più veloce. */
  zip = 0;
  /** Telefono all'orecchio. */
  calling = false;
  private fallTop = 0;
  private stun = 0;
  private down = 0;
  /** Spostamento solo visivo: accompagna salita e discesa dai veicoli. */
  private glide: { from: V3; t: number; dur: number; seat: boolean } | null = null;
  private climb: { path: V3[]; k: number; yaw: number } | null = null;
  private lastCar: Car | null = null;
  private lent = false;
  // telecamera
  private mode = -1;
  private pivot = v3();
  private off = v3();
  private want = 3.4;
  private eye = 1.62;
  private lookX = 0;
  private lookY = 0;
  private turn = 0;

  constructor(g: Game) {
    super(g, 'a');
    this.name = 'Leonardo';
    this.r = 0.38;
    this.root = this.hu.root;
    this.blip = false;
    g.stage.scene.add(this.spot, this.spot.target);
  }
  reset(x: number, z: number, yaw: number) {
    this.exitQuiet();
    this.pos.set(x, this.g.map.ground(x, z), z);
    this.vel.set(0, 0, 0);
    this.push.set(0, 0, 0);
    this.yaw = this.face = yaw;
    this.pitch = -0.06;
    this.hp = this.maxHp = rules().hp;
    this.armor = 50;
    this.dead = false;
    this.torch = false;
    this.reloadT = 0;
    this.vy = 0;
    this.ammo = {};
    this.grounded = true;
    this.fallTop = this.pos.y;
    this.stun = this.down = this.zip = 0;
    this.glide = this.climb = this.lastCar = null;
    this.use = null;
    this.calling = false;
    this.mode = -1;
    this.dress();
    this.root.visible = true;
  }
  /** Indossa i vestiti scelti: si ricrea il modello con lo stesso atteggiamento. */
  dress() {
    const vis = this.root.visible;
    this.root.parent?.remove(this.root);
    this.hu = new Human(leoFit(), this.weapon);
    this.root = this.hu.root;
    this.root.visible = vis;
    this.g.stage.scene.add(this.root);
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.face;
  }
  /** Gira di scatto corpo e visuale: solo dopo un taglio di scena. */
  face180(yaw: number) {
    this.yaw = this.face = yaw;
    this.pitch = -0.08;
    this.root.rotation.y = yaw;
    this.root.position.copy(this.pos);
    this.glide = null;
    this.grounded = true;
    this.fallTop = this.pos.y;
    this.vy = 0;
  }
  /** Cambio di difficoltà a partita in corso. */
  retune() {
    const k = this.hp / this.maxHp;
    this.maxHp = rules().hp;
    this.hp = Math.max(1, k * this.maxHp);
  }
  /** Di nuovo in piedi dopo una sconfitta in co-op: stesso equipaggiamento, salute piena. */
  revive(x: number, z: number) {
    this.exitQuiet();
    this.pos.set(x, this.g.map.ground(x, z), z);
    this.vel.set(0, 0, 0);
    this.push.set(0, 0, 0);
    this.hp = this.maxHp;
    this.armor = Math.max(this.armor, 40);
    this.dead = false;
    this.down = this.stun = this.vy = 0;
    this.grounded = true;
    this.fallTop = this.pos.y;
    this.glide = this.climb = null;
    this.mode = -1;
    this.dress();
    this.root.visible = true;
  }
  // stato letto dal co-op per animare l'avatar sull'altro telefono
  get armed() { return this.aiming || this.sinceShot < 0.9; }
  get airborne() { return !this.grounded; }
  get swimming() { return this.swim; }
  get lying() { return this.down > 0; }
  get climbing2() { return !!this.climb; }
  get facing() { return this.face; }
  private exitQuiet() {
    this.passenger = null;
    if (this.car) this.g.coop?.left(this.car);
    if (this.car) { this.car.driver = 'nessuno'; this.car.team = 'n'; this.car = null; }
    sfx.engine(false);
    this.vehicle?.board(false);
    this.vehicle = null;
    sfx.rotor(0);
  }
  get mag() {
    return (this.ammo[this.weapon] ??= save.mag(this.weapon));
  }
  equip(w: WeaponId) {
    if (!save.d.owned.includes(w) || w === this.weapon) return;
    this.weapon = w;
    this.reloadT = 0;
    this.cd = 0.25;
    this.hu.setGun(w);
    sfx.reload();
  }
  override center(o: V3) {
    const p = this.vehicle ? this.vehicle.pos : this.ride ? this.ride.pos : this.pos, b = this.swim ? this.g.map.fountain : undefined;
    // a nuoto nella fontana sporge solo la testa: è lì che i nemici guardano e mirano
    if (b) return o.set(p.x, b.level + 0.3, p.z);
    return o.set(p.x, p.y + (this.vehicle ? 1.9 : this.crouched ? 0.75 : 1.25), p.z);
  }
  /** `raw`: danno già calcolato per la difficoltà (cadute), senza corazza. */
  override hurt(d: number, from?: V3 | null, raw = false) {
    if (this.dead || this.down > 0 || this.g.godT > 0 || this.g.inside) return;
    if (!raw) d *= rules().dmg;
    this.sinceHurt = 0;
    if (from) this.g.ui.hurtFrom(angDiff(this.yaw, Math.atan2(from.x - this.pos.x, from.z - this.pos.z)));
    if (this.vehicle) {
      this.vehicle.hp -= d;
      this.g.fx.shake = Math.min(0.5, this.g.fx.shake + 0.1);
      if (this.vehicle.hp <= 0) {
        this.vehicle.hp = 0;
        this.g.fx.explosion(this.vehicle.pos, 8);
        sfx.boom(4);
        this.vehicle.m.root.visible = false;
        sfx.rotor(0);
        this.hp = 0;
      }
    } else {
      if (this.passenger) d *= 0.28;
      if (this.car) { this.car.hurt(d * 0.9); this.g.fx.shake = Math.min(0.4, this.g.fx.shake + 0.08); d *= 0.28; }
      const a = raw ? 0 : Math.min(this.armor, d * 0.65);
      this.armor -= a;
      this.hp -= d - a;
    }
    this.g.hurtFx = Math.min(1, this.g.hurtFx + 0.18 + d * 0.012);
    sfx.hurt();
    if (this.hp <= 0 && !this.vehicle && !this.ride && this.g.revives > 0) {
      // Facile e Normale: Leonardo si rialza sul posto
      this.g.revives--;
      this.down = 1.5;
      this.hp = this.maxHp * 0.6;
      this.climb = null;
      this.reloadT = 0;
      this.g.godT = 4.5;
      this.g.ui.toast(this.g.revives ? `Ti rialzi! Puoi farlo ancora ${this.g.revives} volta` : 'Ti rialzi! La prossima volta riparti dal checkpoint', 4);
      return;
    }
    if (this.hp <= 0) {
      this.hp = 0;
      this.dead = true;
      this.g.playerDied();
    }
  }
  /** Auto più vicina su cui si può salire. */
  get nearCar(): Car | null {
    if (this.ride || this.vehicle || this.dead) return null;
    let b: Car | null = null, bd = 3.4;
    for (const c of this.g.cars) {
      if (c.dead || c.sealed || c.burn >= 0 || c.team === 'e' || Math.abs(c.speed) > (c.driver === 'amico' ? 5 : 11) || Math.abs(c.pos.y - this.pos.y) > 1.6) continue;
      const dx = this.pos.x - c.pos.x, dz = this.pos.z - c.pos.z, s = Math.sin(c.yaw), q = Math.cos(c.yaw);
      const d = Math.hypot(Math.max(0, Math.abs(dx * s + dz * q) - c.spec.L / 2), Math.max(0, Math.abs(-dx * q + dz * s) - c.spec.W / 2)) - (c.marked ? 0.8 : 0);
      if (d < bd) { bd = d; b = c; }
    }
    return b && bd < 2.3 ? b : null;
  }
  enterCar(c: Car) {
    const g = this.g;
    this.climb = null;
    this.passenger = null;
    if (c.driver === 'ia' && c.puppet) g.ui.say('Automobilista', Civil.complaint(), 3);
    else if (c.driver === 'ia') {
      const s = Math.sin(c.yaw), q = Math.cos(c.yaw), v = g.add(new Civil(g, c.pos.x + q * 1.7, c.pos.z - s * 1.7, true));
      g.map.col.resolve(v.pos, v.r, 1.7);
      g.ui.say('Automobilista', Civil.complaint(), 3);
    }
    this.cockpit = false;
    this.trip = 0;
    c.wake();
    c.tune();
    c.driver = 'giocatore';
    c.team = 'a';
    c.roam = false;
    c.path = [];
    this.lent = !c.keep;
    c.keep = true;
    this.glide = { from: this.pos.clone(), t: 0, dur: 0.45, seat: true };
    this.car = c;
    c.net = null;
    g.coop?.took(c);
    this.crouched = false;
    this.reloadT = 0;
    this.torch = g.stage.dark;
    this.root.visible = true;
    this.lookT = 2;
    g.ride(c, true);
    g.fx.shake = 0;
    sfx.door();
    g.carTip();
  }
  exitCar(force = false) {
    const g = this.g, c = this.car;
    if (!c) return;
    if (!force && Math.abs(c.speed) > 9) { g.ui.toast('Troppo veloce: frena prima di scendere', 1.5); return; }
    const s = Math.sin(c.yaw), q = Math.cos(c.yaw), o = c.spec.W / 2 + 0.65;
    this.car = null;
    c.driver = 'nessuno';
    c.team = 'n';
    g.coop?.left(c);
    // resta parcheggiata solo l'ultima auto presa in prestito: le altre spariscono quando sono lontane
    if (this.lastCar && this.lastCar !== c) this.lastCar.keep = false;
    this.lastCar = this.lent ? c : null;
    // portiera sinistra; se c'è un muro si esce dall'altra parte
    let best = v3(c.pos.x + q * o, c.pos.y, c.pos.z - s * o), bd = 9;
    for (const [a, b] of [[1, 0.3], [-1, 0.3], [0, -c.spec.L / 2 - 0.8], [0, c.spec.L / 2 + 0.8]]) {
      const p = v3(c.pos.x + q * o * a + s * b, c.pos.y, c.pos.z - s * o * a + q * b), k = p.clone();
      g.map.col.resolve(p, this.r, 1.8);
      const d = p.distanceTo(k);
      if (d < bd - 0.05) { bd = d; best = p; }
    }
    this.pos.copy(best);
    this.vel.set(0, 0, 0);
    this.glide = { from: v3(c.pos.x + q * 0.35, c.pos.y + 0.1, c.pos.z - s * 0.35), t: 0, dur: 0.5, seat: true };
    this.fallTop = best.y;
    this.root.visible = true;
    this.torch = false;
    this.vy = 0;
    this.grounded = true;
    this.face = Math.atan2(best.x - c.pos.x, best.z - c.pos.z);
    g.ride(c, false);
    sfx.engine(false);
    sfx.door();
  }
  /** L'auto esplode con Leonardo a bordo: viene sbalzato fuori. */
  ejected(c: Car) {
    if (this.passenger) this.getOut();
    else this.exitCar(true);
    this.push.set(this.pos.x - c.pos.x, 0, this.pos.z - c.pos.z).normalize().multiplyScalar(13);
    this.hurt(30, c.pos);
    this.g.godT = Math.max(this.g.godT, 0.6);
  }
  toggleVehicle() {
    const g = this.g;
    if (this.car) { this.exitCar(); return; }
    if (this.vehicle) {
      const h = this.vehicle;
      if (h.altitude > 1.2) { g.ui.toast(g.input.touch ? 'Atterra prima di uscire: tieni premuto Scendi' : 'Atterra prima di scendere (Q per scendere di quota)'); return; }
      this.exitQuiet();
      const ry = h.yaw;
      this.pos.set(h.pos.x - Math.cos(ry) * 3, h.pos.y + 0.2, h.pos.z + Math.sin(ry) * 3);
      g.map.col.resolve(this.pos, this.r, 1.8);
      this.glide = { from: h.pos.clone().setY(h.pos.y + 0.6), t: 0, dur: 0.5, seat: true };
      this.fallTop = this.pos.y;
      this.root.visible = true;
      this.vy = 0;
    } else if (this.canBoard) this.board(g.heli!);
  }
  /** Sale accanto all'amico che guida. */
  getIn(c: Car) {
    this.climb = null;
    this.glide = { from: this.pos.clone(), t: 0, dur: 0.45, seat: true };
    this.passenger = c;
    this.crouched = false;
    this.reloadT = 0;
    this.lookT = 2;
    sfx.door();
    this.g.ui.toast('Guida l\'altro: tu guardati attorno e spara dal finestrino', 3);
  }
  getOut() {
    const c = this.passenger;
    if (!c) return;
    const s = Math.sin(c.yaw), q = Math.cos(c.yaw), o = c.spec.W / 2 + 0.65;
    this.passenger = null;
    this.pos.set(c.pos.x - q * o, c.pos.y, c.pos.z + s * o);
    this.g.map.col.resolve(this.pos, this.r, 1.8);
    this.vel.set(0, 0, 0);
    this.glide = null;
    this.fallTop = this.pos.y;
    this.vy = 0;
    this.grounded = true;
    this.root.visible = true;
    sfx.door();
  }
  private riding(dt: number, c: Car) {
    const g = this.g, i = g.input;
    if (c.dead || c.gone) { this.getOut(); return; }
    this.pos.copy(c.pos);
    this.vel.copy(c.vel);
    this.r = 1.2; this.h = 1.5; this.flying = this.aiming = this.swim = false; this.grounded = true;
    if (this.root.visible) this.hu.update(dt, 0, 0, { seat: true, holster: true });
    this.place(dt);
    this.root.visible = !!this.glide;
    this.face = c.yaw;
    this.heal(dt);
    this.lookT += dt;
    if (this.lookT > 1.4 && Math.abs(c.speed) > 2) this.yaw = dampAng(this.yaw, c.yaw, 1.8, dt);
    if (i.hit('KeyR')) this.reload();
    this.choose();
    this.computeAim(150);
    this.shooting(dt);
    this.spot.intensity = 0;
    if (i.hit('KeyE') || i.hit('KeyG')) this.use?.run();
  }
  get canBoard() {
    const h = this.g.heli;
    return !!h && !h.friend && !this.vehicle && !this.ride && h.m.root.visible && Math.hypot(h.pos.x - this.pos.x, h.pos.z - this.pos.z) < 5.5 && Math.abs(h.pos.y - this.pos.y) < 3;
  }
  board(h: Heli) {
    this.vehicle = h;
    h.board(true);
    this.root.visible = false;
    this.reloadT = 0;
    this.pitch = -0.15;
    this.g.ui.toast(this.g.input.touch ? 'Joystick: volo · Sali / Scendi: quota · Trascina: mira' : 'WASD volo · E sale · Q scende · Sinistro mitragliatrice · Destro razzi · G per scendere a terra', 7);
  }
  /** Che cosa si può fare qui e ora. */
  private findUse(): Use | null {
    if (this.dead || this.down > 0 || this.climb) return null;
    if (this.g.inside) return this.g.spot();
    if (this.car) return { label: 'Scendi dall\'auto', run: () => this.exitCar() };
    const r = this.passenger;
    if (r) return r.driver === 'nessuno' && !r.sealed ? { label: 'Passa al volante', run: () => this.enterCar(r) } : { label: 'Scendi dall\'auto', run: () => (Math.abs(r.speed) > 9 ? this.g.ui.toast('Troppo veloce: digli di frenare', 1.5) : this.getOut()) };
    if (this.vehicle) return this.vehicle.altitude <= 1.2 ? { label: 'Esci dall\'elicottero', run: () => this.toggleVehicle() } : null;
    const s = this.g.spot();
    if (s) return s;
    if (this.canBoard) return { label: 'Sali sull\'elicottero', run: () => this.board(this.g.heli!) };
    const c = this.nearCar;
    if (c?.driver === 'amico') return { label: `Sali con ${this.g.coop?.friend ?? 'l\'amico'}`, run: () => this.getIn(c) };
    return c ? { label: c.driver === 'ia' ? 'Ruba l\'auto' : 'Sali in auto', run: () => this.enterCar(c) } : null;
  }
  /** Scala antincendio, in salita o in discesa. */
  climbLadder(l: Ladder, up: boolean) {
    const foot = l.base.clone().addScaledVector(l.out, -0.12), head = foot.clone().setY(l.top + 0.35), p = [this.pos.clone(), foot, head, l.roof.clone()];
    this.climb = { path: up ? p : [this.pos.clone(), head, foot, l.base.clone()], k: 0, yaw: l.yaw + Math.PI };
    this.vel.set(0, 0, 0);
    this.crouched = false;
    this.reloadT = 0;
  }
  private climbing(dt: number) {
    const c = this.climb!, i = Math.floor(c.k), a = c.path[i], b = c.path[i + 1], vert = Math.abs(a.y - b.y) > 2;
    // in verticale si sale a mani e piedi, agli estremi si scavalca
    c.k = Math.min(i + 1, c.k + (dt * (vert ? 5.4 : 2.6)) / Math.max(0.5, a.distanceTo(b)));
    this.pos.lerpVectors(a, b, vert ? c.k - i : ease(c.k - i));
    if (c.k === i + 1 && vert) sfx.click();
    this.face = dampAng(this.face, c.yaw, 12, dt);
    this.yaw = dampAng(this.yaw, c.yaw, this.lookX ? 0 : 1.6, dt);
    this.hu.update(dt, vert ? 0 : 1.5, 0, { climb: vert, holster: true });
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.face;
    this.spot.intensity = 0;
    if (c.k >= c.path.length - 1) { this.climb = null; this.vy = 0; this.grounded = true; this.fallTop = this.pos.y; }
  }
  /** Atterraggio: molleggio, polvere e, oltre la soglia, danni in proporzione all'altezza. */
  private landed(h: number) {
    const g = this.g, p = this.pos;
    this.hu.impact(clamp(h / 5, 0.12, 1));
    if (h > 1.4) { g.fx.dust(p, Math.min(16, 3 + h)); sfx.land(clamp(h / 9, 0.12, 1)); }
    if (h <= SAFE_FALL) return;
    const d = fallDamage(h, this.maxHp);
    this.stun = clamp(0.25 + h * 0.05, 0.3, 1.1);
    g.fx.shake = Math.max(g.fx.shake, clamp(h * 0.06, 0.25, 0.9));
    this.vel.multiplyScalar(0.2);
    this.hurt(d, null, true);
    if (!this.dead && this.down <= 0) g.ui.toast(`Caduta da ${Math.round(h)} m: −${Math.round(d)} salute`, 2.4);
  }
  /** Applica lo scivolamento visivo al modello. */
  private place(dt: number) {
    const p = this.pos, q = this.glide;
    this.root.position.copy(p);
    if (!q) return;
    q.t += dt / q.dur;
    if (q.t >= 1) { this.glide = null; return; }
    this.root.position.lerpVectors(q.from, p, ease(q.t));
  }
  look(dt = 0.016) {
    const i = this.g.input, s = 0.0021 * (this.aiming && !this.vehicle ? 0.62 : 1) * (this.onTarget ? 0.6 : 1);
    this.lookT = i.mx || i.my || i.btn[0] ? 0 : this.lookT;
    // sul touch gli eventi arrivano a scatti: si distribuiscono su più fotogrammi
    this.lookX += i.mx;
    this.lookY += i.my;
    const k = i.touch ? 1 - Math.exp(-30 * dt) : 1, mx = this.lookX * k, my = this.lookY * k;
    this.lookX = Math.abs(this.lookX - mx) < 0.02 ? 0 : this.lookX - mx;
    this.lookY = Math.abs(this.lookY - my) < 0.02 ? 0 : this.lookY - my;
    this.yaw -= mx * s;
    this.pitch = clamp(this.pitch - my * s, this.vehicle ? -1.2 : -1.15, this.vehicle ? 0.7 : 1.05);
  }
  update(dt: number) {
    const g = this.g, i = g.input, map = g.map, p = this.pos;
    this.sinceHurt += dt;
    const pond = map.fountain;
    if (pond && (this.dead || this.down > 0) && map.inWater(p.x, p.z)) {
      // privo di sensi nella fontana: il corpo resta a galla
      p.y = damp(p.y, pond.level - 0.3, 4, dt);
      this.root.position.copy(p);
    }
    if (this.dead) {
      this.hu.update(dt, 0, 0, { dead: true });
      this.spot.intensity = 0;
      return;
    }
    this.look(dt);
    this.zip -= dt;
    this.use = this.findUse();
    if (this.down > 0) {
      this.down -= dt;
      this.hu.update(dt, 0, 0, { dead: true });
      this.root.position.copy(p);
      if (this.down <= 0) {
        // rialzandosi respinge chi gli sta addosso
        g.fx.ring(v3(p.x, p.y + 0.4, p.z), 7, 0xffc23c, 0.5);
        for (const a of g.actors) if (a.team === 'e' && !a.dead && dist2D(a.pos, p) < 8) a.knock(v3(a.pos.x - p.x, 0, a.pos.z - p.z).normalize(), 9);
      }
      return;
    }
    if (this.climb) { this.climbing(dt); return; }
    if (this.vehicle) {
      const h = this.vehicle;
      h.update(dt, true);
      p.copy(h.pos);
      this.vel.copy(h.vel);
      this.r = 2.4; this.h = 3.6;
      this.flying = true;
      this.spot.intensity = 0;
      this.computeAim(270);
      h.weapons(dt, this.aimPoint);
      if (i.hit('KeyG')) this.use?.run();
      return;
    }
    if (this.car) { this.driving(dt, this.car); return; }
    if (this.passenger) { this.riding(dt, this.passenger); return; }
    this.r = 0.38; this.h = this.crouched ? 1.15 : 1.8; this.flying = false;
    this.heal(dt);

    this.swim = map.inWater(p.x, p.z) && (pond ? p.y < pond.level - 0.7 && this.vy <= 0 : p.y < -0.3);
    const float = this.swim && !!pond;
    this.stun -= dt;
    this.aiming = i.btn[2] && !this.swim && !g.inside;
    if (i.hit('KeyC')) this.crouched = !this.crouched;
    const run = i.run && !this.aiming;
    if (run || this.swim) this.crouched = false;
    const f = i.fwd, s = i.side;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw), l = Math.max(1, Math.hypot(f, s));
    const sp = this.swim ? 3 : this.aiming ? 2.7 : this.crouched ? 2.4 : run ? (this.zip > 0 ? 9 : 7.4) : g.inside ? 3.2 : 4.5;
    const wx = ((fx * f - fz * s) / l) * sp * (this.stun > 0 ? 0.25 : 1), wz = ((fz * f + fx * s) / l) * sp * (this.stun > 0 ? 0.25 : 1);
    // partenza progressiva, frenata un po' più decisa
    const k = !this.grounded ? 3 : f || s ? 8.5 : 11;
    this.vel.x = damp(this.vel.x, wx, k, dt);
    this.vel.z = damp(this.vel.z, wz, k, dt);
    p.x += (this.vel.x + this.push.x) * dt;
    p.z += (this.vel.z + this.push.z) * dt;
    this.push.multiplyScalar(Math.exp(-5 * dt));
    // chi nuota è disteso: tiene testa e braccia lontane dal basamento del leone
    map.col.resolve(p, float ? REACH : this.r, this.h, 0.42, false, this.hollow);
    if (pond) this.brim(pond, dt);
    p.x = clamp(p.x, -map.bx, map.bx);
    p.z = clamp(p.z, -map.bz, map.bz);

    let ground = Math.max(map.ground(p.x, p.z), map.col.top(p.x, p.z, p.y, this.r * 0.6, this.hollow));
    if (pond) {
      const dx = p.x - pond.x, dz = p.z - pond.z, d = Math.hypot(dx, dz), m = this.r * 0.6;
      if (d > pond.r - m && d < pond.out + m && pond.rim <= p.y + 0.45) ground = Math.max(ground, pond.rim);
      // nuotando contro il bordo ci si issa fuori: vale uguale per tastiera e joystick
      if (float && this.grounded && Math.hypot(f, s) > 0.25 && d > pond.r - REACH - 0.12 && dx * wx + dz * wz > 0.6 * d * Math.hypot(wx, wz)) {
        this.vy = 8;
        this.grounded = false;
        this.vel.set((dx / d) * 4.5, 0, (dz / d) * 4.5);
        g.fx.splash(p, 12, 0.8, pond.level);
        sfx.splash();
      }
    }
    if (i.hit('Space') && this.grounded && !this.swim && this.stun <= 0 && !g.inside) { this.vy = 6.6; this.grounded = false; this.crouched = false; }
    if (this.grounded) {
      this.fallTop = p.y;
      if (p.y - ground > 0.5 && (pond || !map.inWater(p.x, p.z))) { this.grounded = false; this.vy = 0; }
      else p.y = damp(p.y, ground, 14, dt);
    } else {
      this.vy = Math.max(-45, this.vy - 18 * dt);
      p.y += this.vy * dt;
      this.fallTop = Math.max(this.fallTop, p.y);
      if (p.y <= ground && this.vy <= 0) {
        p.y = ground;
        this.grounded = true;
        if (map.inWater(p.x, p.z)) { g.fx.splash(p, 20, 1, pond?.level); sfx.splash(); }
        else this.landed(this.fallTop - p.y);
        this.vy = 0;
        if (this.dead || this.down > 0) return;
      }
    }
    if (this.swim && (this.stepT -= dt) <= 0 && Math.hypot(this.vel.x, this.vel.z) > 1) {
      this.stepT = 0.4;
      // nella fontana gli schizzi li fanno i piedi: il corpo sott'acqua deve restare in vista
      if (pond) g.fx.splash(v3(p.x - Math.sin(this.face), 0, p.z - Math.cos(this.face)), 5, 0.45, pond.level);
      else g.fx.splash(p, 5, 0.6);
    }

    // armi
    if (!g.inside) this.choose();
    if (i.hit('KeyF')) { this.torch = !this.torch; sfx.click(); }
    if ((i.hit('KeyE') || i.hit('KeyG')) && this.use) {
      const was = g.inside;
      this.use.run();
      if (this.vehicle || this.ride || this.climb || g.inside !== was) return;
    }
    this.computeAim(200);
    if (g.inside || g.calm) { this.sinceShot = 9; this.reloadT = 0; }
    else this.shooting(dt);

    const armed = this.aiming || this.sinceShot < 0.9;
    const moving = Math.hypot(this.vel.x, this.vel.z) > 0.6, f0 = this.face;
    if (armed) this.face = dampAng(this.face, this.yaw, 18, dt);
    else if (moving) this.face = dampAng(this.face, Math.atan2(this.vel.x, this.vel.z), 9.5, dt);
    this.turn = damp(this.turn, clamp(angDiff(f0, this.face) / Math.max(dt, 0.004) / 4, -1, 1), 7, dt);
    const c = Math.cos(this.face), q = Math.sin(this.face);
    this.hu.update(dt, this.vel.x * q + this.vel.z * c, -this.vel.x * c + this.vel.z * q, {
      aiming: armed, pitch: this.pitch, crouch: this.crouched, air: !this.grounded && !float, swim: this.swim, float, turn: this.turn, drop: this.fallTop - p.y, phone: this.calling,
      seat: !!this.glide && this.glide.t < 0.35, holster: !armed && !g.combat && this.sinceShot > 4,
    });
    this.place(dt);
    this.root.rotation.y = this.face;

    this.spot.intensity = damp(this.spot.intensity, this.torch ? 190 : 0, 20, dt);
    this.spot.position.set(p.x - fz * 0.25, p.y + (this.crouched ? 1 : float ? 2.1 : 1.5), p.z + fx * 0.25).addScaledVector(v3(fx, 0, fz), 0.45);
    this.spot.target.position.copy(this.aimPoint);
  }
  /** L'ingombro pieno della fontana vale per tutti tranne che per Leonardo: per lui la vasca è cava. */
  private hollow = (b: Box) => b === this.g.map.fountain?.box;
  /** Bordo tondo della vasca: lo si supera solo dall'alto, saltando. */
  private brim(b: Fountain, dt: number) {
    const p = this.pos, dx = p.x - b.x, dz = p.z - b.z, d = Math.hypot(dx, dz);
    if (p.y + 0.42 >= b.rim || d < 0.01) return;
    const k = d > (b.r + b.out) / 2 ? Math.max(d, b.out + this.r) : Math.min(d, b.r - this.r, Math.max(b.r - REACH, d - 5 * dt));
    p.x = b.x + (dx / d) * k;
    p.z = b.z + (dz / d) * k;
  }
  private heal(dt: number) {
    const r = rules();
    if (this.sinceHurt > r.delay) this.hp = Math.min(this.maxHp, this.hp + dt * r.regen * (save.has('watch') ? 1.4 : 1));
  }
  private choose() {
    const i = this.g.input;
    WEAPONS.forEach((w, n) => { if (i.hit('Digit' + (n + 1))) this.equip(w.id); });
    if (i.wheel) {
      const o = WEAPONS.map((w) => w.id).filter((w) => save.d.owned.includes(w));
      this.equip(o[(o.indexOf(this.weapon) + Math.sign(i.wheel) + o.length) % o.length]);
    }
  }
  private driving(dt: number, c: Car) {
    const g = this.g, i = g.input, p = this.pos;
    // con il pollice su entrambi i pedali vince il freno, senza finire in retromarcia
    const gas = i.touch && i.key('KeyW') && i.key('KeyS') ? (c.speed > 0.5 ? -1 : 0) : i.fwd;
    const boarding = !!this.glide, yaw0 = c.yaw;
    c.drive(dt, boarding || (c.burn >= 0 && c.hp <= 0) ? 0 : gas, i.side, i.key('Space'));
    this.trip += Math.abs(c.speed) * dt;
    if (i.hit('KeyV')) {
      this.cockpit = !this.cockpit;
      this.yaw = c.yaw;
      this.pitch = this.cockpit ? -0.07 : -0.13;
      sfx.click();
    }
    p.copy(c.pos);
    this.vel.copy(c.vel);
    this.r = 1.2; this.h = 1.5; this.flying = false; this.aiming = false; this.swim = false; this.grounded = true;
    // il corpo scivola al posto di guida, poi lo nasconde l'abitacolo
    if (this.root.visible) this.hu.update(dt, 0, 0, { seat: true, holster: true });
    this.place(dt);
    this.root.rotation.y = dampAng(this.root.rotation.y, c.yaw, 12, dt);
    this.root.visible = !!this.glide;
    this.face = c.yaw;
    this.heal(dt);
    if (c.burn > 0) g.ui.toast('Sta per saltare tutto: scendi, presto!', 0.4);
    // la visuale torna dietro l'auto quando non la si muove
    this.lookT += dt;
    const eye = this.dash;
    // al posto di guida lo sguardo gira insieme all'auto, e la testa non fa il giro completo
    if (eye) {
      this.yaw = c.yaw + clamp(angDiff(yaw0, this.yaw), -1.9, 1.9);
      this.pitch = clamp(this.pitch, -0.6, 0.5);
    }
    if (this.lookT > 0.9 && Math.abs(c.speed) > 2) {
      const k = clamp((this.lookT - 0.9) / 0.8, 0, 1);
      this.yaw = dampAng(this.yaw, c.yaw, eye ? 5 * k : c.speed > 0 ? 2.8 * k : 0, dt);
      this.pitch = damp(this.pitch, eye ? -0.07 : -0.13, 2, dt);
    }
    if (i.hit('KeyF')) { this.torch = !this.torch; sfx.click(); }
    if (i.hit('KeyH')) { sfx.horn(); g.scare(p, 14); }
    if (i.hit('KeyR')) this.reload();
    this.choose();
    this.computeAim(150);
    this.shooting(dt);
    const s = Math.sin(c.yaw), q = Math.cos(c.yaw), l = c.spec.L / 2;
    this.spot.intensity = damp(this.spot.intensity, this.torch ? 260 : 0, 12, dt);
    this.spot.position.set(p.x + s * (l - 0.1), p.y + 0.95, p.z + q * (l - 0.1));
    this.spot.target.position.set(p.x + s * (l + 14), p.y + 0.1, p.z + q * (l + 14));
    if (i.hit('KeyE') || i.hit('KeyG')) this.use?.run();
  }
  private computeAim(range: number) {
    const cam = this.g.stage.cam;
    const d = cam.getWorldDirection(v3());
    // si ignora ciò che sta tra la telecamera e Leonardo
    const o = cam.position.clone().addScaledVector(d, (this.vehicle ? 14 : this.ride ? this.dist * 0.9 : this.dist) * 0.95);
    const h = this.g.hitscan(o, d, range, 'a', 1.1);
    this.aimPoint.copy(h.point);
    this.onTarget = this.g.input.touch && !!h.actor && h.actor.team === 'e';
    if (!this.ride || h.actor?.team === 'e') return;
    // guidare e mirare insieme è difficile: si aggancia il nemico più vicino al mirino
    const c = v3(), me = this.center(v3());
    let b = 0.955;
    for (const a of this.g.actors) {
      if (a.team !== 'e' || a.dead) continue;
      const k = a.center(c).clone().sub(o), l = k.length();
      if (l > 60 || !this.g.map.col.los(me, c)) continue;
      const q = k.divideScalar(l).dot(d);
      if (q > b) { b = q; this.aimPoint.copy(c); }
    }
  }
  private reload() {
    if (this.reloadT > 0 || this.mag >= save.mag(this.weapon)) return;
    this.reloadT = W[this.weapon].reload;
    sfx.reload();
  }
  private shooting(dt: number) {
    const g = this.g, i = g.input, w = W[this.weapon];
    this.cd -= dt;
    this.sinceShot += dt;
    this.shotQueued -= dt;
    this.bloom = damp(this.bloom, Math.hypot(this.vel.x, this.vel.z) * 0.06, 7, dt);
    if (this.reloadT > 0) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) { this.ammo[this.weapon] = save.mag(this.weapon); sfx.click(); }
      return;
    }
    if (i.hit('KeyR')) this.reload();
    if (i.click(0)) this.shotQueued = 0.18;
    if (this.swim || this.cd > 0 || !(w.auto ? i.btn[0] || this.shotQueued > 0 : this.shotQueued > 0)) return;
    this.shotQueued = 0;
    if (this.mag <= 0) { sfx.empty(); this.reload(); return; }
    const c = this.ride;
    if (c && (w.kind === 'razzo' || w.kind === 'onda')) { g.ui.toast('Arma troppo grande per il finestrino: cambia arma', 1.5); return; }
    this.ammo[this.weapon] = this.mag - 1;
    this.cd = 1 / save.rate(this.weapon);
    this.sinceShot = 0;
    g.scare(this.pos, 32);
    this.face = this.yaw;
    this.root.rotation.y = this.face;
    this.root.position.copy(this.pos);
    const m = c ? v3() : this.hu.muzzle(v3());
    if (c) {
      // si spara dal finestrino dal lato del bersaglio
      const dx = this.aimPoint.x - c.pos.x, dz = this.aimPoint.z - c.pos.z, k = -dx * Math.cos(c.yaw) + dz * Math.sin(c.yaw) > 0 ? 1 : -1;
      m.set(c.pos.x - Math.cos(c.yaw) * k * 1.15 + Math.sin(c.yaw) * 0.3, c.pos.y + c.h * 0.8, c.pos.z + Math.sin(c.yaw) * k * 1.15 + Math.cos(c.yaw) * 0.3);
    }
    const base = this.aimPoint.clone().sub(m);
    // bersaglio a ridosso della canna: si spara nella direzione dello sguardo
    if (base.length() < 1.2) g.stage.cam.getWorldDirection(base);
    base.normalize();
    const dmg = save.dmg(this.weapon);
    const sp = w.spread * (this.aiming ? 0.45 : 1) * (this.crouched ? 0.7 : 1) * (1 + this.bloom * 1.6);
    const jit = (a: number) => base.clone().add(v3(rand(-a, a), rand(-a, a), rand(-a, a))).normalize();
    this.hu.kick(w.kind === 'colpo' ? 0.6 : 1.3);
    this.bloom = Math.min(1.6, this.bloom + (w.kind === 'colpo' ? 0.16 : 0.6));
    this.pitch += w.kind === 'colpo' ? 0.0035 : 0.018;
    sfx.shot(w.kind, 0);
    if (w.kind === 'colpo' || w.kind === 'pallettoni') {
      const ends: V3[] = [];
      for (let n = 0; n < (w.kind === 'pallettoni' ? 9 : 1); n++) {
        const h = g.hitscan(m, jit(sp), w.range, 'a', 1.15);
        ends.push(h.point);
        g.fx.tracer(m, h.point);
        if (h.actor) {
          const head = h.point.y > h.actor.pos.y + h.actor.h * 0.83 && h.actor.h < 2.4;
          h.actor.hurt(dmg * (head ? 1.8 : 1), this.pos, true);
          h.actor.knock(base, w.kind === 'pallettoni' ? 1.2 : 0.4);
          g.fx.sparks(h.point, 5, 0xffd0a0, 3);
        } else if (h.wall) { g.fx.sparks(h.point, 4); g.fx.dust(h.point, 2); g.map.props?.glass(g, h.point.x, h.point.y, h.point.z, 0.4, true); }
      }
      g.coop?.fire(w.kind, m, ends);
      g.fx.muzzle(m, 0xffc070, w.kind === 'pallettoni' ? 1.8 : 1);
    } else if (w.kind === 'plasma') {
      g.shootProjectile('plasma', m, jit(sp), 75, dmg, 2.2, 'a', true);
      g.fx.muzzle(m, 0x35e4ff, 1.4);
    } else if (w.kind === 'razzo') {
      for (let n = 0; n < 4; n++) g.shootProjectile('razzo', m.clone().add(v3(rand(-0.1, 0.1), rand(-0.1, 0.1), 0)), jit(0.03 + n * 0.014), 40 + n * 4, dmg, 4.6, 'a', true, true);
      g.fx.muzzle(m, 0xff9040, 2.4);
      g.fx.shake = 0.35;
    } else {
      g.sonicWave(m, base, dmg, w.range);
      g.coop?.fire('onda', m, [m.clone().addScaledVector(base, 6)]);
      g.fx.shake = 0.55;
    }
    if (this.mag <= 0) this.reload();
  }
  /** Torcia e fari spenti: durante un film non devono illuminare il set. */
  dim() {
    this.torch = false;
    this.spot.intensity = 0;
  }
  /** Mostra gli interni dell'auto indicata e rimette a posto quella di prima. */
  peek(c: Car | null) {
    if (this.seen === c) return;
    this.seen?.inside(false);
    c?.inside(true);
    this.seen = c;
  }
  camera(dt: number) {
    const g = this.g, cam = g.stage.cam, cut = dt >= 0.5;
    const cp = Math.cos(this.pitch);
    const look = v3(Math.sin(this.yaw) * cp, Math.sin(this.pitch), Math.cos(this.yaw) * cp);
    const right = v3(-Math.cos(this.yaw), 0, Math.sin(this.yaw));
    let pivot: V3, want: number, fov = 62;
    const dash = this.dash ? this.car : null;
    this.peek(dash);
    const mode = this.vehicle ? 2 : dash ? 3 : this.ride ? 1 : 0;
    if (this.vehicle) {
      pivot = v3(this.vehicle.pos.x, this.vehicle.pos.y + 4.6, this.vehicle.pos.z);
      want = 14;
      fov = 66;
    } else if (dash) {
      pivot = dash.eye(v3());
      want = 0;
      fov = 66 + Math.min(12, Math.abs(dash.speed) * 0.35);
    } else if (this.ride) {
      const c = this.ride, big = c.spec.H > 1.7;
      pivot = v3(c.pos.x, c.pos.y + (big ? 2.5 : 1.95), c.pos.z);
      want = big ? 7.6 : 6.4;
      fov = 62 + Math.min(14, Math.abs(c.speed) * 0.45);
    } else {
      const lying = this.dead || this.down > 0;
      this.shoulder = damp(this.shoulder, this.aiming ? 0.62 : 0.5, 8, dt);
      const float = this.swim && !!g.map.fountain;
      this.eye = damp(this.eye, lying ? 0.8 : this.crouched ? 1.2 : float ? 2.4 : this.swim ? 1.75 : 1.62, 9, dt);
      // la scivolata del modello non deve trascinare la visuale: ci pensa lo scarto smorzato qui sotto
      const b = this.glide ? this.pos : this.root.position;
      pivot = v3(b.x, b.y + this.eye, b.z);
      const sd = Math.min(this.shoulder, g.map.col.ray(pivot.x, pivot.y, pivot.z, right.x, 0, right.z, 1, true) - 0.2);
      pivot.addScaledVector(right, sd);
      want = lying ? 5 : this.aiming ? 1.7 : g.inside ? 3.7 : this.climb ? 4.6 : float ? 4.2 : 3.4;
      if (this.aiming) fov = 46;
      else if (Math.hypot(this.vel.x, this.vel.z) > 6) fov = 67;
    }
    // da piedi ad auto e viceversa il punto d'osservazione scorre, non salta; dentro e fuori dall'abitacolo si stacca
    const snap = cut || this.mode < 0 || (mode === 3) !== (this.mode === 3);
    if (snap) this.off.set(0, 0, 0);
    else if (mode !== this.mode) { this.off.add(this.pivot).sub(pivot); if (this.off.length() > 9) this.off.set(0, 0, 0); }
    if (snap) { this.want = want; this.dist = want; }
    this.mode = mode;
    this.pivot.copy(pivot);
    this.off.multiplyScalar(Math.exp(-6 * dt));
    pivot.add(this.off);
    this.want = damp(this.want, want, this.aiming ? 11 : 5, dt);
    const hit = g.map.col.ray(pivot.x, pivot.y, pivot.z, -look.x, -look.y, -look.z, this.want + 0.3, true) - 0.3;
    let d = dash ? 0 : clamp(hit, 0.35, this.want);
    const gy = g.map.ground(pivot.x, pivot.z) + 0.25;
    if (look.y > 0 && pivot.y - look.y * d < gy) d = Math.max(0.35, (pivot.y - gy) / look.y);
    this.dist = d < this.dist ? damp(this.dist, d, 32, dt) : damp(this.dist, d, 5, dt);
    cam.position.copy(pivot).addScaledVector(look, -this.dist);
    const sh = g.fx.shake * g.fx.shake * 0.35 * (this.vehicle ? 2.5 : 1);
    cam.position.add(v3(rand(-sh, sh), rand(-sh, sh), rand(-sh, sh)));
    cam.lookAt(cam.position.x + look.x, cam.position.y + look.y, cam.position.z + look.z);
    fov = g.stage.fit(fov);
    if (cut || Math.abs(cam.fov - fov) > 0.05) { cam.fov = damp(cam.fov, fov, 6, dt); cam.updateProjectionMatrix(); }
    if (!this.vehicle && !this.ride && !this.dead) this.root.visible = this.dist > 0.75;
  }
}
