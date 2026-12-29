import * as THREE from 'three';
import { Stage, ENVS } from './env';
import { FX } from './fx';
import { Input } from './input';
import { buildArena, buildCity, setSignals, type GameMap } from './maps';
import { Actor, EnemyHeli, Goon, Struct, rayCyl, type GoonKind, type Team } from './actors';
import { Car } from './car';
import { Civil } from './civil';
import { paintFor, type CarKind } from './carmodels';
import { Scene, type Cut, type SceneSpec } from './scene';
import { LANE, RC } from './roads';
import { Heli, Player } from './player';
import { pickupModel, type StructKind } from './models';
import { UI } from './ui';
import { sfx } from './audio';
import { save } from './weapons';
import { MISSIONS, conquest, openWorld, type Script, RIVALS } from './missions';
import type { Place } from './activities';
import { CAST, type Who } from './scene';
import { Human, type Motion } from './human';
import { propModel, type PropKind } from './models';
import { textTexture } from './textures';
import type { Country } from './countries';
import { cached, damp, disposeTree, dist2D, rand, v3, type V3 } from './util';
import { Intro } from './intro';
import { Explorer } from './explore';
import { Interior, SHOPS } from './shops';
import { rules, thin } from './rules';
import type { Door, Ladder } from './sites';
import type { Use } from './player';
import { Coop } from './coop';
import { coopGuest } from './activities';
import { bark } from './barks';

