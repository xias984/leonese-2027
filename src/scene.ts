import * as THREE from 'three';
import type { Game } from './game';
import { Human, OUTFITS, type Outfit } from './human';
import { clamp, damp, v3, type V3 } from './util';
import { sfx } from './audio';
import { leoFit } from './looks';

/** Personaggi della storia. `voce` è l'altezza del bip di dialogo. */
export const CAST = {
  leo: { name: 'Leonardo', fit: OUTFITS.leonardo, color: '#f0a63a', voce: 1 },
  tano: { name: 'Zio Tano', fit: OUTFITS.tano, color: '#c9c4b6', voce: 0.7 },
  nico: { name: 'Nico', fit: OUTFITS.nico, color: '#ff8f70', voce: 1.35 },
  mara: { name: 'Mara', fit: OUTFITS.mara, color: '#7fc4e8', voce: 1.7 },
  rocco: { name: 'Rocco', fit: OUTFITS.rocco, color: '#a6d584', voce: 0.6 },
  ferro: { name: 'Ferro', fit: OUTFITS.ferro, color: '#ff6a55', voce: 0.65 },
  barone: { name: 'Il Barone', fit: OUTFITS.barone, color: '#e6c15a', voce: 0.8 },
  conta: { name: 'Il Contabile', fit: OUTFITS.contabile, color: '#9fc7b0', voce: 1.2 },
} satisfies Record<string, { name: string; fit: Outfit; color: string; voce: number }>;
export type Who = keyof typeof CAST;
const fitOf = (w: Who): Outfit => (w === 'leo' ? leoFit() : CAST[w].fit);
export type Shot = 'primo' | 'largo' | 'alto';
export type Line = [who: Who, text: string, shot?: Shot];
export interface SceneSpec {
  /** Dove sta Leonardo e da che parte guarda. */
  at: V3;
  yaw: number;
  /** Chi è presente oltre a Leonardo; chi parla senza essere presente è al telefono. */
  cast: Who[];
  lines: Line[];
}

/** Scena che ferma il gioco finché non è finita: scenetta con dialoghi oppure film. */
export interface Cut {
  done: boolean;
  /** Il film ha la sua musica: quella del gioco tace. */
  scored?: boolean;
  update(dt: number): void;
  end(): void;
}
const shots = new Map<string, string>();
/** Ritratto: il volto del modello 3D fotografato una volta sola. `fit` serve a chi, in quella scena, è vestito in un altro modo. */
export function portrait(g: Game, w: Who, fit = fitOf(w)): string {
  const key0 = fit.id, old = shots.get(key0);
  if (old) return old;
  const N = 176, r = g.stage.renderer;
  const sc = new THREE.Scene(), h = new Human(fit), k = fit.scale ?? 1;
  h.update(0.5, 0, 0);
  h.root.rotation.y = -0.38;
  const key = new THREE.DirectionalLight(0xffdcb0, 3.4), rim = new THREE.DirectionalLight(0x7fa8d8, 4), amb = new THREE.HemisphereLight(0xb8c4d4, 0x4a3a30, 1.5);
  key.position.set(-1.2, 1.4, 2);
  rim.position.set(1.6, 1.2, -1.6);
  sc.add(h.root, key, rim, amb);
  sc.background = new THREE.Color(0x1c2024);
  const cam = new THREE.PerspectiveCamera(24, 1, 0.1, 10);
  cam.position.set(0, 1.68 * k, 1.55 * k);
  cam.lookAt(0, 1.66 * k, 0);
  const rt = new THREE.WebGLRenderTarget(N, N, { type: THREE.HalfFloatType, samples: 4 }), px = new Uint16Array(N * N * 4);
  r.setRenderTarget(rt);
  r.render(sc, cam);
  r.readRenderTargetPixels(rt, 0, 0, N, N, px);
  r.setRenderTarget(null);
  rt.dispose();
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const x = c.getContext('2d')!, im = x.createImageData(N, N);
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const a = (j * N + i) * 4, b = ((N - 1 - j) * N + i) * 4;
      for (let q = 0; q < 3; q++) { const v = THREE.DataUtils.fromHalfFloat(px[a + q]); im.data[b + q] = 255 * Math.pow(clamp(v / (v * 0.55 + 0.55), 0, 1), 0.4545); }
      im.data[b + 3] = 255;
    }
  x.putImageData(im, 0, 0);
  const url = c.toDataURL('image/jpeg', 0.86);
  shots.set(key0, url);
  return url;
}
export const whoIs = (name: string) => (Object.keys(CAST) as Who[]).find((k) => CAST[k].name === name);

/** Scenetta: attori fermi sul posto, inquadrature alternate, battute da scorrere con un tocco. */
export class Scene implements Cut {
  done = false;
  private people = new Map<Who, { h: Human; pos: V3; yaw: number }>();
  private i = -1;
  private t = 0;
  private shown = 0;
  private side = 1;
  private from = v3();
  private to = v3();
  private look = v3();
  private fov = 32;
  private hid: THREE.Object3D[] = [];
  private blip = 0;
  /** Qualcuno parla senza essere presente: Leonardo tiene il telefono all'orecchio. */
  private remote: boolean;

