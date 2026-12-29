import * as THREE from 'three';
import type { Game } from './game';
import type { GameMap } from './maps';
import { ENVS } from './env';
import { carWhole } from './carmodels';
import { Human, OUTFITS, type Motion, type Outfit } from './human';
import { leoFit } from './looks';
import { CAST, portrait, type Cut, type Who } from './scene';
import { hatModel, hospital, penthouse, wheelchair } from './sets';
import { softDisc } from './textures';
import { clamp, damp, disposeTree, lerp, rand, v3, type V3 } from './util';
import { sfx } from './audio';

/** Vestiti di scena: il pigiama dell'ospedale e, nel 2033, tutti in giacca e cravatta. Leonardo resta rasato. */
const LEO: Outfit = { ...OUTFITS.leonardo, emo: false, scarf: undefined, bare: true };
const suit = (o: Outfit, id: string, top: number, trim: number, tie: number, more: Partial<Outfit> = {}): Outfit =>
  ({ ...o, id, top, trim, pants: top, boots: 0x0d0c0c, tie, suit: true, coat: false, puffer: false, chain: false, band: undefined, scarf: undefined, led: undefined, shades: undefined, mask: undefined, ...more });
const BED: Outfit = { ...LEO, id: 'leo-letto', top: 0xb7cdd6, trim: 0x93aeb9, pants: 0xb7cdd6, gown: true };
export const LEO33 = suit(LEO, 'leo-33', 0x17181d, 0x23252c, 0x8b1e1e);
const TANO0: Outfit = { ...OUTFITS.tano, id: 'tano-senza', head: 'capelli', bare: true };
const WEAR33: Partial<Record<Who, Outfit>> = {
  leo: LEO33,
  nico: suit(OUTFITS.nico, 'nico-33', 0x2b3a56, 0x374868, 0xd0662c, { head: 'capelli' }),
  mara: suit(OUTFITS.mara, 'mara-33', 0x2a2d33, 0x3a3e46, 0xc98a2c),
  rocco: suit(OUTFITS.rocco, 'rocco-33', 0x3a2c25, 0x4b3a30, 0x5f7f3a, { head: 'rasato' }),
  conta: suit(OUTFITS.contabile, 'conta-33', 0x565b63, 0x666c75, 0x2c5a48),
};
/** Gli altri consiglieri seduti al tavolo. */
const BOARD: Outfit[] = [
  suit(OUTFITS.civile2, 'cons-1', 0x4a1f2b, 0x5d2a38, 0xd9c9a0),
  suit(OUTFITS.civile3, 'cons-2', 0x1f3a3a, 0x2b4b4b, 0xb8862c, { head: 'rasato', beard: true }),
  suit(OUTFITS.civile4, 'cons-3', 0x23242b, 0x32343d, 0x3a4f8c, { head: 'capelli' }),
];

/** Una ripresa è una coroutine: ogni `yield` attende il fotogramma successivo. */
type Take = Generator<void, void, void>;
interface Role { h: Human; m: Motion; fit: Outfit; flat: boolean; run: number }
const ease = (k: number) => { const t = clamp(k, 0, 1); return t * t * (3 - 2 * t); };
const BEAT = 1.5;
const ecg = (day: string, note = '') => `<svg viewBox="0 0 600 90" aria-hidden="true"><path d="M0 50h190l14-9 12 9h22l9-40 14 72 10-32h26l15-13 16 13h272"/></svg><b>${day}</b><p>${note}</p>`;

/**
 * Finale della sesta missione: l'incidente, il coma, il risveglio, sei anni dopo.
 * Esc salta la ripresa in corso, un tocco fa avanzare la battuta. L'ultima ripresa resta sullo sfondo della vittoria.
 */
export class Film implements Cut {
  done = false;
  readonly scored = true;
  private n = -1;
  private take!: Take;
  private dt = 0;
  private cast = new Map<string, Role>();
  private bin: (() => void)[] = [];
  private hid: THREE.Object3D[];
  private map: GameMap;
  private focus = v3();
  private talker = '';
  /** Per un attimo dopo un salto si ignora Esc: con il mouse bloccato il browser lo segnala due volte. */
  private deaf = 0;
  private c = { a: v3(), b: v3(), la: v3(), lb: v3(), fov: 40, t: 0, dur: 1 };
  private pulse = false;
  private pulseT = 0;
  private score: number[][] = [];
  private bar = 0;
  private barT = 0;
  private wear: Partial<Record<Who, Outfit>> = {};
  private readonly reel = [this.incident, this.farewell, this.coma, this.awake, this.years, this.board, this.party];

