import type { Game } from './game';
import type { Goon } from './actors';
import { dist2D, pick } from './util';

/** Battute da strada nel mezzo dell'azione: rare, brevi e mai sopra una frase della storia. */
const LINES = {
  allarme: ['Eccolo, lo stronzo! Addosso!', 'È Leonardo! Spaccategli il culo!', 'Che cazzo ci fai qui, coglione?', 'Hai sbagliato quartiere, testa di cazzo!', 'Ferro paga bene per la tua testa, merda!', 'Oh, guarda che faccia di culo è arrivata!', 'Chiamate gli altri, cazzo! Muovetevi!'],
  colpito: ['Ahia, porca puzzola!', 'Mi ha preso, \'sto bastardo!', 'Cazzo, brucia!', 'Copritemi, coglioni!', 'Ma chi cazzo mi ha detto di venire?', 'Il ginocchio, cazzo, il ginocchio!'],
  caduto: ['Hanno steso il mio socio, bastardi!', 'Cazzo, siamo sempre di meno!', 'Io per questa paga di merda non muoio!', 'Ritirata! No, aspetta… dove cazzo si va?'],
  socio: ['Beccato, stronzo!', 'E uno! Avanti il prossimo coglione!', 'Mangia l\'asfalto, pezzo di merda!', 'Capo, li stiamo rompendo in due!', 'Nova Leone, cazzo! NOVA LEONE!', 'Tornatene da Ferro a piangere, sfigato!'],
  botto: ['Porca miseria, la macchina!', 'Chi cazzo ha messo qui \'sto coso?', 'Mara mi ammazza. Mi ammazza, cazzo.', 'Tranquilli, era già ammaccata!', 'Cazzo, che botta!'],
  pedone: ['Ma sei scemo?!', 'Guarda dove cazzo vai!', 'La patente l\'hai trovata nelle patatine, coglione?', 'Vaffanculo, mi hai quasi ammazzato!'],
};
export type Bark = keyof typeof LINES;
let next = 0;
const last = new Map<Bark, string>();
export function bark(g: Game, k: Bark, who: string, at?: { x: number; z: number }, odds = 1) {
  // un orologio reale: quello di gioco riparte a ogni missione
  const now = performance.now() / 1000;
  if (now < next || g.mode !== 'play' || g.scene || g.inside || !g.ui.quiet || Math.random() > odds || (at && dist2D(at, g.player.pos) > 42)) return;
  next = now + 8;
  const t = pick(LINES[k].filter((l) => l !== last.get(k)));
  last.set(k, t);
  g.ui.say(who, t, 2.4);
}
export const barkGoon = (g: Game, k: Bark, a: Goon, odds = 1) => { if (!a.boss) bark(g, k, a.name.replace(/^(Scagnozzo|Teppista|Gorilla) /, ''), a.pos, odds); };