  constructor(private g: Game, private s: SceneSpec) {
    this.remote = s.lines.some((l) => l[0] !== 'leo' && !s.cast.includes(l[0]));
    const y = s.at.y > 2 ? s.at.y : g.map.ground(s.at.x, s.at.z);
    this.put('leo', v3(s.at.x, y, s.at.z), s.yaw);
    const n = s.cast.length;
    s.cast.forEach((w, i) => {
      const a = s.yaw + (i - (n - 1) / 2) * 0.72, d = 1.95 + (n > 2 ? 0.35 : 0);
      this.put(w, v3(s.at.x + Math.sin(a) * d, y, s.at.z + Math.cos(a) * d), a + Math.PI);
    });
    g.player.peek(null);
    // sgombera il set: chi è troppo vicino sparisce per la durata della scena
    for (const o of [g.player.root, ...g.actors.filter((a) => Math.hypot(a.pos.x - s.at.x, a.pos.z - s.at.z) < 11).map((a) => a.root)]) if (o.visible) { o.visible = false; this.hid.push(o); }
    g.fx.marker(null);
    g.input.clear();
    g.ui.talking(true);
    sfx.engine(false);
    sfx.rotor(0);
    this.next();
  }
  private put(w: Who, pos: V3, yaw: number) {
    const h = new Human(fitOf(w));
    h.root.position.copy(pos);
    h.root.rotation.y = yaw;
    this.g.stage.scene.add(h.root);
    this.people.set(w, { h, pos, yaw });
  }
  private next() {
    this.i++;
    this.t = this.shown = 0;
    const l = this.s.lines[this.i];
    if (!l) { this.end(); return; }
    const [w, text, shot] = l, here = this.people.has(w);
    this.g.ui.talk(CAST[w].name + (here ? '' : ' · al telefono'), portrait(this.g, w), CAST[w].color, text, this.i, this.s.lines.length);
    this.frame(here ? w : 'leo', shot ?? (this.i === 0 ? 'largo' : 'primo'));
  }
  private frame(w: Who, shot: Shot) {
    const p = this.people.get(w)!, k = fitOf(w).scale ?? 1;
    this.side *= -1;
    if (shot === 'primo') {
      const a = p.yaw + this.side * 0.5, head = v3(p.pos.x, p.pos.y + 1.62 * k, p.pos.z);
      this.from.set(head.x + Math.sin(a) * 1.75, head.y + 0.04, head.z + Math.cos(a) * 1.75);
      const b = a - this.side * 0.09;
      this.to.set(head.x + Math.sin(b) * 1.5, head.y - 0.02, head.z + Math.cos(b) * 1.5);
      this.look.copy(head).setY(head.y + 0.02);
      this.fov = 42;
    } else {
      const c = v3(this.s.at.x + Math.sin(this.s.yaw), p.pos.y + 1.15, this.s.at.z + Math.cos(this.s.yaw)), hi = shot === 'alto';
      const a = this.s.yaw + Math.PI / 2 + this.side * 0.25, d = hi ? 9 : 4.7;
      this.from.set(c.x + Math.sin(a) * d, c.y + (hi ? 5 : 0.5), c.z + Math.cos(a) * d);
      const b = a - this.side * 0.18;
      this.to.set(c.x + Math.sin(b) * (d - 0.7), c.y + (hi ? 3.6 : 0.35), c.z + Math.cos(b) * (d - 0.7));
      this.look.copy(c);
      this.fov = hi ? 42 : 38;
    }
    // mai dentro un muro
    for (const q of [this.from, this.to]) {
      const d = q.clone().sub(this.look), l = d.length();
      d.divideScalar(l);
      const m = this.g.map.col.ray(this.look.x, this.look.y, this.look.z, d.x, d.y, d.z, l + 0.2, true) - 0.2;
      if (m < l) q.copy(this.look).addScaledVector(d, Math.max(0.7, m));
    }
  }
  end() {
    if (this.done) return;
    this.done = true;
    for (const p of this.people.values()) this.g.stage.scene.remove(p.h.root);
    for (const o of this.hid) o.visible = true;
    this.g.ui.talking(false);
    this.g.input.clear();
  }
  update(dt: number) {
    const { g } = this, i = g.input, cam = g.stage.cam;
    this.t += dt;
    if (i.hit('Escape')) { this.end(); return; }
    const l = this.s.lines[this.i], text = l[1];
    const n = Math.floor(this.t * 42);
    if (n > this.shown) {
      this.shown = Math.min(text.length, n);
      g.ui.talkText(this.shown);
      if (this.shown < text.length && this.shown > this.blip + 2) sfx.voice(CAST[l[0]].voce);
      this.blip = this.shown;
    }
    const tap = this.t > 0.2 && (i.hit('Space') || i.hit('Enter') || i.click(0));
    if (tap && this.shown < text.length) { this.t = Math.max(this.t, text.length / 42 + 0.01); this.shown = text.length; g.ui.talkText(this.shown); }
    else if (tap || this.t > text.length * 0.075 + 4) { sfx.click(); this.next(); if (this.done) return; }
    const k = 1 - Math.exp(-this.t * 0.35);
    cam.position.lerpVectors(this.from, this.to, k);
    cam.lookAt(this.look.x, this.look.y, this.look.z);
    cam.fov = g.stage.fit(this.fov);
    cam.updateProjectionMatrix();
    const who = this.s.lines[this.i][0];
    for (const [w, p] of this.people) {
      const on = w === who && this.shown < this.s.lines[this.i][1].length;
      p.h.update(dt, 0, 0, { talk: on, phone: w === 'leo' && this.remote });
      p.h.root.rotation.y = damp(p.h.root.rotation.y, p.yaw, 4, dt);
    }
    g.stage.update(dt, this.s.at, g.map);
    g.fx.update(dt, cam);
    g.fx.shade([...this.people.values()].map((p) => ({ x: p.pos.x, y: p.pos.y, z: p.pos.z, w: 1, l: 1, yaw: 0 })));
    g.stage.grade.uniforms.hurt.value = 0;
  }
}
