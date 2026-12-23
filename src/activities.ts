import type { Game } from './game';
import { Car } from './car';
import type { CarKind } from './carmodels';
import { CARS } from './carmodels';
import { HELIPAD, SPOTS } from './maps';
import { RC, route, snap } from './roads';
import type { Line, Who } from './scene';
import { anyCar, chase, clear, deliver, escort, free, gather, hold, hunter, mix, near, race, reach, refill, steal, supplies, tail, talk, wait, type Goal, type Script } from './tasks';
import { dist2D, euro, pick, rand, v3, type V3 } from './util';
import { save } from './weapons';
import { sfx } from './audio';
import { rules } from './rules';

/** Punto di interesse su radar, mappa e strada. */
export interface Place { id: string; name: string; icon: string; color: string; pos: V3 }
interface Activity extends Place {
  who: Who;
  pay: number;
  before: Line[];
  after: Line[];
  lost: string;
  run(g: Game, n: number): Goal;
  /** Attività pacifica: niente nemici, armi riposte. */
  calm?: boolean;
}
const T = 'att';
const cross = (g: Game, lo: number, hi: number) => {
  const l = RC.flatMap((x) => RC.map((z) => v3(x, 0, z))).filter((q) => { const d = dist2D(q, g.player.pos); return d > lo && d < hi; });
  return pick(l.length ? l : [v3(0, 0, 0)]);
};
/** Lato strada di un tratto a caso, a una certa distanza. */
export function kerb(g: Game, lo: number, hi: number): { p: V3; yaw: number } {
  for (let i = 0; i < 40; i++) {
    const c = pick(RC), v = pick([-87, -29, 29, 87]) + rand(-12, 12), vert = Math.random() > 0.5, d = Math.random() > 0.5 ? 1 : -1;
    const p = vert ? v3(c - d * 5.6, 0, v) : v3(v, 0, c + d * 5.6), q = dist2D(p, g.player.pos);
    if (q < lo || q > hi || Math.abs(p.x) > 119 || Math.abs(p.z) > 119 || Object.values(SPOTS).some((s) => dist2D(s, p) < 9)) continue;
    if (g.map.col.boxes.some((b) => !b.car && p.x > b.x0 - 3 && p.x < b.x1 + 3 && p.z > b.z0 - 3 && p.z < b.z1 + 3 && b.y0 < 2)) continue;
    return { p, yaw: vert ? (d > 0 ? 0 : Math.PI) : (d * Math.PI) / 2 };
  }
  return { p: v3(-52.4, 0, 0), yaw: Math.PI };
}
/** Fa trovare un'auto libera vicino, se in giro non ce ne sono. */
function ready(g: Game, kind: CarKind) {
  if (g.player.car || g.cars.some((c) => !c.dead && !c.sealed && c.driver === 'nessuno' && dist2D(c.pos, g.player.pos) < 16)) return;
  const k = kerb(g, 5, 30);
  if (dist2D(k.p, g.player.pos) < 31) g.car(kind, k.p.x, k.p.z, k.yaw, undefined, T);
}

