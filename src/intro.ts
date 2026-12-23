import type { Game } from './game';
import { Human, OUTFITS } from './human';
import { PIAZZA } from './maps';
import { sfx } from './audio';
import { lerp, v3, type V3 } from './util';

interface Card { year: string; age: string; text: string; from: V3; to: V3; at0: V3; at1: V3; sepia: number }
const P = PIAZZA;
export const CARDS: Card[] = [
  {
    year: '1996', age: 'L\'inizio',
    text: 'Sono nato nel 1996. Fin da bambino avevo un solo sogno, cazzo: conquistare tutto il pianeta.',
    from: v3(-95, 46, 118), to: v3(-20, 40, 96), at0: v3(20, 6, 20), at1: v3(10, 6, -10), sepia: 1,
  },
  {
    year: '2009', age: '13 anni',
    text: 'A 13 anni, nel 2009, quattro stronzi di bulli mi hanno preso di mira. Mi hanno fatto mandare tutto affanculo.',
    from: v3(0, 2.2, 84), to: v3(0, 3.4, 58), at0: v3(0, 3, 0), at1: v3(0, 5, 0), sepia: 0.75,
  },
  {
    year: '2014', age: '18 anni',
    text: 'Nel 2014, appena compiuti 18 anni, ho detto basta. Mi sono rialzato, cazzo, e ho iniziato a conquistare il mondo.',
    from: v3(-58, 3, 0), to: v3(-52, 34, -30), at0: v3(-80, 8, -80), at1: v3(-87, 12, -87), sepia: 0.3,
  },
  {
    year: '2027', age: '31 anni',
    text: 'Oggi, a 31 anni, sono il fottuto boss di Leonese, al posto della Corsica. Con la mia gang, la Nova Leone, faccio il culo alle gang di tutto il mondo.',
    from: v3(P.x + 1, 1.5, P.z + 25), to: v3(P.x + 0.5, 1.75, P.z + 18.6), at0: v3(P.x, 2.6, P.z), at1: v3(P.x, 2.3, P.z), sepia: 0,
  },
];
const DUR = 11;

/** Scena introduttiva: quattro inquadrature lente con bande 2.39:1. */
export class Intro {
  private i = -1;
  private t = 0;
  private cast: Human[] = [];
  private over = false;

  constructor(private g: Game, private done: () => void) {
    const row: [keyof typeof OUTFITS, number, number][] = [['leonardo', 0, 15], ['socio', -1.5, 13.8], ['socio2', 1.5, 13.8], ['socio2', -2.9, 12.7], ['socio', 2.9, 12.7], ['socio', -0.8, 12.4], ['socio2', 0.9, 12.2]];
    for (const [o, x, z] of row) {
      const h = new Human(OUTFITS[o], 'fucile');
      h.root.position.set(P.x + x, 0.16, P.z + z);
      g.stage.scene.add(h.root);
      this.cast.push(h);
    }
    g.ui.cinema(true);
    this.next();
  }
  private next() {
    this.i++;
    this.t = 0;
    if (this.i >= CARDS.length) { this.end(); return; }
    const c = CARDS[this.i];
    this.g.ui.card(c.year, c.age, c.text, this.i, CARDS.length);
    sfx.impact();
  }
  private end() {
    if (this.over) return;
    this.dispose();
    this.done();
  }
  dispose() {
    this.over = true;
    for (const h of this.cast) this.g.stage.scene.remove(h.root);
    this.g.ui.cinema(false);
    this.g.stage.grade.uniforms.sepia.value = 0;
  }
  update(dt: number) {
    const { g } = this, i = g.input, cam = g.stage.cam;
    if (i.hit('Escape')) { this.i = CARDS.length; this.end(); return; }
    this.t += dt;
    if (this.t > DUR || (this.t > 0.35 && (i.hit('Space') || i.click(0)))) this.next();
    if (this.over) return;
    const c = CARDS[this.i], k = Math.min(1, this.t / DUR), e = k * k * (3 - 2 * k);
    cam.position.lerpVectors(c.from, c.to, e);
    const a = v3().lerpVectors(c.at0, c.at1, e);
    cam.lookAt(a);
    cam.fov = g.stage.fit(this.i === 3 ? 36 : 44);
    cam.updateProjectionMatrix();
    const u = g.stage.grade.uniforms;
    u.sepia.value = lerp(u.sepia.value, c.sepia, 1 - Math.exp(-4 * dt));
    u.hurt.value = 0;
    this.cast.forEach((h) => h.update(dt, 0, 0));
    g.stage.update(dt, this.i === 3 ? P : a, g.map);
    sfx.music(true);
  }
}
