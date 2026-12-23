import * as THREE from 'three';
import type { Game } from './game';
import type { Ladder } from './sites';
import { FORT, PIAZZA } from './maps';
import { cached, dist2D, euro, v3, type V3 } from './util';
import { save } from './weapons';
import { sfx } from './audio';

export type FindKind = 'leone' | 'segreto' | 'vista';
export interface Find { id: string; kind: FindKind; name: string; text: string; pos: V3 }
/** Simbolo di ciò che resta da scoprire su radar e mappa. */
export const FIND: Record<FindKind, { icon: string; color: string; one: string; all: string }> = {
  leone: { icon: 'L', color: '#ffd35a', one: 'Leone d\'oro', all: 'Leoni d\'oro' },
  segreto: { icon: '?', color: '#d8b4ff', one: 'Segreto', all: 'Segreti di Leonese' },
  vista: { icon: '▲', color: '#7fe0ff', one: 'Punto panoramico', all: 'Punti panoramici' },
};
const REWARD: Record<FindKind, number> = { leone: 150, segreto: 400, vista: 500 };

const SECRETS: [name: string, x: number, z: number, text: string][] = [
  ['Il cortile del 2009', -29, -102, 'Qui quei bastardi mi rubavano la merenda. Adesso c\'è una targa col mio nome. E una panchina, cazzo, comodissima.'],
  ['La prima cassa', 44, -87, 'La mia prima base: tre assi, un chiodo e un cartello con scritto "Fuori dai coglioni".'],
  ['Radio Nova', -87, -44, 'L\'antenna pirata di Mara. Di notte trasmette liscio e insulti a quello stronzo di Ferro.'],
  ['La moneta nella fontana', -21, -21, 'A nove anni ho lanciato una moneta chiedendo il mondo intero. Ci stiamo lavorando.'],
  ['Il murale nascosto', 29, -44, 'Un leone alto tre piani. L\'artista non ha mai firmato, ma ha lo stesso zainetto di Nico.'],
  ['L\'orologio fermo', 102, -29, 'Segna sempre le 20:27. Tano dice che è rotto. Io dico che è un segno, cazzo.'],
  ['La porta senza casa', -102, 29, 'Una porta, nessun muro. I ragazzi la aprono lo stesso, per educazione.'],
  ['L\'albero del sogno', 99, 41, 'Ho inciso un planisfero nella corteccia. Mancava l\'Oceania: lo spazio era finito.'],
  ['Il campetto dei draghi', -87, 102, 'Partite infinite fino al buio, stinchi sfasciati e parolacce. Il pallone è ancora su quel tetto di merda.'],
  ['Container 1996', 21, 97, 'Numero di serie 1996, il mio anno. Dentro: figurine, un guantone e una mappa.'],
  ['Messaggio in bottiglia', 6, 121, '"Se trovi questo, il mare ti deve un favore. E chi l\'ha buttata è un coglione che inquina."'],
  ['La panchina di Tano', 121, 6, 'Ogni alba Tano si siede qui e decide che oggi andrà bene. Ha quasi sempre ragione, il vecchio bastardo.'],
];
/** Vicoli e angoli dove stanno i leoni; gli altri cinque sono sui tetti panoramici. */
const LIONS: [number, number][] = [
  [-29, -87], [29, -87], [-87, -29], [29, -29], [87, -29], [-87, 29], [-29, 29], [29, 29], [-87, 87], [-29, 87], [87, 87],
  [101, 15], [41, 79], [71, -101], [FORT.x + 13, FORT.z + 14],
];
export const TOTAL: Record<FindKind, number> = { leone: LIONS.length + 5, segreto: SECRETS.length, vista: 5 };
export const count = (k: FindKind) => save.d.found.filter((f) => f.startsWith(k)).length;
export const foundAll = () => count('leone') + count('segreto') + count('vista');
export const findAll = () => TOTAL.leone + TOTAL.segreto + TOTAL.vista;
/** Traguardi della collezione. */
const MILES: [n: number, money: number, text: string][] = [
  [5, 1000, 'Cinque leoni: la città ti sorride.'], [10, 2500, 'Dieci leoni: metà collezione!'], [15, 4000, 'Quindici leoni: ne mancano solo cinque.'], [20, 8000, 'Tutti e venti! Hai sbloccato il completo "Leone d\'Oro".'],
];

