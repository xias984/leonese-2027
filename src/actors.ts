import * as THREE from 'three';
import type { Game } from './game';
import { Human, OUTFITS, type Motion, type Outfit } from './human';
import { heliModel, structModel, type HeliModel, type StructKind } from './models';
import { clamp, damp, dampAng, dist2D, pick, rand, v3, type V3 } from './util';
import { sfx } from './audio';
import { rules } from './rules';
import { barkGoon } from './barks';

/** Alleati, nemici, neutrali (passanti e auto qualsiasi). */
export type Team = 'a' | 'e' | 'n';
/** Ultimo stato ricevuto dall'altro telefono; `t` sono i secondi trascorsi da allora. */
export interface Remote { x: number; y: number; z: number; yaw: number; vx: number; vz: number; t: number }
const _a = v3(), _b = v3();

export function rayCyl(o: V3, d: V3, a: Actor, fat: number): number | null {
  const r = a.r * fat, ox = o.x - a.pos.x, oz = o.z - a.pos.z;
  const A = d.x * d.x + d.z * d.z, B = ox * d.x + oz * d.z, C = ox * ox + oz * oz - r * r;
  const y0 = a.pos.y - 0.05, y1 = a.pos.y + a.h * (a.crouched ? 0.7 : 1.02);
  let t0 = -Infinity, t1 = Infinity;
  if (A < 1e-9) { if (C > 0) return null; }
  else {
    const D = B * B - A * C;
    if (D < 0) return null;
    const s = Math.sqrt(D);
    t0 = (-B - s) / A;
    t1 = (-B + s) / A;
  }
  if (Math.abs(d.y) < 1e-9) { if (o.y < y0 || o.y > y1) return null; }
  else {
    const a0 = (y0 - o.y) / d.y, a1 = (y1 - o.y) / d.y;
    t0 = Math.max(t0, Math.min(a0, a1));
    t1 = Math.min(t1, Math.max(a0, a1));
  }
  if (t1 < Math.max(0, t0)) return null;
  return Math.max(0, t0);
}

export abstract class Actor {
  pos = v3();
  vel = v3();
  r = 0.5;
  h = 1.8;
  hp = 100;
  maxHp = 100;
  dead = false;
  gone = false;
  boss = false;
  crouched = false;
  bounty = 0;
  name = '';
  tag = '';
  root = new THREE.Group();
  /** Sul radar: visibile e di che colore. */
  blip = true;
  flying = false;
  invulnerable = false;
  /** A bordo di un'auto: non si vede e non si colpisce. */
  hidden = false;
  bumpT = 0;
  /** Identificativo condiviso in co-op; 0 fuori dal co-op. */
  nid = 0;
  net: Remote | null = null;
  private lag = 0;
  private beat = 0;
  constructor(public g: Game, public team: Team) {}
  abstract update(dt: number): void;
  center(o: V3) {
    return o.set(this.pos.x, this.pos.y + this.h * (this.crouched ? 0.42 : 0.68), this.pos.z);
  }
  hurt(d: number, _from?: V3, byPlayer = false) {
    if (this.dead || this.g.coop?.relay(this, d, byPlayer)) return;
    if (this.invulnerable) { if (byPlayer) this.g.ui.shielded(); return; }
    this.hp -= d;
    if (byPlayer) this.g.ui.hitMark(this.hp <= 0);
    if (this.hp <= 0) {
      this.hp = 0;
      this.dead = true;
      this.onDeath();
      this.g.killed(this, byPlayer);
    }
  }
  /** Cade perché lo ha deciso chi ospita la partita: niente ricompense, solo l'animazione. */
  fall() {
    if (this.dead) return;
    this.hp = 0;
    this.dead = true;
    this.onDeath();
  }
  /** Insegue lo stato ricevuto: si prosegue per un attimo lungo la velocità, poi ci si ferma. */
  protected follow(dt: number, k = 10) {
    const n = this.net, p = this.pos;
    if (!n) { this.vel.set(0, 0, 0); return; }
    n.t += dt;
    const e = Math.min(n.t, 0.24), live = n.t < 0.6, x = n.x + n.vx * e, z = n.z + n.vz * e;
    if (Math.abs(x - p.x) + Math.abs(z - p.z) > 9) { p.x = x; p.z = z; }
    p.x = damp(p.x, x, k, dt);
    p.z = damp(p.z, z, k, dt);
    p.y = damp(p.y, n.y || this.g.map.ground(p.x, p.z), 12, dt);
    this.vel.set(live ? n.vx : 0, 0, live ? n.vz : 0);
  }
  /** Vero se a decidere cosa fa è l'altro telefono. */
  get puppet() { return this.nid > 0 && !!this.g.coop?.guest && this.g.coop.on; }
  knock(_dir: V3, _f: number) {}
  /** Distanza a cui un raggio lo colpisce, o null. */
  ray(o: V3, d: V3, fat: number): number | null {
    return rayCyl(o, d, this, fat);
  }
  protected onDeath() {}
  /** Anima la figura: da lontano a fotogrammi alterni e senza ombra, così la folla non pesa. */
  protected anim(hu: Human, dt: number, f: number, s: number, o: Motion = {}) {
    const d = dist2D(this.pos, this.g.stage.cam.position);
    hu.shadow(d < 36);
    this.lag += dt;
    if (d > 42 && ++this.beat % (d > 70 ? 4 : 2)) return;
    hu.update(this.lag, f, s, o);
    this.lag = 0;
  }
}