export type ProjKind = 'razzo' | 'plasma' | 'cannone' | 'veleno';
interface Proj { kind: ProjKind; pos: V3; vel: V3; dmg: number; r: number; team: Team; t: number; byP: boolean; seek: boolean; ghost: boolean; m: THREE.Object3D; tr: number }
interface Pickup { id: number; kind: 'medikit' | 'corazza'; pos: V3; m: THREE.Object3D; t: number }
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
  private pickN = 0;
  /** Partita in due: assente quando si gioca da soli. */
  coop: Coop | null = null;
  private turn = false;
  private timers: { t: number; f: () => void }[] = [];
  private script: Script | null = null;
  /** Tutti i veicoli, estratti dagli attori a ogni fotogramma. */
  cars: Car[] = [];
  scene: Cut | null = null;
  /** Auto in circolazione e passanti desiderati attorno a Leonardo. */
  traffic = 0;
  crowd = 0;
  /** Corrente elettrica in città: semafori accesi. */
  power = true;
  /** Punti di interesse mostrati su radar e mappa. */
  places: Place[] = [];
  private props: THREE.Object3D[] = [];
  private npcs: { h: Human; m: Motion }[] = [];
  /** Compiti paralleli allo script: girano a ogni fotogramma finché non restituiscono true. */
  private tasks: (() => boolean)[] = [];
  /** Attività in corso nel mondo aperto e richiesta di abbandono dal menu di pausa. */
  busy = false;
  quit = false;
  /** Si sta riprovando: le scenette iniziali non si ripetono. */
  retry = false;
  /** Cose da scoprire; assente nelle conquiste e nell'arena. */
  explore: Explorer | null = null;
  /** Negozio in cui si trova Leonardo: fuori il tempo si ferma. */
  inside: Interior | null = null;
  private out: { map: GameMap; env: string; pos: V3; yaw: number; hid: THREE.Object3D[] } | null = null;
  private env = 'tramonto';
  /** Destinazione scelta dal telefono o dalla mappa. */
  waypoint: V3 | null = null;
  /** Nemici attivi nei paraggi; attività pacifica in corso (armi riposte). */
  combat = false;
  calm = false;
  revives = 0;
  private cp = 0;
  pano: { t: number; l: Ladder; done: () => void } | null = null;
  private busyFade = false;
  /** Cambia a ogni caricamento: annulla gli eventi differiti della partita precedente. */
  private epoch = 0;
  private city: { map: GameMap; fine: boolean; boxes: GameMap['col']['boxes']; gate: GameMap['gate']; place: GameMap['place'] } | null = null;
  private lifeT = 0;
  private tipCar = false;
  mode: 'menu' | 'intro' | 'play' | 'end' = 'menu';
  paused = false;
  session: Session | null = null;
  get checkpoint() { return this.cp; }
  set checkpoint(n: number) {
    const up = this.mode === 'play' && n > this.cp;
    this.cp = n;
    this.revives = rules().revive;
    if (!up) return;
    this.ui.toast('Checkpoint: progressi salvati', 2);
    if (this.session?.type === 'mission') { save.d.resume = { n: this.session.n, cp: n }; save.write(); }
  }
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
    this.input.onUnlock = () => { if (this.scene) this.input.tap('Escape'); else if (!this.input.touch && this.mode === 'play' && !this.paused) this.ui.pause(); };
    const away = () => { if (!this.scene && this.mode === 'play' && !this.paused) this.ui.pause(); };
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
      if (this.map !== this.city?.map) disposeTree(this.map.group);
    }
    this.map = kind === 'citta' ? this.theCity() : buildArena();
    this.map.group.visible = true;
    this.env = env;
    this.stage.scene.add(this.map.group);
    this.stage.apply(ENVS[env], this.map);
    this.power = env !== 'blackout';
    // le auto in sosta hanno lo stesso numero su tutti i telefoni: la città è identica
    this.map.parks.forEach((p, i) => { this.add(new Car(this, p.kind, p.x, p.z, p.yaw, p.color).park()).nid = i + 1; });
    this.cars = this.actors.slice() as Car[];
    setSignals(this.map, 0, this.power);
  }
  /** La città si costruisce una volta sola: poi si riporta allo stato iniziale. */
  private theCity() {
    const fine = save.d.quality !== 'bassa';
    if (this.city && this.city.fine !== fine) { disposeTree(this.city.map.group); this.city = null; }
    if (!this.city) {
      const map = buildCity();
      this.city = { map, fine, boxes: map.col.boxes.slice(), gate: map.gate, place: map.place };
    } else {
      const { map, boxes, gate, place } = this.city;
      map.col.boxes = boxes.slice();
      map.gate = gate;
      map.place = place;
      map.props?.reset();
      if (gate) map.group.add(gate.mesh);
      map.rebake();
    }
    return this.city.map;
  }
  /** Cambia luce e meteo senza ricaricare la città. */
  mood(env: string) {
    this.env = env;
    this.stage.apply(ENVS[env], this.map);
    this.power = env !== 'blackout';
  }
  private clear() {
    this.epoch++;
    this.busyFade = false;
    this.ui.fade(false);
    this.pano = null;
    this.ui.pano('');
    if (this.inside) this.goOut();
    this.explore?.dispose();
    this.explore = null;
    this.waypoint = null;
    this.combat = this.calm = false;
    for (const a of this.actors) { if (a instanceof Car) a.dents?.drop(); this.trash(a.root); }
    for (const p of this.projs) this.stage.scene.remove(p.m);
    for (const p of this.picks) this.stage.scene.remove(p.m);
    if (this.heli) this.trash(this.heli.m.root);
    this.scene?.end();
    this.scene = null;
    this.actors = [];
    this.cars = [];
    this.places = [];
    for (const p of this.props) this.trash(p);
    this.props = [];
    this.npcs = [];
    this.tasks = [];
    this.busy = this.quit = false;
    this.traffic = this.crowd = 0;
    sfx.engine(false);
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
  /** Toglie un oggetto dalla scena e libera ciò che possiede (le parti condivise restano). */
  private trash(o: THREE.Object3D) {
    this.stage.scene.remove(o);
    disposeTree(o);
  }
  // ---------- co-op ----------
  /** Distanza dal giocatore più vicino: decide che cosa può sparire. */
  far(p: { x: number; z: number }) {
    const d = dist2D(p, this.outside), b = this.coop?.active ? this.coop.buddy : null;
    return b && !b.away ? Math.min(d, dist2D(p, b.pos)) : d;
  }
  /** Attorno a chi far nascere traffico e nemici: in due ci si alterna. */
  anchor(): V3 {
    const b = this.coop?.active ? this.coop.buddy : null;
    this.turn = !this.turn;
    return b && this.turn && !b.away ? b.pos : this.player.pos;
  }
  /** La mappa della città anche da dentro un negozio. */
  get city0() { return this.out?.map ?? this.map; }
  get pickList() { return this.picks; }
  /** Oggetto comparso mentre si è in un negozio: si mostrerà all'uscita. */
  stow(o: THREE.Object3D) { this.out?.hid.push(o); }
  openCoop(host: boolean, code: string, me: string) {
    this.coop?.close();
    this.coop = new Coop(this, host, code, me);
  }
  /** Fine del co-op: chi ospita resta nella sua città, chi era entrato torna al menu. */
  endCoop(why = '') {
    const c = this.coop;
    if (!c) return;
    const inside = c.guest && this.session?.type === 'open' && this.mode !== 'menu';
    this.coop = null;
    c.close();
    if (inside) this.toMenu();
    this.ui.coopEnd(why);
  }
  toMenu() {
    if (this.coop) { const c = this.coop; this.coop = null; c.close(); }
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
  start(s: Session, cp = 0, retry = false) {
    if (this.coop && s.type !== 'open') { const c = this.coop; this.coop = null; c.close(); }
    const id = ++this.epoch;
    this.mode = 'menu';
    this.retry = retry;
    this.session = s;
    this.checkpoint = cp;
    this.intro?.dispose();
    this.intro = null;
    this.ui.hideAll();
    this.ui.loading(true);
    // un frame di respiro per mostrare la schermata di caricamento
    setTimeout(() => {
      if (id !== this.epoch) return;
      const m = s.type === 'mission' ? MISSIONS[s.n] : null;
      const front = s.type === 'conquest' ? s.c : null;
      this.load(m?.map ?? 'citta', m?.env ?? front?.continent ?? 'aperto');
      this.revives = rules().revive;
      if (this.map.kind === 'citta' && !front) this.explore = new Explorer(this);
      this.script = m ? m.run(this, cp) : front ? conquest(this, front, cp) : this.coop?.guest ? coopGuest(this) : openWorld(this);
      this.mode = 'play';
      this.paused = false;
      this.flowT = 0;
      this.godT = 2.5;
      this.input.clear();
      this.script.next();
      this.coop?.onWorld();
      if (!this.scene) this.player.camera(1);
      this.ui.loading(false);
      this.ui.hud(true);
      if (this.scene) this.ui.talking(true);
      const t = m ? [`Missione ${s.type === 'mission' ? s.n + 1 : ''}`, m.title] : s.type === 'conquest' ? ['Conquista mondiale', s.c.name] : ['Mondo aperto', 'Leonese'];
      this.ui.title(t[0], t[1]);
      this.input.lock();
    }, 60);
  }
  restart() {
    if (this.session) this.start(this.session, this.checkpoint, true);
  }

  // ---------- creazione ----------
  add<T extends Actor>(a: T): T {
    if (a.team === 'e') a.hp = a.maxHp = Math.round(a.maxHp * rules().foeHp);
    // all'estero si affrontano le gang del continente, non gli Zero9
    if (this.session?.type === 'conquest') a.name = a.name.replace('Zero9', RIVALS[this.session.c.continent]);
    this.actors.push(a);
    this.stage.scene.add(a.root);
    return a;
  }
  goon(k: GoonKind, x: number, z: number, alert = true, tag = '') {
    const s = this.add(new Goon(this, k, x, z, alert));
    s.tag = tag;
    return s;
  }
  /** Gruppo di nemici sparsi attorno a un punto. */
  squad(kinds: GoonKind[], x: number, z: number, r: number, alert: boolean, tag: string) {
    this.map.nav.flow(this.player.pos.x, this.player.pos.z);
    return thin(kinds).map((k) => { const [a, b] = this.map.nav.near(x, z, 1.5, r); return this.goon(k, a, b, alert, tag); });
  }
  /** Ondata: i nemici compaiono lontano e fuori dalla vista. */
  wave(kinds: GoonKind[], tag: string, r0 = 32, r1 = 55, around: V3 = this.player.pos) {
    const n = this.map.nav, eye = this.stage.cam.position;
    n.flow(this.player.pos.x, this.player.pos.z);
    return thin(kinds).map((k) => {
      let q = n.near(around.x, around.z, r0, r1);
      for (let i = 0; i < 14 && this.map.col.los(eye, v3(q[0], 1.4, q[1])); i++) q = n.near(around.x, around.z, r0, r1);
      return this.goon(k, q[0], q[1], true, tag);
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
      this.goon('socio', x, z).yaw = this.player.yaw;
    }
  }
  spawnHeli(x: number, y: number, z: number, quiet = false) {
    if (this.heli) { if (this.player.vehicle === this.heli) return this.heli; this.trash(this.heli.m.root); }
    this.heli = new Heli(this, x, y, z);
    if (!quiet) this.coop?.heli(x, y, z);
    if (this.inside) { this.heli.m.root.visible = false; this.stow(this.heli.m.root); }
    this.stage.scene.add(this.heli.m.root);
    return this.heli;
  }
  pickup(kind: Pickup['kind'], x: number, z: number, id = 0) {
    const m = pickupModel(kind);
    const pos = v3(x, this.city0.ground(x, z) + 0.6, z);
    if (id) { if (this.picks.some((p) => p.id === id)) return; }
    else if (!this.coop?.guest) this.coop?.pickup((id = ++this.pickN), kind, pos);
    m.position.copy(pos);
    this.stage.scene.add(m);
    this.picks.push({ id, kind, pos, m, t: 0 });
    if (this.inside) { m.visible = false; this.stow(m); }
  }
  dropPickup(id: number) {
    const i = id ? this.picks.findIndex((p) => p.id === id) : -1;
    if (i >= 0) { this.stage.scene.remove(this.picks[i].m); this.picks.splice(i, 1); }
  }
  left(tag: string) {
    let n = 0;
    for (const a of this.actors) if (a.tag === tag && a.team === 'e' && !a.dead) n++;
    return n;
  }
  /** Auto creata da una missione: non sparisce con il traffico. */
  car(kind: CarKind, x: number, z: number, yaw: number, color = paintFor(kind, Math.random()), tag = '') {
    // libera il posto
    for (const c of this.actors) if (c instanceof Car && c !== this.player.car && Math.hypot(c.pos.x - x, c.pos.z - z) < 5.5) { c.release(); c.gone = true; this.trash(c.root); this.actors.splice(this.actors.indexOf(c), 1); }
    const c = this.add(new Car(this, kind, x, z, yaw, color));
    c.wake();
    c.keep = true;
    c.tag = tag;
    return c;
  }
  /** Oggetto di scena senza collisioni: casse, fusibili, borse. */
  prop(k: PropKind, x: number, z: number, y = 0.5) {
    const m = propModel(k);
    m.position.set(x, this.map.ground(x, z) + y, z);
    this.stage.scene.add(m);
    this.props.push(m);
    this.coop?.addProp(m, k);
    return m;
  }
  unprop(m: THREE.Object3D) {
    this.coop?.dropProp(m);
    this.trash(m);
    this.props = this.props.filter((p) => p !== m);
  }
  /** Personaggio fermo della storia. */
  npc(w: Who, x: number, z: number, yaw: number, m: Motion = {}) {
    const h = new Human(CAST[w].fit);
    h.root.position.set(x, this.map.ground(x, z), z);
    h.root.rotation.y = yaw;
    this.stage.scene.add(h.root);
    this.props.push(h.root);
    this.npcs.push({ h, m });
    return h.root;
  }
  /** Segnala a terra un luogo di attività: anello luminoso e simbolo sospeso. */
  mark(p: Place) {
    const m = new THREE.Group(), c = new THREE.Color(p.color);
    const ring = new THREE.Mesh(RING, new THREE.MeshBasicMaterial({ color: c.clone().multiplyScalar(1.6), transparent: true, opacity: 0.85 }));
    const wall = new THREE.Mesh(WALL, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: textTexture([p.icon], '#0d0e0f', p.color, 128, 128), fog: false }));
    s.position.y = 3.1;
    s.scale.setScalar(0.95);
    m.add(ring, wall, s);
    m.position.set(p.pos.x, this.map.ground(p.pos.x, p.pos.z) + 0.06, p.pos.z);
    this.stage.scene.add(m);
    this.props.push(m);
    return m;
  }
  task(f: () => boolean) { this.tasks.push(f); }
  play(s: SceneSpec) {
    this.scene = new Scene(this, s);
  }
  /** Avvia una scena filmata al posto delle solite scenette. */
  film(c: Cut) {
    this.scene = c;
  }
  /** Sgombera il set di un film: spariscono attori, oggetti e, se serve, tutta la città. Restituisce ciò che ha nascosto. */
  strike(all: boolean) {
    const hid = [...(all ? [this.map.group] : []), this.player.root, ...this.actors.map((a) => a.root), ...this.props, ...this.picks.map((p) => p.m), ...(this.heli ? [this.heli.m.root] : [])].filter((o) => o.visible);
    for (const o of hid) o.visible = false;
    if (all) this.explore?.show(false);
    return hid;
  }
  /** Messaggio sul telefono di Leonardo. */
  sms(who: string, text: string) {
    save.d.msgs.unshift({ who, text, new: true });
    save.d.msgs.length = Math.min(40, save.d.msgs.length);
    save.write();
    sfx.ping();
    this.ui.notice(who, text);
  }
  /** Dissolvenza a nero, con il cambio di scena nel mezzo. */
  private blink(f: () => void) {
    if (this.busyFade) return;
    const id = this.epoch;
    this.busyFade = true;
    this.ui.fade(true);
    this.input.clear();
    setTimeout(() => {
      if (id !== this.epoch) return;
      f();
      this.busyFade = false;
      this.ui.fade(false);
    }, 280);
  }
  get cityMini() { return (this.out?.map ?? this.map).mini; }
  /** Porte dei negozi, anche mentre si è dentro uno di essi. */
  get cityDoors() { return (this.out?.map ?? this.map).doors; }
  dropHeli() {
    if (this.heli) this.trash(this.heli.m.root);
    this.heli = null;
  }
  /** Posizione in città, anche quando Leonardo è dentro un negozio. */
  get outside() { return this.out?.pos ?? this.player.pos; }
  /** Azione legata al luogo: porte, scale, cannocchiali, banchi. */
  spot(): Use | null {
    const p = this.player.pos, m = this.map;
    if (this.inside) return this.inside.spot(this);
    if (!this.explore) return null;
    for (const d of m.doors) if (dist2D(d.p, p) < 1.9 && Math.abs(d.p.y - p.y) < 1.5) return { label: `Entra: ${SHOPS[d.id].name}`, run: () => this.enter(d) };
    for (const l of m.ladders) {
      if (dist2D(l.base, p) < 1.5 && Math.abs(l.base.y - p.y) < 1.5) return { label: 'Sali sul tetto', run: () => this.player.climbLadder(l, true) };
      if (Math.abs(l.top - p.y) > 1.5) continue;
      if (dist2D(l.scope, p) < 1.6) return { label: 'Guarda il panorama', run: () => this.explore!.view(l) };
      if (dist2D(l.roof, p) < 1.6) return { label: 'Scendi dalla scala', run: () => this.player.climbLadder(l, false) };
    }
    return null;
  }
  enter(d: Door) {
    if (this.combat) { this.ui.toast('Prima semina chi ti insegue: Leonardo non porta casini nei negozi', 2.5); sfx.deny(); return; }
    this.blink(() => {
      const pl = this.player, hid = [this.map.group, ...this.actors.map((a) => a.root), ...this.props, ...this.picks.map((p) => p.m), ...(this.heli ? [this.heli.m.root] : [])].filter((o) => o.visible);
      for (const o of hid) o.visible = false;
      this.explore?.show(false);
      this.fx.clear();
      this.out = { map: this.map, env: this.env, pos: d.p.clone().addScaledVector(d.out, 0.5), yaw: d.yaw, hid };
      const n = new Interior(SHOPS[d.id]);
      this.inside = n;
      this.map = n.map;
      this.stage.scene.add(n.map.group);
      this.stage.apply(ENVS.interno, n.map);
      pl.pos.copy(n.start);
      pl.vel.set(0, 0, 0);
      pl.face180(Math.PI);
      pl.camera(1);
      this.stage.update(0, pl.pos, n.map);
      sfx.door();
      this.ui.title(n.shop.name, n.shop.keeper);
      this.ui.say(n.shop.keeper, n.shop.hello, 4);
    });
  }
  leave() {
    this.blink(() => {
      const o = this.out!, s = this.inside!.shop;
      this.goOut();
      this.player.pos.copy(o.pos);
      this.player.face180(o.yaw);
      this.player.camera(1);
      this.stage.update(0, o.pos, this.map);
      sfx.door();
      this.ui.say(s.keeper, s.bye, 2.5);
    });
  }
  private goOut() {
    const o = this.out!, n = this.inside!;
    this.stage.scene.remove(n.map.group);
    n.dispose();
    this.inside = this.out = null;
    this.map = o.map;
    for (const h of o.hid) h.visible = true;
    this.explore?.show(true);
    this.stage.apply(ENVS[o.env], o.map);
    this.godT = Math.max(this.godT, 1.5);
  }
  /** Giro panoramico dal cannocchiale di un tetto. */
  panorama(l: Ladder, done: () => void) {
    this.blink(() => { this.pano = { t: 0, l, done }; this.player.root.visible = false; this.ui.pano(l.name); });
  }
  private panning(dt: number) {
    const q = this.pano!, cam = this.stage.cam, a = q.l.yaw - 1.9 + q.t * 0.42, e = q.l.scope;
    q.t += dt;
    cam.position.set(e.x, e.y + 5.5, e.z);
    cam.lookAt(e.x + Math.sin(a) * 40, e.y - 6 + Math.sin(q.t * 0.4) * 3, e.z + Math.cos(a) * 40);
    cam.fov = this.stage.fit(50);
    cam.updateProjectionMatrix();
    this.stage.update(dt, v3(e.x + Math.sin(a) * 30, 0, e.z + Math.cos(a) * 30), this.map);
    const i = this.input;
    if (!this.busyFade && (q.t > 11 || (q.t > 0.8 && (i.click(0) || i.hit('Space') || i.hit('Escape') || i.hit('KeyE') || i.hit('KeyG'))))) {
      this.blink(() => { this.pano = null; this.player.root.visible = true; this.player.camera(1); this.ui.pano(''); q.done(); });
    }
  }
  /** La banda sale (fino a 3 soci) o scende con Leonardo. */
  ride(c: Car, on: boolean) {
    if (this.coop?.guest) return;
    let n = 0;
    for (const a of this.actors) {
      if (!(a instanceof Goon) || a.team !== 'a' || a.dead || a.post) continue;
      if (on) {
        if (n >= 3 || dist2D(a.pos, c.pos) > 16) continue;
        n++;
        a.riding = c;
        a.hidden = true;
        a.root.visible = false;
      } else if (a.riding === c) {
        a.riding = null;
        a.hidden = false;
        a.root.visible = true;
        const k = [[1.7, 0.8], [1.7, -1.4], [-1.8, -1.6]][n++ % 3], s = Math.sin(c.yaw), q = Math.cos(c.yaw);
        a.pos.set(c.pos.x - q * k[0] + s * k[1], c.pos.y, c.pos.z + s * k[0] + q * k[1]);
        this.map.col.resolve(a.pos, a.r, 1.7);
      }
    }
  }
  carTip() {
    if (this.tipCar) return;
    this.tipCar = true;
    this.ui.toast(this.input.touch ? 'Joystick: sterzo · Acceleratore e Freno a destra (da fermo il Freno fa retromarcia) · Derapa: freno a mano · Visuale: cruscotto' : 'W gas · S freno e retromarcia · A D sterzo · Spazio freno a mano · V visuale dal cruscotto · Click spara · H clacson · E scendi', 7);
  }
  /** Spaventa i passanti vicini. */
  scare(p: V3, r: number) {
    for (const a of this.actors) if (a instanceof Civil && dist2D(a.pos, p) < r) a.scare();
  }
  /** Mantiene vive le strade: traffico e passanti compaiono fuori vista e spariscono lontano. */
  private life() {
    if (this.coop?.guest) return;
    const p = this.anchor(), cam = this.stage.cam, look = cam.getWorldDirection(v3()), lite = save.d.quality === 'bassa' || this.stage.auto >= 3;
    const seen = (x: number, z: number) => (x - cam.position.x) * look.x + (z - cam.position.z) * look.z > 0 && this.map.col.los(cam.position, v3(x, 1.4, z));
    const two = this.coop?.active && dist2D(this.coop.buddy!.pos, this.player.pos) > 80 ? 1.6 : 1;
    const nT = two * (lite ? Math.ceil(this.traffic * 0.65) : this.traffic), nC = two * (lite ? Math.ceil(this.crowd * 0.5) : this.crowd);
    let t = 0, c = 0;
    for (const a of this.actors) {
      if (a instanceof Civil) c++;
      else if (a instanceof Car && !a.boxes && !a.keep && a.team === 'n') {
        const far = this.far(a.pos);
        if (far > 118 || (far > 60 && a.driver === 'nessuno' && !seen(a.pos.x, a.pos.z))) a.gone = true;
        else if (a.driver === 'ia' && !a.dead) t++;
      }
    }
    if (t < nT) {
      for (let i = 0; i < 8; i++) {
        const c0 = RC[Math.floor(rand(5))], k = Math.floor(rand(4)), v = rand(RC[k] + 14, RC[k + 1] - 14), vert = Math.random() > 0.5, dir = Math.random() > 0.5 ? 1 : -1;
        const x = vert ? c0 - dir * LANE : v, z = vert ? v : c0 + dir * LANE, d = Math.hypot(x - p.x, z - p.z);
        if (d < 34 || d > 105 || this.far({ x, z }) < 34 || (d < 75 && seen(x, z))) continue;
        if (this.actors.some((a) => a instanceof Car && Math.hypot(a.pos.x - x, a.pos.z - z) < 9)) continue;
        const kd: CarKind = (['berlina', 'berlina', 'taxi', 'suv', 'furgone', 'sportiva'] as const)[Math.floor(rand(6))];
        const car = this.add(new Car(this, kd, x, z, vert ? (dir > 0 ? 0 : Math.PI) : (dir * Math.PI) / 2, paintFor(kd, Math.random())));
        const lo = RC[k], hi = RC[k + 1], a = dir > 0 ? hi : lo, b = dir > 0 ? lo : hi;
        car.cruise = rand(7.5, 10.5);
        car.vel.set(Math.sin(car.yaw) * 7, 0, Math.cos(car.yaw) * 7);
        car.wander(vert ? v3(c0, 0, b) : v3(b, 0, c0), vert ? v3(c0, 0, a) : v3(a, 0, c0));
        break;
      }
    }
    if (c < nC) { const q = Civil.spot(this, p); if (q && !seen(q.x, q.z) && this.far(q) > 26) this.add(new Civil(this, q.x, q.z)); }
  }
  /** Urti tra auto e tra auto e persone. */
  private bumps() {
    const cs = this.cars, live = cs.filter((c) => c.moving), guest = !!this.coop?.guest, mine = this.player.car;
    // chi è entrato calcola solo gli urti della propria auto: gli altri li decide chi ospita
    for (const a of live) for (const b of cs) if (a !== b && (!guest || a === mine || b === mine) && !(b.moving && cs.indexOf(b) < cs.indexOf(a))) Car.collide(a, b);
    const pl = this.player, loose = cs.filter((c) => !c.boxes);
    if (!pl.ride && !pl.vehicle && !pl.dead)
      for (const c of loose) {
        const v = c.push(pl.pos, pl.r);
        if (v > 6 && c.bumpCd <= 0 && c.driver !== 'amico') { c.bumpCd = 1; pl.push.set(c.vel.x, 0, c.vel.z).multiplyScalar(0.8); pl.hurt(v * 1.2, c.pos); sfx.crash(0.4); }
      }
    if (guest) {
      // i colpi d'auto sui nemici partono solo dalla propria
      if (mine && Math.abs(mine.speed) > 5) for (const a of this.actors) if (a instanceof Goon && a.team === 'e' && !a.dead && !a.hidden && a.bumpT <= 0 && mine.push(v3().copy(a.pos), a.r) > 5) { a.bumpT = 0.8; a.hurt(Math.hypot(mine.vel.x, mine.vel.z) * 9, mine.pos, true); mine.vel.multiplyScalar(0.86); sfx.crash(0.5); }
      return;
    }
    for (const a of this.actors) {
      if (!(a instanceof Goon) || a.dead || a.riding) continue;
      for (const c of loose) {
        if (c.driver === 'amico') { c.push(a.pos, a.r); continue; }
        const v = c.push(a.pos, a.r);
        if (v < 5 || a.bumpT > 0 || a.team === c.team) continue;
        const own = c === pl.car;
        if (a.team === 'a' && !own && c.team === 'n') continue;
        a.bumpT = 0.8;
        a.hurt(v * (a.boss ? 6 : 9), c.pos, own);
        a.knock(v3(c.vel.x, 0, c.vel.z).normalize(), v * 0.8);
        c.vel.multiplyScalar(0.86);
        sfx.crash(0.5, dist2D(a.pos, pl.pos));
      }
    }
  }
  private shades() {
    const o = this.stage.cam.position, l: { x: number; y: number; z: number; w: number; l: number; yaw: number }[] = [], pl = this.player;
    if (!pl.ride && !pl.vehicle) l.push({ x: pl.pos.x, y: this.map.ground(pl.pos.x, pl.pos.z), z: pl.pos.z, w: 1.1, l: 1.1, yaw: 0 });
    for (const a of this.actors) {
      if (a.hidden || a.flying || a instanceof Struct || dist2D(a.pos, o) > 70) continue;
      if (a instanceof Car) l.push({ x: a.pos.x, y: a.pos.y, z: a.pos.z, w: a.spec.W * 1.55, l: a.spec.L * 1.3, yaw: a.yaw });
      else if (this.map.kind === 'citta') l.push({ x: a.pos.x, y: a.pos.y, z: a.pos.z, w: a.r * 2.7, l: a.r * 2.7, yaw: 0 });
    }
    this.fx.shade(l);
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
      if (a.dead || a.gone || a.hidden || a.team === team || (a === this.player.ride && team === 'a')) continue;
      const t = a.ray(o, d, fat);
      if (t !== null && t < best) { best = t; actor = a; }
    }
    return { point: v3(o.x + d.x * best, o.y + d.y * best, o.z + d.z * best), actor, wall: isWall && !actor, d: best };
  }
  shootProjectile(kind: ProjKind, pos: V3, dir: V3, sp: number, dmg: number, r: number, team: Team, byP = false, seek = false, ghost = false) {
    if (!ghost) this.coop?.proj(kind, pos, dir, sp);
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
    this.projs.push({ kind, pos: pos.clone(), vel: dir.clone().multiplyScalar(sp), dmg, r, team, t: 0, byP, seek, ghost, m, tr: 0 });
  }
  explode(p: V3, r: number, dmg: number, team: Team, byP: boolean, color = 0xff8a30) {
    this.fx.explosion(p, r, color);
    this.coop?.boom(p, r, color);
    this.map.props?.blast(this, p, r);
    this.scare(p, 45);
    sfx.boom(p.distanceTo(this.stage.cam.position));
    const c = v3();
    const list: Actor[] = team === 'a' ? this.actors : [this.player, ...this.actors];
    for (const a of [...list]) {
      if (a.team === team || a.dead || a.hidden || a === this.player.car || a instanceof Civil) continue;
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
      if (a.dead || a.team === 'a' || a instanceof Civil) continue;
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
    this.coop?.killed(a, byP);
    if (a instanceof Goon && !byP && !this.coop?.by) bark(this, 'socio', 'Nova Leone', a.pos, 0.4);
    this.kills++;
    const n = Math.round(a.bounty * (byP ? 1 : 0.5));
    if (n) this.reward(n, a.name + (byP ? '' : ' (banda)'));
    if (byP) sfx.kill();
    if (a instanceof Goon && !a.boss) {
      const k = Math.random();
      if (k < 0.2 && this.player.hp < 80) this.pickup('medikit', a.pos.x, a.pos.z);
      else if (k < 0.32) this.pickup('corazza', a.pos.x, a.pos.z);
    }
    if (a.boss && !this.coop) { this.slow = 0.25; this.later(0.5, () => (this.slow = 1)); }
  }
  /** Toglie dalla scena ciò che apparteneva a una missione. */
  sweep(tag: string) {
    for (const a of this.actors) {
      if (a.tag !== tag) continue;
      if (a instanceof Car) { a.marked = a.sealed = false; a.tag = ''; a.keep = false; if (a.team === 'e' || (a !== this.player.car && a.driver === 'ia')) a.gone = true; }
      else a.gone = true;
    }
  }
  reward(n: number, why: string) {
    save.earn(n);
    this.earned += n;
    this.ui.money(n, why);
  }
  playerDied() {
    if (this.coop?.active) { this.coop.died(); return; }
    const id = this.epoch;
    this.mode = 'end';
    this.slow = 0.35;
    sfx.fail();
    sfx.rotor(0);
    this.script = null;
    setTimeout(() => {
      if (this.mode !== 'end' || id !== this.epoch) return;
      this.input.unlock();
      this.ui.defeat();
    }, 2200);
  }
  /** Obiettivo fallito senza essere abbattuti. */
  failed(why: string) {
    if (this.mode !== 'play') return;
    const id = this.epoch;
    this.mode = 'end';
    this.script = null;
    sfx.fail();
    sfx.rotor(0);
    sfx.engine(false);
    this.ui.banner('Missione fallita', why);
    setTimeout(() => {
      if (this.mode !== 'end' || id !== this.epoch) return;
      this.input.unlock();
      this.ui.defeat(why);
    }, 1900);
  }
  /** Missione o conquista riuscita. */
  victory(money: number) {
    if (this.mode !== 'play') return;
    const id = this.epoch;
    const s = this.session!;
    this.reward(money, s.type === 'conquest' ? 'Paese conquistato' : 'Missione completata');
    if (s.type === 'mission') {
      if (!save.d.done.includes(s.n)) save.d.done.push(s.n);
      save.d.resume = null;
      if (s.n >= 4) save.d.open = true;
      save.write();
    } else if (s.type === 'conquest') save.conquer(s.c.id);
    this.mode = 'end';
    this.script = null;
    // il finale filmato ha già la sua musica
    if (!this.scene) sfx.fanfare();
    sfx.rotor(0);
    setTimeout(() => {
      if (this.mode !== 'end' || id !== this.epoch) return;
      this.input.unlock();
      this.ui.victory();
    }, 1600);
  }

  // ---------- ciclo ----------
  setPaused(b: boolean) {
    this.paused = b;
    this.input.clear();
    if (b) { sfx.rotor(0); sfx.engine(false); this.input.unlock(); }
    else if (this.mode === 'play') this.input.lock();
  }
  frame(dt: number) {
    const cam = this.stage.cam;
    if (this.mode === 'play' && !this.paused && this.input.click(0) && !this.input.locked) this.input.lock();
    // in due il mondo non si ferma: con un menu aperto si resta in città, con i comandi spenti
    if (!this.paused || (this.mode === 'play' && this.coop?.active)) {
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
      } else { this.input.mute = this.paused; this.sim(dt * this.slow); this.input.mute = false; }
    }
    this.coop?.update(dt);
    this.ui.frame(dt);
    if (this.mode === 'menu') { this.shades(); setSignals(this.map, this.time, true); }
    this.stage.adapt(dt);
    this.stage.render();
    this.input.end();
  }
  private sim(dt: number) {
    if (this.pano) { this.panning(dt); return; }
    if (this.inside) {
      // dentro un negozio missioni, traffico e nemici restano fermi
      const pl = this.player, n = this.inside;
      if (!this.busyFade) pl.update(dt);
      if (!this.inside) return;
      n.update(dt, pl.pos);
      pl.camera(dt);
      this.stage.update(dt, pl.pos, n.map);
      this.fx.update(dt, this.stage.cam);
      this.fx.shade([...n.shades, { x: pl.pos.x, y: 0, z: pl.pos.z, w: 1.1, l: 1.1, yaw: 0 }]);
      this.stage.grade.uniforms.hurt.value = 0;
      sfx.music(true);
      return;
    }
    this.time += dt;
    if (this.scene) {
      this.scene.update(dt);
      sfx.music(!this.scene.scored);
      if (this.scene.done) {
        this.scene = null;
        this.player.camera(1);
        this.godT = Math.max(this.godT, 1.5);
        this.input.lock();
      }
      return;
    }
    this.cars = this.actors.filter((a) => a instanceof Car) as Car[];
    this.godT -= dt;
    const pl = this.player;
    if (this.mode === 'play') this.script?.next();
    if (this.scene) return;
    if (this.mode === 'play' && this.tasks.length) this.tasks = this.tasks.filter((f) => !f());
    for (const { h, m } of this.npcs) if (h.root.position.distanceToSquared(pl.pos) < 2500) h.update(dt, 0, 0, m);
    for (const t of [...this.timers]) if ((t.t -= dt) <= 0) { this.timers.splice(this.timers.indexOf(t), 1); t.f(); }
    if ((this.flowT -= dt) <= 0) {
      this.flowT = 0.35;
      this.map.nav.flow(pl.pos.x, pl.pos.z);
    }
    if (this.mode === 'play' || pl.dead) pl.update(dt);
    if (this.heli && pl.vehicle !== this.heli) this.heli.update(dt, false);
    for (const a of this.actors) a.update(dt);
    for (let i = this.actors.length - 1; i >= 0; i--) if (this.actors[i].gone) { const a = this.actors[i]; if (a instanceof Struct || a instanceof Car) a.release(); this.trash(a.root); this.actors.splice(i, 1); }
    this.explore?.update(dt);
    if (this.waypoint && dist2D(this.waypoint, pl.pos) < 6) { this.waypoint = null; this.ui.toast('Sei arrivato', 1.6); }
    this.bumps();
    this.shades();
    if (this.map.kind === 'citta') {
      if ((this.lifeT -= dt) <= 0) { this.lifeT = 0.4; if (this.mode === 'play') this.life(); }
      setSignals(this.map, this.time, this.power);
    }
    this.map.props?.update(dt, this);
    this.projectiles(dt);
    this.pickups(dt);
    pl.camera(dt);
    this.stage.update(dt, pl.vehicle ? v3(pl.pos.x + Math.sin(pl.yaw) * 14, 0, pl.pos.z + Math.cos(pl.yaw) * 14) : v3(pl.pos.x + Math.sin(pl.yaw) * 16, 0, pl.pos.z + Math.cos(pl.yaw) * 16), this.map);
    this.fx.update(dt, this.stage.cam);
    this.fx.fade(this.stage.cam.position);
    this.hurtFx = damp(this.hurtFx, pl.hp < 30 && !pl.vehicle ? 0.35 : 0, 2.4, dt);
    const u = this.stage.grade.uniforms;
    u.hurt.value = this.hurtFx;
    u.sepia.value = 0;
    const hot = this.actors.some((a) => a.team === 'e' && !a.dead && dist2D(a.pos, pl.pos) < 60 && (!(a instanceof Goon) || a.alert));
    this.combat = hot;
    sfx.tension = damp(sfx.tension, hot ? 1 : 0, 0.8, dt);
    if (this.mode === 'play') {
      sfx.music(true);
      if (pl.vehicle) sfx.rotor(pl.vehicle.power * 0.9);
      const c = pl.ride;
      const pedal = this.input.fwd, gas = pl.car && pl.car.speed * pedal < -0.5 ? 0 : Math.abs(pedal);
      if (c) pl.gear.update(dt, c.speed, c.spec.max, gas);
      sfx.engine(!!c, pl.gear.rev, c ? gas : 0, c && c.slip > 3 ? c.slip / 9 : 0);
      if ((this.placeT -= dt) < 0) { this.placeT = 0.5; this.ui.place(this.map.place(pl.pos.x, pl.pos.z)); }
    }
  }
  private projectiles(dt: number) {
    const list = this.projs;
    const c = v3();
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      p.t += dt;
      if (p.seek && p.t > 0.12 && !p.ghost) {
        let b: Actor | null = null, bd = 26;
        for (const a of this.actors) {
          if (a.dead || a.team === p.team || a.team === 'n') continue;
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
        // il colpo dell'altro giocatore esplode quando lo dice il suo telefono
        if (p.ghost) continue;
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
      if (pl.vehicle || pl.dead || dist2D(p.pos, pl.pos) > (pl.ride ? 2.4 : 1.4) || Math.abs(pl.pos.y - p.pos.y) > 2) { if (p.t < 45) continue; }
      else {
        if (p.kind === 'medikit') { if (pl.hp >= pl.maxHp) continue; pl.hp = Math.min(pl.maxHp, pl.hp + 50); }
        else { if (pl.armor >= 100) continue; pl.armor = Math.min(100, pl.armor + 40); }
        this.ui.toast(p.kind === 'medikit' ? 'Medikit: +50 salute' : 'Corazza: +40');
        sfx.pickup();
        if (p.id) this.coop?.picked(p.id);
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
const RING = new THREE.TorusGeometry(2.3, 0.07, 6, 40).rotateX(Math.PI / 2), WALL = new THREE.CylinderGeometry(2.3, 2.3, 1.1, 40, 1, true).translate(0, 0.55, 0);
const _n = v3();
RING.userData.shared = WALL.userData.shared = true;
