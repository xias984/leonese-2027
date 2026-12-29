import { COUNTRIES } from './countries';

export type WeaponId = 'pistola' | 'fucile' | 'pompa' | 'plasma' | 'multirazzo' | 'onda';
export type Stat = 'danno' | 'cadenza' | 'caricatore';
export const STATS: Stat[] = ['danno', 'cadenza', 'caricatore'];
export const MAX_LEVEL = 5;
export const CONTINENT_BONUS = 15000;

export interface WeaponDef {
  id: WeaponId;
  name: string;
  desc: string;
  kind: 'colpo' | 'pallettoni' | 'plasma' | 'razzo' | 'onda';
  dmg: number;
  rate: number;
  mag: number;
  reload: number;
  spread: number;
  range: number;
  cost: number;
  up: number;
  exp?: boolean;
  auto: boolean;
}
export const WEAPONS: WeaponDef[] = [
  { id: 'pistola', name: 'Pistola L-9', desc: 'Affidabile e precisa. La prima della Nova Leone.', kind: 'colpo', dmg: 24, rate: 4.2, mag: 14, reload: 1.1, spread: 0.008, range: 110, cost: 0, up: 300, auto: false },
  { id: 'fucile', name: 'Fucile Corso', desc: 'Automatico, compatto, stampato in 3D al porto.', kind: 'colpo', dmg: 18, rate: 9, mag: 32, reload: 1.7, spread: 0.017, range: 140, cost: 0, up: 500, auto: true },
  { id: 'pompa', name: 'Doppietta del Porto', desc: 'Fucile a pompa: devastante da vicino.', kind: 'pallettoni', dmg: 13, rate: 1.4, mag: 7, reload: 2, spread: 0.055, range: 40, cost: 2000, up: 500, auto: false },
  { id: 'plasma', name: 'Fucile al Plasma', desc: 'Sfere di energia che esplodono all\'impatto.', kind: 'plasma', dmg: 46, rate: 5, mag: 24, reload: 1.8, spread: 0.006, range: 120, cost: 6000, up: 1000, exp: true, auto: true },
  { id: 'multirazzo', name: 'Lanciarazzi Multiplo', desc: 'Salva di quattro razzi a ricerca con ampia esplosione.', kind: 'razzo', dmg: 95, rate: 0.85, mag: 3, reload: 2.6, spread: 0.03, range: 160, cost: 12000, up: 1600, exp: true, auto: false },
  { id: 'onda', name: 'Cannone Onda d\'Urto', desc: 'Fronte sonico che travolge tutto ciò che hai davanti.', kind: 'onda', dmg: 150, rate: 1.1, mag: 6, reload: 2.2, spread: 0, range: 24, cost: 20000, up: 2200, exp: true, auto: false },
];
export const W = Object.fromEntries(WEAPONS.map((w) => [w.id, w])) as Record<WeaponId, WeaponDef>;

export type Quality = 'alta' | 'media' | 'bassa';
export type Diff = 'facile' | 'normale' | 'difficile' | 'incubo';
export interface Msg { who: string; text: string; new?: boolean }
interface SaveData {
  money: number;
  owned: WeaponId[];
  levels: Partial<Record<WeaponId, Record<Stat, number>>>;
  conquered: string[];
  done: number[];
  open: boolean;
  sound: boolean;
  quality: Quality;
  /** Attività del mondo aperto già completate, per nome. */
  side: Record<string, number>;
  /** Prima visita al mondo aperto già raccontata. */
  tour: boolean;
  diff: Diff;
  /** Leoni d'oro, segreti e panorami già trovati. */
  found: string[];
  /** Zaino: cibo e kit comprati nei negozi. */
  bag: Record<string, number>;
  /** Vestiti posseduti e indossati. */
  looks: string[];
  look: string;
  garage: string[];
  /** Potenziamenti dell'officina e gadget. */
  extra: string[];
  msgs: Msg[];
  calls: string[];
  /** Ultimo checkpoint raggiunto: si riprende da qui anche dopo aver chiuso il gioco. */
  resume: { n: number; cp: number } | null;
  /** Soprannome mostrato all'amico in co-op. */
  nick: string;
}
const KEY = 'leonese2027';
const fresh = (): SaveData => ({ money: 1500, owned: ['pistola', 'fucile'], levels: {}, conquered: [], done: [], open: false, side: {}, tour: false, diff: 'facile', found: [], nick: '', bag: { panino: 1 }, looks: ['classico'], look: 'classico', garage: [], extra: [], msgs: [], calls: [], resume: null, sound: true, quality: matchMedia('(pointer: coarse)').matches ? 'bassa' : 'alta' });