export type GoonKind = 'scagnozzo' | 'rapido' | 'gorilla' | 'ferro' | 'barone' | 'socio';
interface Stats { hp: number; speed: number; dmg: number; rate: number; burst: number; pause: number; range: number; pref: number; acc: number; gun: 'fucile' | 'pistola' | 'pompa' | 'rpg'; bounty: number; name: string }
const S: Record<GoonKind, Stats> = {
  scagnozzo: { hp: 62, speed: 4, dmg: 5, rate: 6.5, burst: 4, pause: 1.5, range: 55, pref: 22, acc: 0.42, gun: 'fucile', bounty: 100, name: 'Scagnozzo Zero9' },
  rapido: { hp: 44, speed: 6.1, dmg: 4, rate: 7, burst: 5, pause: 1.1, range: 26, pref: 8, acc: 0.42, gun: 'pistola', bounty: 120, name: 'Teppista Zero9' },
  gorilla: { hp: 270, speed: 2.7, dmg: 5, rate: 10, burst: 14, pause: 1.9, range: 45, pref: 15, acc: 0.34, gun: 'fucile', bounty: 350, name: 'Gorilla Zero9' },
  ferro: { hp: 1900, speed: 3.9, dmg: 6, rate: 9, burst: 9, pause: 1.3, range: 60, pref: 16, acc: 0.42, gun: 'fucile', bounty: 5000, name: 'Ferro' },
  barone: { hp: 2100, speed: 3.4, dmg: 24, rate: 1.6, burst: 2, pause: 2.2, range: 70, pref: 18, acc: 1, gun: 'rpg', bounty: 4000, name: 'Il Barone' },
  socio: { hp: 170, speed: 5.6, dmg: 8, rate: 7, burst: 4, pause: 1.3, range: 60, pref: 20, acc: 0.42, gun: 'fucile', bounty: 0, name: 'Nova Leone' },
};

export class Goon extends Actor {
  hu: Human;
  yaw = rand(6.28);
  alert: boolean;
  target: Actor | null = null;
  see = false;
  st: Stats;
  mul = 1;
  /** Resta fermo e ignora tutto (boss in attesa). */
  passive = false;
  private roam: V3 | null = null;
  private roamT = rand(4);
  private think = rand(0.3);
  private burst = 0;
  private cd = rand(0.4, 1.6);
  private strafe = 0;
  private strafeT = 0;
  private aimPitch = 0;
  private tDead = 0;
  private push = v3();
  private slot: number;
  private special = 6;
  private lastX = 0;
  private lastZ = 0;
  private stuck = 0;
  /** Auto su cui viaggia con il capo: spara dal finestrino. */
  riding: Actor | null = null;
  /** Resta attorno a questo punto invece di seguire Leonardo. */
  post: V3 | null = null;

