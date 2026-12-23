import type { Game } from './game';
import { ACTIVITIES, kerb } from './activities';
import { CARS, paintFor, type CarKind } from './carmodels';
import { count, FIND, findAll, foundAll, TOTAL, type FindKind } from './explore';
import { CAST, portrait, whoIs, type Who } from './scene';
import { BAG, SHOPS } from './shops';
import { SHOP_SITES } from './sites';
import { MISSIONS } from './missions';
import { free, refill } from './tasks';
import { dist2D, euro, pick, v3, type V3 } from './util';
import { save } from './weapons';
import { sfx } from './audio';

export type App = 'home' | 'messaggi' | 'contatti' | 'chiamata' | 'registro' | 'mappa' | 'negozi' | 'attivita' | 'zaino' | 'garage' | 'esplora' | 'opzioni';
const svg = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const APPS: [app: string, name: string, color: string, icon: string][] = [
  ['tel:messaggi', 'Messaggi', '#3fae5a', svg('M4 5h16v11H10l-5 4v-4H4V5Z')],
  ['tel:contatti', 'Telefono', '#2f9be0', svg('M6 3h4l2 5-2.5 2a12 12 0 0 0 5 5l2-2.5 5 2v4c0 1-1 2-2 2C11 20 4 12 4 5c0-1 1-2 2-2Z')],
  ['tel:mappa', 'Mappa', '#e0803a', svg('M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2ZM9 4v14M15 6v14')],
  ['tel:negozi', 'Negozi', '#c94f9b', svg('M4 9h16l-1.4-5H5.4L4 9ZM5 9v11h14V9M10 20v-6h4v6')],
  ['tel:attivita', 'Attività', '#8a5fd0', svg('M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7L12 3Z')],
  ['tel:esplora', 'Esplora', '#c99a1c', svg('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM15.5 8.5l-2 5-5 2 2-5 5-2Z')],
  ['tel:zaino', 'Zaino', '#a8623a', svg('M6 9a6 6 0 0 1 12 0v11H6V9ZM9 4.5V3h6v1.5M9 14h6v3H9z')],
  ['tel:garage', 'Garage', '#4f7f8f', svg('M3 15l2-6h14l2 6v4H3v-4ZM7 19v1.5M17 19v1.5M6.5 15.5h2M15.5 15.5h2')],
  ['mappa', 'Conquista', '#b8432f', svg('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18')],
  ['armeria', 'Armi', '#5a5f66', svg('M3 8h18v4h-8l-1 3H8l-1 5H3l2-8H3V8Z')],
  ['tel:opzioni', 'Opzioni', '#6d7278', svg('M4 7h10M18 7h2M4 17h2M10 17h10M14 4.5v5M6 14.5v5')],
];
const NEWS = () => save.d.msgs.filter((m) => m.new).length;
export const unread = NEWS;

/** Chiacchiere della gang: ogni chiamata ne sceglie una. */
const CHAT: Partial<Record<Who, string[]>> = {
  nico: ['Capo! Stavo proprio per chiamarti. Cioè no, stavo al cesso. Dimmi!', 'Ho cambiato la suoneria: ora è il tuo clacson. Spacca di brutto.', 'Dice la chat che gli Zero9 si sono presi a schiaffi per la password del wi-fi. Che branco di coglioni.'],
  mara: ['Leo, se è di nuovo una portiera sfasciata ti mando affanculo e riattacco.', 'Sto saldando, parla forte. No, più forte. Ecco, adesso non urlare, cazzo.', 'Ti ho sbloccato il telefono: non ringraziarmi, paga le birre, tirchio.'],
  rocco: ['Parla. La Gina ti ascolta, io faccio finta, cazzo.', 'Vento da nord, cielo pulito. Giornata perfetta per bombardare qualche stronzo.', 'Falla breve, che le cazzate pesano sul rotore.'],
  tano: ['Ragazzo! Hai mangiato, porca miseria?', 'Un boss si riconosce da come saluta il panettiere. Se non lo saluti sei solo uno stronzo col cappotto.', 'Alla tua età non avevo un telefono. Avevo un piccione. Cagava ovunque, ma rispondeva sempre.'],
};
const ROLE: Partial<Record<Who, string>> = { nico: 'Braccio destro, più o meno', mara: 'Meccanica e hacker', rocco: 'Pilota della Gina', tano: 'Consigliere' };
/** Cosa può fare ogni contatto: [etichetta, azione]. */
const HELP: Partial<Record<Who, [string, string][]>> = {
  nico: [['Mandami i ragazzi', 'banda'], ['Che cosa posso fare?', 'consiglio']],
  mara: [['Portami una mia auto', 'garage'], ['Manda il drone con i rifornimenti', 'drone']],
  rocco: [['Porta qui l\'elicottero', 'gina']],
  tano: [['Dove devo guardare?', 'indizio']],
};
const row = (img: string, a: string, b: string, act = '', v = '', right = '') => `<${act ? `button data-act="${act}" data-v="${v}"` : 'div'} class="prow">${img}<span><b>${a}</b><small>${b}</small></span>${right}</${act ? 'button' : 'div'}>`;
const dot = (c: string, i: string) => `<i class="pdot" style="background:${c}">${i}</i>`;
const metres = (g: Game, p: V3) => `${Math.round(dist2D(g.outside, p))} m`;
const face = (g: Game, name: string) => { const w = whoIs(name); return w ? `<img src="${portrait(g, w)}" alt="">` : dot('#6d7278', name[0] ?? '?'); };
/** In città e fuori dalle conquiste negozi, attività ed esplorazione sono raggiungibili. */
const inCity = (g: Game) => !!g.explore;
const away = '<p class="pnote">Disponibile quando sei a Leonese.</p>';