class Save {
  d: SaveData = fresh();
  constructor() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) ?? 'null');
      if (s && typeof s === 'object') this.d = { ...fresh(), ...s };
    } catch {
      /* salvataggio assente o illeggibile: si riparte da zero */
    }
  }
  write() {
    try {
      localStorage.setItem(KEY, JSON.stringify(this.d));
    } catch {
      /* archiviazione non disponibile: si gioca senza salvataggio */
    }
  }
  /** Nuova campagna: azzera i progressi, conserva le preferenze. */
  reset() {
    this.d = { ...fresh(), sound: this.d.sound, quality: this.d.quality, diff: this.d.diff };
    this.write();
  }
  level(w: WeaponId, s: Stat) {
    return this.d.levels[w]?.[s] ?? 0;
  }
  upCost(w: WeaponId, s: Stat) {
    return W[w].up * (this.level(w, s) + 1);
  }
  upgrade(w: WeaponId, s: Stat) {
    const c = this.upCost(w, s);
    if (!this.d.owned.includes(w) || this.level(w, s) >= MAX_LEVEL || this.d.money < c) return false;
    this.d.money -= c;
    const l = (this.d.levels[w] ??= { danno: 0, cadenza: 0, caricatore: 0 });
    l[s]++;
    this.write();
    return true;
  }
  buy(w: WeaponId) {
    if (this.d.owned.includes(w) || this.d.money < W[w].cost) return false;
    this.d.money -= W[w].cost;
    this.d.owned.push(w);
    this.write();
    return true;
  }
  pay(n: number) {
    if (this.d.money < n) return false;
    this.earn(-n);
    return true;
  }
  has(x: string) {
    return this.d.extra.includes(x);
  }
  earn(n: number) {
    this.d.money += Math.round(n);
    this.write();
  }
  dmg(w: WeaponId) {
    return W[w].dmg * (1 + 0.2 * this.level(w, 'danno'));
  }
  rate(w: WeaponId) {
    return W[w].rate * (1 + 0.1 * this.level(w, 'cadenza'));
  }
  mag(w: WeaponId) {
    return Math.round(W[w].mag * (1 + 0.2 * this.level(w, 'caricatore')));
  }
  /** Forza d'attacco della banda: armi possedute, potenziamenti e territori. */
  power() {
    let p = 40;
    for (const w of this.d.owned) {
      p += { pistola: 10, fucile: 20, pompa: 50, plasma: 130, multirazzo: 200, onda: 260 }[w];
      for (const s of STATS) p += this.level(w, s) * (W[w].exp ? 16 : 9);
    }
    return p + this.d.conquered.length * 5;
  }
  /** Registra la conquista; se il continente è completo versa il bonus e ne restituisce il nome. */
  conquer(id: string): string | null {
    const c = COUNTRIES.find((k) => k.id === id);
    if (!c || this.d.conquered.includes(id)) return null;
    this.d.conquered.push(id);
    const full = COUNTRIES.every((k) => k.continent !== c.continent || this.d.conquered.includes(k.id));
    if (full) this.d.money += CONTINENT_BONUS;
    this.write();
    return full ? c.continent : null;
  }
}
export const save = new Save();