  constructor(g: Game, public kind: GoonKind, x: number, z: number, alert = true) {
    super(g, kind === 'socio' ? 'a' : 'e');
    this.st = S[kind];
    this.hp = this.maxHp = this.st.hp;
    this.name = this.st.name;
    this.bounty = this.st.bounty;
    this.alert = alert;
    const o: Outfit = kind === 'socio' ? pick([OUTFITS.socio, OUTFITS.socio2]) : OUTFITS[kind];
    this.hu = new Human(o, this.st.gun);
    this.h = 1.8 * (o.scale ?? 1);
    this.r = 0.4 * (o.bulk ?? 1);
    this.boss = kind === 'ferro' || kind === 'barone';
    this.root = this.hu.root;
    this.pos.set(x, g.map.ground(x, z), z);
    this.slot = rand(6.28);
    this.root.position.copy(this.pos);
  }
  private choose() {
    const g = this.g;
    let best: Actor | null = null, bd = 1e9;
    const from = _a.set(this.pos.x, this.pos.y + (this.crouched ? 1.05 : 1.5), this.pos.z);
    let seen = false;
    const list: Actor[] = this.team === 'e' ? [g.player, ...g.actors] : g.actors;
    for (const a of list) {
      if (a.dead || a.gone || a.hidden || a.team === this.team || a.team === 'n' || a === g.player.car || (a as { driver?: string }).driver === 'amico') continue;
      let d = dist2D(a.pos, this.pos);
      if (a === g.player) d *= 0.75;
      if (this.team === 'a' && a instanceof Goon && !a.alert) d += 25;
      if (d > this.st.range * 1.15 || (seen && d > bd)) continue;
      const s = g.map.col.los(from, a.center(_b));
      if ((s && !seen) || (s === seen && d < bd)) { best = a; bd = d; seen = s; }
    }
    this.target = best;
    this.see = seen && !!best;
  }
  override hurt(d: number, from?: V3, byPlayer = false) {
    if (this.dead || this.g.coop?.relay(this, d, byPlayer)) return;
    if (!this.passive) this.wake();
    super.hurt(d, from, byPlayer);
    if (this.team === 'e' && !this.dead && !this.boss) this.cd = Math.max(this.cd, 0.18);
    if (this.team === 'e') { if (this.dead) barkGoon(this.g, 'caduto', this, 0.18); else barkGoon(this.g, 'colpito', this, 0.12); }
  }
  wake() {
    if (this.alert) return;
    this.alert = true;
    if (this.team === 'e') barkGoon(this.g, 'allarme', this, 0.8);
    for (const a of this.g.actors) if (a instanceof Goon && a.team === this.team && !a.alert && dist2D(a.pos, this.pos) < 22) a.alert = true;
  }
  override knock(dir: V3, f: number) {
    this.push.addScaledVector(dir, this.boss ? f * 0.15 : this.kind === 'gorilla' ? f * 0.4 : f);
  }
  protected override onDeath() {
    if (this.boss) sfx.boom(5);
  }
  update(dt: number) {
    const g = this.g, st = this.st, p = this.pos;
    if (this.dead) {
      this.tDead += dt;
      this.hu.update(dt, 0, 0, { dead: true });
      if (this.tDead > 5) this.root.position.y -= dt * 0.5;
      if (this.tDead > 7) this.gone = true;
      return;
    }
    this.bumpT -= dt;
    if (this.puppet) { this.mimic(dt); return; }
    if (this.riding) {
      const c = this.riding;
      p.set(c.pos.x, c.pos.y, c.pos.z);
      this.root.position.set(p.x, p.y + 0.15, p.z);
      if ((this.think -= dt) <= 0) { this.think = 0.3; this.choose(); }
      const t = this.target;
      if (t && this.see && (this.cd -= dt) <= 0) {
        const d = dist2D(p, t.pos);
        if (this.burst <= 0) this.burst = Math.ceil(st.burst * rand(0.6, 1.2));
        this.root.rotation.y = Math.atan2(t.pos.x - p.x, t.pos.z - p.z);
        if (d < st.range) this.fire(t, d);
        this.cd = --this.burst > 0 ? 1 / st.rate : st.pause * rand(1, 1.8);
      }
      return;
    }
    if (this.passive) {
      this.anim(this.hu, dt, 0, 0);
      this.root.position.copy(p);
      this.root.rotation.y = this.yaw;
      return;
    }
    if ((this.think -= dt) <= 0) {
      this.think = rand(0.22, 0.34);
      this.choose();
      if (!this.alert && this.see && this.target && dist2D(p, this.target.pos) < 34) this.wake();
    }
    const t = this.target;
    const pl = g.player.pos;
    const d = t ? Math.max(0.01, dist2D(p, t.pos)) : 1e9;
    let mx = 0, mz = 0, sp = st.speed;
    let crouch = false;

    if ((this.strafeT -= dt) <= 0) {
      this.strafeT = rand(0.8, 2.2);
      this.strafe = pick([-1, 0, 0, 1]);
    }
    if (this.team === 'e') {
      if (this.alert) {
        if (this.see && t && d < st.pref) {
          const nx = (t.pos.x - p.x) / d, nz = (t.pos.z - p.z) / d;
          const back = d < st.pref * 0.35 ? -0.7 : 0;
          mx = -nz * this.strafe + nx * back;
          mz = nx * this.strafe + nz * back;
          sp *= 0.55;
          crouch = this.strafe === 0 && this.kind === 'scagnozzo' && d > 9;
        } else {
          [mx, mz] = this.way().dir(p.x, p.z);
        }
      } else if (this.tag === 'pattuglia') {
        // ronda: tratti brevi in linea retta finché non avvista qualcuno
        if ((this.roamT -= dt) <= 0) {
          this.roamT = rand(3, 7);
          const q = v3(p.x + rand(-13, 13), 0.8, p.z + rand(-13, 13));
          this.roam = g.map.nav.free(q.x, q.z) && g.map.col.los(v3(p.x, 0.8, p.z), q) ? q : null;
        }
        if (this.roam) {
          const l = dist2D(this.roam, p);
          if (l > 1) { mx = (this.roam.x - p.x) / l; mz = (this.roam.z - p.z) / l; sp *= 0.35; }
        }
      }
    } else {
      const lead = g.player.vehicle || this.post ? 0 : 1;
      const a = this.slot + Math.sin(g.time * 0.15 + this.slot) * 0.5;
      const sx = pl.x + Math.cos(a) * 4.2, sz = pl.z + Math.sin(a) * 4.2;
      const dp = dist2D(p, pl);
      if (lead && dp > 9) {
        [mx, mz] = g.map.nav.dir(p.x, p.z);
        if (dp > 18) sp *= 1.3;
      } else if (lead && dp > 2 && !this.see && Math.hypot(sx - p.x, sz - p.z) > 1.8) {
        const l = Math.hypot(sx - p.x, sz - p.z);
        mx = (sx - p.x) / l;
        mz = (sz - p.z) / l;
        sp *= 0.6;
      } else if (this.see && t) {
        mx = (-(t.pos.z - p.z) / d) * this.strafe;
        mz = ((t.pos.x - p.x) / d) * this.strafe;
        sp *= 0.4;
        crouch = this.strafe === 0 && d > 10;
      }
      this.hp = Math.min(this.maxHp, this.hp + dt * 4);
    }
    if (this.post && !this.see && dist2D(p, this.post) > 3) {
      const l = dist2D(p, this.post);
      mx = (this.post.x - p.x) / l; mz = (this.post.z - p.z) / l; sp *= 0.6;
    }
    // separazione tra scagnozzi
    for (const o of g.actors) {
      if (o === this || o.dead || !(o instanceof Goon)) continue;
      const dx = p.x - o.pos.x, dz = p.z - o.pos.z, q = dx * dx + dz * dz;
      if (q < 1.7 && q > 0.001) { mx += (dx / q) * 0.5; mz += (dz / q) * 0.5; }
    }
    const ml = Math.hypot(mx, mz);
    if (ml > 1) { mx /= ml; mz /= ml; }
    this.crouched = crouch;
    this.vel.x = damp(this.vel.x, mx * sp, 9, dt);
    this.vel.z = damp(this.vel.z, mz * sp, 9, dt);
    p.x += (this.vel.x + this.push.x) * dt;
    p.z += (this.vel.z + this.push.z) * dt;
    this.push.multiplyScalar(Math.exp(-5 * dt));
    g.map.col.resolve(p, this.r, this.h, 0.3);
    if (g.map.kind === 'piscina' && g.map.inWater(p.x, p.z)) {
      // gli scagnozzi non entrano in piscina
      if (Math.abs(p.z) / 11 > Math.abs(p.x) / 21) p.z = Math.sign(p.z) * 11.3;
      else p.x = Math.sign(p.x) * 21.3;
    }
    p.x = clamp(p.x, -g.map.bx, g.map.bx);
    p.z = clamp(p.z, -g.map.bz, g.map.bz);
    p.y = damp(p.y, g.map.ground(p.x, p.z), 12, dt);
    // sblocco di sicurezza
    if (ml > 0.5) {
      this.stuck += dt;
      if (this.stuck > 1.2) {
        if (Math.hypot(p.x - this.lastX, p.z - this.lastZ) < 0.35) { const a = rand(6.28); this.push.set(Math.cos(a) * 6, 0, Math.sin(a) * 6); }
        this.lastX = p.x; this.lastZ = p.z; this.stuck = 0;
      }
    }

    const shoot = this.alert && this.see && !!t && d < st.range;
    const want = shoot ? Math.atan2(t!.pos.x - p.x, t!.pos.z - p.z) : Math.hypot(this.vel.x, this.vel.z) > 0.5 ? Math.atan2(this.vel.x, this.vel.z) : this.yaw;
    this.yaw = dampAng(this.yaw, want, 10, dt);
    if (shoot) {
      t!.center(_b);
      this.aimPitch = damp(this.aimPitch, Math.atan2(_b.y - p.y - 1.4, d), 10, dt);
      if ((this.cd -= dt) <= 0) {
        if (this.burst <= 0) this.burst = Math.ceil(st.burst * rand(0.6, 1.2));
        this.fire(t!, d);
        this.cd = --this.burst > 0 ? 1 / st.rate : st.pause * rand(0.7, 1.4);
      }
    }
    if (this.boss) this.bossMoves(dt, t, d);
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw);
    this.anim(this.hu, dt, this.vel.x * s + this.vel.z * c, -this.vel.x * c + this.vel.z * s, { aiming: shoot || (this.team === 'e' && this.alert && d < 40), pitch: this.aimPitch, crouch, holster: this.team === 'e' ? !this.alert : !g.combat });
    this.root.position.copy(p);
    this.root.rotation.y = this.yaw;
  }
  /** In co-op si insegue il giocatore più vicino, chiunque sia. */
  private way() {
    const g = this.g, c = g.coop, b = c?.buddy;
    return c?.active && c.nav && b && !b.away && !b.dead && dist2D(b.pos, this.pos) < dist2D(g.player.pos, this.pos) ? c.nav : g.map.nav;
  }
  /** Copia dei movimenti decisi da chi ospita. */
  private mimic(dt: number) {
    this.follow(dt);
    this.root.position.copy(this.pos);
    if (this.hidden) return;
    this.yaw = dampAng(this.yaw, this.net?.yaw ?? this.yaw, 12, dt);
    this.root.rotation.y = this.yaw;
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw);
    this.anim(this.hu, dt, this.vel.x * s + this.vel.z * c, -this.vel.x * c + this.vel.z * s, { aiming: this.see && this.alert, crouch: this.crouched, holster: this.team === 'e' ? !this.alert : !this.g.combat });
  }
  /** Sparo replicato: solo effetti. */
  shoot(e: V3) {
    const g = this.g, m = this.hidden ? v3(this.pos.x, this.pos.y + 1.2, this.pos.z) : this.hu.muzzle(v3());
    this.hu.kick(0.6);
    g.fx.tracer(m, e, this.team === 'e' ? 0xff7a50 : 0xffe09a, 0.018);
    g.fx.muzzle(m, 0xffc070, 0.6);
    sfx.shot('colpo', this.pos.distanceTo(g.stage.cam.position) + 6);
  }
  private fire(t: Actor, d: number) {
    const g = this.g, st = this.st;
    const m = this.hu.muzzle(v3());
    this.hu.kick(0.6);
    const pd = this.pos.distanceTo(g.stage.cam.position);
    t.center(_b);
    if (this.kind === 'barone') {
      const lead = d / 26;
      const dir = v3(_b.x + t.vel.x * lead * 0.7, t.pos.y + 0.5, _b.z + t.vel.z * lead * 0.7).sub(m).normalize();
      g.shootProjectile('razzo', m, dir, 26, st.dmg * this.mul, 3.6, this.team);
      sfx.shot('razzo', pd);
      return;
    }
    let p = st.acc * (this.team === 'e' ? rules().acc : 1) * clamp(1.15 - (d / st.range) * 0.75, 0.15, 1);
    const sp = Math.hypot(t.vel.x, t.vel.z);
    if (sp > 5.5) p *= 0.5;
    else if (sp > 2.5) p *= 0.75;
    if (t.crouched) p *= 0.6;
    if (t === g.player) p *= g.player.vehicle || g.player.car ? 0.5 : 0.62;
    const hit = Math.random() < p;
    const e = v3().copy(_b);
    if (!hit) e.add(_a.set(rand(-1, 1), rand(-0.5, 0.9), rand(-1, 1)).multiplyScalar(0.6 + d * 0.03));
    const dir = e.clone().sub(m).normalize();
    if (!hit) {
      const w = g.map.col.ray(m.x, m.y, m.z, dir.x, dir.y, dir.z, d + 14);
      e.copy(m).addScaledVector(dir, w);
      if (w < d + 13 && Math.random() < 0.6) g.fx.sparks(e, 3);
      if (w < d + 13) g.map.props?.glass(g, e.x, e.y, e.z, 0.4, true);
    }
    g.coop?.shot(this, e);
    g.fx.tracer(m, e, this.team === 'e' ? 0xff7a50 : 0xffe09a, 0.018);
    g.fx.muzzle(m, 0xffc070, 0.6);
    sfx.shot('colpo', pd + 6);
    if (hit) {
      t.hurt(st.dmg * this.mul, this.pos);
      if (t !== g.player) g.fx.sparks(e, 3, 0xffd0a0, 2);
    }
  }
  private bossMoves(dt: number, t: Actor | null, d: number) {
    const g = this.g;
    if (!t || !this.alert || (this.special -= dt) > 0) return;
    const rage = this.hp < this.maxHp * 0.5;
    this.special = rage ? 4.5 : 7;
    if (d < 9) {
      // onda d'urto a terra: allontana chi si avvicina troppo
      g.fx.ring(v3(this.pos.x, 0.4, this.pos.z), 11, 0xff8040, 0.6);
      g.fx.shake = 0.7;
      sfx.shot('onda');
      if (dist2D(g.player.pos, this.pos) < 10 && !g.player.vehicle && !g.player.car) {
        g.player.hurt(16 * this.mul, this.pos);
        g.player.push.set(g.player.pos.x - this.pos.x, 0, g.player.pos.z - this.pos.z).normalize().multiplyScalar(16);
      }
    } else {
      const m = this.hu.muzzle(v3());
      const n = rage ? 5 : 3;
      for (let i = 0; i < n; i++) {
        const q = v3(t.pos.x + rand(-3, 3) * (i ? 1 : 0), 0.3, t.pos.z + rand(-3, 3) * (i ? 1 : 0)).sub(m).normalize();
        q.y += 0.02;
        g.later(i * 0.22, () => { if (!this.dead) { g.shootProjectile('razzo', this.hu.muzzle(v3()), q.normalize(), 24, 18 * this.mul, 3.4, 'e'); sfx.shot('razzo', d); } });
      }
    }
  }
}

