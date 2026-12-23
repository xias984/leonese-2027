import * as THREE from 'three';
import { Stage, ENVS } from './env';
import { FX } from './fx';
import { Input } from './input';
import { buildArena, buildCity, type GameMap } from './maps';
import { Actor, EnemyHeli, Soldier, Struct, type SoldierKind, type Team } from './actors';
import { Heli, Player } from './player';
import { pickupModel, type StructKind } from './models';
import { UI } from './ui';
import { sfx } from './audio';
import { save } from './weapons';
import { MISSIONS, conquest, openWorld, type Script } from './missions';
import type { Country } from './countries';
import { cached, damp, disposeTree, dist2D, rand, v3, type V3 } from './util';
import { Intro } from './intro';

export type ProjKind = 'razzo' | 'plasma' | 'cannone' | 'veleno';
interface Proj { kind: ProjKind; pos: V3; vel: V3; dmg: number; r: number; team: Team; t: number; byP: boolean; seek: boolean; m: THREE.Object3D; tr: number }
interface Pickup { kind: 'medikit' | 'corazza'; pos: V3; m: THREE.Object3D; t: number }
export interface Hit { point: V3; actor: Actor | null; wall: boolean; d: number }
export type Session = { type: 'mission'; n: number } | { type: 'open' } | { type: 'conquest'; c: Country };

export class Game {
  stage: Stage;
  input: Input;
  fx = new FX();
  ui: UI;
  map!: GameMap;
  player: Player;
  heli: Heli | null = null;
  actors: Actor[] = [];
  private projs: Proj[] = [];
  private picks: Pickup[] = [];
  private timers: { t: number; f: () => void }[] = [];
  private script: Script | null = null;
  mode: 'menu' | 'intro' | 'play' | 'end' = 'menu';
  paused = false;
  session: Session | null = null;
  checkpoint = 0;
  time = 0;
  hurtFx = 0;
  godT = 0;
  kills = 0;
  earned = 0;
  objective: V3 | null = null;
  private flowT = 0;
  private slow = 1;
  private intro: Intro | null = null;
  private last = performance.now();
  private placeT = 0;

  constructor(host: HTMLElement) {
    this.stage = new Stage(host);
    this.input = new Input(this.stage.renderer.domElement);
    this.ui = new UI(this);
    this.player = new Player(this);
    this.stage.scene.add(this.fx.group);
    this.stage.quality(save.d.quality);
    this.input.onUnlock = () => { if (!this.input.touch && this.mode === 'play' && !this.paused) this.ui.pause(); };
    const away = () => { if (this.mode === 'play' && !this.paused) this.ui.pause(); };
    addEventListener('blur', () => { if (!this.input.touch) away(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) away(); });
    this.toMenu();
    const loop = () => {
      requestAnimationFrame(loop);
      const now = performance.now();
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now;
      this.frame(dt);
    };
    requestAnimationFrame(loop);
  }

  // ---------- caricamento ----------
  load(kind: GameMap['kind'], env: string) {
    this.clear();
    if (this.map) {
      this.stage.scene.remove(this.map.group);
      disposeTree(this.map.group);
    }
    this.map = kind === 'citta' ? buildCity() : buildArena();
    this.stage.scene.add(this.map.group);
    this.stage.apply(ENVS[env], this.map);
  }
  private clear() {
    for (const a of this.actors) this.stage.scene.remove(a.root);
    for (const p of this.projs) this.stage.scene.remove(p.m);
    for (const p of this.picks) this.stage.scene.remove(p.m);
    if (this.heli) this.stage.scene.remove(this.heli.m.root);
    this.actors = [];
    this.projs = [];
    this.picks = [];
    this.timers = [];
    this.heli = null;
    this.script = null;
    this.objective = null;
    this.fx.clear();
    this.ui.resetHud();
    this.hurtFx = 0;
    this.slow = 1;
    this.kills = 0;
    this.earned = 0;
    sfx.rotor(0);
    sfx.tension = 0;
  }
  toMenu() {
    this.intro?.dispose();
    this.intro = null;
    this.load('citta', 'tramonto');
    this.player.reset(-29, -14, 0.4);
    this.player.root.visible = false;
    this.mode = 'menu';
    this.paused = false;
    this.session = null;
    this.input.unlock();
    this.ui.menu();
  }
  playIntro() {
    this.load('citta', 'tramonto');
    this.mode = 'intro';
    this.paused = false;
    this.ui.hideAll();
    this.intro = new Intro(this, () => {
      this.intro = null;
      this.start({ type: 'mission', n: 0 });
    });
  }
  start(s: Session, cp = 0) {
    this.session = s;
    this.checkpoint = cp;
    this.intro?.dispose();
    this.intro = null;
    this.ui.hideAll();
    this.ui.loading(true);
    // un frame di respiro per mostrare la schermata di caricamento
    setTimeout(() => {
      const m = s.type === 'mission' ? MISSIONS[s.n] : null;
      const front = s.type === 'conquest' ? s.c : null;
      this.load(m?.map ?? 'citta', m?.env ?? front?.continent ?? 'aperto');
      this.script = m ? m.run(this, cp) : front ? conquest(this, front) : openWorld(this);
      this.mode = 'play';
      this.paused = false;
      this.flowT = 0;
      this.godT = 2.5;
      this.input.clear();
      this.script.next();
      this.player.camera(1);
      this.ui.loading(false);
      this.ui.hud(true);
      const t = m ? [`Missione ${s.type === 'mission' ? s.n + 1 : ''}`, m.title] : s.type === 'conquest' ? ['Conquista mondiale', s.c.name] : ['Mondo aperto', 'Leonese'];
      this.ui.title(t[0], t[1]);
      this.input.lock();
    }, 60);
  }
  restart() {
    if (this.session) this.start(this.session, this.checkpoint);
  }