export const ACTIVITIES: Activity[] = [
  {
    id: 'gara', name: 'Corsa dei Mille', icon: 'C', color: '#ff8f3c', pos: SPOTS.gara, who: 'nico', pay: 1200,
    before: [['nico', 'Capo! Quegli sboroni del porto dicono di essere i più veloci di Leonese.', 'largo'], ['leo', 'E tu che cazzo gli hai detto?'], ['nico', 'Che tu gli fai il culo a occhi chiusi. Ehm… però tienili aperti, eh!']],
    after: [['nico', 'Li hai umiliati, cazzo! Stanno ancora raccogliendo i pezzi del loro orgoglio.'], ['leo', 'Digli che la prossima volta parto con calma, così non piangono.']],
    lost: 'Troppo lento: quegli stronzi del porto si pisciano sotto dal ridere',
    *run(g, n) {
      const c = g.car('sportiva', -5.7, 84, 0, 0xa8701c, T);
      if (!(yield* steal(g, c, 'Sali sulla Falco GT'))) return false;
      for (const k of ['3', '2', '1']) { g.ui.banner(k); sfx.click(); yield* wait(g, 0.7); }
      g.ui.banner('Via!');
      sfx.horn();
      const laps = [[v3(0, 0, 104), v3(58, 0, 116), v3(116, 0, 87), v3(116, 0, 29), v3(58, 0, 0), v3(0, 0, 0), v3(-58, 0, -29), v3(-58, 0, 29), v3(-29, 0, 58), v3(0, 0, 84)], [v3(0, 0, 104), v3(-58, 0, 116), v3(-116, 0, 58), v3(-116, 0, -29), v3(-58, 0, -58), v3(0, 0, -58), v3(58, 0, -29), v3(58, 0, 29), v3(29, 0, 58), v3(0, 0, 84)]];
      return yield* race(g, laps[n % 2], Math.max(15, 22 - n), 5, 'Corsa dei Mille: passa dai checkpoint');
    },
  },
  {
    id: 'furto', name: 'Auto su commissione', icon: 'A', color: '#58c4e8', pos: SPOTS.furto, who: 'mara', pay: 1400,
    before: [['mara', 'Leo, ho un cliente rompicoglioni: vuole un\'auto e la vuole intera.', 'largo'], ['leo', 'Intera quanto, cazzo?'], ['mara', 'Intera che se me la strisci ti trattengo i soldi e ti prendo a chiavi inglesi. Vai piano, se sai come si fa.']],
    after: [['mara', 'Motore perfetto. Tu invece fai schifo, sembri uscito da una lavatrice.'], ['leo', 'È il vento della velocità, Mara. Vaffanculo.']],
    lost: 'L\'auto è un rottame: il cliente ti ha mandato affanculo',
    *run(g, n) {
      const kind = (['sportiva', 'suv', 'blindata', 'taxi'] as CarKind[])[n % 4], k = kerb(g, 60, 190);
      const c = g.car(kind, k.p.x, k.p.z, k.yaw, undefined, T);
      c.hp = c.maxHp = c.maxHp * 1.5;
      g.ui.say('Mara', `Cerco una ${CARS[kind].name}. Te la segno sulla mappa.`, 5);
      g.squad(n ? ['scagnozzo', 'scagnozzo', 'rapido'] : ['scagnozzo', 'scagnozzo'], k.p.x, k.p.z, 7, false, T);
      if (!(yield* steal(g, c, `Ruba la ${CARS[kind].name}`))) return false;
      g.ui.say('Leonardo', 'Fregata! Adesso senza un graffio… più o meno, cazzo.', 3);
      if (n) { g.later(4, () => hunter(g, T)); }
      if (!(yield* deliver(g, c, SPOTS.officina, 'Porta l\'auto all\'Officina di Mara', 110))) return false;
      const extra = Math.round((c.hp / c.maxHp) * CARS[kind].value);
      g.player.exitCar(true);
      c.gone = true;
      g.reward(extra, 'Bonus carrozzeria');
      return true;
    },
  },
  {
    id: 'scorta', name: 'Scorta Zio Tano', icon: 'S', color: '#c9c4b6', pos: SPOTS.scorta, who: 'tano', pay: 1700,
    before: [['tano', 'Ragazzo, devo andare a trovare la mia vecchia maestra. Compie cento anni, la vecchia roccia.', 'largo'], ['leo', 'E serve una cazzo di scorta per una torta?'], ['tano', 'Gli Zero9 sanno dove passo, \'sti infami. E la torta è alla crema: se me la schiacciano faccio una strage.']],
    after: [['tano', 'La torta è salva e il mio culo pure. In quest\'ordine d\'importanza.'], ['leo', 'Quando vuoi, Zio.']],
    lost: 'L\'auto di Tano è una carcassa: lui sta bene, la torta è andata a farsi fottere',
    *run(g, n) {
      const c = g.car('blindata', -60.7, -34, 0, 0x101113, T);
      c.hp = c.maxHp = 1300;
      refill(g, 3);
      const to = pick([v3(29, 0, 58), v3(58, 0, 87), v3(29, 0, -58)]);
      const way = route(c.pos, to), at = (t: number) => { const i = Math.max(1, Math.min(way.length - 2, Math.round((way.length - 1) * t))); return way[i]; };
      return yield* escort(g, c, to, 'Scorta l\'auto di Zio Tano', [{ at: at(0.4), kinds: mix(4 + n, 'scagnozzo', 'rapido') }, { at: at(0.8), kinds: [...mix(4 + n, 'scagnozzo', 'rapido'), 'gorilla'] }]);
    },
  },
  {
    id: 'corriere', name: 'Segui il corriere', icon: 'P', color: '#c79be8', pos: SPOTS.corriere, who: 'nico', pay: 1500,
    before: [['nico', 'Vedi quel furgone? Porta la paga di tutti gli stronzi degli Zero9.', 'largo'], ['leo', 'Allora lo fermiamo a cannonate.'], ['nico', 'No, cazzo! Lo seguiamo zitti zitti fino al nascondiglio. Poi li lasciamo tutti in mutande.'], ['leo', 'Nico, a volte sei quasi meno coglione del solito.']],
    after: [['nico', 'Hai visto che facce di merda? Senza paga nessuno vuole più lavorare per Ferro!']],
    lost: 'Il corriere ti ha fregato come un pivello',
    *run(g, n) {
      const c = g.car('furgone', -44, 55.3, -Math.PI / 2, 0x4d6070, T);
      ready(g, 'berlina');
      yield* anyCar(g, 'Prendi un\'auto per il pedinamento');
      if (g.quit) return false;
      const ends = pick([[v3(-58, 0, 58), v3(-58, 0, 0), v3(0, 0, 0), v3(0, 0, -58), v3(58, 0, -58), v3(58, 0, -29)], [v3(-58, 0, 58), v3(-116, 0, 58), v3(-116, 0, 0), v3(-58, 0, 0), v3(0, 0, 0), v3(0, 0, 58), v3(29, 0, 58)]]);
      c.setNodes([v3(-44, 0, 58), ...ends]);
      c.lawful = false;
      if (!(yield* tail(g, c, 'Segui il corriere senza farti scoprire'))) return false;
      const p = c.pos.clone();
      g.ui.banner('Il nascondiglio!');
      g.squad([...mix(4 + n, 'scagnozzo', 'rapido'), 'gorilla'], p.x, p.z, 11, true, T);
      if (!(yield* clear(g, T, 'Metti fuori gioco le guardie', p))) return false;
      return yield* gather(g, 'borsa', [0, 1, 2].map(() => free(g, p.x, p.z, 11)), 'Raccogli le borse della paga');
    },
  },
  {
    id: 'bersaglio', name: 'Bersaglio: il Contabile', icon: 'B', color: '#ff6a55', pos: SPOTS.bersaglio, who: 'rocco', pay: 1900,
    before: [['rocco', 'Il Contabile di Ferro è in città. Quel verme ha il libro con tutti i loro sporchi segreti.', 'largo'], ['leo', 'Dove cazzo sta?'], ['rocco', 'In giro su un\'auto blindata. Appena ti vede se la fa addosso e scappa. Fermalo e prendi il libro.']],
    after: [['conta', 'Va bene, cazzo, va bene! Il libro è tuo! Ma non toccarmi gli occhiali!', 'primo'], ['leo', 'Vai a casa e cambia lavoro, coglione. Magari insegna matematica.']],
    lost: 'Il Contabile se l\'è squagliata, quel verme',
    *run(g, n) {
      ready(g, 'sportiva');
      yield* anyCar(g, 'Prendi un\'auto veloce');
      if (g.quit) return false;
      const q = cross(g, 40, 90), c = g.car('blindata', q.x, q.z, 0, 0x2a1b1d, T);
      c.hp = c.maxHp = 420 + n * 60;
      c.wander(q, v3(q.x, 0, q.z + (q.z > 60 ? -58 : 58)));
      if (n) hunter(g, T);
      return yield* chase(g, c, 'Ferma l\'auto del Contabile');
    },
  },
  {
    id: 'difesa', name: 'Difendi il Faro', icon: 'D', color: '#7ddc8a', pos: SPOTS.difesa, who: 'mara', pay: 1800,
    before: [['mara', 'Sto montando un\'antenna: così entriamo nella chat di quei coglioni degli Zero9.', 'largo'], ['leo', 'Quanto ti serve?'], ['mara', 'Meno di un minuto. Il problema è che la vedono anche loro, \'sti bastardi.'], ['leo', 'Che vengano. Tu avvita, a prenderli a calci in culo pensiamo noi.']],
    after: [['mara', 'Antenna accesa! Senti che roba: si mandano affanculo per chi deve lavare i piatti.'], ['leo', 'Informazione del cazzo. La adoro.']],
    lost: 'L\'antenna è rimasta spenta. Che figura di merda',
    *run(g, n) {
      const p = v3(-66.8, 0, 32), m = g.prop('centralina', p.x, p.z, 0);
      refill(g, 3);
      supplies(g, -64, 38);
      const ok = yield* hold(g, SPOTS.difesa, 17, 42, 'Difendi l\'antenna', mix(4 + Math.min(4, n), 'scagnozzo', 'rapido'), T, 11, 9);
      g.unprop(m);
      return ok && (yield* clear(g, T, 'Elimina gli ultimi assalitori'));
    },
  },
  {
    id: 'consegne', name: 'Pizza Express', icon: 'Z', color: '#ffd35a', pos: SPOTS.consegne, who: 'nico', pay: 1100,
    before: [['nico', 'Emergenza! Quel drone di merda delle pizze è finito nella fontana.', 'largo'], ['leo', 'Io sono il boss di Leonese, Nico. Non porto le cazzo di pizze.'], ['nico', 'Le pizze sono per i nostri ragazzi. E una è per te, doppia mozzarella.'], ['leo', '…Dammi quelle cazzo di chiavi.']],
    after: [['nico', 'Tutte calde! La tua però l\'ho assaggiata. Un pochino.'], ['leo', 'Nico, brutto stronzo, manca metà pizza.']],
    lost: 'Pizze fredde come il marmo: ti hanno mandato a cagare in quattro lingue',
    *run(g, n) {
      ready(g, 'taxi');
      yield* anyCar(g, 'Prendi un\'auto per le consegne');
      if (g.quit) return false;
      const end = g.time + Math.max(80, 115 - n * 6) * rules().time, tot = 4;
      for (let i = 0; i < tot; i++) {
        const { p } = kerb(g, 45, 120), m = g.prop('pizza', p.x, p.z, 2.6);
        const ok = yield* reach(g, p, 5.5, `Consegna la pizza ${i + 1} di ${tot}`, Math.max(1, end - g.time), true);
        g.unprop(m);
        if (!ok) return false;
        g.reward(120, 'Mancia');
        g.ui.toast(pick(['Buon appetito un cazzo, è tiepida!', 'Era ora, porca miseria, stavo morendo di fame!', 'Grazie boss, sei un fottuto mito!', 'Tieni il resto e levati dal cazzo!']), 1.6);
      }
      return true;
    },
  },
  {
    id: 'avamposto', name: 'Smantella il covo', icon: 'X', color: '#e0705a', pos: SPOTS.avamposto, who: 'rocco', pay: 1700,
    before: [['rocco', 'Ferro ha piazzato un generatore per il suo nuovo covo di merda. Lo spegniamo?', 'largo'], ['leo', 'Con le cattive, cazzo.']],
    after: [['rocco', 'Pulito. Adesso quello stronzo deve comprare un altro generatore. E un altro covo.']],
    lost: 'Il covo è ancora in piedi, porca vacca',
    *run(g, n) {
      const q = cross(g, 55, 130);
      refill(g, 3);
      const at = v3(q.x, 0, q.z);
      const t = g.struct('generatore', at.x + 3.2, 0, at.z + 3.2, 0, T);
      g.squad([...mix(4 + n, 'scagnozzo', 'scagnozzo', 'rapido'), 'gorilla'], at.x, at.z, 10, false, T);
      const ok = yield* clear(g, T, 'Smantella il covo e il generatore', at);
      t.release();
      return ok;
    },
  },
  {
    id: 'blindato', name: 'Caccia al corazzato', icon: 'T', color: '#d84a3a', pos: SPOTS.blindato, who: 'tano', pay: 2400,
    before: [['tano', 'Un furgone corazzato degli Zero9 blocca la strada del pane. Mezza città senza focaccia, \'sti bastardi!', 'largo'], ['leo', 'No, cazzo. Tutto, ma la focaccia non si tocca.']],
    after: [['tano', 'Il panettiere ti manda un sacco di focaccia. Io ne ho già mangiata metà, e me ne frego.']],
    lost: 'Quel furgone di merda blocca ancora la strada',
    *run(g, n) {
      const q = cross(g, 60, 140), t = g.struct('blindato', q.x, 0, q.z + (q.z > 60 ? -26 : 26), 0, T);
      refill(g, 3);
      g.squad(mix(3 + n, 'scagnozzo', 'rapido'), t.pos.x, t.pos.z, 9, false, T);
      g.ui.boss(t);
      const ok = yield* clear(g, T, 'Distruggi il furgone corazzato', t.pos);
      g.ui.boss(null);
      t.release();
      return ok;
    },
  },
  {
    id: 'pesca', name: 'Pesca al molo', icon: 'F', color: '#6fd3c1', pos: SPOTS.pesca, who: 'tano', pay: 500, calm: true,
    before: [['tano', 'Siediti, ragazzo. Oggi niente Zero9 e niente rotture di coglioni: solo noi, il mare e un filo.', 'largo'], ['leo', 'E se non abbocca un cazzo?'], ['tano', 'Allora avremo pescato silenzio. Vale di più, ignorante.']],
    after: [['tano', 'Bella giornata. Hai visto che il mondo può andare affanculo per un\'ora?'], ['leo', 'Non dirlo a Nico, o mi porta le casse e la musica di merda.']],
    lost: 'Oggi il mare ti ha mandato a cagare: niente pesci',
    *run(g, n) {
      const FISH: [string, number][] = [['Un\'acciuga timida', 40], ['Un\'orata lucida', 120], ['Un polpo incazzato nero', 160], ['Una spigola da ristorante', 200], ['Uno stivale di merda del 1996', 27], ['Una triglia elegante', 90], ['Un dentice grosso come un bastardo', 320]];
      const at = SPOTS.pesca, float = g.prop('galleggiante', at.x, 132.5, -1.55), home = float.position.y;
      let caught = 0;
      const goal = 3 + Math.min(2, n), tap = g.input.touch ? 'Tocca SPARA' : 'Click o Spazio';
      while (caught < goal) {
        const bite = g.time + rand(2.2, 5), win = 1.1 * rules().time;
        let early = false, got = false;
        while (g.time < bite + win) {
          if (g.quit) { g.unprop(float); return false; }
          const on = g.time > bite, hit = g.input.click(0) || g.input.hit('Space');
          if (!near(g, at, 7)) { g.ui.goal('Pesca al molo', 'Torna sul bordo del molo'); g.objective = at; yield; continue; }
          g.objective = null;
          float.position.y = home + (on ? -0.35 + Math.sin(g.time * 26) * 0.08 : Math.sin(g.time * 2) * 0.05);
          if (on && Math.random() < 0.2) g.fx.splash(v3(at.x, -1.5, 132.5), 2, 0.5);
          g.ui.goal(on ? 'ORA! Tira su!' : 'Aspetta che il galleggiante affondi…', on ? tap : `Pesci: ${caught} di ${goal}`);
          if (hit) { if (on) got = true; else early = true; break; }
          yield;
        }
        if (got) {
          const [f, v] = pick(FISH);
          caught++;
          g.fx.splash(v3(at.x, -1.2, 131), 18);
          sfx.splash();
          sfx.pickup();
          g.reward(v, f);
          g.ui.toast(`${f}! ${caught} di ${goal}`, 2);
        } else g.ui.toast(early ? 'Troppo presto, cazzo: l\'hai spaventato' : 'È scappato, il bastardo! Riprova', 1.6);
        yield* wait(g, 1);
      }
      g.unprop(float);
      return true;
    },
  },
  {
    id: 'jogging', name: 'Giro del parco', icon: 'J', color: '#a8e06a', pos: SPOTS.jogging, who: 'mara', pay: 450, calm: true,
    before: [['mara', 'Dieci anni di macchine e adesso ho il fiato di un tostapane di merda. Corri con me?', 'largo'], ['leo', 'Il boss non corre. Il boss… e va bene, cazzo, corro.']],
    after: [['mara', 'Ti sei fermato a guardare il panorama o stavi crepando?'], ['leo', 'Panorama. Panorama, cazzo. Dammi un minuto.']],
    lost: 'Hai sputato i polmoni sull\'erba',
    *run(g) {
      const c = v3(87, 0, 29), pts = Array.from({ length: 8 }, (_, i) => { const a = -Math.PI / 2 + ((i + 1) * Math.PI) / 4; return free(g, c.x + Math.cos(a) * 17, c.z + Math.sin(a) * 17, 3); });
      return yield* race(g, pts, 26, 5, g.player.car ? 'A piedi! Scendi e corri nel parco' : 'Giro del parco: segui i cerchi', true);
    },
  },
  {
    id: 'gatti', name: 'Gatti smarriti', icon: 'G', color: '#ffb38a', pos: SPOTS.gatti, who: 'nico', pay: 600, calm: true,
    before: [['nico', 'Capo, tragedia del cazzo. La signora Pina ha perso i gatti. Tutti e tre.', 'largo'], ['leo', 'E chiama noi, porca miseria?'], ['nico', 'Ha detto: "Il boss trova tutto". Ha anche promesso le arancine.'], ['leo', 'E che cazzo aspettavi a dirlo? Partiamo.']],
    after: [['nico', 'Tutti a casa! Quello arancione mi ha aperto un braccio, il bastardo. Penso sia affetto.'], ['leo', 'Ti ha solo inquadrato, Nico.']],
    lost: 'I gatti sono tornati da soli. E ti schifano',
    *run(g) {
      const names = ['Pixel', 'Focaccia', 'Presidente'], base = SPOTS.gatti;
      const cats = names.map((name, i) => { const a = rand(6.28), r = 24 + i * 13, p = free(g, base.x + Math.cos(a) * r, base.z + Math.sin(a) * r, 7); return { name, p, m: g.prop('gatto', p.x, p.z, 0) }; });
      let mew = 0;
      while (cats.length) {
        if (g.quit) { for (const c of cats) g.unprop(c.m); return false; }
        cats.sort((x, y) => dist2D(x.p, g.player.pos) - dist2D(y.p, g.player.pos));
        const c = cats[0], d = dist2D(c.p, g.player.pos);
        if (g.time > mew) { mew = g.time + 1.2 + d * 0.07; if (d < 45) sfx.meow(); }
        c.m.rotation.y = Math.atan2(g.player.pos.x - c.p.x, g.player.pos.z - c.p.z);
        // niente freccia: ci si orienta con i miagolii
        g.ui.goal(`Trova i gatti: ne mancano ${cats.length}`, d < 9 ? 'Vicinissimo! Guarda bene' : d < 20 ? 'Fuoco: un miagolio forte' : d < 38 ? 'Tiepido: senti un miagolio' : 'Freddo: nessun miagolio');
        if (d < 2 && !g.player.car) { g.unprop(c.m); cats.shift(); sfx.pickup(); g.ui.toast(`${c.name} è al sicuro!`, 2); save.d.bag.arancina = Math.min(9, (save.d.bag.arancina ?? 0) + 1); }
        yield;
      }
      return true;
    },
  },
];

