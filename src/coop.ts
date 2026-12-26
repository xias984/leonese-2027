import * as THREE from 'three';
import type { Game, ProjKind } from './game';
import { Actor, Goon, Struct, type GoonKind, type Remote } from './actors';
import { Car } from './car';
import { CARS, type CarKind } from './carmodels';
import { Civil } from './civil';
import { Human, OUTFITS, type Outfit } from './human';
import { LOOKS } from './looks';
import { HELIPAD, PIAZZA } from './maps';
import type { PropKind, StructKind } from './models';
import { Net, type Msg, type NetState } from './net';
import { Nav } from './physics';
import type { Heli } from './player';
import { textTexture } from './textures';
import { angDiff, clamp, damp, dampAng, dist2D, rand, v3, type V3 } from './util';
import { save, W, type WeaponId } from './weapons';
import { sfx } from './audio';

const r1 = (n: number) => Math.round(n * 10) / 10, r2 = (n: number) => Math.round(n * 100) / 100;
/** Tutto ciò che arriva dalla rete passa di qui: numeri finiti e in un intervallo sensato, testi corti e senza simboli. */
const num = (v: unknown, lim = 400) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, -lim, lim) : 0);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const str = (v: unknown, n = 90) => (typeof v === 'string' ? v.slice(0, n) : '');
export const cleanName = (s: unknown) => str(s, 40).replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, 14);
const WEAP = Object.keys(W) as WeaponId[];
const GOONS: GoonKind[] = ['scagnozzo', 'rapido', 'gorilla', 'socio'];
const STRUCTS: StructKind[] = ['blindato', 'generatore'];
/** Bit dello stato di un giocatore. */
const F = { giu: 1, mira: 2, aria: 4, nuoto: 8, terra: 16, scala: 32, altrove: 64, telefono: 128, scarica: 256 };
/** Bit di auto e persone. */
const C = { morto: 1, amico: 2, ia: 4, nemico: 8, segnata: 16, chiusa: 32, fuoco: 64 };
const G = { morto: 1, allerta: 2, giu: 4, mira: 8, nascosto: 16 };

/** L'altro giocatore, visto da questo telefono. */
export class Buddy extends Actor {
  hu: Human;
  car: Car | null = null;
  /** In negozio, in una scenetta o sull'elicottero: non si vede e non lo attaccano. */
  away = false;
  fl = 0;
  pitch = 0;
  yaw = 0;
  weapon: WeaponId = 'fucile';
  frac = 1;
  private tag2: THREE.Sprite;
  constructor(g: Game, name: string, look: string) {
    super(g, 'a');
    this.name = name;
    this.r = 0.38;
    let fit: Outfit = (LOOKS.find((l) => l.id === look) ?? LOOKS[0]).fit;
    // con lo stesso vestito non ci si distingue: chi arriva passa al rosso e blu
    if (look === save.d.look) fit = { ...OUTFITS.leonardo, id: 'leo-amico', top: 0x8f2a22, trim: 0x35445c, pants: 0x35445c, coat: false, puffer: true, scarf: undefined, led: 0x58d8ff, head: 'berretta', headColor: 0x35445c };
    this.hu = new Human(fit, 'fucile');
    this.tag2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: textTexture([name], '#ffe9c2', '#14181c', 256, 56), transparent: true, opacity: 0.86, fog: false }));
    this.tag2.scale.set(1.25, 0.27, 1);
    this.tag2.position.y = 2.2;
    this.root.add(this.hu.root, this.tag2);
  }
  /** La fontana, se ci sta nuotando: dall'acqua sporge solo la testa. */
  private get pond() { return this.fl & F.nuoto ? this.g.city0.fountain : undefined; }
  override center(o: V3) { return o.set(this.pos.x, this.pond ? this.pond.level + 0.3 : this.pos.y + (this.flying ? 1.9 : this.crouched ? 0.75 : 1.25), this.pos.z); }
  /** I colpi dei nemici li subisce il telefono dell'amico, con la sua difficoltà e la sua corazza. */
  override hurt(d: number, from?: V3) { this.g.coop?.hurtFriend(d, from); }
  override knock() { /* la spinta la calcola il suo telefono */ }
  override ray(o: V3, d: V3, fat: number) { return this.car || this.away ? null : super.ray(o, d, fat); }
  update(dt: number) {
    const c = this.car, n = this.net;
    if (c && !c.gone) { this.pos.copy(c.pos); this.vel.copy(c.vel); }
    else if (n) this.follow(dt, 13);
    const show = !this.away && !this.flying && !c;
    this.hu.root.visible = show;
    this.root.visible = !this.away && !this.flying;
    this.tag2.position.y = c ? c.spec.H + 0.8 : this.fl & F.terra ? 1 : 2.2;
    const d = this.pos.distanceTo(this.g.stage.cam.position);
    this.tag2.scale.set(1.25, 0.27, 1).multiplyScalar(clamp(d / 9, 0.75, 5));
    this.root.position.copy(this.pos);
    if (!show) return;
    this.yaw = dampAng(this.yaw, n?.yaw ?? 0, 14, dt);
    this.hu.root.rotation.y = this.yaw;
    const s = Math.sin(this.yaw), k = Math.cos(this.yaw), f = this.fl;
    this.anim(this.hu, dt, this.vel.x * s + this.vel.z * k, -this.vel.x * k + this.vel.z * s, { aiming: !!(f & F.mira), pitch: this.pitch, crouch: !!(f & F.giu), air: !!(f & F.aria), swim: !!(f & F.nuoto), float: !!this.pond, climb: !!(f & F.scala), dead: !!(f & F.terra), phone: !!(f & F.telefono), holster: !(f & F.mira) && !this.g.combat });
  }
  gun(w: WeaponId) { if (w !== this.weapon) { this.weapon = w; this.hu.setGun(w); } }
}