  // ---------- creazione ----------
  add<T extends Actor>(a: T): T {
    this.actors.push(a);
    this.stage.scene.add(a.root);
    return a;
  }
  soldier(k: SoldierKind, x: number, z: number, alert = true, tag = '') {
    const s = this.add(new Soldier(this, k, x, z, alert));
    s.tag = tag;
    return s;
  }
  /** Gruppo di nemici sparsi attorno a un punto. */
  squad(kinds: SoldierKind[], x: number, z: number, r: number, alert: boolean, tag: string) {
    this.map.nav.flow(this.player.pos.x, this.player.pos.z);
    return kinds.map((k) => { const [a, b] = this.map.nav.near(x, z, 1.5, r); return this.soldier(k, a, b, alert, tag); });
  }
  /** Ondata: i nemici compaiono lontano e fuori dalla vista. */
  wave(kinds: SoldierKind[], tag: string, r0 = 32, r1 = 55, around: V3 = this.player.pos) {
    const n = this.map.nav, eye = this.stage.cam.position;
    n.flow(this.player.pos.x, this.player.pos.z);
    return kinds.map((k) => {
      let q = n.near(around.x, around.z, r0, r1);
      for (let i = 0; i < 14 && this.map.col.los(eye, v3(q[0], 1.4, q[1])); i++) q = n.near(around.x, around.z, r0, r1);
      return this.soldier(k, q[0], q[1], true, tag);
    });
  }
  struct(k: StructKind, x: number, y: number, z: number, yaw = 0, tag = '') {
    const s = this.add(new Struct(this, k, x, y, z, yaw));
    s.tag = tag;
    return s;
  }
  enemyHeli(x: number, y: number, z: number, tag = '') {
    const h = this.add(new EnemyHeli(this, x, y, z));
    h.tag = tag;
    return h;
  }
  allies(n: number) {
    this.map.nav.flow(this.player.pos.x, this.player.pos.z);
    for (let i = 0; i < n; i++) {
      const [x, z] = this.map.nav.near(this.player.pos.x, this.player.pos.z, 2.5, 7);
      this.soldier('alleato', x, z).yaw = this.player.yaw;
    }
  }
  spawnHeli(x: number, y: number, z: number) {
    this.heli = new Heli(this, x, y, z);
    this.stage.scene.add(this.heli.m.root);
    return this.heli;
  }
  pickup(kind: Pickup['kind'], x: number, z: number) {
    const m = pickupModel(kind);
    const pos = v3(x, this.map.ground(x, z) + 0.6, z);
    m.position.copy(pos);
    this.stage.scene.add(m);
    this.picks.push({ kind, pos, m, t: 0 });
  }
  left(tag: string) {
    let n = 0;
    for (const a of this.actors) if (a.tag === tag && !a.dead) n++;
    return n;
  }
  later(t: number, f: () => void) {
    this.timers.push({ t, f });
  }