const lion = () => cached('leone', (s) => {
  s.cyl('matte', 0x2a2622, 0.24, 0.28, 0.16, 0, 0.08, 0, undefined, 18);
  s.cap('gloss', 0xe0a72e, 0.12, 0.26, 0, 0.42, -0.02, [Math.PI / 2, 0, 0]);
  s.sph('gloss', 0xb57a1c, 0.17, 0, 0.56, 0.17, [1, 1, 0.7]);
  s.sph('gloss', 0xf0bd48, 0.1, 0, 0.57, 0.27);
  for (const x of [-0.08, 0.08]) { s.cyl('gloss', 0xe0a72e, 0.035, 0.045, 0.28, x, 0.28, 0.14); s.cyl('gloss', 0xe0a72e, 0.045, 0.045, 0.28, x, 0.28, -0.16); }
  s.cyl('gloss', 0xe0a72e, 0.012, 0.018, 0.36, 0, 0.56, -0.32, [-0.7, 0, 0]);
  s.cyl('glow', 0xffc23c, 0.3, 0.3, 0.02, 0, 0.01, 0, undefined, 24, 1.8);
});
const totem = () => cached('totem', (s) => {
  s.cyl('metal', 0x2a2d33, 0.22, 0.3, 0.22, 0, 0.11, 0, undefined, 6);
  s.cyl('glow', 0xb48aff, 0.24, 0.24, 0.02, 0, 0.23, 0, undefined, 6, 2);
  s.add('glow', new THREE.OctahedronGeometry(0.24), 0xb48aff, { p: [0, 1.15, 0], s: [1, 1.5, 1] }, 1.3);
  s.add('glow', new THREE.TorusGeometry(0.42, 0.012, 6, 32), 0xe2d0ff, { p: [0, 1.15, 0], r: [Math.PI / 2.4, 0, 0] }, 1.6);
}, false);