export class Coop {
  net: Net;
  buddy: Buddy | null = null;
  friend = 'Amico';
  private look = 'classico';
  /** Collegati e tutti e due in città. */
  on = false;
  /** L'altro è fermo in un negozio, in una scenetta o con il gioco in secondo piano: il motivo. */
  hold = '';
  /** Danni in corso inflitti dall'amico (li applica chi ospita). */
  by = false;
  /** Obiettivo dell'attività in corso, replicato sul telefono di chi è entrato. */
  goal = ['', ''];
  objective: V3 | null = null;
  start: { x: number; z: number; yaw: number } | null = null;
  nav: Nav | null = null;
  private ids = new Map<number, Actor>();
  private known = new Set<number>();
  private sent = new Map<number, string>();
  private next = 1000;
  private hits = new Map<number, number>();
  private shots: number[][] = [];
  private pT = 0;
  private wT = 0;
  private odd = 0;
  private navT = 0;
  private lastGoal = '';
  private lastP = '';
  private pIdle = 0;
  private wasHold = '';
  private things = new Map<number, unknown[]>();
  private thing = 1;
  private items = new Map<number, THREE.Object3D>();
  private last: Car | null = null;
  private lock: { release(): Promise<void> } | null = null;
  private vis = () => { this.net.send({ k: 'via', on: document.hidden }); if (!document.hidden) this.awake(); };

  constructor(private g: Game, public host: boolean, code: string, public me: string) {
    this.net = new Net(host, code, { state: (s) => this.state(s), msg: (m) => { try { this.recv(m); } catch (e) { console.warn('co-op', e); } }, ready: () => this.linked() });
    this.net.hello = { n: me, l: save.d.look };
    document.addEventListener('visibilitychange', this.vis);
  }
  get guest() { return !this.host; }
  get active() { return this.on && !!this.buddy; }
  /** Il telefono non deve spegnere lo schermo mentre si guida insieme. */
  private awake() {
    const w = (navigator as { wakeLock?: { request(t: string): Promise<{ release(): Promise<void> }> } }).wakeLock;
    w?.request('screen').then((l) => { this.lock = l; }).catch(() => undefined);
  }
  private inWorld() { return this.g.mode === 'play' && this.g.session?.type === 'open'; }

  // ---------- collegamento ----------
  private state(s: NetState) {
    const g = this.g;
    if (s === 'perso') { this.hold = 'Collegamento perso: riprovo…'; g.ui.toast('Collegamento perso, cazzo: riprovo…', 4); }
    if (s === 'attesa' && this.on) { this.unlink(); g.ui.toast(`${this.friend} è uscito dalla partita`, 4); }
    if (s === 'chiuso') { const why = this.net.why; g.endCoop(why || 'Partita chiusa.'); return; }
    g.ui.coopState();
  }
  private linked() {
    this.awake();
    this.hold = '';
    if (this.on && this.guest) this.net.send({ k: 'pronto' });
  }
  /** Chi ospita accoglie: se è ancora nel menu entra subito nel mondo aperto. */
  private welcome(m: Msg) {
    this.friend = cleanName(m.n) || 'Amico';
    this.look = str(m.l, 12);
    if (this.inWorld()) this.invite();
    else this.g.start({ type: 'open' });
  }
  private invite() {
    const g = this.g, p = g.outside;
    this.net.send({ k: 'benvenuto', n: this.me, l: save.d.look, x: r2(p.x), z: r2(p.z), y: r2(g.player.yaw), t: r2(g.time) });
  }
  /** Chiamato dal gioco quando la città è pronta. */
  onWorld() {
    const g = this.g;
    this.ids.clear();
    this.known.clear();
    this.sent.clear();
    this.things.clear();
    this.items.clear();
    this.next = 1000;
    this.on = false;
    this.buddy = null;
    this.nav = null;
    for (const a of g.actors) if (a.nid) { this.ids.set(a.nid, a); this.known.add(a.nid); }
    if (this.net.state !== 'collegato') return;
    if (this.host) this.invite();
    else { this.meet(); this.net.send({ k: 'pronto' }); }
  }
  private meet() {
    const g = this.g, first = !this.buddy;
    if (this.buddy) this.buddy.gone = true;
    const b = (this.buddy = new Buddy(g, this.friend, this.look));
    b.pos.copy(g.outside);
    b.away = true;
    g.actors.push(b);
    g.stage.scene.add(b.root);
    this.on = true;
    this.hold = '';
    if (!first) return;
    sfx.fanfare();
    g.ui.banner(this.host ? `${this.friend} è in città` : `In città con ${this.friend}`, 'Fate casino, cazzo');
  }
  private unlink() {
    const g = this.g;
    if (this.buddy) this.buddy.gone = true;
    if (g.heli?.friend) g.heli.friend = false;
    for (const c of g.cars) if (c.driver === 'amico') { c.driver = 'nessuno'; c.team = 'n'; c.net = null; c.keep = false; }
    this.buddy = null;
    this.on = false;
    this.hold = '';
  }
  close() {
    document.removeEventListener('visibilitychange', this.vis);
    void this.lock?.release().catch(() => undefined);
    this.lock = null;
    if (this.on) this.unlink();
    this.net.close();
  }