export function phonePage(g: Game, app: App, arg = ''): { title: string; body: string } {
  if (app === 'messaggi') {
    const l = save.d.msgs, body = l.map((m) => row(face(g, m.who), m.who + (m.new ? ' <em>nuovo</em>' : ''), m.text)).join('') || '<p class="pnote">Nessun messaggio. Nessuno che rompe i coglioni. Goditela.</p>';
    for (const m of l) m.new = false;
    save.write();
    return { title: 'Messaggi', body };
  }
  if (app === 'contatti') {
    const c = (Object.keys(HELP) as Who[]).map((w) => row(face(g, CAST[w].name), CAST[w].name, ROLE[w]!, 'tel', `chiamata:${w}`, '<u>Chiama</u>')).join('');
    const calls = save.d.calls.map((x, i) => { const [n] = x.split('|'); return row(face(g, n), n, 'Chiamata di missione: tocca per rileggerla', 'tel', `registro:${i}`); }).join('');
    return { title: 'Telefono', body: `<h4>Nova Leone</h4>${c}${calls ? `<h4>Chiamate recenti</h4>${calls}` : ''}` };
  }
  if (app === 'registro') {
    const [n, t = ''] = (save.d.calls[+arg] ?? '').split('|');
    return { title: n, body: t.split('\n').map((q) => { const k = q.indexOf(':'), who = q.slice(0, k); return `<p class="bub ${who === 'Leonardo' ? 'me' : ''}"><b>${who}</b>${q.slice(k + 1)}</p>`; }).join('') };
  }
  if (app === 'chiamata') {
    const w = arg as Who;
    sfx.ring();
    return { title: CAST[w].name, body: `<div class="pcall"><img src="${portrait(g, w)}" alt=""><small>In linea</small><p>“${pick(CHAT[w]!)}”</p></div>${HELP[w]!.map(([l, a]) => `<button data-act="telfai" data-v="${a}">${l}</button>`).join('')}<button class="hang" data-act="tel" data-v="contatti">Riaggancia</button>` };
  }
  if (app === 'mappa') return { title: 'Mappa di Leonese', body: g.map.kind === 'piscina' || !g.outside ? away : '<canvas id="city" width="720" height="720"></canvas><p class="pnote">Tocca un punto per impostare la destinazione.</p><ul id="legend"></ul>' };
  if (app === 'negozi') return { title: 'Negozi', body: inCity(g) ? SHOP_SITES.map((s) => { const d = g.cityDoors.find((q) => q.id === s.id)!; return row(dot(s.fg, '$'), SHOPS[s.id].name, `${WHAT[s.id]} · ${metres(g, d.p)}`, 'vai', `negozio:${s.id}`, '<u>Portami lì</u>'); }).join('') : away };
  if (app === 'attivita') {
    if (g.session?.type !== 'open') return { title: 'Attività', body: '<p class="pnote">Le attività stanno nel Mondo Aperto. Adesso hai una cazzo di missione da finire!</p>' };
    const list = (calm: boolean) => ACTIVITIES.filter((a) => !!a.calm === calm).map((a) => row(dot(a.color, a.icon), a.name, `${euro(a.pay)} · ${metres(g, a.pos)}${save.d.side[a.id] ? ` · fatta ${save.d.side[a.id]} volte` : ''}`, 'vai', `attivita:${a.id}`, '<u>Portami lì</u>')).join('');
    return { title: 'Attività', body: `<h4>Tempo libero</h4>${list(true)}<h4>Affari della gang</h4>${list(false)}` };
  }
  if (app === 'zaino') {
    const l = Object.keys(BAG).filter((k) => save.d.bag[k]);
    return { title: 'Zaino', body: l.map((k) => row(dot('#a8623a', String(save.d.bag[k])), BAG[k].name, BAG[k].hp ? `+${BAG[k].hp} salute` : 'Corazza al massimo', 'telfai', `usa:${k}`, '<u>Usa</u>')).join('') || '<p class="pnote">Lo zaino è vuoto: passa da Fresco 24H.</p>' };
  }
  if (app === 'garage') {
    const l = save.d.garage as CarKind[];
    return { title: 'Garage', body: l.map((k) => row(dot('#4f7f8f', CARS[k].name[0]), CARS[k].name, `${Math.round(CARS[k].max * 4.5)} km/h`, 'telfai', `auto:${k}`, '<u>Fatti portare</u>')).join('') || '<p class="pnote">Nessuna auto tua. Per ora. Vai da Volt Motors, o prendine una in prestito.</p>' };
  }
  if (app === 'esplora') {
    const bar = (k: FindKind) => { const n = count(k), t = TOTAL[k]; return `<div class="pbar">${dot(FIND[k].color, FIND[k].icon)}<span><b>${FIND[k].all}</b><i><em style="width:${(n / t) * 100}%"></em></i></span><b>${n}/${t}</b></div>`; };
    const known = g.explore ? g.explore.left().filter((f) => f.kind !== 'leone').sort((a, b) => dist2D(a.pos, g.outside) - dist2D(b.pos, g.outside)).slice(0, 6) : [];
    return { title: 'Esplora', body: `<p class="pbig">${foundAll()} / ${findAll()}<small>scoperte a Leonese</small></p>${bar('leone')}${bar('segreto')}${bar('vista')}
      ${known.length ? `<h4>Vicino a te</h4>${known.map((f) => row(dot(FIND[f.kind].color, FIND[f.kind].icon), f.kind === 'vista' ? f.name : 'Segreto da scoprire', metres(g, f.pos), 'vai', `scopri:${f.id}`, '<u>Portami lì</u>')).join('')}` : ''}
      <p class="pnote">Sali sui tetti panoramici: dall'alto i leoni d'oro della zona compaiono sulla mappa.</p>` };
  }
  if (app === 'opzioni') return { title: 'Opzioni', body: g.ui.settings() };
  const s = g.session, news = NEWS();
  const now = s?.type === 'mission' ? MISSIONS[s.n].title : s?.type === 'conquest' ? s.c.name : 'Mondo aperto';
  const d = new Date();
  return { title: '', body: `<div class="pclock">${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}<small>${now}</small></div>
    <div class="papps">${APPS.map(([act, n, c, i]) => { const [a, v = ''] = act.split(':'); return `<button data-act="${a}" data-v="${v}"><i style="background:${c}">${i}${v === 'messaggi' && news ? `<em>${news}</em>` : ''}</i>${n}</button>`; }).join('')}</div>` };
}
const WHAT = { armeria: 'Armi e corazze', vestiti: 'Vestiti', motori: 'Auto e officina', cibo: 'Alimentari', bar: 'Bibite e soffiate', tech: 'Gadget' };