  // ---------- combattimento ----------
  hitscan(o: V3, d: V3, range: number, team: Team, fat = 1): Hit {
    const wall = this.map.col.ray(o.x, o.y, o.z, d.x, d.y, d.z, range);
    let best = wall, actor: Actor | null = null, isWall = wall < range;
    if (d.y < -1e-4) {
      // terreno, compreso il fondale fuori città
      const gx = o.x - (d.x * o.y) / d.y, gz = o.z - (d.z * o.y) / d.y;
      const gt = (o.y - this.map.ground(gx, gz)) / -d.y;
      if (gt > 0 && gt < best) { best = gt; isWall = true; }
    }
    for (const a of this.actors) {
      if (a.dead || a.gone || a.team === team) continue;
      const t = rayCyl(o, d, a, fat);
      if (t !== null && t < best) { best = t; actor = a; }
    }
    return { point: v3(o.x + d.x * best, o.y + d.y * best, o.z + d.z * best), actor, wall: isWall && !actor, d: best };
  }
  shootProjectile(kind: ProjKind, pos: V3, dir: V3, sp: number, dmg: number, r: number, team: Team, byP = false, seek = false) {
    const m = cached('proj:' + kind, (s) => {
      if (kind === 'razzo') {
        s.cyl('metal', 0x5b5f50, 0.05, 0.05, 0.5, 0, 0, 0, [Math.PI / 2, 0, 0], 8);
        s.cyl('gloss', 0xb33a22, 0.005, 0.05, 0.14, 0, 0, 0.32, [Math.PI / 2, 0, 0], 8);
        s.sph('glow', 0xffa040, 0.09, 0, 0, -0.3, undefined, 8, 3);
      } else {
        const c = { plasma: 0x35e4ff, cannone: 0xff8a30, veleno: 0x9dff3a }[kind];
        s.sph('glow', c, kind === 'cannone' ? 0.2 : 0.12, 0, 0, 0, [1, 1, 2.2], 10, 3);
      }
    }, false);
    m.position.copy(pos);
    m.lookAt(pos.x + dir.x, pos.y + dir.y, pos.z + dir.z);
    this.stage.scene.add(m);
    this.projs.push({ kind, pos: pos.clone(), vel: dir.clone().multiplyScalar(sp), dmg, r, team, t: 0, byP, seek, m, tr: 0 });
  }
  explode(p: V3, r: number, dmg: number, team: Team, byP: boolean, color = 0xff8a30) {
    this.fx.explosion(p, r, color);
    sfx.boom(p.distanceTo(this.stage.cam.position));
    const c = v3();
    const list: Actor[] = team === 'a' ? this.actors : [this.player, ...this.actors];
    for (const a of [...list]) {
      if (a.team === team || a.dead) continue;
      a.center(c);
      const d = Math.max(0, Math.min(c.distanceTo(p), Math.hypot(a.pos.x - p.x, a.pos.z - p.z) + Math.max(0, Math.abs(c.y - p.y) - a.h / 2)) - a.r);
      if (d > r) continue;
      a.hurt(dmg * (1 - (d / r) * 0.65), p, byP);
      a.knock(v3(a.pos.x - p.x, 0, a.pos.z - p.z).normalize(), 7);
    }
  }
  sonicWave(o: V3, dir: V3, dmg: number, range: number) {
    for (let i = 0; i < 4; i++) this.later(i * 0.05, () => this.fx.ring(o, 3 + i * 1.6, 0xffa02e, 0.75, dir));
    for (let i = 0; i < 26; i++) this.fx.dust(v3(o.x + dir.x * rand(1, 12) + rand(-2, 2), 0.2, o.z + dir.z * rand(1, 12) + rand(-2, 2)), 1);
    this.fx.light(o, 0xffa02e, 90);
    const c = v3();
    for (const a of [...this.actors]) {
      if (a.dead || a.team === 'a') continue;
      a.center(c).sub(o);
      const d = c.length();
      if (d > range + a.r) continue;
      if (c.normalize().dot(dir) < 0.72 && d > 2.5) continue;
      const e = a.center(v3());
      if (!this.map.col.los(o, e)) continue;
      a.hurt(dmg * (1 - (d / range) * 0.45), o, true);
      a.knock(v3(dir.x, 0, dir.z).normalize(), 17);
    }
    // l'onda respinge anche i proiettili nemici
    for (const p of this.projs) if (p.team === 'e' && p.pos.distanceTo(o) < range * 0.7) { p.vel.multiplyScalar(-1); p.team = 'a'; p.byP = true; }
  }
  killed(a: Actor, byP: boolean) {
    if (a.team !== 'e') return;
    this.kills++;
    const n = Math.round(a.bounty * (byP ? 1 : 0.5));
    if (n) this.reward(n, a.name + (byP ? '' : ' (banda)'));
    if (byP) sfx.kill();
    if (a instanceof Soldier && !a.boss) {
      const k = Math.random();
      if (k < 0.2 && this.player.hp < 80) this.pickup('medikit', a.pos.x, a.pos.z);
      else if (k < 0.32) this.pickup('corazza', a.pos.x, a.pos.z);
    }
    if (a.boss) { this.slow = 0.25; this.later(0.5, () => (this.slow = 1)); }
  }
  reward(n: number, why: string) {
    save.earn(n);
    this.earned += n;
    this.ui.money(n, why);
  }
  playerDied() {
    this.mode = 'end';
    this.slow = 0.35;
    sfx.fail();
    sfx.rotor(0);
    this.script = null;
    setTimeout(() => {
      if (this.mode !== 'end') return;
      this.input.unlock();
      this.ui.defeat();
    }, 2200);
  }
  /** Missione o conquista riuscita. */
  victory(money: number) {
    if (this.mode !== 'play') return;
    const s = this.session!;
    this.reward(money, s.type === 'conquest' ? 'Paese conquistato' : 'Missione completata');
    if (s.type === 'mission') {
      if (!save.d.done.includes(s.n)) save.d.done.push(s.n);
      if (s.n === 4) save.d.open = true;
      save.write();
    } else if (s.type === 'conquest') save.conquer(s.c.id);
    this.mode = 'end';
    this.script = null;
    sfx.fanfare();
    sfx.rotor(0);
    setTimeout(() => {
      if (this.mode !== 'end') return;
      this.input.unlock();
      this.ui.victory();
    }, 1600);
  }