  // ---------- eventi da raccontare all'altro ----------
  private tell(m: Msg) { if (this.on) this.net.send(m); }
  prop(i: number, vx: number, vz: number) { this.tell({ k: 'oggetto', i, x: r1(vx), z: r1(vz) }); }
  pane(i: number) { this.tell({ k: 'vetro', i }); }
  dent(c: Car, at: { x: number; z: number }, v: number) {
    if (!c.nid || (this.guest && c !== this.g.player.car) || dist2D(c.pos, this.buddy?.pos ?? c.pos) > 95) return;
    this.tell({ k: 'botta', c: c.nid, x: r2(at.x), z: r2(at.z), v: r1(v) });
  }
  boom(p: V3, r: number, color: number) { this.tell({ k: 'boom', x: r2(p.x), y: r2(p.y), z: r2(p.z), r, c: color }); }
  proj(kind: ProjKind, p: V3, d: V3, sp: number) { this.tell({ k: 'proiettile', t: kind, p: [r2(p.x), r2(p.y), r2(p.z)], d: [r2(d.x), r2(d.y), r2(d.z)], v: sp }); }
  fire(kind: string, m: V3, ends: V3[]) { this.tell({ k: 'spara', t: kind, m: [r2(m.x), r2(m.y), r2(m.z)], e: ends.slice(0, 9).map((p) => [r1(p.x), r1(p.y), r1(p.z)]) }); }
  /** Raffica di un nemico o di un socio: viaggia con il prossimo aggiornamento del mondo. */
  shot(a: Actor, e: V3) { if (this.on && this.host && a.nid && this.shots.length < 24) this.shots.push([a.nid, r1(e.x), r1(e.y), r1(e.z)]); }
  pickup(n: number, kind: string, p: V3) { if (this.host) this.tell({ k: 'cassa', n, t: kind, x: r2(p.x), z: r2(p.z) }); }
  picked(n: number) { this.tell({ k: 'preso', n }); }
  heli(x: number, y: number, z: number) { this.tell({ k: 'eli', x: r2(x), y: r2(y), z: r2(z) }); }
  pay(n: number, why: string) { this.tell({ k: 'paga', n, w: why }); }
  /** Oggetti di scena delle attività: pizze, gatti, borse. */
  addProp(m: THREE.Object3D, k: PropKind) {
    if (!this.host) return;
    const i = (m.userData.net = this.thing++), d = [i, k, r2(m.position.x), r2(m.position.y), r2(m.position.z)];
    this.things.set(i, d);
    this.tell({ k: 'cosa', d });
  }
  dropProp(m: THREE.Object3D) { const i = m.userData.net as number | undefined; if (i && this.things.delete(i)) this.tell({ k: 'cosavia', i }); }
  askCar(kind: CarKind, x: number, z: number, yaw: number, color: number) { this.tell({ k: 'auto', t: kind, x: r2(x), z: r2(z), y: r2(yaw), c: color }); }
  sold(c: Car) { this.tell({ k: 'venduta', c: c.nid }); }
  took(c: Car) { if (this.guest && c.nid) this.tell({ k: 'prendi', c: c.nid }); }
  left(c: Car) {
    if (!c.nid) return;
    if (this.host) { this.sent.delete(c.nid); return; }
    this.tell({ k: 'lascia', c: c.nid, s: this.carRow(c) });
    c.net = null;
  }
  wrecked(c: Car) { if (this.guest && c.nid) this.tell({ k: 'rottame', c: c.nid }); }
  /** Chi è entrato non decide la salute altrui: gira i danni a chi ospita. */
  relay(a: Actor, d: number, mine: boolean): boolean {
    if (!this.guest || !this.on) return false;
    if (a === this.buddy) return true;
    if (!a.nid || a === this.g.player.car) return false;
    if (a.dead) return true;
    this.hits.set(a.nid, (this.hits.get(a.nid) ?? 0) + d);
    if (mine) this.g.ui.hitMark(false);
    return true;
  }
  hurtFriend(d: number, from?: V3) { if (this.host && this.buddy && !this.buddy.dead) this.tell({ k: 'male', d: r1(d), f: from ? [r1(from.x), r1(from.z)] : 0 }); }
  killed(a: Actor, mine: boolean) { if (this.host && this.on) this.tell({ k: 'steso', w: a.name, n: Math.round(a.bounty * (this.by ? 1 : 0.5)), io: this.by, a: mine }); }
  /** Al posto della sconfitta: si riparte accanto all'amico, senza ricaricare la città. */
  died() {
    const g = this.g;
    sfx.fail();
    g.ui.banner('Steso!', `Ti rialzi vicino a ${this.friend}`);
    g.later(3.4, () => {
      if (!g.player.dead) return;
      const b = this.buddy, ok = b && !b.away && !b.flying && !(b.fl & F.terra), c = ok ? b.pos : PIAZZA;
      if (g.heli && !g.heli.m.root.visible) { g.spawnHeli(HELIPAD.x, HELIPAD.y, HELIPAD.z); }
      g.map.nav.flow(c.x, c.z);
      const [x, z] = g.map.nav.near(c.x + (ok ? 0 : 8), c.z + (ok ? 0 : 15), ok ? 4 : 0, 12);
      g.player.revive(x, z);
      g.godT = 4;
    });
  }