/** Destinazione scelta da un elenco. */
export function goTo(g: Game, v: string): string {
  const [k, id] = v.split(':');
  const p = k === 'negozio' ? g.cityDoors.find((d) => d.id === id)?.p : k === 'attivita' ? ACTIVITIES.find((a) => a.id === id)?.pos : g.explore?.finds.find((f) => f.id === id)?.pos;
  if (!p) return '';
  g.waypoint = p.clone();
  return g.objective ? 'Destinazione segnata: la vedi appena finisci l\'obiettivo' : 'Destinazione segnata sul radar';
}
let droneAt = -999;
/** Servizi dei contatti e uso degli oggetti. Restituisce il messaggio da mostrare. */
export function phoneDo(g: Game, v: string): string {
  const [a, arg] = v.split(':'), pl = g.player, open = g.session?.type === 'open';
  if (a === 'usa') {
    const b = BAG[arg];
    if (!save.d.bag[arg]) return '';
    if (b.hp ? pl.hp >= pl.maxHp : pl.armor >= 100) return b.hp ? 'Sei già in piena salute' : 'Corazza già al massimo';
    save.d.bag[arg]--;
    save.write();
    if (b.hp) pl.hp = Math.min(pl.maxHp, pl.hp + b.hp);
    if (b.armor) pl.armor = b.armor;
    sfx.pickup();
    return `${b.name}: ${b.hp ? `+${b.hp} salute` : 'corazza al massimo'}`;
  }
  if (g.inside) return 'Esci da quel cazzo di negozio, poi richiama';
  if (a === 'indizio' || a === 'consiglio') {
    if (a === 'consiglio' && open) { const l = [...ACTIVITIES].sort((x, y) => (save.d.side[x.id] ?? 0) - (save.d.side[y.id] ?? 0))[0]; g.waypoint = l.pos.clone(); return `Nico: «Prova ${l.name}, spacca! Te la segno.»`; }
    const f = g.explore?.nearest();
    if (!f) return g.explore ? 'Tano: «Hai visto tutto, cazzo. Adesso riguardalo con calma.»' : 'Qui non conosco nessuno: richiamami da Leonese';
    g.waypoint = f.pos.clone();
    return `Tano: «${f.kind === 'vista' ? 'Da lassù si vede il mare' : f.pos.y > 3 ? 'Alza la testa, minchione, sui tetti' : 'C\'è qualcosa laggiù, vicino a te'}. Te lo segno.»`;
  }
  if (a === 'drone') {
    if (!save.has('drone')) return 'Mara: «E con che cazzo te lo mando? Serve il drone fattorino: lo vende ByteLab.»';
    if (pl.vehicle) return 'Mara: «In volo non ti raggiunge, genio!»';
    if (g.time - droneAt < 90 && g.time > droneAt) return `Mara: «E dammi tregua, cazzo! Il drone è in carica: ${Math.ceil(90 - g.time + droneAt)} secondi.»`;
    droneAt = g.time;
    const q = free(g, pl.pos.x + Math.sin(pl.yaw) * 3, pl.pos.z + Math.cos(pl.yaw) * 3, 3);
    g.pickup('medikit', q.x, q.z);
    g.pickup('corazza', q.x + 1.3, q.z);
    return 'Mara: «Consegna fatta. Cinque stelle, o ti sgonfio le gomme.»';
  }
  if (!open) return 'Adesso no, cazzo: prima finisci la missione';
  if (a === 'banda' && g.coop?.guest) return `Nico: «I ragazzi stanno con ${g.coop.friend}, cazzo. Resta vicino e sparano anche per te.»`;
  if (a === 'banda') { if (pl.car || pl.vehicle) return 'Nico: «E scendi, cazzo, che i ragazzi non hanno le ali!»'; refill(g, 3); return 'Nico: «Arrivano, incazzati neri! Uno stava ancora mangiando.»'; }
  if (a === 'gina') {
    const h = g.heli;
    if (pl.vehicle) return 'Rocco: «Ci sei già sopra, coglione.»';
    if (g.explore === null) return '';
    if (h?.friend) return 'Rocco: «La Gina è già in volo con il tuo socio, cazzo!»';
    if (h) { g.dropHeli(); }
    for (let r = 12; r < 60; r += 2)
      for (let k = 0; k < 10; k++) {
        const x = pl.pos.x + Math.cos(k * 0.628) * r, z = pl.pos.z + Math.sin(k * 0.628) * r;
        if (Math.abs(x) > 118 || Math.abs(z) > 118 || g.map.col.boxes.some((b) => x > b.x0 - 4.5 && x < b.x1 + 4.5 && z > b.z0 - 4.5 && z < b.z1 + 4.5)) continue;
        g.spawnHeli(x, g.map.ground(x, z), z);
        g.waypoint = v3(x, 0, z);
        return 'Rocco: «Atterrata. Se me la righi ti ammazzo.»';
      }
    g.spawnHeli(87, 0.35, -87);
    return 'Rocco: «Lì non ci sta nemmeno a calci: ti aspetta all\'eliporto.»';
  }
  if (a === 'auto') {
    if (pl.ride || pl.vehicle) return 'Sei già su un veicolo';
    const k = kerb(g, 5, 32);
    if (dist2D(k.p, pl.pos) > 40) return 'Mara: «Lì non c\'è posto, cazzo: spostati verso una strada.»';
    if (g.coop?.guest) {
      const q = arg as CarKind;
      g.coop.askCar(q, k.p.x, k.p.z, k.yaw, q === 'blindata' ? 0x101113 : q === 'sportiva' ? 0xb3341f : paintFor(q, 0.25));
      g.waypoint = k.p.clone();
      return 'Mara: «Parcheggiata vicino a te. Se me la strisci ti spacco le ginocchia!»';
    }
    for (const c of g.cars) if (c.tag === 'garage') { c.tag = ''; c.keep = false; }
    const kind = arg as CarKind, c = g.car(kind, k.p.x, k.p.z, k.yaw, kind === 'blindata' ? 0x101113 : kind === 'sportiva' ? 0xb3341f : paintFor(kind, 0.25), 'garage');
    c.name = `La tua ${CARS[kind].name}`;
    g.waypoint = k.p.clone();
    return 'Mara: «Parcheggiata vicino a te. Se me la strisci ti spacco le ginocchia!»';
  }
  return '';
}