  // ---------- ciclo ----------
  setPaused(b: boolean) {
    this.paused = b;
    this.input.clear();
    if (b) { sfx.rotor(0); this.input.unlock(); }
    else if (this.mode === 'play') this.input.lock();
  }
  frame(dt: number) {
    const cam = this.stage.cam;
    if (this.mode === 'play' && !this.paused && this.input.click(0) && !this.input.locked) this.input.lock();
    if (!this.paused) {
      if (this.mode === 'menu') {
        this.time += dt;
        const a = this.time * 0.035 + 0.9;
        cam.position.set(PZ.x + Math.cos(a) * 62, 31 + Math.sin(this.time * 0.1) * 3, PZ.z + Math.sin(a) * 62);
        cam.fov = this.stage.fit(48);
        cam.updateProjectionMatrix();
        cam.lookAt(PZ.x, 9, PZ.z);
        this.stage.update(dt, PZ, this.map);
      } else if (this.mode === 'intro') {
        this.time += dt;
        this.intro?.update(dt);
        this.fx.update(dt, cam);
      } else this.sim(dt * this.slow);
    }
    this.ui.frame(dt);
    this.stage.adapt(dt);
    this.stage.render();
    this.input.end();
  }
  private sim(dt: number) {
    this.time += dt;
    this.godT -= dt;
    const pl = this.player;
    if (this.mode === 'play') this.script?.next();
    for (const t of [...this.timers]) if ((t.t -= dt) <= 0) { this.timers.splice(this.timers.indexOf(t), 1); t.f(); }
    if ((this.flowT -= dt) <= 0) {
      this.flowT = 0.35;
      this.map.nav.flow(pl.pos.x, pl.pos.z);
    }
    if (this.mode === 'play' || pl.dead) pl.update(dt);
    if (this.heli && pl.vehicle !== this.heli) this.heli.update(dt, false);
    for (const a of this.actors) a.update(dt);
    for (let i = this.actors.length - 1; i >= 0; i--) if (this.actors[i].gone) { this.stage.scene.remove(this.actors[i].root); this.actors.splice(i, 1); }
    this.projectiles(dt);
    this.pickups(dt);
    pl.camera(dt);
    this.stage.update(dt, pl.vehicle ? v3(pl.pos.x + Math.sin(pl.yaw) * 14, 0, pl.pos.z + Math.cos(pl.yaw) * 14) : pl.pos, this.map);
    this.fx.update(dt, this.stage.cam);
    this.hurtFx = damp(this.hurtFx, pl.hp < 30 && !pl.vehicle ? 0.35 : 0, 2.4, dt);
    const u = this.stage.grade.uniforms;
    u.hurt.value = this.hurtFx;
    u.sepia.value = 0;
    const hot = this.actors.some((a) => a.team === 'e' && !a.dead && dist2D(a.pos, pl.pos) < 60 && (!(a instanceof Soldier) || a.alert));
    sfx.tension = damp(sfx.tension, hot ? 1 : 0, 0.8, dt);
    if (this.mode === 'play') {
      sfx.music(true);
      if (pl.vehicle) sfx.rotor(pl.vehicle.power * 0.9);
      if ((this.placeT -= dt) < 0) { this.placeT = 0.5; this.ui.place(this.map.place(pl.pos.x, pl.pos.z)); }
    }
  }
  private projectiles(dt: number) {
    const list = this.projs;
    const c = v3();
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      p.t += dt;
      if (p.seek && p.t > 0.12) {
        let b: Actor | null = null, bd = 26;
        for (const a of this.actors) {
          if (a.dead || a.team === p.team) continue;
          a.center(c);
          const d = c.distanceTo(p.pos);
          if (d < bd && c.sub(p.pos).normalize().dot(_n.copy(p.vel).normalize()) > 0.6) { bd = d; b = a; }
        }
        if (b) {
          const s = p.vel.length();
          p.vel.lerp(b.center(c).sub(p.pos).normalize().multiplyScalar(s), 1 - Math.exp(-5 * dt)).setLength(s);
        }
      }
      const s = p.vel.length(), step = s * dt, d = _n.copy(p.vel).divideScalar(s).clone();
      let boom = p.t > 6, at = p.pos;
      const h = this.hitscan(p.pos, d, step + 0.1, p.team, 1.1);
      let struck: Actor | null = h.actor;
      if (h.actor || h.wall) { boom = true; at = h.point; }
      if (p.team === 'e' && !this.player.dead) {
        const t = rayCyl(p.pos, d, this.player, 1.1);
        if (t !== null && t <= step + 0.15 && t < h.d + 0.01) { boom = true; struck = this.player; at = p.pos.clone().addScaledVector(d, t); }
      }
      if (!boom) {
        p.pos.addScaledVector(p.vel, dt);
        if (p.pos.y < -3) boom = true;
        p.m.position.copy(p.pos);
        p.m.lookAt(p.pos.x + d.x, p.pos.y + d.y, p.pos.z + d.z);
        if ((p.tr -= dt) <= 0) {
          p.tr = 0.018;
          if (p.kind === 'razzo') this.fx.trail(v3().copy(p.pos).addScaledVector(d, -0.4));
          else this.fx.trail(p.pos, { plasma: 0x35e4ff, cannone: 0xff8a30, veleno: 0x9dff3a }[p.kind], false);
        }
      } else {
        this.stage.scene.remove(p.m);
        list.splice(i, 1);
        if (p.r > 0) this.explode(at.clone().addScaledVector(d, -0.15), p.r, p.dmg, p.team, p.byP, p.kind === 'plasma' ? 0x35c4ff : 0xff8a30);
        else { struck?.hurt(p.dmg, p.pos); this.fx.sparks(at, 10, 0x9dff3a, 3); }
      }
    }
  }
  private pickups(dt: number) {
    const pl = this.player;
    for (let i = this.picks.length - 1; i >= 0; i--) {
      const p = this.picks[i];
      p.t += dt;
      p.m.rotation.y += dt * 1.8;
      p.m.position.y = p.pos.y + Math.sin(p.t * 2.4) * 0.08;
      if (pl.vehicle || pl.dead || dist2D(p.pos, pl.pos) > 1.4 || Math.abs(pl.pos.y - p.pos.y) > 2) { if (p.t < 45) continue; }
      else {
        if (p.kind === 'medikit') { if (pl.hp >= pl.maxHp) continue; pl.hp = Math.min(pl.maxHp, pl.hp + 50); }
        else { if (pl.armor >= 100) continue; pl.armor = Math.min(100, pl.armor + 40); }
        this.ui.toast(p.kind === 'medikit' ? 'Medikit: +50 salute' : 'Corazza: +40');
        sfx.pickup();
      }
      this.stage.scene.remove(p.m);
      this.picks.splice(i, 1);
    }
  }
  openGate(boom: boolean) {
    const g = this.map.gate;
    if (!g) return;
    this.map.group.remove(g.mesh);
    this.map.col.remove(g.box);
    this.map.rebake();
    if (boom) {
      const p = g.mesh.position;
      this.explode(v3(p.x, 2, p.z), 8, 60, 'a', false);
      this.explode(v3(p.x, 1, p.z + 2.5), 6, 40, 'a', false);
    }
    this.map.gate = undefined;
  }
}
const PZ = v3(-29, 0, -29);
const _n = v3();

function rayCyl(o: V3, d: V3, a: Actor, fat: number): number | null {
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