const SS: Record<StructKind, { hp: number; r: number; h: number; name: string; bounty: number; fire: number }> = {
  antiaerea: { hp: 420, r: 2.2, h: 3.4, name: 'Torretta anti-drone', bounty: 600, fire: 2.1 },
  radar: { hp: 480, r: 2.6, h: 5.4, name: 'Antenna pirata', bounty: 600, fire: 0 },
  motovedetta: { hp: 520, r: 3.6, h: 5, name: 'Motoscafo Zero9', bounty: 700, fire: 1.8 },
  blindato: { hp: 950, r: 2.2, h: 3, name: 'Furgone corazzato', bounty: 1000, fire: 2.6 },
  generatore: { hp: 320, r: 1.4, h: 2.3, name: 'Generatore', bounty: 300, fire: 0 },
};
export const BURNT = new THREE.MeshStandardMaterial({ color: 0x0d0c0b, roughness: 1 });
BURNT.userData.shared = true;

export class Struct extends Actor {
  head?: THREE.Object3D;
  private cd = rand(1, 3);
  private smokeT = 0;
  private ruinT = 0;
  private path: number;
  private box?: ReturnType<Game['map']['col']['add']>;
  range = 130;
  constructor(g: Game, public kind: StructKind, x: number, y: number, z: number, yaw = 0) {
    super(g, 'e');
    const s = SS[kind];
    this.hp = this.maxHp = s.hp;
    this.r = s.r; this.h = s.h; this.name = s.name; this.bounty = s.bounty;
    const m = structModel(kind);
    this.root = m.root;
    this.head = m.head;
    this.pos.set(x, y, z);
    this.root.position.copy(this.pos);
    this.root.rotation.y = yaw;
    this.path = x;
    if (kind === 'blindato' || kind === 'generatore' || kind === 'radar') {
      const al = Math.abs(Math.sin(yaw)) > 0.7, L = kind === 'blindato' ? 6 : kind === 'radar' ? 5 : 1.7, w = kind === 'generatore' ? 2.4 : 3;
      this.box = g.map.col.add(x, z, al ? L : w, al ? w : L, y, y + 1.9);
      this.r = Math.max(this.r, L / 2 + 0.25);
      g.map.rebake();
    }
  }
  override center(o: V3) {
    // con un ingombro solido si mira sopra il suo bordo, altrimenti coprirebbe sé stesso
    return o.set(this.pos.x, this.pos.y + (this.box ? 2.2 : this.h * 0.5), this.pos.z);
  }
  protected override onDeath() {
    this.g.fx.explosion(v3(this.pos.x, this.pos.y + 1, this.pos.z), 7);
    sfx.boom(this.pos.distanceTo(this.g.stage.cam.position) * 0.5);
    this.root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.material = BURNT; });
    if (this.head) { this.head.rotation.z = 0.35; this.head.position.y -= 0.25; }
  }
  update(dt: number) {
    const g = this.g;
    if (this.dead) {
      // le rovine non restano per sempre
      if ((this.ruinT += dt) > 60) this.gone = true;
      if (this.ruinT < 25 && (this.smokeT -= dt) <= 0) {
        this.smokeT = 0.16;
        g.fx.smoke.emit(this.pos.x + rand(-0.6, 0.6), this.pos.y + 1.6, this.pos.z + rand(-0.6, 0.6), 0.6, 2.8, 0.2, 0.06, 0.06, 0.06, 0.5, 1.2, 3, 1.4);
        if (Math.random() < 0.7) g.fx.hot.emit(this.pos.x + rand(-1, 1), this.pos.y + 1, this.pos.z + rand(-1, 1), 0, 1.6, 0, 2, 0.8, 0.2, 0.8, 1.1, 0.6);
      }
      if (this.kind === 'motovedetta' && this.pos.y > -4) { this.pos.y -= dt * 0.4; this.root.rotation.z += dt * 0.06; this.root.position.y = this.pos.y; }
      return;
    }
    if (this.puppet) return;
    if (this.kind === 'motovedetta') {
      const t = g.time * 0.12 + this.path;
      const x = this.path + Math.sin(t) * 26;
      this.vel.x = Math.cos(t) * 3.1;
      this.pos.x = x;
      this.root.position.set(x, this.pos.y + Math.sin(g.time * 1.2) * 0.15, this.pos.z);
      this.root.rotation.y = dampAng(this.root.rotation.y, this.vel.x > 0 ? Math.PI / 2 : -Math.PI / 2, 1, dt);
    }
    if (this.kind === 'radar' && this.head) { this.head.rotation.y += dt * 0.9; return; }
    const s = SS[this.kind];
    if (!s.fire || !this.head) return;
    const t = g.player;
    const d = this.pos.distanceTo(t.pos);
    if (d > this.range || t.dead) return;
    // le difese antiaeree agganciano solo chi è in volo
    if (this.kind !== 'blindato' && (!t.vehicle || t.vehicle.altitude < 6)) return;
    this.head.rotation.y = dampAng(this.head.rotation.y, Math.atan2(t.pos.x - this.pos.x, t.pos.z - this.pos.z) - this.root.rotation.y, 2.5, dt);
    if ((this.cd -= dt) > 0) return;
    this.cd = s.fire * rand(0.8, 1.3);
    const m = v3(this.pos.x, this.pos.y + this.h, this.pos.z);
    t.center(_b);
    if (!g.map.col.los(m, _b)) return;
    const n = this.kind === 'blindato' ? 1 : 3, sp = this.kind === 'blindato' ? 38 : 48;
    for (let i = 0; i < n; i++)
      g.later(i * 0.16, () => {
        if (this.dead) return;
        const lead = d / sp;
        const e = v3(t.pos.x + t.vel.x * lead * 0.8, t.pos.y + (t.vehicle ? 1.8 : 0.4) + t.vel.y * lead * 0.6, t.pos.z + t.vel.z * lead * 0.8).add(_a.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(0.4 + d * 0.022));
        const dir = e.sub(m).normalize();
        const o = m.clone().addScaledVector(dir, 2.4);
        g.shootProjectile('cannone', o, dir, sp, this.kind === 'blindato' ? 20 : 11, this.kind === 'blindato' ? 3.4 : 2.6, 'e');
        g.fx.muzzle(o, 0xffa050, 2.2);
        sfx.shot('pallettoni', d * 0.6);
      });
  }
  release() {
    if (!this.box) return;
    this.g.map.col.remove(this.box);
    this.box = undefined;
    this.g.map.rebake();
  }
}