  // ---------- invio periodico ----------
  update(dt: number) {
    const g = this.g;
    if (!this.on || !this.buddy || !this.inWorld()) return;
    const mine = g.scene ? 'parla con qualcuno' : g.inside ? 'è in un negozio' : g.pano ? 'guarda il panorama' : '';
    if (mine !== this.wasHold) { this.wasHold = mine; this.tell({ k: 'fermo', w: mine }); }
    if (this.hits.size) { this.tell({ k: 'colpi', h: [...this.hits].map(([i, d]) => [i, r1(d)]) }); this.hits.clear(); }
    if ((this.pT -= dt) <= 0 && !this.net.jammed) { this.pT = 1 / 15; this.sendMe(); }
    if (!this.host) return;
    // chi insegue l'amico ha bisogno della strada verso di lui, non verso chi ospita
    if ((this.navT -= dt) <= 0 && !mine) {
      this.navT = 0.45;
      const m = g.map.nav;
      this.nav ??= new Nav(m.half);
      this.nav.blocked = m.blocked;
      this.nav.flow(this.buddy.pos.x, this.buddy.pos.z);
    }
    if ((this.wT -= dt) <= 0 && !mine && !this.net.jammed) { this.wT = 1 / 12; this.sendWorld(); }
  }
  private sendMe() {
    const g = this.g, p = g.player, c = p.car, h = p.vehicle, o = g.outside;
    const fl = (p.crouched ? F.giu : 0) | (p.armed ? F.mira : 0) | (p.airborne ? F.aria : 0) | (p.swimming ? F.nuoto : 0) | (p.dead || p.lying ? F.terra : 0) | (p.climbing2 ? F.scala : 0) | (g.inside || g.scene || g.pano ? F.altrove : 0) | (p.calling ? F.telefono : 0) | (p.reloadT > 0 ? F.scarica : 0);
    const m: Msg = { k: 'io', s: [r2(o.x), r2(o.y), r2(o.z), r2(p.facing), r2(p.pitch), r1(p.vel.x), r1(p.vel.z), fl, r2((h ? h.hp / h.maxHp : p.hp / p.maxHp)), WEAP.indexOf(p.weapon)] };
    if (c?.nid) m.c = this.carRow(c);
    else if (p.passenger?.nid) m.p = p.passenger.nid;
    if (h) m.h = [r2(h.pos.x), r2(h.pos.y), r2(h.pos.z), r2(h.yaw), r2(h.tilt[0]), r2(h.tilt[1]), r1(h.vel.x), r1(h.vel.y), r1(h.vel.z), r2(h.power)];
    const t = JSON.stringify(m);
    // da fermi basta un aggiornamento ogni tanto
    if (t === this.lastP && ++this.pIdle < 12) return;
    this.lastP = t;
    this.pIdle = 0;
    this.net.send(m);
  }
  private carRow(c: Car) {
    const fl = (c.dead ? C.morto : 0) | (c === this.g.player.car ? C.amico : 0) | (c.driver === 'ia' ? C.ia : 0) | (c.team === 'e' ? C.nemico : 0) | (c.marked ? C.segnata : 0) | (c.sealed ? C.chiusa : 0) | (c.burn >= 0 ? C.fuoco : 0);
    return [c.nid, r2(c.pos.x), r2(c.pos.z), r2(angDiff(0, c.yaw)), r1(c.vel.x), r1(c.vel.z), fl, r2(c.hp / c.maxHp), r1(c.steer)];
  }
  private row(a: Actor): unknown[] | null {
    if (a instanceof Car) return a.boxes || a.driver === 'amico' ? null : this.carRow(a);
    if (a instanceof Goon) return [a.nid, r2(a.pos.x), r2(a.pos.z), r1(angDiff(0, a.yaw)), r1(a.vel.x), r1(a.vel.z), (a.dead ? G.morto : 0) | (a.alert ? G.allerta : 0) | (a.crouched ? G.giu : 0) | (a.see && a.alert ? G.mira : 0) | (a.hidden ? G.nascosto : 0), r2(a.hp / a.maxHp)];
    if (a instanceof Civil) return [a.nid, r1(a.pos.x), r1(a.pos.z), r1(angDiff(0, a.yaw)), r1(a.vel.x), r1(a.vel.z), a.scared ? 1 : 0, 1];
    if (a instanceof Struct) return [a.nid, r2(a.pos.x), r2(a.pos.z), 0, 0, 0, a.dead ? G.morto : 0, r2(a.hp / a.maxHp)];
    return null;
  }
  /** Come ricreare sull'altro telefono qualcosa che lì non esiste ancora. */
  private birth(a: Actor): unknown[] | null {
    const p = [r2(a.pos.x), r2(a.pos.z)];
    if (a instanceof Car) return [a.nid, 'c', ...p, r2(a.yaw), a.kind, a.color, a.name, Math.round(a.maxHp)];
    if (a instanceof Goon) return GOONS.includes(a.kind) ? [a.nid, 'g', ...p, r2(a.yaw), a.kind] : null;
    if (a instanceof Civil) return [a.nid, 'p', ...p, r2(a.yaw), a.look2];
    if (a instanceof Struct) return STRUCTS.includes(a.kind) ? [a.nid, 's', ...p, r2(a.root.rotation.y), a.kind] : null;
    return null;
  }
  private sendWorld() {
    const g = this.g, m: Msg = { k: 'mondo', t: r2(g.time) }, born: unknown[] = [], rows: unknown[] = [], now = new Set<number>();
    this.odd ^= 1;
    for (const a of g.actors) {
      if (a.gone || a === this.buddy) continue;
      if (!a.nid) a.nid = this.next++;
      now.add(a.nid);
      if (!this.known.has(a.nid)) {
        if (born.length > 30) { now.delete(a.nid); continue; }
        const b = this.birth(a);
        this.known.add(a.nid);
        if (b) born.push(b);
      }
      if (a instanceof Civil && this.odd) continue;
      const r = this.row(a);
      if (!r) continue;
      const t = r.join();
      if (this.sent.get(a.nid) === t) continue;
      this.sent.set(a.nid, t);
      rows.push(r);
    }
    const out: number[] = [];
    for (const i of this.known) if (!now.has(i)) { out.push(i); this.known.delete(i); this.sent.delete(i); }
    if (born.length) m.n = born;
    if (rows.length) m.r = rows;
    if (out.length) m.x = out;
    if (this.shots.length) { m.s = this.shots; this.shots = []; }
    const o = g.objective, [a, b] = g.busy ? g.ui.goalText : ['', ''], q = `${a}|${b}|${o ? `${r1(o.x)},${r1(o.z)}` : ''}`;
    if (q !== this.lastGoal) { this.lastGoal = q; m.g = [a, b]; m.o = g.busy && o ? [r1(o.x), r1(o.y), r1(o.z)] : 0; }
    this.net.send(m);
  }