  /** `at`: il punto della banchina in cui Leonardo e Zio Tano si fermano a parlare. */
  constructor(private g: Game, private at: V3, private won: () => void) {
    this.map = g.map;
    g.player.peek(null);
    g.player.dim();
    this.hid = g.strike(false);
    g.fx.marker(null);
    g.input.clear();
    g.ui.talking(true);
    g.ui.hush(true);
    sfx.engine(false);
    sfx.rotor(0);
    this.cut();
  }

  // ---------- regia ----------
  /** Smonta la ripresa in corso e prepara la successiva. */
  private cut() {
    this.wipe();
    this.n++;
    this.take = this.reel[this.n].call(this);
    this.take.next();
  }
  private wipe() {
    for (const f of this.bin.splice(0)) f();
    for (const r of this.cast.values()) this.g.stage.scene.remove(r.h.root);
    this.cast.clear();
    this.talker = '';
    this.pulse = false;
    this.wear = {};
    this.score = [];
    this.g.ui.hush(true);
    this.g.fx.clear();
    sfx.engine(false);
  }
  /** Monta un set separato, oppure la città se `map` manca. */
  private place(map: GameMap | null, env: string) {
    const { g } = this;
    this.map = map ?? g.map;
    g.map.group.visible = !map;
    g.explore?.show(!map);
    if (map) this.put(map.group);
    g.stage.apply(ENVS[env], this.map);
  }
  private put<T extends THREE.Object3D>(o: T, x = 0, y = 0, z = 0, yaw = 0) {
    o.position.set(x, y, z);
    o.rotation.y = yaw;
    this.g.stage.scene.add(o);
    this.bin.push(() => { this.g.stage.scene.remove(o); disposeTree(o); });
    return o;
  }
  private role(id: string, fit: Outfit, x: number, y: number, z: number, yaw: number, m: Motion = {}) {
    const h = new Human(fit), r: Role = { h, m, fit, flat: false, run: 0 };
    h.root.position.set(x, y, z);
    h.root.rotation.y = yaw;
    this.g.stage.scene.add(h.root);
    this.cast.set(id, r);
    return r;
  }
  /** Distende un personaggio a terra, dai piedi alla testa, voltato su un fianco di `roll`. */
  private lay(r: Role, fx: number, fz: number, hx: number, hz: number, roll: number) {
    const o = r.h.root;
    o.position.set(fx, 0.14, fz);
    o.quaternion.setFromEuler(new THREE.Euler(0, Math.atan2(fx - hx, fz - hz), 0)).multiply(_q.setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0))).multiply(_q.setFromEuler(new THREE.Euler(0, roll, 0)));
    r.flat = true;
  }
  /** Movimento di macchina da un punto all'altro, mentre lo sguardo scivola da un bersaglio all'altro. */
  private pan(a: V3, b: V3, la: V3, lb = la, fov = 40, dur = 9) {
    this.c = { a, b, la, lb, fov, t: 0, dur };
  }
  private head(id: string) {
    this.cast.get(id)!.h.root.updateMatrixWorld(true);
    return this.cast.get(id)!.h.head.localToWorld(v3(0, 0.12, 0));
  }
  /** Primo piano: la macchina sta davanti allo sguardo del personaggio, spostata di `side`. */
  private face(id: string, side = 0.5, d = 1.5, lift = 0.03) {
    const r = this.cast.get(id)!, p = this.head(id), yaw = r.h.root.rotation.y + (r.m.gaze ?? 0), a = yaw + side, b = a - side * 0.16;
    this.pan(v3(p.x + Math.sin(a) * d, p.y + lift, p.z + Math.cos(a) * d), v3(p.x + Math.sin(b) * d * 0.88, p.y + lift, p.z + Math.cos(b) * d * 0.88), p, p, 36);
  }
  private tapped() {
    const i = this.g.input;
    return i.hit('Space') || i.hit('Enter') || i.click(0);
  }
  /** Attende; un tocco accorcia l'attesa. `f` anima il set, da 0 a 1. */
  private *hold(s: number, f?: (k: number, t: number) => void, firm = false): Take {
    for (let t = 0; t < s; t += this.dt) {
      f?.(t / s, t);
      yield;
      if (!firm && t > 0.4 && this.tapped()) break;
    }
    f?.(1, s);
  }
  private *say(w: Who, text: string, how = '', name = CAST[w].name): Take {
    const { g } = this, voice = CAST[w].voce;
    g.ui.hush(false);
    g.ui.talk(name + (how ? ` · ${how}` : ''), portrait(g, w, this.wear[w] ?? this.cast.get(w)?.fit), CAST[w].color, text, 0, 0);
    this.talker = w;
    let t = 0, shown = 0, blip = 0;
    for (;;) {
      yield;
      t += this.dt;
      const n = Math.min(text.length, Math.floor(t * 42)), tap = t > 0.2 && this.tapped();
      if (n > shown) {
        shown = n;
        g.ui.talkText(shown);
        if (shown < text.length && shown > blip + 2) { sfx.voice(voice); blip = shown; }
      }
      if (shown >= text.length) this.talker = '';
      if (tap && shown < text.length) { t = text.length / 42 + 0.01; shown = text.length; g.ui.talkText(shown); }
      else if (tap || t > text.length * 0.075 + 4) break;
    }
    this.talker = '';
    sfx.click();
    g.ui.hush(true);
  }
  private music(...chords: number[][]) {
    this.score = chords;
    this.bar = this.barT = 0;
  }

  end() {
    if (this.done) return;
    this.done = true;
    this.wipe();
    this.g.map.group.visible = true;
    this.g.explore?.show(true);
    for (const o of this.hid) o.visible = true;
    this.g.ui.black(false, '', true);
    this.g.ui.talking(false);
    this.g.input.clear();
  }
  update(dt: number) {
    const { g, c } = this, cam = g.stage.cam;
    this.dt = dt;
    // l'ultima ripresa non si salta: porta alla vittoria
    if ((this.deaf -= dt) < 0 && this.n < this.reel.length - 1 && g.input.hit('Escape')) { this.deaf = 0.6; g.ui.black(true, '', true); this.cut(); }
    else if (this.take.next().done) this.cut();
    if (this.done) return;
    if (this.pulse && (this.pulseT -= dt) <= 0) { this.pulseT = BEAT; sfx.beep(0.8); }
    if (this.score.length && (this.barT -= dt) <= 0) { this.barT = 4.6; sfx.pad(this.score[this.bar++ % this.score.length], 6.2); }
    c.t += dt;
    const k = ease(c.t / c.dur);
    cam.position.lerpVectors(this.c.a, this.c.b, k);
    cam.lookAt(_v.lerpVectors(this.c.la, this.c.lb, k));
    cam.fov = g.stage.fit(this.c.fov);
    cam.updateProjectionMatrix();
    for (const [id, r] of this.cast) r.h.update(dt, r.run, 0, { ...r.m, talk: r.m.talk || id === this.talker });
    g.stage.update(dt, this.focus, this.map);
    g.fx.update(dt, cam);
    g.fx.shade([...this.cast.values()].filter((r) => !r.m.seat && !r.m.legs).map((r) => { const p = r.flat ? r.h.root.localToWorld(_s.set(0, 0.95, 0)) : r.h.root.position; return { x: p.x, y: r.flat ? 0 : p.y, z: p.z, w: r.flat ? 1.7 : 1, l: r.flat ? 1.7 : 1, yaw: 0 }; }));
    g.stage.grade.uniforms.hurt.value = 0;
  }

  // ---------- riprese ----------
  /** Il furgone degli ultimi fedelissimi di Ferro; `beam` accende gli abbaglianti. */
  private truck(x: number, z: number, yaw: number) {
    const o = this.put(carWhole('furgone', 0x17181b), x, 0, z, yaw), lamps = [-0.72, 0.72].map((q) => {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(), color: 0xfff0cc, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      m.position.set(q, 0.82, 2.85);
      m.scale.setScalar(0);
      o.add(m);
      return m;
    });
    return { o, beam: (k: number) => lamps.forEach((l) => l.scale.setScalar(k)) };
  }
  private *incident(): Take {
    const { g, at: A } = this;
    this.place(null, 'porto');
    this.focus.copy(A);
    const leo = this.role('leo', leoFit(), A.x, 0, A.z, 0.25, { still: true }), tano = this.role('tano', OUTFITS.tano, A.x + 1.3, 0, A.z + 0.1, -0.35);
    const van = this.truck(40, 117, -Math.PI / 2);
    this.music([55, 82.4, 130.8], [49, 73.4, 116.5]);
    g.ui.black(false);
    this.pan(v3(A.x - 3.4, 2.1, A.z + 8), v3(A.x - 1.6, 1.75, A.z + 5.6), v3(A.x + 0.7, 1.25, A.z), undefined, 40, 10);
    yield* this.say('tano', 'Senti, ragazzo? È finita. Si sente di nuovo il mare.');
    this.face('leo', 0.55);
    yield* this.say('leo', 'Dovevi restare a casa, Zio. Ti ho portato in mezzo a una guerra.');
    this.face('tano', -0.5);
    yield* this.say('tano', 'In mezzo alla guerra ci sono nato. Stasera però ho visto un boss che non ha lasciato indietro nessuno.');
    yield* this.say('tano', 'Te la ricordi, la regola? Un bullo fa paura…');
    this.face('leo', 0.5);
    yield* this.say('leo', '…un boss protegge la sua gente. Me la ripeti da quando ero un bambino.');
    this.pan(v3(A.x + 4.6, 1.7, A.z + 4.6), v3(A.x + 3.4, 1.6, A.z + 3.9), v3(A.x + 0.6, 1.3, A.z), undefined, 40, 8);
    yield* this.say('tano', 'Allora ho finito il mio lavoro. Andiamo, va\'. Stavolta la focaccia la offri tu.');
    // in fondo alla banchina, un motore acceso nel buio
    this.pan(v3(31.5, 0.75, 112.6), v3(32.4, 0.9, 113.3), v3(39, 1.1, 117), undefined, 34, 6);
    sfx.engine(true, 0.1, 0.1);
    yield* this.say('ferro', 'Mi ha tolto la città, la Roccaforte, perfino il nome. Adesso tocca a lui. Partite.', 'alla radio');
    // la corsa: Zio Tano la vede per primo
    this.pan(v3(A.x - 5.4, 1.5, A.z + 2.7), v3(A.x - 4.9, 1.45, A.z + 2.4), v3(A.x + 14, 1.15, 116.8), undefined, 44, 3);
    let warned = false;
    const l0 = leo.h.root.position.clone(), t0 = tano.h.root.position.clone();
    yield* this.hold(2.25, (_, t) => {
      van.o.position.x = 40 - 8 * t - 7.4 * t * t;
      sfx.engine(true, clamp(0.25 + t * 0.35, 0, 1), 1);
      van.beam(t < 0.7 ? 0 : clamp((t - 0.7) * 5, 0, 1) * (1.5 + Math.max(0, t - 1.5) * 9));
      if (t > 0.8 && !warned) { warned = true; g.ui.hush(false); g.ui.talk('Zio Tano', portrait(g, 'tano'), CAST.tano.color, 'LEONARDO! VIA DI LÌ!', 0, 0); g.ui.talkText(99); sfx.voice(0.7); this.talker = 'tano'; }
      if (t > 0.75) tano.h.root.rotation.y = damp(tano.h.root.rotation.y, t < 1.05 ? 1.45 : -1.4, 12, this.dt);
      const p = ease((t - 1.2) / 0.55);
      tano.h.root.position.set(lerp(t0.x, l0.x + 0.35, p), 0, t0.z);
      if (p > 0.35) { const q = ease((p - 0.35) / 0.65); leo.h.root.position.set(l0.x - 1.9 * q, 0, l0.z + 2.1 * q); leo.h.root.rotation.z = q * 0.55; leo.m.panic = true; }
    }, true);
    sfx.engine(false);
    g.ui.black(true, '', true);
    g.ui.hush(true);
    this.score = [];
    sfx.brake();
    yield* this.hold(0.5, undefined, true);
    sfx.crash(1);
    sfx.glass();
    yield* this.hold(2.6, undefined, true);
  }

  private *farewell(): Take {
    const { g, at: A } = this, X = A.x - 1.8, Z = A.z + 2.4;
    this.place(null, 'porto');
    this.focus.copy(A);
    const leo = this.role('leo', leoFit(), 0, 0, 0, 0, { still: true, l: v3(0.16, 0.98, 0.1), legs: [-0.12, 0.3, 0.02, 0.12] }), tano = this.role('tano', TANO0, 0, 0, 0, 0, { still: true, r: v3(-0.16, 0.98, 0.1), legs: [0.02, 0.1, -0.16, 0.34] });
    this.lay(leo, X - 2.15, Z + 0.55, X - 0.45, Z + 0.1, 0.5);
    this.lay(tano, X + 2.2, Z - 0.75, X + 0.5, Z - 0.2, -0.35);
    const hat = this.put(hatModel(), X + 0.75, 0.01, Z + 1.05, 0.6);
    const van = this.truck(A.x - 13, A.z - 1.4, -Math.PI / 2 - 0.5);
    van.o.rotation.z = 0.05;
    const smoke = () => { if (Math.random() < 0.3) g.fx.smoke.emit(A.x - 15.4 + rand(-0.4, 0.4), 1.2, A.z - 0.2 + rand(-0.5, 0.5), 0.3, 1.3, 0.1, 0.24, 0.25, 0.27, 0.32, 0.8, 2.6, 1.1); van.beam(0.9 + Math.random() * 0.25); };
    this.music([55, 110, 130.8, 164.8], [43.7, 87.3, 130.8, 174.6], [65.4, 98, 130.8, 164.8], [41.2, 82.4, 123.5, 155.6]);
    const mid = v3(X, 0.25, Z);
    this.pan(v3(X - 2.6, 8.4, Z + 5.4), v3(X - 1.1, 4.6, Z + 3.4), mid, undefined, 42, 11);
    g.ui.black(false);
    yield* this.hold(2.2, smoke);
    yield* this.say('leo', 'Zio… Zio! Mi senti?');
    const low = (sx: number, id: string) => { const p = this.head(id); this.pan(v3(p.x + sx, 1.15, p.z + 1.35), v3(p.x + sx * 0.8, 0.95, p.z + 1.15), v3(p.x, 0.24, p.z), undefined, 36, 9); };
    low(0.5, 'tano');
    yield* this.say('tano', 'Ti sento, ragazzo. Non gridare, che il mare dorme.');
    low(-0.5, 'leo');
    yield* this.say('leo', 'Le gambe… Non riesco a muoverle. Non le sento più.');
    low(0.4, 'tano');
    yield* this.say('tano', 'Stai fermo. Per una volta dammi retta: stanno arrivando ad aiutarti.');
    low(-0.4, 'leo');
    yield* this.say('leo', 'Perché l\'hai fatto? Quel furgone veniva per me.');
    this.pan(v3(X + 1.6, 1.3, Z + 3.1), v3(X + 1, 1, Z + 2.6), mid, undefined, 38, 10);
    yield* this.say('tano', 'Un boss protegge la sua gente. E il boss… il boss lo protegge lo zio.');
    yield* this.say('tano', 'La mappa del 1996. È nella mia tasca, adesso è tua. Falla tutta, quella strada. Anche per me.');
    low(-0.35, 'leo');
    yield* this.say('leo', 'La facciamo insieme. Hai capito? Insieme. Zio…? Zio Tano?');
    // nessuna risposta: resta il cappello sotto la pioggia
    this.score = [];
    const H = hat.position;
    this.pan(v3(H.x - 1.7, 0.62, H.z - 0.5), v3(H.x - 1.2, 0.36, H.z - 0.3), v3(H.x + 0.2, 0.16, H.z + 0.08), undefined, 34, 6);
    yield* this.hold(3.4, smoke);
    this.music([55, 110, 130.8, 164.8], [41.2, 82.4, 123.5, 155.6]);
    const nico = this.role('nico', OUTFITS.nico, X + 9, 0, Z - 3.4, -1.25);
    this.pan(v3(X - 3.4, 2.4, Z + 4.4), v3(X - 3.8, 3.4, Z + 5.4), v3(X + 0.6, 0.7, Z - 0.4), undefined, 42, 9);
    const run = (k: number) => { smoke(); nico.h.root.position.set(lerp(X + 9, X + 1.7, k), 0, lerp(Z - 3.4, Z - 1.5, k)); };
    nico.run = 5;
    yield* this.hold(1.5, run, true);
    nico.run = 0;
    nico.m = { crouch: true, bow: 0.3 };
    nico.h.root.rotation.y = -0.9;
    yield* this.say('nico', 'Capo! CAPO! Un\'ambulanza, presto! Zio Tano… no. No, no, no.');
    g.ui.black(true);
    yield* this.hold(1.6, undefined, true);
  }

  private *coma(): Take {
    const { g } = this;
    this.pulse = true;
    this.pulseT = 0.4;
    const day = (d: string, note = '') => g.ui.black(true, ecg(d, note));
    day('Giorno 3', 'Leonardo Sacchi è in coma');
    yield* this.hold(2.6);
    yield* this.say('mara', 'Leo, sono Mara. I medici dicono che forse ci senti. Allora senti bene: non provare ad andartene.', 'accanto al letto');
    day('Giorno 41');
    yield* this.say('rocco', 'La Gina è ferma nell\'hangar. Senza di te non si vola, capo.', 'accanto al letto');
    day('Giorno 97');
    yield* this.say('nico', 'Abbiamo salutato Zio Tano, in piazza. C\'era tutta Leonese. Gli ho lasciato una focaccia sotto il leone: avrebbe riso.', 'accanto al letto');
    day('Giorno 140');
    yield* this.hold(2.2);
  }

  private *awake(): Take {
    const { g } = this;
    this.place(hospital(), 'ospedale');
    this.focus.set(0, 0, 0);
    this.pulse = true;
    this.pulseT = 0.8;
    // schiena sulla testiera inclinata, gambe distese e ferme sotto la coperta
    const leo = this.role('leo', BED, 0, 0.18, 0.67, 0, { still: true, legs: [-0.62, 0, -0.62, 0], l: v3(0.27, 0.02, 0.27), r: v3(-0.27, 0.02, 0.27), bow: 0.35 });
    leo.h.root.rotation.x = -0.95;
    this.role('mara', OUTFITS.mara, -0.86, 0, 0.55, 1.95, { bow: 0.12 });
    const nico = this.role('nico', OUTFITS.nico, 0.25, 0, 1.62, Math.PI, { bow: 0.12 });
    const eye = v3(0.05, 1.32, -0.82);
    this.pan(eye, v3(0.04, 1.34, -0.8), v3(0.1, 2.4, 1.4), v3(-0.05, 1.42, 1.5), 58, 4);
    // le palpebre: due tentativi prima di vedere
    g.ui.black(true, '', false);
    yield* this.hold(1.1, undefined, true);
    for (const [open, shut] of [[0.35, 0.5], [0.55, 0.45]]) { g.ui.black(false); yield* this.hold(open + 0.3, undefined, true); g.ui.black(true); yield* this.hold(shut + 0.3, undefined, true); }
    g.ui.black(false);
    yield* this.hold(1, undefined, true);
    this.music([65.4, 98, 130.8, 164.8], [55, 110, 130.8, 164.8]);
    yield* this.say('nico', 'Mara… Mara! Ha aperto gli occhi! Capo, mi vedi? Sono Nico!');
    this.pan(v3(-0.5, 1.45, -1.0), v3(-0.32, 1.45, -0.9), v3(-0.75, 1.52, 0.55), undefined, 46, 9);
    yield* this.say('mara', 'Piano, lascialo respirare. Leo, sei in ospedale. Hai dormito centoquaranta giorni.');
    const leoCam = (side = 0.55) => { const p = this.head('leo'); this.pan(v3(p.x + side, p.y + 0.22, p.z + 1.45), v3(p.x + side * 0.8, p.y + 0.16, p.z + 1.2), v3(p.x, p.y - 0.06, p.z), undefined, 38, 9); };
    leoCam();
    yield* this.say('leo', 'Toglietemi questa coperta, pesa. Non riesco… Perché non riesco a muovere le gambe?');
    this.pan(v3(2.3, 1.85, 1.3), v3(2.1, 1.75, 1.0), v3(-0.1, 0.95, 0.1), undefined, 46, 10);
    yield* this.say('mara', 'Non è la coperta, Leo. È la schiena. I medici hanno provato di tutto. Non camminerai più.');
    leoCam(-0.5);
    leo.m.bow = 0.5;
    yield* this.say('leo', '…E lo Zio? Fatelo entrare. Ditegli che la focaccia la offro io.');
    this.face('nico', 0.35, 1.35);
    nico.m.bow = 0.4;
    yield* this.say('nico', 'Capo… Zio Tano non c\'è più. Ti ha spinto via un attimo prima. Se sei qui, è per lui.');
    leoCam(0.45);
    leo.m.bow = 0.75;
    yield* this.hold(2.6);
    this.pan(v3(1.35, 1.35, 0.55), v3(1.2, 1.2, 0.35), v3(0.98, 0.68, -0.45), undefined, 32, 9);
    yield* this.say('mara', 'Questa era nella sua tasca. Dietro ha scritto: «Per Leonardo, quando smetterà di scappare».');
    leo.m.bow = 0.2;
    leoCam(-0.4);
    yield* this.say('leo', 'Un boss protegge la sua gente. Allora il mio lavoro non è finito.');
    yield* this.say('leo', 'Trovatemi una sedia. Il mondo me lo prendo da seduto.');
    g.ui.black(true);
    yield* this.hold(1.3, undefined, true);
  }

  private *years(): Take {
    const { g } = this;
    g.ui.black(true, '<h3>6 anni dopo</h3><h2>2033</h2>');
    sfx.impact();
    yield* this.hold(5.2);
  }

  /** Il consiglio di Leonardo Sacchi, in cima al suo grattacielo. */
  private *board(): Take {
    const { g } = this;
    const { leo, tano } = this.tower();
    this.music([65.4, 130.8, 164.8, 196], [49, 123.5, 146.8, 196], [55, 130.8, 164.8, 220], [43.7, 130.8, 174.6, 220]);
    // la torre nel tramonto, poi dentro
    this.pan(v3(31, 7.5, -37), v3(15, 4.2, -20.5), v3(1.5, 0.6, -5), v3(0, 1.4, -2), 42, 7);
    g.ui.black(false);
    yield* this.hold(5.6);
    this.pan(v3(2.2, 2.25, 6.6), v3(1.15, 1.95, 4.4), v3(0, 1.02, -2.9), undefined, 44, 11);
    yield* this.say('rocco', 'Da stasera la nostra bandiera sta in tutti e sei i continenti. La Gina ha finito il cherosene, ma ne è valsa la pena.');
    this.face('conta', -0.42, 1.35, 0.06);
    yield* this.say('conta', 'I conti tornano, signor Sacchi. E per la prima volta in vita mia non ho dovuto truccarli.');
    this.face('nico', 0.42, 1.35, 0.06);
    yield* this.say('nico', 'Capo, questa cravatta mi strozza! Però guardate che vista: sono tutte luci nostre!');
    this.pan(v3(-2.15, 1.95, -6.7), v3(-1.6, 1.85, -6.2), v3(0.35, 0.95, -2.2), undefined, 48, 10);
    yield* this.say('mara', 'E pensare che sei anni fa ci davano per finiti.');
    this.pan(v3(2.55, 1.25, -5.5), v3(2.2, 1.2, -5.15), v3(-0.05, 0.92, -4.0), undefined, 42, 11);
    yield* this.say('leo', 'Sei anni fa mi hanno tolto le gambe. E mi hanno tolto lo Zio. Credevano di avermi fermato.');
    this.pan(v3(0.55, 1.5, -1.9), v3(0.36, 1.46, -2.25), v3(0, 1.3, -4.1), undefined, 40, 11);
    yield* this.say('leo', 'E invece mi sono seduto. A capotavola.');
    this.face('nico', 0.5, 1.4, 0.06);
    sfx.cork();
    yield* this.say('nico', 'Allora un brindisi! Al boss! A Leonardo Sacchi!');
    leo.m.gaze = 0.72;
    this.pan(v3(-0.75, 1.55, -1.75), v3(-0.5, 1.42, -1.95), tano.clone().setY(0.62), undefined, 44, 9);
    yield* this.say('leo', 'No, Nico. Stasera si brinda a chi manca.');
    this.pan(v3(-0.75, 1.5, -2.1), v3(-0.5, 1.45, -2.4), v3(0.02, 1.32, -4.1), undefined, 38, 10);
    yield* this.say('leo', 'Un bullo fa paura. Un boss protegge la sua gente. Me l\'ha insegnato lui. A Zio Tano!');
  }
  /** Set dell'attico con tutti a tavola: serve sia alla cena sia al brindisi finale. */
  private tower() {
    const { g } = this, set = penthouse(), { boss, seats } = set;
    this.place(set.map, 'attico');
    this.focus.set(0, 0, 0);
    this.wear = WEAR33;
    this.put(wheelchair(), boss.x, 0, boss.z);
    const glass = (): Motion => ({ seat: true, still: true, glass: true, r: v3(-0.19, 0.245, 0.4) });
    const leo = this.role('leo', LEO33, boss.x, 0.09, boss.z, 0, { ...glass(), l: v3(0.25, 0.15, 0.24), r: v3(-0.2, 0.29, 0.37) });
    // alla sinistra di Leonardo resta libera la sedia di Zio Tano, con il suo cappello e un calice pieno
    const who: [string, Outfit][] = [['nico', WEAR33.nico!], ['rocco', WEAR33.rocco!], ['c1', BOARD[0]], ['c2', BOARD[1]], ['', LEO33], ['mara', WEAR33.mara!], ['conta', WEAR33.conta!], ['c3', BOARD[2]]];
    who.forEach(([id, fit], i) => {
      if (!id) return;
      const q = seats[i], turn = Math.sign(q.x) * 0.2, yaw = q.yaw + turn, to = Math.atan2(boss.x - q.x, boss.z - q.z);
      this.role(id, fit, q.x, 0.06, q.z, yaw, { ...glass(), gaze: clamp(Math.atan2(Math.sin(to - yaw), Math.cos(to - yaw)), -0.95, 0.95) });
    });
    this.put(hatModel(), set.hat.x, set.hat.y, set.hat.z, 0.5);
    g.stage.scene.updateMatrixWorld();
    return { leo, tano: v3(seats[4].x, 0.8, seats[4].z) };
  }

  /** Brindisi, fuochi d'artificio e vittoria: la macchina esce dalla vetrata e la festa continua. */
  private *party(): Take {
    const { g } = this, { leo } = this.tower();
    this.music([65.4, 130.8, 164.8, 196], [87.3, 130.8, 174.6, 220], [49, 146.8, 196, 246.9], [65.4, 164.8, 196, 261.6]);
    g.ui.black(false);
    for (const r of this.cast.values()) { r.m.r = v3(-0.12, 0.66, 0.38); r.m.bow = -0.08; }
    leo.m.gaze = 0.3;
    this.pan(v3(-1.5, 2.15, 3.5), v3(-0.9, 1.95, 2.1), v3(0, 1.22, -3.2), undefined, 46, 7);
    let next = 0.2;
    let out = false;
    const sky = (t: number) => { if (t < next) return; next = t + rand(0.35, 1); this.firework(out); };
    sfx.clink();
    yield* this.say('rocco', 'A ZIO TANO!', '', 'Tutti');
    sfx.fanfare();
    let t = 0;
    yield* this.hold(2.6, (_, q) => sky((t = q)), true);
    // si esce dalla vetrata: Leonardo di spalle, poi la torre intera e la città
    for (const r of this.cast.values()) r.m.r = v3(-0.17, 0.34, 0.38);
    this.pan(v3(0.9, 1.75, -6.9), v3(13, 7, -33), v3(0, 1.15, -3.4), v3(-1.5, 0.4, 0), 44, 13);
    const ids = [...this.cast.keys()];
    let chat = 0, won = false;
    out = true;
    for (const t0 = t; ; ) {
      yield;
      t += this.dt;
      sky(t);
      if (t - t0 > 6 && !won) { won = true; g.ui.hush(true, true); this.won(); }
      if (t > chat) { chat = t + rand(1.4, 3); for (const r of this.cast.values()) r.m.talk = false; this.cast.get(ids[Math.floor(rand(ids.length))])!.m.talk = true; }
    }
  }
  /** Un fuoco d'artificio oltre le vetrate; con `far` dietro la torre, per chi la guarda da fuori. */
  private firework(far: boolean) {
    const { g } = this, x = rand(-75, 75), y = rand(12, 46), z = rand(95, 150) * (far ? 0.8 : -1), c = _c.setHSL(Math.random(), 0.9, 0.6), sp = rand(9, 15);
    for (let i = 0; i < 46; i++) {
      const a = rand(6.283), b = Math.acos(rand(-1, 1)), s = sp * rand(0.75, 1);
      g.fx.hot.emit(x, y, z, Math.sin(b) * Math.cos(a) * s, Math.cos(b) * s, Math.sin(b) * Math.sin(a) * s, c.r * 2.4, c.g * 2.4, c.b * 2.4, 1, rand(1.1, 2), rand(1.1, 1.9), -0.3, 3.4);
    }
    g.fx.hot.emit(x, y, z, 0, 0, 0, 3, 2.8, 2.4, 0.8, 16, 0.16);
  }
}
const _q = new THREE.Quaternion(), _v = v3(), _s = v3(), _c = new THREE.Color();
