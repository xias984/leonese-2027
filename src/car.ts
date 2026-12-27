import * as THREE from 'three';
import type { Game } from './game';
import { Actor, BURNT } from './actors';
import { bonnet, cabin, CARS, carRig, carWhole, EYE, type CarKind, type CarSpec } from './carmodels';
import type { Box } from './physics';
import { green, lane, route, wander, type Way } from './roads';
import { save } from './weapons';
import { angDiff, cached, clamp, damp, MAT, rand, v3, type V3 } from './util';
import { sfx } from './audio';
import { Dents } from './dents';
import { SPEC } from './props';
import { bark } from './barks';

/** Automobile con fisica arcade. Ferma è un ostacolo statico; guidata o urtata diventa dinamica. */
export class Car extends Actor {
  spec: CarSpec;
  yaw: number;
  /** Chi sta al volante. */
  driver: 'nessuno' | 'ia' | 'giocatore' | 'amico' = 'nessuno';
  boxes: Box[] | null = null;
  steer = 0;
  /** Velocità lungo il muso, m/s. */
  speed = 0;
  slip = 0;
  /** Il traffico casuale può sparire quando è lontano; le auto delle missioni no. */
  keep = false;
  /** Etichetta per la missione: evidenziata sul radar. */
  marked = false;
  sealed = false;
  /** Secondi all'esplosione, -1 se integra. */
  burn = -1;
  bumpCd = 0;
  // guida automatica
  path: Way[] = [];
  private nodes: V3[] = [];
  private from: Way | null = null;
  cruise = 9;
  roam = false;
  lawful = true;
  arrived = false;
  private wait = 0;
  private bold = 0;
  private back = 0;
  private jam = 0;
  private yawV = 0;
  private tilt = new THREE.Group();
  private rig: ReturnType<typeof carRig> | null = null;
  dents: Dents | null = null;
  private cab: ReturnType<typeof cabin> | null = null;
  private hood = new THREE.Mesh(undefined, MAT.uber);
  /** Scocca e versione da cui è stato copiato il cofano. */
  private hoodOf: THREE.BufferAttribute | null = null;
  private hoodV = -1;

  private roll = 0;
  private nod = 0;
  private spin = 0;
  private lastBy = false;
  private wreckT = 0;
  private skidT = 0;

