import { save, type Diff } from './weapons';

/** Tutto ciò che cambia con la difficoltà, in un posto solo. */
export interface Rules {
  name: string;
  info: string;
  /** Moltiplicatori su numero, precisione, danni e salute dei nemici. */
  foes: number; acc: number; dmg: number; foeHp: number;
  /** Salute di Leonardo, ricarica al secondo e secondi di attesa dopo un colpo. */
  hp: number; regen: number; delay: number;
  /** Tempi delle missioni e durata delle difese. */
  time: number; hold: number;
  /** Danni da caduta per metro oltre la soglia, e tetto massimo in frazione della salute. */
  fall: number; fallMax: number;
  /** Quante volte ci si rialza sul posto prima di tornare al checkpoint. */
  revive: number;
}
export const RULES: Record<Diff, Rules> = {
  facile: { name: 'Facile', info: 'Meno nemici e meno precisi, più salute e più tempo. Ti rialzi due volte per checkpoint.', foes: 0.55, acc: 0.5, dmg: 0.5, foeHp: 0.7, hp: 160, regen: 20, delay: 2.5, time: 1.6, hold: 0.7, fall: 3, fallMax: 0.6, revive: 2 },
  normale: { name: 'Normale', info: 'Una sfida equilibrata. Ti rialzi una volta per checkpoint.', foes: 0.8, acc: 0.75, dmg: 0.8, foeHp: 0.9, hp: 120, regen: 12, delay: 4, time: 1.25, hold: 0.9, fall: 5, fallMax: 1, revive: 1 },
  difficile: { name: 'Difficile', info: 'Tanti nemici, mira precisa e tempi stretti.', foes: 1, acc: 1, dmg: 1, foeHp: 1, hp: 100, regen: 9, delay: 5, time: 1, hold: 1, fall: 7.5, fallMax: 9, revive: 0 },
  incubo: { name: 'Incubo', info: 'Bande più numerose, dure e precise. Poca salute, tempi strettissimi, nessuno ti rialza.', foes: 1.35, acc: 1.3, dmg: 1.4, foeHp: 1.3, hp: 80, regen: 6, delay: 7, time: 0.85, hold: 1.2, fall: 9, fallMax: 9, revive: 0 },
};
export const DIFFS = Object.keys(RULES) as Diff[];
export const rules = () => RULES[save.d.diff] ?? RULES.facile;
/** Adatta un gruppo alla difficoltà: si sfoltisce, ma resta sempre almeno un nemico, oppure si allunga ripetendo i tipi già presenti. */
export const thin = <T>(l: T[]) => Array.from({ length: l.length && Math.max(1, Math.round(l.length * rules().foes)) }, (_, i) => l[i % l.length]);
/** Altezza da cui si cade senza farsi male. */
export const SAFE_FALL = 3.2;
export const fallDamage = (h: number, maxHp: number) => (h <= SAFE_FALL ? 0 : Math.min((h - SAFE_FALL) * rules().fall, maxHp * rules().fallMax));