/** Punto sul marciapiede accanto al luogo, rivolto verso la strada. */
export function side(p: V3): { at: V3; yaw: number } {
  const s = snap(p), o = v3(p.x - s.at.x, 0, p.z - s.at.z).normalize();
  return { at: v3(p.x + o.x * 3.7, 0, p.z + o.z * 3.7), yaw: Math.atan2(-o.x, -o.z) };
}

/** Attività attorno a Leonese: si entra nel cerchio, si parla, si gioca, si incassa. */
export function* freeRoam(g: Game): Script {
  const garage: Place = { id: 'officina', name: 'Officina di Mara: vendi auto', icon: 'M', color: '#f0a63a', pos: SPOTS.officina };
  const all: Place[] = [...ACTIVITIES, garage];
  const marks = all.map((p) => g.mark(p));
  const people = ACTIVITIES.map((a) => { const s = side(a.pos); return g.npc(a.who, s.at.x, s.at.z, s.yaw); });
  g.npc('mara', SPOTS.officina.x - 4.2, SPOTS.officina.z + 0.9, Math.PI / 2);
  const show = (on: boolean) => { g.places = on ? all : []; for (const m of [...marks, ...people]) m.visible = on; };
  show(true);
  let armed = true, was: Car | null = null, tip = g.time + 6;
  for (;;) {
    const pl = g.player;
    // vendita: si scende dall'auto davanti all'officina
    if (pl.car && near(g, SPOTS.officina, 7)) g.ui.goal('Officina di Mara', `Scendi qui per vendere: ${euro(price(pl.car))}`);
    else g.ui.goal('Leonese è tua: scegli cosa fare', g.time > tip ? near10(g, all) : 'I simboli colorati sul radar sono le attività');
    if (was && !pl.car && !was.dead && dist2D(was.pos, SPOTS.officina) < 8) {
      const v = price(was);
      was.gone = true;
      g.reward(v, `Venduta: ${was.name}`);
      g.ui.say('Mara', pick(['Bella, cazzo! Domani è già di un altro colore.', 'Questa la smonto e la rimonto meglio di quei cani della fabbrica.', 'Ne hai altre? Il garage ha ancora posto, ladro di merda.']), 4);
      sfx.cash();
    }
    was = pl.car;
    const a = ACTIVITIES.find((k) => near(g, k.pos, 3.4) && !pl.vehicle && Math.abs(pl.car?.speed ?? 0) < 7);
    if (!a) armed = true;
    else if (armed) {
      armed = false;
      const n = save.d.side[a.id] ?? 0, s = side(a.pos);
      show(false);
      g.busy = true;
      g.quit = false;
      if (pl.car) { pl.car.vel.set(0, 0, 0); pl.car.speed = 0; }
      yield* talk(g, s.at, s.yaw, [a.who], a.before);
      g.ui.title(a.calm ? 'Tempo libero' : 'Attività', a.name);
      g.calm = !!a.calm;
      const ok = yield* a.run(g, n);
      g.objective = null;
      g.fx.marker(null);
      g.calm = false;
      if (ok) {
        const pay = Math.round(a.pay * (1 + Math.min(8, n) * 0.2) + save.d.conquered.length * 25);
        g.reward(pay, a.name);
        g.coop?.pay(pay, a.name);
        save.d.side[a.id] = n + 1;
        save.write();
        sfx.fanfare();
        g.ui.banner('Attività completata', euro(pay));
        yield* wait(g, 1.6);
        if (!pl.vehicle) yield* talk(g, pl.pos.clone(), pl.car?.yaw ?? pl.yaw, a.after[0][0] === 'leo' ? [a.who] : [a.after[0][0]], a.after);
      } else {
        g.ui.banner(g.quit ? 'Attività abbandonata' : 'Attività fallita', g.quit ? '' : a.lost);
        sfx.fail();
      }
      g.sweep(T);
      for (const x of g.actors) if (x.tag.startsWith('agguato')) x.gone = true;
      g.busy = g.quit = false;
      show(true);
      armed = false;
    }
    yield;
  }
}
/** Città di chi entra in una partita altrui: stessi luoghi, ma le attività le avvia chi ospita. */
export function* coopGuest(g: Game): Script {
  const c = g.coop!, s = c.start ?? { x: SPOTS.piazza.x, z: SPOTS.piazza.z, yaw: 0 };
  g.map.nav.flow(s.x, s.z);
  const [x, z] = g.map.nav.near(s.x, s.z, 2.5, 7);
  g.player.reset(x, z, s.yaw);
  g.spawnHeli(HELIPAD.x, HELIPAD.y, HELIPAD.z, true);
  g.openGate(false);
  const marks = ACTIVITIES.map((p) => g.mark(p)), people = ACTIVITIES.map((a) => { const q = side(a.pos); return g.npc(a.who, q.at.x, q.at.z, q.yaw); });
  g.npc('mara', SPOTS.officina.x - 4.2, SPOTS.officina.z + 0.9, Math.PI / 2);
  let was: Car | null = null, hint = 0, busy: boolean | null = null;
  for (;;) {
    const pl = g.player, [a, b] = c.goal, on = !!a;
    if (busy !== on) { busy = on; g.places = on ? [] : ACTIVITIES; for (const m of [...marks, ...people]) m.visible = !on; }
    g.objective = c.objective;
    g.fx.marker(c.objective && dist2D(c.objective, pl.pos) > 6 ? c.objective : null);
    if (c.hold) g.ui.goal(`${c.friend}: un attimo`, c.hold);
    else if (on) g.ui.goal(a, b);
    else if (pl.car && near(g, SPOTS.officina, 7)) g.ui.goal('Officina di Mara', `Scendi qui per vendere: ${euro(price(pl.car))}`);
    else g.ui.goal(`In città con ${c.friend}`, 'Rubate, sparate, schiantatevi: fate quel cazzo che vi pare');
    if (was && !pl.car && !was.dead && was.nid && dist2D(was.pos, SPOTS.officina) < 8) {
      g.reward(price(was), `Venduta: ${was.name}`);
      c.sold(was);
      sfx.cash();
    }
    was = pl.car;
    if (!on && g.time > hint && ACTIVITIES.some((k) => near(g, k.pos, 3.4))) { hint = g.time + 12; g.ui.toast(`Le attività le fa partire ${c.friend}: chiamalo qui`, 3); }
    yield;
  }
}
const price = (c: Car) => Math.round((c.spec.value * (0.25 + 0.75 * (c.hp / c.maxHp))) / 10) * 10;
function near10(g: Game, l: Place[]) {
  const p = l.reduce((a, b) => (dist2D(a.pos, g.player.pos) < dist2D(b.pos, g.player.pos) ? a : b));
  return `Più vicino: ${p.icon} ${p.name}, ${Math.round(dist2D(p.pos, g.player.pos))} m`;
}