export class EnemyHeli extends Actor {
  private m: HeliModel;
  private yaw = 0;
  private cd = 3;
  private burst = 0;
  private ph = rand(6.28);
  private drop = 0;
  constructor(g: Game, x: number, y: number, z: number) {
    super(g, 'e');
    this.m = heliModel(true);
    this.root = this.m.root;
    this.pos.set(x, y, z);
    this.hp = this.maxHp = 420;
    this.r = 2.6; this.h = 3.8;
    this.name = 'Elicottero Zero9';
    this.bounty = 900;
    this.flying = true;
  }
  override center(o: V3) {
    return o.set(this.pos.x, this.pos.y + 1.9, this.pos.z);
  }
  update(dt: number) {
    const g = this.g;
    this.m.rotor.rotation.y += dt * 26;
    this.m.tail.rotation.x += dt * 30;
    if (this.dead) {
      this.drop += dt * 14;
      this.pos.y -= this.drop * dt;
      this.yaw += dt * 5;
      this.pos.addScaledVector(this.vel, dt * 0.5);
      g.fx.trail(this.pos, 0xff7020);
      if (this.pos.y < 1 || this.pos.y < g.map.col.top(this.pos.x, this.pos.z, this.pos.y + 1)) { g.fx.explosion(this.pos, 7); sfx.boom(20); this.gone = true; }
    } else {
      const t = g.player;
      const a = g.time * 0.22 + this.ph, R = 40;
      const tx = t.pos.x + Math.cos(a) * R, tz = t.pos.z + Math.sin(a) * R, ty = clamp(t.pos.y + 4, 38, 62);
      this.vel.x = damp(this.vel.x, clamp((tx - this.pos.x) * 0.6, -17, 17), 1.2, dt);
      this.vel.y = damp(this.vel.y, clamp((ty - this.pos.y) * 0.6, -8, 8), 1.2, dt);
      this.vel.z = damp(this.vel.z, clamp((tz - this.pos.z) * 0.6, -17, 17), 1.2, dt);
      this.pos.addScaledVector(this.vel, dt);
      this.yaw = dampAng(this.yaw, Math.atan2(t.pos.x - this.pos.x, t.pos.z - this.pos.z), 2, dt);
      if ((this.cd -= dt) <= 0) {
        if (this.burst <= 0) this.burst = 7;
        this.cd = --this.burst > 0 ? 0.13 : rand(2, 3.4);
        const m = v3(this.pos.x, this.pos.y + 0.9, this.pos.z);
        t.center(_b);
        const d = m.distanceTo(_b), hit = Math.random() < 0.3 * rules().acc;
        if (d < 120 && g.map.col.los(m, _b)) {
          if (!hit) _b.add(_a.set(rand(-4, 4), rand(-3, 3), rand(-4, 4)));
          g.fx.tracer(m, _b, 0xff6040, 0.05);
          sfx.shot('colpo', d * 0.5);
          if (hit) t.hurt(6, this.pos);
        }
      }
    }
    this.root.position.copy(this.pos);
    this.root.rotation.set(0.12, this.yaw, clamp(this.vel.x * 0.01, -0.25, 0.25), 'YXZ');
  }
}