  constructor(g: Game, public kind: CarKind, x: number, z: number, yaw: number, public color: number) {
    super(g, 'n');
    this.spec = CARS[kind];
    this.name = this.spec.name;
    this.hp = this.maxHp = this.spec.hp;
    this.yaw = yaw;
    this.r = this.spec.W * 0.62;
    this.h = this.spec.H;
    this.blip = false;
    this.pos.set(x, g.map.ground(x, z), z);
    this.root.add(this.tilt);
    this.tilt.add(carWhole(kind, color));
    this.sync();
  }
  /** Parcheggiata: ingombro statico, serve da copertura e non costa nulla. */
  park() {
    const { L, W, H } = this.spec, al = Math.abs(Math.sin(this.yaw)) > 0.7, { x, z } = this.pos, c = this.g.map.col;
    this.boxes = [c.add(x, z, al ? L : W, al ? W : L, 0, H * 0.72), c.add(x, z, al ? L * 0.52 : W - 0.3, al ? W - 0.3 : L * 0.52, 0, H)];
    for (const b of this.boxes) b.car = true;
    return this;
  }
  /** Toglie l'ingombro statico. */
  unpark() {
    if (this.boxes) { for (const b of this.boxes) this.g.map.col.remove(b); this.boxes = null; }
  }
  wake() {
    this.unpark();
    if (this.rig || this.dead) return;
    this.rig = carRig(this.kind, this.color);
    this.tilt.clear();
    this.tilt.add(this.rig.body);
    for (const w of this.rig.wheels) this.root.add(w.pivot);
  }
  /** Dal posto di guida si vedono abitacolo e cofano; il resto della scocca, da dentro, coprirebbe la strada. */
  inside(on: boolean) {
    if (on && !this.cab) { this.cab = cabin(this.kind); this.cab.root.add(this.hood); this.tilt.add(this.cab.root); }
    if (this.cab) this.cab.root.visible = on;
    if (!this.rig) return;
    if (on) this.reskin();
    this.rig.body.visible = !on;
    for (const w of this.rig.wheels) w.pivot.visible = !on;
  }
  /** Ricopia il cofano quando un urto ha deformato la scocca. */
  private reskin() {
    const m = this.rig!.body.children[0] as THREE.Mesh, p = m.geometry.attributes.position as THREE.BufferAttribute;
    if (p === this.hoodOf && p.version === this.hoodV) return;
    this.hoodOf = p;
    this.hoodV = p.version;
    this.hood.geometry.dispose();
    this.hood.geometry = bonnet(this.kind, m.geometry);
  }
  /** Occhi di chi guida, solidali con la scocca. */
  eye(o: V3) {
    this.tilt.updateWorldMatrix(true, false);
    return this.tilt.localToWorld(o.set(...EYE[this.kind]));
  }
  private tuned = false;
  /** Potenziamenti di Volt Motors: valgono per ogni auto guidata da Leonardo. */
  tune() {
    if (this.tuned) return;
    this.tuned = true;
    if (save.has('turbo')) this.spec = { ...this.spec, max: this.spec.max * 1.12, acc: this.spec.acc * 1.2 };
    if (save.has('scocca')) { this.hp *= 1.5; this.maxHp *= 1.5; }
    if (save.has('neon')) {
      const { L, W } = this.spec;
      this.root.add(cached(`neon:${this.kind}`, (s) => { for (const x of [-1, 1]) s.box('glow', 0xffa62e, 0.05, 0.04, L * 0.56, x * W * 0.46, 0.2, 0, undefined, 3); for (const z of [-1, 1]) s.box('glow', 0xffa62e, W * 0.7, 0.04, 0.05, 0, 0.2, z * L * 0.47, undefined, 3); }, false));
    }
  }
  get moving() {
    return !this.boxes && !this.dead && (this.driver !== 'nessuno' || Math.abs(this.speed) > 0.05 || Math.hypot(this.vel.x, this.vel.z) > 0.05);
  }
  override center(o: V3) {
    return o.set(this.pos.x, this.pos.y + this.h * 0.6, this.pos.z);
  }
  /** Parallelepipedo orientato, più aderente del cilindro usato per le persone. */
  override ray(o: V3, d: V3, fat: number): number | null {
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), ox = o.x - this.pos.x, oz = o.z - this.pos.z, oy = o.y - this.pos.y;
    const k = (fat - 1) * 0.3 + 0.03;
    let t0 = 0, t1 = 1e9;
    for (const [p, v, a, b] of [[ox * s + oz * c, d.x * s + d.z * c, -this.spec.L / 2 - k, this.spec.L / 2 + k], [-ox * c + oz * s, -d.x * c + d.z * s, -this.spec.W / 2 - k, this.spec.W / 2 + k], [oy, d.y, 0.1, this.h + k]]) {
      if (Math.abs(v) < 1e-9) { if (p < a || p > b) return null; continue; }
      const u = (a - p) / v, w = (b - p) / v;
      t0 = Math.max(t0, Math.min(u, w));
      t1 = Math.min(t1, Math.max(u, w));
    }
    return t1 < t0 ? null : t0;
  }
  /** Guidata o decisa dall'altro telefono: qui si limita a seguirne lo stato. */
  get remote() { return this.driver === 'amico' || (this.puppet && this.driver !== 'giocatore'); }
  /** Sterzo ricevuto. */
  turn = 0;
  override hurt(d: number, from?: V3, byPlayer = false) {
    if (this.dead || this.invulnerable || this.g.coop?.relay(this, d, byPlayer)) return;
    if (this.driver === 'amico') { this.g.coop?.hurtFriend(d, from); return; }
    this.hp = Math.max(0, this.hp - d);
    if (byPlayer) { this.lastBy = true; this.g.ui.hitMark(false); }
    if (this.hp <= 0 && this.burn < 0) this.burn = this.team === 'e' ? 0.05 : 4;
  }
  override knock(dir: V3, f: number) {
    if (this.dead || f < 3) return;
    this.wake();
    this.vel.addScaledVector(dir, f * 0.35);
    this.yawV += rand(-0.8, 0.8);
  }
  explode() {
    const g = this.g, p = v3(this.pos.x, this.pos.y + 0.7, this.pos.z);
    g.coop?.wrecked(this);
    this.wreck();
    g.explode(p, 6, 105, 'n', this.lastBy);
    g.killed(this, this.lastBy);
  }
  /** Diventa una carcassa bruciata, senza fare danni attorno: l'esplosione è un evento a parte. */
  wreck() {
    const g = this.g;
    if (this.dead) return;
    this.wake();
    if (g.player.ride === this) g.player.ejected(this);
    g.ride(this, false);
    for (const a of g.actors) if (a.team === 'e' && (a as { riding?: unknown }).riding === this) a.gone = true;
    this.dead = true;
    this.driver = 'nessuno';
    this.net = null;
    this.root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.material = BURNT; });
  }
  /** Libera ingombro e carrozzeria deformata quando l'auto lascia la scena. */
  release() {
    this.unpark();
    this.dents?.drop();
    this.dents = null;
  }

  // ---------- guida automatica ----------
  /** Segue le strade fino a un punto. */
  goTo(p: { x: number; z: number }) {
    this.setNodes(route(this.pos, p));
  }
  setNodes(n: V3[]) {
    this.wake();
    this.driver = 'ia';
    this.nodes = n;
    this.path = lane(n);
    this.from = null;
    this.arrived = false;
    // il primo punto può essere già alle spalle
    while (this.path.length > 1 && this.ahead(this.path[0]) < 1) this.from = this.path.shift()!;
  }
  /** Traffico: gira senza meta. */
  wander(prev: V3, at: V3) {
    const n = [this.pos.clone().setY(0), at];
    const s = Math.abs(prev.x - at.x) < 1 ? 'x' : 'z';
    n[0][s] = at[s];
    n.push(wander(prev, at));
    this.roam = true;
    this.setNodes(n);
  }
  private ahead(q: { x: number; z: number }) {
    return (q.x - this.pos.x) * Math.sin(this.yaw) + (q.z - this.pos.z) * Math.cos(this.yaw);
  }
  private blockedAhead(reach: number) {
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), half = this.spec.L / 2;
    const test = (p: V3, r: number) => {
      const dx = p.x - this.pos.x, dz = p.z - this.pos.z, f = dx * s + dz * c - half;
      return f > -0.5 && f < reach + r && Math.abs(-dx * c + dz * s) < this.spec.W / 2 + r * 0.7;
    };
    for (const a of this.g.actors) {
      if (a === this || a.gone || a.hidden) continue;
      if (a instanceof Car ? test(a.pos, a.boxes ? 0.9 : 1.6) : !a.dead && !a.flying && test(a.pos, 0.9)) return true;
    }
    const pl = this.g.player;
    return !pl.car && !pl.vehicle && test(pl.pos, 1);
  }
  private pilot(dt: number): [number, number, boolean] {
    const g = this.g;
    if (this.back > 0) { this.back -= dt; return [-0.8, this.jam % 2 ? 0.7 : -0.7, false]; }
    let q = this.path[0];
    if (!q) { this.arrived = true; return [this.speed > 0.5 ? -1 : 0, 0, this.speed < 1]; }
    const d = Math.hypot(q.x - this.pos.x, q.z - this.pos.z), fwd = this.ahead(q);
    // semaforo: ci si ferma prima dell'incrocio
    let want = this.cruise;
    if (q.node && this.lawful) {
      const vert = Math.abs(q.node.x - q.x) < Math.abs(q.node.z - q.z);
      if (!green(g.time, vert) && d < 16 && d > 3.4) want = Math.min(want, Math.max(0, (d - 5) * 0.8));
    }
    if (d < 3.2 || (fwd < 0 && d < 9)) {
      this.from = this.path.shift()!;
      if (this.roam && this.path.length < 3) {
        const n = this.nodes, k = wander(n[n.length - 2], n[n.length - 1]);
        const more = lane([n[n.length - 2], n[n.length - 1], k]);
        // le ultime due tappe erano provvisorie: ora si conosce la svolta successiva
        this.path = [...this.path.slice(0, -1), ...more.slice(1)];
        this.nodes = [n[n.length - 1], k];
      }
      q = this.path[0];
      if (!q) return [0, 0, false];
    }
    // si punta a un punto più avanti sul segmento: la traiettoria resta in corsia
    let tx = q.x, tz = q.z;
    const look = 5 + Math.abs(this.speed) * 0.35;
    if (this.from) {
      const dx = q.x - this.from.x, dz = q.z - this.from.z, l = Math.hypot(dx, dz) || 1;
      const t = clamp(((this.pos.x - this.from.x) * dx + (this.pos.z - this.from.z) * dz) / l + look, 0, l);
      tx = this.from.x + (dx / l) * t;
      tz = this.from.z + (dz / l) * t;
      if (l - t < 0.1 && this.path[1]) {
        const n = this.path[1], ex = n.x - q.x, ez = n.z - q.z, m = Math.hypot(ex, ez) || 1, over = clamp(look - d, 0, m);
        tx += (ex / m) * over;
        tz += (ez / m) * over;
      }
    }
    const a = angDiff(this.yaw, Math.atan2(tx - this.pos.x, tz - this.pos.z));
    // si rallenta prima delle svolte
    const n = this.path[1];
    if (n) {
      const turn = Math.abs(angDiff(Math.atan2(q.x - this.pos.x, q.z - this.pos.z), Math.atan2(n.x - q.x, n.z - q.z)));
      if (turn > 0.4) want = Math.min(want, 6.5 + Math.max(0, d - 4) * 0.55);
    } else if (!this.roam) want = Math.min(want, 2 + d * 0.8);
    if (Math.abs(a) > 0.5) want = Math.min(want, 7);
    this.bold -= dt;
    if (this.bold <= 0 && this.team !== 'e' && this.blockedAhead(2.5 + Math.max(0, this.speed) * 0.75)) want = 0;
    if (Math.abs(this.speed) < 0.6 && (want > 1 || this.bold <= 0)) this.wait += dt;
    else this.wait = Math.max(0, this.wait - dt * 2);
    if (this.wait > (want > 1 ? 1.6 : 9)) {
      // incastrata contro un ostacolo: retromarcia; ferma in coda da troppo: tenta di passare
      if (want > 1) { this.back = 1.1; this.jam++; }
      this.bold = 2.5;
      this.wait = 0;
    }
    const err = want - this.speed;
    return [clamp(err * 0.5, this.speed > 0.3 ? -1 : 0, 1), clamp(-a * 2.1, -1, 1), false];
  }

  // ---------- fisica ----------
  /** gas -1…1, sterzo -1…1 (destra positiva), freno a mano. */
  drive(dt: number, gas: number, turn: number, hand: boolean) {
    const { spec, vel, pos: p, g } = this;
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
    let f = vel.x * s + vel.z * c, l = -vel.x * c + vel.z * s;
    const f0 = f;
    if (gas > 0) f += (f < -0.5 ? 24 : spec.acc * (1 - Math.min(1, f / spec.max))) * gas * dt;
    else if (gas < 0) f += (f > 0.5 ? 24 : 9 * (1 - Math.min(1, -f / 9))) * gas * dt;
    const drag = (hand ? 9 : gas ? 0.4 : 3) * dt;
    f = Math.abs(f) <= drag && !gas ? 0 : f - Math.sign(f) * drag;
    l *= Math.exp(-(hand ? 1.5 : spec.grip) * dt);
    this.slip = Math.abs(l);
    const av = Math.abs(f), lock = 0.62 / (1 + av * 0.028);
    const lim = Math.min(2.3, 23 / Math.max(1, av));
    let w: number;
    if (this.driver === 'giocatore') {
      // stessa svolta massima di sempre, ma distribuita su tutta la corsa: prima in velocità bastava un quarto di sterzo
      // per arrivare al limite e l'auto scattava. Si gira un po' più piano andando forte e si raddrizza in fretta
      const ease = Math.abs(turn) < Math.abs(this.steer) || turn * this.steer < 0;
      this.steer = damp(this.steer, turn, ease ? 11 : 10 - Math.min(3, av * 0.12), dt);
      w = Math.sign(f) * this.steer * Math.min((av * Math.tan(lock)) / 2.7, lim);
    } else {
      this.steer = damp(this.steer, turn, 9, dt);
      w = clamp((f * Math.tan(this.steer * lock)) / 2.7, -lim, lim);
    }
    if (hand) w *= 1.55;
    this.yawV = damp(this.yawV, 0, 5, dt);
    this.yaw -= (w + this.yawV) * dt;
    vel.x = s * f - c * l;
    vel.z = c * f + s * l;
    p.x += vel.x * dt;
    p.z += vel.z * dt;
    this.speed = f;
    this.nod = damp(this.nod, clamp((f0 - f) / Math.max(dt, 0.004) / 420, -0.045, 0.06), 6, dt);
    this.roll = damp(this.roll, clamp(-w * f * 0.0042, -0.09, 0.09), 6, dt);
    this.spin += (f / spec.wr) * dt;
    this.walls();
    p.y = damp(p.y, g.map.ground(p.x, p.z), 12, dt);
    if ((this.slip > 3.2 || (hand && av > 5)) && (this.skidT -= dt) <= 0) {
      this.skidT = 0.035;
      const m = this.driver === 'giocatore';
      for (const x of [-1, 1]) {
        const wx = p.x + Math.sin(this.yaw) * spec.zr - Math.cos(this.yaw) * x * spec.W * 0.4, wz = p.z + Math.cos(this.yaw) * spec.zr + Math.sin(this.yaw) * x * spec.W * 0.4;
        g.fx.skid(wx, p.y + 0.02, wz, Math.atan2(vel.x, vel.z));
        if (m || Math.random() < 0.3) g.fx.smoke.emit(wx, 0.25, wz, rand(-0.6, 0.6), 0.7, rand(-0.6, 0.6), 0.62, 0.6, 0.58, 0.2, 0.4, 0.7, 1.8);
      }
    }
  }
  /** Tre cerchi lungo la scocca contro muri, lampioni e barriere. */
  private walls() {
    const { spec, pos: p, g } = this, r = spec.W * 0.47;
    for (const k of [0.36, 0, -0.36]) {
      const s = Math.sin(this.yaw), c = Math.cos(this.yaw), o = k * spec.L;
      const q = v3(p.x + s * o, p.y, p.z + c * o), x0 = q.x, z0 = q.z;
      let hit = g.map.col.resolve(q, r, 1.3, 0.34, true, (b) => b.prop !== undefined && this.ram(b.prop, b, q));
      const bx = g.map.bx, bz = g.map.bz;
      if (Math.abs(q.x) > bx - 0.6) { q.x = Math.sign(q.x) * (bx - 0.6); hit = true; }
      if (Math.abs(q.z) > bz - 0.6) { q.z = Math.sign(q.z) * (bz - 0.6); hit = true; }
      if (!hit) continue;
      const dx = q.x - x0, dz = q.z - z0, m = Math.hypot(dx, dz);
      if (m < 1e-5) continue;
      p.x += dx;
      p.z += dz;
      this.impulse(dx / m, dz / m, o, 1.28, q);
    }
  }
  /** Urto contro un arredo: se la velocità basta lo travolge e prosegue, altrimenti è come un muro. */
  private ram(i: number, b: Box, q: V3): boolean {
    const g = this.g, pr = g.map.props!, p = pr.list[i], vel = this.vel;
    let dx = clamp(q.x, b.x0, b.x1) - q.x, dz = clamp(q.z, b.z0, b.z1) - q.z, l = Math.hypot(dx, dz);
    if (l < 0.01) { dx = vel.x; dz = vel.z; l = Math.hypot(dx, dz) || 1; }
    dx /= l; dz /= l;
    const vn = vel.x * dx + vel.z * dz, heavy = this.spec.hp > 330 ? 0.85 : 1;
    if (vn < 1.5) return false;
    const at = v3(q.x + dx * 0.8, this.pos.y + 0.6, q.z + dz * 0.8);
    if (vn < p.spec.brk * heavy || (p.spec === SPEC.barriera && p.state === 'moto')) { pr.bend(p, dx, dz, vn); return false; }
    pr.smash(g, i, vel.x * 0.95, vel.z * 0.95);
    vel.multiplyScalar(p.spec.keep);
    this.yawV += rand(-0.5, 0.5) * (1 - p.spec.keep) * 2;
    // ogni oggetto travolto lascia il segno, anche in rapida successione
    this.bumpCd = 0;
    this.crash(vn * p.spec.dmg, at, true);
    return true;
  }
  /** Rimbalzo lungo una normale; il braccio fa ruotare il muso lungo il muro. */
  private impulse(nx: number, nz: number, arm: number, k: number, at: V3) {
    const vn = this.vel.x * nx + this.vel.z * nz;
    if (vn >= 0) return;
    this.vel.x -= nx * vn * k;
    this.vel.z -= nz * vn * k;
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw);
    // normale nel riferimento laterale: spinge muso o coda
    this.yawV += clamp((-nx * c + nz * s) * arm * -vn * 0.09, -1.8, 1.8);
    this.crash(-vn, at);
  }
  crash(v: number, at: V3, soft = false) {
    // l'urto di un'auto altrui lo racconta il suo telefono
    if (v < (soft ? 1.5 : 3.5) || this.bumpCd > 0 || this.remote) return;
    this.bumpCd = 0.25;
    const g = this.g, own = this.driver === 'giocatore';
    this.hurt(Math.max(1, v - 3) * (own ? 2.2 : 3.4) * (this.spec.hp > 500 ? 0.5 : 1));
    this.dent(at, v);
    // contro una facciata a vetri la vetrina va in frantumi
    if (v > 4.5) g.map.props?.glass(g, at.x, this.pos.y + 1.2, at.z, 1.5);
    const p = v3(at.x, this.pos.y + 0.6, at.z);
    g.fx.sparks(p, Math.min(18, 4 + v), 0xffc070, 5);
    g.fx.dust(p, 3);
    sfx.crash(Math.min(1, v / 18), this.pos.distanceTo(g.stage.cam.position));
    if (own) { g.fx.shake = Math.max(g.fx.shake, Math.min(0.75, v * 0.035)); if (v > 9) bark(g, 'botto', 'Leonardo', undefined, 0.45); }
  }
  /** Ammacca la carrozzeria nel punto d'impatto e, se il colpo è forte, stacca qualche pezzo. */
  dent(at: { x: number; z: number }, v: number, quiet = false) {
    const g = this.g;
    if (v < 4.5 || this.dead) return;
    this.wake();
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), dx = at.x - this.pos.x, dz = at.z - this.pos.z;
    const lz = clamp(dx * s + dz * c, -this.spec.L / 2, this.spec.L / 2), lx = clamp(dx * c - dz * s, -this.spec.W / 2, this.spec.W / 2);
    if (!quiet) g.coop?.dent(this, at, v);
    const d = this.pos.distanceTo(g.stage.cam.position);
    if (d > 85) return;
    const near = this.driver === 'giocatore' || this.driver === 'amico';
    const lamp = (this.dents ??= new Dents(this.rig!.body)).hit(lx, lz, v, near), p = v3(at.x, this.pos.y + 0.65, at.z);
    if (v > 7) g.map.props?.burst(p, Math.min(9, Math.round(v / 2.4)), [this.color, this.color, 0x1a1c1e, 0x8d9092], this.vel.x * 0.35, this.vel.z * 0.35, 0.16);
    if (lamp || v > 11) { g.map.props?.burst(p, 7, [0xd4e6ec, 0xffe2b0, 0xc23a22], 0, 0, 0.09, true); sfx.glass(d); }
  }
  /** Urto tra due auto: masse uguali, la più lenta parte. */
  static collide(a: Car, b: Car) {
    const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z;
    if (dx * dx + dz * dz > 33) return;
    let deep = 0, nx = 0, nz = 0, ka = 0, kb = 0;
    const R = (a.spec.W + b.spec.W) * 0.47;
    for (const i of [0.36, 0, -0.36])
      for (const j of [0.36, 0, -0.36]) {
        const oa = i * a.spec.L, ob = j * b.spec.L;
        const x = b.pos.x + Math.sin(b.yaw) * ob - a.pos.x - Math.sin(a.yaw) * oa, z = b.pos.z + Math.cos(b.yaw) * ob - a.pos.z - Math.cos(a.yaw) * oa, d = Math.hypot(x, z) || 0.01;
        if (R - d > deep) { deep = R - d; nx = x / d; nz = z / d; ka = oa; kb = ob; }
      }
    if (!deep) return;
    const rel = (a.vel.x - b.vel.x) * nx + (a.vel.z - b.vel.z) * nz;
    if (!b.dead && (rel > 1.2 || !b.boxes)) b.wake();
    if (!a.dead && (rel > 1.2 || !a.boxes)) a.wake();
    const fa = a.dead || a.boxes, fb = b.dead || b.boxes, sa = fb ? 1 : fa ? 0 : 0.5;
    a.pos.x -= nx * deep * sa; a.pos.z -= nz * deep * sa;
    b.pos.x += nx * deep * (1 - sa); b.pos.z += nz * deep * (1 - sa);
    if (rel <= 0) return;
    const at = v3(a.pos.x + Math.sin(a.yaw) * ka + nx * R * 0.5, 0, a.pos.z + Math.cos(a.yaw) * ka + nz * R * 0.5);
    const j = rel * (fa || fb ? 1.2 : 0.68);
    for (const [q, sgn, arm, fix] of [[a, -1, ka, fa], [b, 1, kb, fb]] as [Car, number, number, unknown][]) {
      if (fix) continue;
      q.vel.x += nx * j * sgn;
      q.vel.z += nz * j * sgn;
      q.yawV += clamp((-nx * Math.cos(q.yaw) + nz * Math.sin(q.yaw)) * arm * j * sgn * 0.1, -2, 2);
      if (rel > 6 && (a.driver === 'giocatore' || b.driver === 'giocatore')) q.lastBy = true;
      q.crash(rel * 0.8, at);
    }
  }
  /** Allontana una persona dalla sagoma. Ritorna la velocità d'impatto (0 se non tocca). */
  push(p: V3, r: number): number {
    if (this.boxes) return 0;
    const dx = p.x - this.pos.x, dz = p.z - this.pos.z;
    if (dx * dx + dz * dz > 14 || p.y > this.pos.y + this.h) return 0;
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), f = dx * s + dz * c, l = -dx * c + dz * s;
    const a = this.spec.L / 2 + r - Math.abs(f), b = this.spec.W / 2 + r - Math.abs(l);
    if (a <= 0 || b <= 0) return 0;
    const v = this.vel.x * dx + this.vel.z * dz > 0 ? Math.hypot(this.vel.x, this.vel.z) : 0;
    if (b < a) { const k = b * Math.sign(l || 1); p.x -= c * k; p.z += s * k; }
    else { const k = a * Math.sign(f || 1); p.x += s * k; p.z += c * k; }
    return Math.max(0.01, v);
  }
  update(dt: number) {
    const g = this.g;
    this.bumpCd -= dt;
    if (this.dead) {
      this.wreckT += dt;
      if (this.wreckT < 14 && Math.random() < dt * 9) {
        g.fx.smoke.emit(this.pos.x + rand(-0.6, 0.6), this.pos.y + 1, this.pos.z + rand(-0.6, 0.6), 0.5, 2.4, 0.2, 0.07, 0.07, 0.07, 0.5, 0.8, 2.4, 1.2);
        if (this.wreckT < 8) g.fx.hot.emit(this.pos.x + rand(-0.8, 0.8), this.pos.y + 0.6, this.pos.z + rand(-1, 1), 0, 1.5, 0, 2, 0.8, 0.2, 0.8, 0.9, 0.5);
      }
      if (this.wreckT > 25) this.gone = true;
      return;
    }
    if (this.burn >= 0) {
      if (!this.remote) this.burn -= dt;
      if (Math.random() < dt * 30) g.fx.hot.emit(this.pos.x + Math.sin(this.yaw) * 1.5 + rand(-0.4, 0.4), this.pos.y + 1, this.pos.z + Math.cos(this.yaw) * 1.5 + rand(-0.4, 0.4), 0, 2, 0, 2, 0.9, 0.2, 0.9, 0.7, 0.45);
      if (this.burn < 0) { this.explode(); return; }
    } else if (this.hp < this.maxHp * 0.35 && Math.random() < dt * 12) {
      const k = this.hp < this.maxHp * 0.18 ? 0.08 : 0.4;
      g.fx.smoke.emit(this.pos.x + Math.sin(this.yaw) * 1.6, this.pos.y + 1, this.pos.z + Math.cos(this.yaw) * 1.6, 0, 1.4, 0, k, k, k, 0.4, 0.35, 1.3, 1);
    }
    if (this.remote) { this.trail(dt); return; }
    if (this.driver === 'ia') { const [a, b, h] = this.pilot(dt); this.drive(dt, a, b, h); }
    else if (this.driver === 'nessuno') { if (!this.moving) return; this.drive(dt, 0, 0, true); }
    this.sync();
  }
  /** Movimento ricevuto dalla rete, con ruote e assetto calcolati qui. */
  private trail(dt: number) {
    if (this.boxes || !this.net) return;
    const f0 = this.speed;
    this.follow(dt, 11);
    this.yaw += angDiff(this.yaw, this.net.yaw) * (1 - Math.exp(-11 * dt));
    this.speed = this.vel.x * Math.sin(this.yaw) + this.vel.z * Math.cos(this.yaw);
    this.steer = damp(this.steer, this.turn, 8, dt);
    this.spin += (this.speed / this.spec.wr) * dt;
    this.nod = damp(this.nod, clamp((f0 - this.speed) / Math.max(dt, 0.004) / 420, -0.045, 0.06), 6, dt);
    this.roll = damp(this.roll, clamp(-this.steer * this.speed * 0.004, -0.09, 0.09), 6, dt);
    this.sync();
  }
  sync() {
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;
    this.tilt.rotation.set(this.nod, 0, this.roll);
    if (!this.rig) return;
    if (this.cab?.root.visible) { this.cab.wheel.rotation.z = this.steer * 1.9; this.reskin(); }
    for (const w of this.rig.wheels) {
      w.spin.rotation.x = this.spin;
      if (w.front) w.pivot.rotation.y = -this.steer * 0.5;
    }
  }
}