  // ---------- ricezione ----------
  private recv(m: Msg) {
    const g = this.g;
    if (m.k === 'ciao') { if (this.host) { if (this.on) { this.friend = cleanName(m.n) || this.friend; this.look = str(m.l, 12); this.invite(); } else this.welcome(m); } return; }
    if (m.k === 'benvenuto') {
      if (this.host) return;
      this.friend = cleanName(m.n) || 'Amico';
      this.look = str(m.l, 12);
      this.start = { x: num(m.x, 122), z: num(m.z, 122), yaw: num(m.y, 1e4) };
      // al rientro dopo un'interruzione la città è già caricata
      if (this.on && this.inWorld()) { this.net.send({ k: 'pronto' }); return; }
      g.start({ type: 'open' });
      g.time = num(m.t, 1e7);
      return;
    }
    if (m.k === 'pronto') { if (this.host && this.inWorld()) this.fresh(); return; }
    if (m.k === 'via') { this.hold = m.on ? 'ha il gioco in secondo piano' : ''; return; }
    if (!this.on || !this.buddy) return;
    switch (m.k) {
      case 'io': this.friendState(m); break;
      case 'mondo': if (this.guest) this.world(m); break;
      case 'fermo': this.hold = str(m.w, 40); break;
      case 'oggetto': g.city0.props?.smash(g, num(m.i, 9999), num(m.x, 60), num(m.z, 60), true); break;
      case 'rotti': g.city0.props?.hide(arr(m.i).map((i) => num(i, 9999))); break;
      case 'vetro': { const p = g.city0.props, q = p?.panes[num(m.i, 9999)]; if (p && q) p.shatter(g, q, true); break; }
      case 'botta': { const c = this.car(m.c); if (c && c !== g.player.car) c.dent({ x: num(m.x), z: num(m.z) }, num(m.v, 40), true); break; }
      case 'boom': {
        const p = v3(num(m.x), num(m.y), num(m.z)), r = clamp(num(m.r), 0.5, 12);
        if (g.inside) break;
        g.fx.explosion(p, r, num(m.c, 0xffffff));
        sfx.boom(p.distanceTo(g.stage.cam.position));
        if (this.host) g.scare(p, 45);
        break;
      }
      case 'proiettile': {
        const p = arr(m.p), d = arr(m.d), t = (['razzo', 'plasma', 'cannone', 'veleno'] as ProjKind[]).find((k) => k === m.t);
        const dir = v3(num(d[0], 1), num(d[1], 1), num(d[2], 1));
        if (t && !g.inside && dir.lengthSq() > 0.1) { g.shootProjectile(t, v3(num(p[0]), num(p[1]), num(p[2])), dir.normalize(), clamp(num(m.v), 5, 120), 0, 0, 'a', false, false, true); sfx.shot(t, dist2D(this.buddy.pos, g.player.pos)); }
        break;
      }
      case 'spara': this.friendFire(m); break;
      case 'male': if (this.guest) { const f = arr(m.f); g.player.hurt(clamp(num(m.d), 0, 200), f.length ? v3(num(f[0]), 0, num(f[1])) : null); } break;
      case 'steso': if (this.guest) this.kill(m); break;
      case 'paga': if (this.guest) { const n = clamp(num(m.n, 1e5), 0, 20000), w = cleanText(m.w); g.reward(n, w); sfx.fanfare(); g.ui.banner('Attività completata', w); } break;
      case 'cassa': if (this.guest && (m.t === 'medikit' || m.t === 'corazza')) g.pickup(m.t, num(m.x, 124), num(m.z, 124), num(m.n, 1e6)); break;
      case 'preso': g.dropPickup(num(m.n, 1e6)); break;
      case 'eli': g.spawnHeli(num(m.x, 205), num(m.y, 90), num(m.z, 205), true); break;
      case 'cosa': if (this.guest) this.show(arr(m.d)); break;
      case 'cosavia': { const i = num(m.i, 1e6), o = this.items.get(i); if (o) { g.unprop(o); this.items.delete(i); } break; }
      case 'molla': { const c = g.player.car; if (c && c.nid === num(m.c, 1e9)) { g.player.exitCar(true); g.ui.toast('L\'ha presa prima l\'altro, che bastardo', 2); } break; }
      default: if (this.host) this.asked(m);
    }
  }
  /** Richieste di chi è entrato. */
  private asked(m: Msg) {
    const g = this.g, c = this.car(m.c);
    switch (m.k) {
      case 'colpi':
        for (const h of arr(m.h).slice(0, 40)) {
          const [i, d] = arr(h), a = g.actors.find((q) => q.nid === num(i, 1e9));
          if (!a || a.dead || a.hidden || a === g.player.car || a.team === 'a') continue;
          this.by = true;
          a.hurt(clamp(num(d, 3000), 0, 3000), this.buddy!.pos);
          this.by = false;
        }
        break;
      case 'prendi': {
        if (!c) { this.tell({ k: 'molla', c: num(m.c, 1e9) }); break; }
        if (c.dead || c.sealed || c.driver === 'giocatore') { this.tell({ k: 'molla', c: c.nid }); break; }
        if (c.driver === 'ia') { const s = Math.sin(c.yaw), q = Math.cos(c.yaw), v = g.add(new Civil(g, c.pos.x + q * 1.7, c.pos.z - s * 1.7, true)); g.map.col.resolve(v.pos, v.r, 1.7); }
        c.wake();
        c.driver = 'amico';
        c.team = 'a';
        c.roam = false;
        c.path = [];
        if (this.last && this.last !== c && this.last.tag === '') this.last.keep = false;
        this.last = c.keep ? null : c;
        c.keep = true;
        break;
      }
      case 'lascia':
        if (c?.driver !== 'amico') break;
        this.applyCar(c, arr(m.s));
        if (c.net) { c.pos.x = c.net.x; c.pos.z = c.net.z; c.yaw = c.net.yaw; c.vel.set(c.net.vx, 0, c.net.vz); }
        c.driver = 'nessuno';
        c.team = 'n';
        c.net = null;
        this.sent.delete(c.nid);
        if (this.buddy) this.buddy.car = null;
        break;
      case 'rottame': if (c && !c.dead) c.wreck(); break;
      case 'venduta': if (c && c.driver !== 'giocatore') c.gone = true; break;
      case 'auto': {
        const k = (Object.keys(CARS) as CarKind[]).find((q) => q === m.t), x = num(m.x, 122), z = num(m.z, 122);
        if (!k || dist2D({ x, z }, this.buddy!.pos) > 60) break;
        for (const q of g.cars) if (q.tag === 'garage2') { q.tag = ''; q.keep = false; }
        g.car(k, x, z, num(m.y, 10), num(m.c, 0xffffff) & 0xffffff, 'garage2').name = `Auto di ${this.friend}`;
        break;
      }
    }
  }
  /** L'altro telefono ha la città pronta: gli si manda tutto da capo. */
  private fresh() {
    const g = this.g, map = g.city0;
    this.meet();
    this.sent.clear();
    this.known.clear();
    this.lastGoal = '';
    this.wasHold = '';
    for (let i = 1; i <= (map?.parks.length ?? 0); i++) this.known.add(i);
    const br = map?.props?.broken() ?? [];
    if (br.length) this.tell({ k: 'rotti', i: br });
    for (const d of this.things.values()) this.tell({ k: 'cosa', d });
    for (const p of g.pickList) this.pickup(p.id, p.kind, p.pos);
    if (g.heli && !g.player.vehicle) this.heli(g.heli.pos.x, g.heli.pos.y, g.heli.pos.z);
  }
  private car(v: unknown): Car | null {
    const i = num(v, 1e9);
    return i ? (this.g.cars.find((c) => c.nid === i && !c.gone) ?? (this.g.actors.find((c) => c.nid === i && c instanceof Car) as Car | undefined) ?? null) : null;
  }
  private friendState(m: Msg) {
    const g = this.g, b = this.buddy!, s = arr(m.s), fl = num(s[7], 1023), h = arr(m.h);
    const first = !b.net;
    b.net = { x: num(s[0], 210), y: num(s[1], 95), z: num(s[2], 210), yaw: num(s[3], 1e4), vx: num(s[5], 60), vz: num(s[6], 60), t: 0 };
    if (first) b.pos.set(b.net.x, b.net.y, b.net.z);
    b.fl = fl;
    b.pitch = num(s[4], 1.6);
    b.away = !!(fl & F.altrove);
    b.hidden = b.away;
    b.dead = !!(fl & F.terra);
    b.crouched = !!(fl & F.giu);
    b.frac = clamp(num(s[8], 1), 0, 1);
    b.gun(WEAP[num(s[9], 9)] ?? 'fucile');
    // auto guidata dall'amico
    const row = arr(m.c), c = row.length ? this.car(row[0]) : m.p ? this.car(m.p) : null;
    if (row.length && c && c !== g.player.car) {
      if (this.host ? c.driver === 'amico' : true) { if (this.guest) { c.wake(); c.driver = 'amico'; c.team = 'a'; } this.applyCar(c, row); }
    }
    b.car = c;
    const e = g.heli;
    b.flying = h.length > 0;
    if (e && h.length && g.player.vehicle !== e) {
      e.friend = true;
      e.net = h.map((n) => num(n, 1e4));
    } else if (e?.friend) { e.friend = false; e.net = null; }
  }
  private applyCar(c: Car, r: unknown[]) {
    const n: Remote = { x: num(r[1], 124), y: 0, z: num(r[2], 124), yaw: num(r[3], 7), vx: num(r[4], 60), vz: num(r[5], 60), t: 0 };
    if (!c.net || dist2D(c.pos, n) > 9) { c.pos.x = n.x; c.pos.z = n.z; c.yaw = n.yaw; }
    c.net = n;
    c.hp = clamp(num(r[7], 1), 0, 1) * c.maxHp;
    c.turn = num(r[8], 1);
    c.burn = num(r[6], 255) & C.fuoco ? 1 : -1;
  }
  private friendFire(m: Msg) {
    const g = this.g, b = this.buddy!, q = arr(m.m), o = v3(num(q[0]), num(q[1]), num(q[2])), t = str(m.t, 12);
    if (g.inside) return;
    b.hu.kick(t === 'colpo' ? 0.6 : 1.3);
    const d = o.distanceTo(g.player.pos);
    for (const e of arr(m.e).slice(0, 9)) {
      const a = arr(e), p = v3(num(a[0]), num(a[1]), num(a[2]));
      if (t === 'onda') { g.fx.ring(o, 5, 0xffa02e, 0.75, p.clone().sub(o).normalize()); continue; }
      g.fx.tracer(o, p);
      if (dist2D(p, g.player.pos) < 60) g.fx.sparks(p, 3);
      g.map.props?.glass(g, p.x, p.y, p.z, 0.4, true, true);
    }
    g.fx.muzzle(o, 0xffc070, t === 'colpo' ? 1 : 1.8);
    sfx.shot(t, d);
    if (this.host) g.scare(b.pos, 32);
  }
  private kill(m: Msg) {
    const g = this.g, me = !!m.io, n = clamp(num(m.n, 1e5), 0, 10000), w = cleanText(m.w);
    g.kills++;
    if (n) g.reward(n, w + (me ? '' : ' (insieme)'));
    if (me) { g.ui.hitMark(true); sfx.kill(); }
  }
  private show(d: unknown[]) {
    const g = this.g, i = num(d[0], 1e6), k = (['cassa', 'fusibile', 'borsa', 'centralina', 'pizza', 'galleggiante', 'gatto'] as string[]).includes(str(d[1], 14)) ? (d[1] as PropKind) : null;
    if (!k || this.items.has(i) || this.items.size > 60) return;
    const o = g.prop(k, num(d[2], 140), num(d[4], 140), 0);
    o.position.y = num(d[3], 90);
    this.items.set(i, o);
  }
  /** Aggiornamento del mondo: nascite, spostamenti, scomparse, spari. */
  private world(m: Msg) {
    const g = this.g, t = num(m.t, 1e7);
    // orologio comune: i semafori sono gli stessi per tutti e due
    if (Math.abs(t - g.time) > 1.5) g.time = t; else g.time += (t - g.time) * 0.06;
    for (const v of arr(m.n)) this.spawn(arr(v));
    for (const v of arr(m.r)) this.applyRow(arr(v));
    for (const v of arr(m.x)) {
      const i = num(v, 1e9), a = this.ids.get(i);
      this.ids.delete(i);
      if (!a) continue;
      if (a === g.player.car) g.player.exitCar(true);
      a.nid = 0;
      // chi è a terra finisce la sua animazione, il resto sparisce subito
      if (!a.dead) a.gone = true;
    }
    if (!g.inside) for (const v of arr(m.s)) {
      const s = arr(v), a = this.ids.get(num(s[0], 1e9));
      if (a instanceof Goon) a.shoot(v3(num(s[1]), num(s[2]), num(s[3])));
    }
    if (m.g) {
      const q = arr(m.g), o = arr(m.o);
      this.goal = [str(q[0]), str(q[1])];
      this.objective = o.length ? v3(num(o[0], 140), num(o[1], 90), num(o[2], 140)) : null;
    }
  }
  private spawn(d: unknown[]) {
    const g = this.g, id = num(d[0], 1e9), x = num(d[2], 124), z = num(d[3], 124), yaw = num(d[4], 1e4);
    if (!id || this.ids.has(id)) return;
    let a: Actor | null = null;
    if (d[1] === 'c') {
      const k = (Object.keys(CARS) as CarKind[]).find((q) => q === d[5]);
      if (k) {
        for (const q of g.cars) if (q.boxes && dist2D(q.pos, { x, z }) < 5) { q.gone = true; this.ids.delete(q.nid); }
        const c = new Car(g, k, x, z, yaw, num(d[6], 0xffffff) & 0xffffff);
        c.name = cleanText(d[7]) || c.name;
        c.hp = c.maxHp = clamp(num(d[8], 1e4), 50, 5000);
        c.wake();
        a = c;
      }
    } else if (d[1] === 'g') { const k = GOONS.find((q) => q === d[5]); if (k) a = new Goon(g, k, x, z, false); }
    else if (d[1] === 'p') a = new Civil(g, x, z, false, num(d[5], 9));
    else if (d[1] === 's') { const k = STRUCTS.find((q) => q === d[5]); if (k) a = new Struct(g, k, x, 0, z, yaw); }
    if (!a) return;
    a.nid = id;
    this.ids.set(id, a);
    g.actors.push(a);
    g.stage.scene.add(a.root);
    if (g.inside) { a.root.visible = false; g.stow(a.root); }
  }
  private applyRow(r: unknown[]) {
    const g = this.g, a = this.ids.get(num(r[0], 1e9)), fl = num(r[6], 255);
    if (!a || a === g.player.car || a.gone) return;
    if (a instanceof Car) {
      if (a.dead) return;
      a.wake();
      this.applyCar(a, r);
      a.driver = fl & C.amico ? 'amico' : fl & C.ia ? 'ia' : 'nessuno';
      a.team = fl & C.nemico ? 'e' : fl & C.amico ? 'a' : 'n';
      a.marked = !!(fl & C.segnata);
      a.sealed = !!(fl & C.chiusa);
      if (fl & C.morto) a.wreck();
      return;
    }
    if (a.dead) return;
    a.net = { x: num(r[1], 124), y: 0, z: num(r[2], 124), yaw: num(r[3], 7), vx: num(r[4], 30), vz: num(r[5], 30), t: 0 };
    a.hp = clamp(num(r[7], 1), 0, 1) * a.maxHp;
    if (a instanceof Goon) {
      if (fl & G.allerta && !a.alert) a.wake();
      a.alert = !!(fl & G.allerta);
      a.crouched = !!(fl & G.giu);
      a.see = !!(fl & G.mira);
      a.hidden = !!(fl & G.nascosto);
      a.root.visible = !a.hidden && !g.inside;
    } else if (a instanceof Civil) a.scared = !!(fl & 1);
    if (fl & G.morto && !(a instanceof Civil)) a.fall();
  }
  /** Quanto manca all'amico, per l'HUD. */
  get info() {
    const b = this.buddy, g = this.g;
    if (!b || !this.on) return null;
    return { name: this.friend, frac: b.frac, d: Math.round(dist2D(b.pos, g.outside)), note: this.net.state === 'perso' ? 'collegamento perso' : this.hold || (b.fl & F.terra ? 'è a terra' : '') };
  }
}
const cleanText = (v: unknown) => str(v, 40).replace(/[<>&"'`]/g, '');

/** Elicottero pilotato dall'altro: segue la posizione ricevuta. */
export function followHeli(h: Heli, dt: number) {
  const n = h.net!;
  h.power = damp(h.power, n[9], 4, dt);
  h.pos.set(damp(h.pos.x, n[0], 9, dt), damp(h.pos.y, n[1], 9, dt), damp(h.pos.z, n[2], 9, dt));
  n[0] += n[6] * dt; n[1] += n[7] * dt; n[2] += n[8] * dt;
  h.vel.set(n[6], n[7], n[8]);
  h.yaw = dampAng(h.yaw, n[3], 8, dt);
  h.tilt = [damp(h.tilt[0], n[4], 8, dt), damp(h.tilt[1], n[5], 8, dt)];
  h.landed = false;
  if (Math.random() < dt * 4) h.g.fx.smoke.emit(h.pos.x + rand(-2, 2), h.pos.y, h.pos.z + rand(-2, 2), 0, -1, 0, 0.45, 0.42, 0.38, 0.1, 0.5, 0.6, 1);
}