/** Tutto ciò che c'è da scoprire in città. Gli oggetti esistono solo quando Leonardo è nei paraggi. */
export class Explorer {
  finds: Find[] = [];
  private live = new Map<string, THREE.Group>();
  private t = 0;
  constructor(private g: Game) {
    const nav = g.map.nav;
    nav.flow(PIAZZA.x, 0);
    const fit = (x: number, z: number, any = false) => {
      for (let r = 0; r < 24; r += 1)
        for (let a = 0; a < 12; a++) {
          const px = x + Math.cos(a * 0.5236) * r, pz = z + Math.sin(a * 0.5236) * r;
          if (nav.free(px, pz) && (any || nav.reachable(px, pz))) return v3(px, g.map.ground(px, pz), pz);
        }
      return v3(x, g.map.ground(x, z), z);
    };
    LIONS.forEach(([x, z], i) => this.finds.push({ id: `leone${i}`, kind: 'leone', name: 'Leone d\'oro', text: '', pos: fit(x, z, i === LIONS.length - 1) }));
    g.map.ladders.forEach((l, i) => {
      // sul tetto, lontano dalla scala: bisogna attraversarlo
      const side = v3(l.out.z, 0, -l.out.x);
      this.finds.push({ id: `leone${LIONS.length + i}`, kind: 'leone', name: 'Leone d\'oro', text: '', pos: l.roof.clone().addScaledVector(l.out, -7).addScaledVector(side, i % 2 ? 2.5 : -2.5) });
      this.finds.push({ id: `vista-${l.id}`, kind: 'vista', name: l.name, text: '', pos: l.scope });
    });
    SECRETS.forEach(([name, x, z, text], i) => this.finds.push({ id: `segreto${i}`, kind: 'segreto', name, text, pos: fit(x, z) }));
  }
  has(id: string) { return save.d.found.includes(id); }
  /** Un leone compare sulla mappa solo dopo aver visto la zona dall'alto o con lo scanner. */
  known(f: Find) {
    return f.kind !== 'leone' || save.has('scanner') || this.g.map.ladders.some((l) => this.has('vista-' + l.id) && dist2D(l.base, f.pos) < 62);
  }
  left() { return this.finds.filter((f) => !this.has(f.id)); }
  nearest(k?: FindKind) {
    const p = this.g.player.pos;
    return this.left().filter((f) => !k || f.kind === k).sort((a, b) => dist2D(a.pos, p) - dist2D(b.pos, p))[0];
  }
  private drop(id: string) {
    const m = this.live.get(id);
    if (m) { this.g.stage.scene.remove(m); this.live.delete(id); }
  }
  show(on: boolean) { for (const m of this.live.values()) m.visible = on; }
  update(dt: number) {
    const g = this.g, pl = g.player;
    if ((this.t -= dt) <= 0) {
      this.t = 0.5;
      for (const f of this.finds) {
        if (f.kind === 'vista') continue;
        const want = !this.has(f.id) && dist2D(f.pos, pl.pos) < 70;
        if (want === this.live.has(f.id)) continue;
        if (!want) { this.drop(f.id); continue; }
        const m = f.kind === 'leone' ? lion() : totem();
        m.position.copy(f.pos);
        g.stage.scene.add(m);
        this.live.set(f.id, m);
      }
    }
    for (const [id, m] of this.live) {
      m.rotation.y += dt * 1.2;
      if (pl.vehicle || pl.dead || Math.abs(pl.pos.y - m.position.y) > 1.8 || dist2D(pl.pos, m.position) > (pl.car ? 2.6 : 1.5)) continue;
      this.found(this.finds.find((f) => f.id === id)!);
    }
  }
  found(f: Find) {
    const g = this.g;
    if (this.has(f.id)) return;
    this.drop(f.id);
    save.d.found.push(f.id);
    g.fx.sparks(v3(f.pos.x, f.pos.y + 0.8, f.pos.z), 22, f.kind === 'leone' ? 0xffc23c : 0xb48aff, 4);
    const n = count(f.kind);
    g.reward(REWARD[f.kind], FIND[f.kind].one);
    sfx.check();
    if (f.kind === 'leone') {
      g.ui.toast(`Leone d'oro ${n} di ${TOTAL.leone}`, 2.4);
      const m = MILES.find((k) => k[0] === n);
      if (m) {
        g.reward(m[1], 'Collezione');
        g.ui.banner(`${n} leoni d'oro`, `${m[2]} ${euro(m[1])}`);
        sfx.fanfare();
        if (n === TOTAL.leone && !save.d.looks.includes('oro')) save.d.looks.push('oro');
        g.sms('Zio Tano', n === TOTAL.leone ? 'Venti leoni su venti. Li avevo nascosti io, uno per ogni anno in cui mi hai rotto i coglioni crescendo. Nel guardaroba c\'è un regalo.' : `Hai trovato ${n} leoni. Continua, cazzo: il più bello è sempre il prossimo.`);
      }
    } else if (f.kind === 'segreto') {
      g.ui.banner('Segreto scoperto', f.name);
      g.ui.say('Leonardo', f.text, 7);
    }
    save.write();
  }
  /** Cannocchiale: giro panoramico e zona rivelata sulla mappa. */
  view(l: Ladder) {
    const g = this.g, first = !this.has('vista-' + l.id);
    g.panorama(l, () => {
      if (first) this.found(this.finds.find((f) => f.id === 'vista-' + l.id)!);
      const n = this.left().filter((f) => f.kind !== 'vista' && dist2D(f.pos, l.base) < 62).length;
      g.ui.banner(l.name, n ? `${n === 1 ? 'Una cosa' : n + ' cose'} da scoprire qui attorno: ora ${n === 1 ? 'è' : 'sono'} sulla mappa` : 'In questa zona hai trovato tutto');
    });
  }
  dispose() { for (const id of [...this.live.keys()]) this.drop(id); }
}
