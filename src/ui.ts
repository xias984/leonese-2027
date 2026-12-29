import type { Game } from './game';
import type { Actor } from './actors';
import { Goon, Struct } from './actors';
import { MISSIONS } from './missions';
import { COUNTRIES, type Country, type Continent } from './countries';
import { CONTINENTS, progress, WorldMap } from './worldmap';
import { CONTINENT_BONUS, MAX_LEVEL, save, STATS, W, WEAPONS, type Diff, type Stat, type WeaponId } from './weapons';
import { clamp, euro, type V3 } from './util';
import { sfx } from './audio';
import { TouchControls } from './touch';
import { Car } from './car';
import { Dash, kmh } from './dash';
import { portrait, whoIs } from './scene';
import { route } from './roads';
import { DIFFS, RULES } from './rules';
import { FIND, count, TOTAL, type FindKind } from './explore';
import { goTo, phoneDo, phonePage, unread, type App } from './phone';
import type { Shop } from './shops';
import { SHOP_SITES } from './sites';
import { cleanName } from './coop';
import { cleanCode, CODE_LEN, codeFrom, drawQR, joinLink, newCode, Scanner } from './net';

const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
const KEYS: [string, string][] = [
  ['W A S D', 'Muoviti'], ['Mouse', 'Guarda e mira'], ['Click sinistro', 'Spara'], ['Click destro', 'Mira di precisione'],
  ['Shift', 'Corri'], ['Spazio', 'Salta'], ['C', 'Accovacciati dietro le coperture'], ['R', 'Ricarica'],
  ['F', 'Torcia'], ['1 – 6 / rotella', 'Cambia arma'], ['E', 'Usa: auto, elicottero, negozi, scale, cannocchiali'], ['T', 'Telefono'], ['B', 'Armeria'],
  ['M', 'Mappa mondo'], ['Esc', 'Pausa'],
];
const KEYS_H: [string, string][] = [
  ['W A S D', 'Avanti, indietro, laterale'], ['E / Q', 'Sali / scendi di quota'], ['Mouse', 'Direzione e mira'],
  ['Click sinistro', 'Mitragliatrice'], ['Click destro', 'Razzi'], ['Shift', 'Spinta extra'], ['G', 'Esci, dopo l\'atterraggio'],
];
const KEYS_C: [string, string][] = [
  ['W / S', 'Gas / freno e retromarcia'], ['A D', 'Sterzo'], ['Spazio', 'Freno a mano: derapa'], ['Mouse', 'Guarda e mira dal finestrino'],
  ['Click sinistro', 'Spara dal finestrino'], ['V', 'Visuale: dietro l\'auto o dal cruscotto'], ['H', 'Clacson'], ['F', 'Fari'], ['E', 'Scendi'],
];
const KEYS_CT: [string, string][] = [
  ['Joystick', 'Sterzo: solo destra e sinistra'], ['Acceleratore', 'Tieni premuto per andare avanti'], ['Freno', 'Tieni premuto: rallenta, da fermo va in retromarcia'], ['Visuale', 'Dietro l\'auto o dal cruscotto'], ['Derapa', 'Freno a mano per le curve strette'], ['Spara', 'Spara dal finestrino: aggancia il nemico vicino al mirino'],
  ['Trascina a destra', 'Guardati attorno: poi la visuale torna dietro l\'auto'], ['Pulsante giallo', 'Sali, ruba o scendi'],
];
const KEYS_T: [string, string][] = [
  ['Joystick', 'Muoviti: spingilo fino al bordo per correre'], ['Trascina a destra', 'Guarda e mira'], ['Spara', 'Tieni premuto; trascina per correggere la mira'],
  ['Mira', 'Attiva o disattiva la mira di precisione'], ['Salta', 'Salta'], ['Giù', 'Accovacciati dietro le coperture'], ['Ricarica', 'Ricarica l\'arma'],
  ['Arma', 'Passa all\'arma successiva'], ['Torcia', 'Accendi o spegni la torcia'], ['Pulsante giallo', 'Usa: auto, negozi, scale, cannocchiali'], ['In alto', 'Telefono, armeria, mappa mondo e menu'],
];
const KEYS_HT: [string, string][] = [
  ['Joystick', 'Avanti, indietro, laterale; al bordo dà più spinta'], ['Sali / Scendi', 'Tieni premuto per cambiare quota'], ['Trascina a destra', 'Direzione e mira'],
  ['Spara', 'Mitragliatrice'], ['Razzi', 'Lancia i razzi'], ['Esci', 'Appare quando sei atterrato'],
];
const keysHtml = (k: [string, string][]) => `<dl class="keys">${k.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;

type Overlay = '' | 'pausa' | 'armeria' | 'mappa' | 'fine' | 'telefono' | 'negozio' | 'coop';
const svg = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const IC = {
  tel: svg('M7 2h10v20H7V2ZM10.5 19h3'), armi: svg('M3 8h18v4h-8l-1 3H8l-1 5H3l2-8H3V8Z'),
  mondo: svg('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'), menu: svg('M4 6h16M4 12h16M4 18h16'),
};
/** Safari su iPhone o iPad (gli iPad recenti si dichiarano Mac), fuori dalla modalità app. */
export function needsHomeHint(ua = navigator.userAgent, touch = navigator.maxTouchPoints, alone = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || (navigator as { standalone?: boolean }).standalone === true) {
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && touch > 1);
  return ios && !alone && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|DuckDuckGo|GSA\/|Instagram|FBAN|FBAV/.test(ua);
}
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const HINT = 'leonesewar-home';

export class UI {
  private root = document.getElementById('ui')!;
  private screen: HTMLElement;
  private hudEl: HTMLElement;
  private overlay: Overlay = '';
  private radar!: CanvasRenderingContext2D;
  private bossA: Actor | null = null;
  private hm = 0;
  private sayT = 0;
  private toastT = 0;
  private bannerT = 0;
  private titleT = 0;
  private moneyShown = save.d.money;
  private cache = new Map<string, string>();
  private wm: WorldMap | null = null;
  private menuPage: () => void = () => this.menu();
  private busy = false;
  private pad: TouchControls;
  private dash: Dash;
  private way: V3[] = [];
  private wayT = 0;
  private els = new Map<string, HTMLElement>();
  private tick = 0;
  private noticeT = 0;
  private shopOn: Shop | null = null;
  private hintOff = false;
  private scan: Scanner | null = null;

  constructor(private g: Game) {
    this.root.innerHTML = `
      <div id="touch" hidden></div>
      <div id="hud" hidden>
        <div class="tl"><div class="goal"><b id="goal"></b><span id="goalsub"></span></div><div id="mate" hidden></div></div>
        <div class="tr"><div id="money"></div><div id="feed"></div>
          <div class="wpn"><span id="wname"></span><b id="ammo"></b></div>
          <div class="hbtns"><button data-act="tel" data-v="home" id="bphone" aria-label="Telefono">${IC.tel}<kbd>T</kbd><span>Telefono</span><em id="badge" hidden></em></button><button data-act="armeria" aria-label="Armeria">${IC.armi}<kbd>B</kbd><span>Armeria</span></button><button data-act="mappa" aria-label="Mappa Mondo">${IC.mondo}<kbd>M</kbd><span>Mappa Mondo</span></button><button data-act="pausa" class="tonly" aria-label="Menu">${IC.menu}</button></div>
        </div>
        <div class="bl"><canvas id="radar" width="420" height="420"></canvas><div id="place"></div></div>
        <div id="boss" hidden><span></span><i><em></em></i></div>
        <div id="cross"><i></i><i></i><i></i><i></i><u></u></div>
        <div id="hit"></div><div id="hurt"></div>
        <div id="say"></div><div id="toast"></div>
        <div id="banner"></div><div id="title"></div>
        <div id="heli" hidden></div>
        <canvas id="dash" hidden></canvas>
        <div id="wp" hidden><i></i><span></span></div>
        <div id="use" class="donly" hidden></div>
        <button id="notice" data-act="tel" data-v="messaggi"></button>
        <div id="ring"></div>
        <div id="relock" hidden>Clicca per riprendere il controllo del mouse</div>
      </div>
      <div id="cine" data-act="avanti" hidden><div class="bar"></div><div class="card"></div><div class="bar"><span class="donly">Spazio o click: avanti</span><span class="donly">Esc: salta la scena</span><button class="tonly" data-act="salta">Salta la scena</button><button class="tonly go" data-act="avanti">Avanti</button></div></div>
      <div id="nero"></div>
      <div id="talk" data-act="avanti" hidden><div class="bar"></div>
        <div class="box"><img id="tface" alt=""><div><b id="tname"></b><p id="ttext"></p></div></div>
        <div class="bar"><span class="donly">Click o Spazio: avanti · Esc: salta</span><button class="tonly" data-act="salta">Salta</button><i id="tdots"></i><button class="tonly go" data-act="avanti">Avanti</button></div></div>
      <div id="pano" hidden><b></b><span>Tocca per continuare</span></div>
      <div id="fade"></div>
      <div id="screen"></div>
      <div id="ios" hidden></div>
      <div id="load" hidden><b>Leonese War</b><span>Caricamento…</span></div>`;
    this.screen = $('#screen');
    this.hudEl = $('#hud');
    this.radar = $<HTMLCanvasElement>('#radar').getContext('2d')!;
    this.root.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-act]');
      if (!b || b.hasAttribute('disabled')) return;
      sfx.init();
      this.act(b.dataset.act!, b.dataset.v ?? '');
    });
    // con un pollice già sul joystick il browser non genera il click: si risponde subito al tocco
    $('.hbtns').addEventListener('touchstart', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-act]');
      if (!b) return;
      e.preventDefault();
      sfx.init();
      this.act(b.dataset.act!, b.dataset.v ?? '');
    }, { passive: false });
    this.pad = new TouchControls(g, $('#touch'));
    this.dash = new Dash($<HTMLCanvasElement>('#dash'));
    this.root.addEventListener('input', (e) => {
      const t = e.target as HTMLInputElement;
      if (t.id === 'cerca') this.list();
      else if (t.id === 'nick') { save.d.nick = cleanName(t.value); save.write(); }
      else if (t.id === 'codice') { const c = codeFrom(t.value) || cleanCode(t.value); if (t.value !== c) t.value = c; }
    });
    this.root.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.target as HTMLElement).id === 'codice') this.act('coopentra', ''); });
    addEventListener('pointerdown', () => sfx.init());
    // tocco sulla mappa della città: imposta la destinazione
    this.root.addEventListener('click', (e) => {
      const c = e.target as HTMLElement;
      if (c.id !== 'city' || this.g.mode !== 'play') return;
      const b = c.getBoundingClientRect(), S = 260;
      const x = clamp(((e.clientX - b.left) / b.width - 0.5) * S, -122, 122), z = clamp(((e.clientY - b.top) / b.height - 0.5) * S, -122, 122);
      this.g.waypoint = this.g.player.pos.clone().set(x, 0, z);
      sfx.check();
      this.cityMap();
    });
  }

  // ---------- azioni ----------
  private act(a: string, v: string) {
    const g = this.g;
    sfx.click();
    switch (a) {
      case 'avanti': g.input.tap('Space'); break;
      case 'salta': g.input.tap('Escape'); break;
      case 'pausa': this.pause(); break;
      case 'schermo':
        if (document.fullscreenElement) void document.exitFullscreen();
        else document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => undefined);
        break;
      case 'nuova': save.reset(); g.playIntro(); break;
      case 'nuova?':
        if (save.d.done.length || save.d.conquered.length || save.d.owned.length > 2) this.confirmNew();
        else this.act('nuova', '');
        break;
      case 'missioni': this.missions(); break;
      case 'guida': this.guide(); break;
      case 'menu': this.menu(); break;
      case 'missione': g.start({ type: 'mission', n: +v }); break;
      case 'aperto': g.start({ type: 'open' }); break;
      case 'esci': this.overlay = ''; g.toMenu(); break;
      case 'abbandona': this.g.quit = true; this.close(); break;
      case 'riprendi': this.close(); break;
      case 'riprova': this.overlay = ''; g.restart(); break;
      case 'daccapo': this.overlay = ''; g.checkpoint = 0; g.restart(); break;
      case 'armeria': this.armory(); break;
      case 'mappa': this.world(); break;
      case 'chiudi': this.close(); break;
      case 'tel': { const [app, arg] = v.split(':'); this.phone(app as App, arg); break; }
      case 'telfai': {
        if (v === 'garage') { this.phone('garage'); break; }
        const t = phoneDo(g, v);
        if (v.startsWith('usa:')) this.phone('zaino');
        else this.close();
        if (t) this.toast(t, 4);
        break;
      }
      case 'vai': { const t = goTo(g, v); this.close(); if (t) this.toast(t, 3); break; }
      case 'diff': {
        save.d.diff = v as Diff;
        save.write();
        g.player.retune();
        if (g.mode === 'play') g.revives = RULES[save.d.diff].revive;
        this.refreshOpts();
        break;
      }
      case 'articolo': this.buyItem(v); break;
      case 'indossa': save.d.look = v; save.write(); g.player.dress(); this.shop(this.shopOn!, 'Ti sta benissimo!'); break;
      case 'torna': if (this.shopOn) this.shop(this.shopOn); else this.close(); break;
      case 'ioschiudi': this.hintOff = true; this.homeHint(); break;
      case 'iosmai': try { localStorage.setItem(HINT, '1'); } catch { /* senza archiviazione vale solo per ora */ } this.hintOff = true; this.homeHint(); break;
      case 'continua': { const q = save.d.resume!; g.start({ type: 'mission', n: q.n }, q.cp); break; }
      case 'suono': sfx.setOn(!save.d.sound); this.refreshOpts(); break;
      case 'qualita':
        save.d.quality = save.d.quality === 'bassa' ? 'media' : save.d.quality === 'media' ? 'alta' : 'bassa';
        save.write();
        g.stage.quality(save.d.quality);
        // le texture di dettaglio nascono con la città
        if (g.mode === 'menu') g.toMenu();
        this.refreshOpts();
        break;
      case 'compra': if (save.buy(v as WeaponId)) { sfx.fanfare(); g.player.equip(v as WeaponId); } else sfx.deny(); this.armory(); break;
      case 'migliora': {
        const [w, s] = v.split(':') as [WeaponId, Stat];
        if (save.upgrade(w, s)) { sfx.cash(); if (s === 'caricatore') g.player.ammo[w] = save.mag(w); } else sfx.deny();
        this.armory();
        break;
      }
      case 'paese': this.wm?.select(COUNTRIES.find((c) => c.id === v) ?? null); break;
      case 'leonese': this.wm?.focusLeonese(); break;
      case 'mondo': this.wm?.home(); break;
      case 'assalto': {
        const c = this.wm?.selected;
        if (c && this.canConquer()) { this.overlay = ''; g.start({ type: 'conquest', c }); }
        break;
      }
      case 'invia': this.auto(); break;
      case 'coop': this.coopHome(); break;
      case 'coopcrea': g.openCoop(true, newCode(), this.nick()); this.lobby(); break;
      case 'cooplobby': this.lobby(); break;
      case 'coopentra': {
        const c = v || codeFrom($<HTMLInputElement>('#codice', this.screen)?.value ?? '');
        if (c.length !== CODE_LEN) { this.coopNote(`Il codice ha ${CODE_LEN} caratteri: controllalo.`); break; }
        g.openCoop(false, c, this.nick());
        this.lobby();
        break;
      }
      case 'coopqr': this.scanner(); break;
      case 'coopaspetta': g.start({ type: 'open' }); break;
      case 'coopcopia': void this.copy(joinLink(g.coop?.net.code ?? '')); break;
      case 'coopcondividi': navigator.share({ title: 'Leonese War', text: `Entra nella mia partita di Leonese War. Codice: ${g.coop?.net.code}`, url: joinLink(g.coop?.net.code ?? '') }).catch(() => undefined); break;
      case 'coopchiudi': {
        const play = g.mode === 'play';
        g.endCoop('');
        if (play && g.mode === 'play') { this.close(); this.toast('Co-op chiuso: la città resta tutta tua', 3); } else if (g.mode === 'menu') this.coopHome();
        break;
      }
    }
  }
  private set(html: string, cls: string) {
    if (!cls.includes('world')) { this.wm?.destroy(); this.wm = null; }
    this.scan?.close();
    this.scan = null;
    this.screen.className = cls;
    this.screen.innerHTML = html;
    this.homeHint();
  }
  hideAll() {
    this.set('', '');
    this.overlay = '';
    this.hud(false);
  }
  loading(b: boolean) {
    $('#load').hidden = !b;
  }
  private refreshOpts() {
    this.screen.querySelectorAll<HTMLElement>('[data-act="suono"]').forEach((e) => (e.textContent = `Audio: ${save.d.sound ? 'acceso' : 'spento'}`));
    const d = this.screen.querySelector('.diff');
    if (d) d.outerHTML = this.diff();
    this.screen.querySelectorAll<HTMLElement>('[data-act="qualita"]').forEach((e) => (e.textContent = `Grafica: ${save.d.quality}`));
  }
  /** Selettore di difficoltà: stesso aspetto in menu, pausa e telefono. */
  private diff() {
    return `<div class="diff" role="group" aria-label="Difficoltà"><span>Difficoltà</span><div>${DIFFS.map((d) => `<button data-act="diff" data-v="${d}" class="${save.d.diff === d ? 'on' : ''}" aria-pressed="${save.d.diff === d}">${RULES[d].name}</button>`).join('')}</div><small>${RULES[save.d.diff].info}</small></div>`;
  }
  settings() { return this.diff() + this.opts(); }
  /** Suggerimento per giocare a schermo intero da iPhone e iPad. */
  private homeHint() {
    let never = false;
    try { never = localStorage.getItem(HINT) === '1'; } catch { /* si mostra comunque */ }
    const e = this.el('ios'), on = this.g.mode === 'menu' && !this.hintOff && !never && !this.screen.querySelector('.coop') && needsHomeHint();
    if (e.hidden !== on) return;
    e.hidden = !on;
    if (on) e.innerHTML = `<button class="x" data-act="ioschiudi" aria-label="Chiudi">×</button><b>Gioca a schermo intero</b>
      <ol><li>Tocca <i>${svg('M12 15V3M8 6.5 12 3l4 3.5M6 10H4v11h16V10h-2')}</i> <strong>Condividi</strong> nella barra di Safari</li><li>Scegli <strong>Aggiungi alla schermata Home</strong></li><li>Apri <strong>Leonese War</strong> dalla nuova icona</li></ol>
      <small>Dall'icona i progressi ripartono da zero: conviene farlo subito.</small><button data-act="iosmai">Non mostrare più</button>`;
  }
  private el(id: string) {
    let e = this.els.get(id);
    if (!e) this.els.set(id, (e = $('#' + id)));
    return e;
  }
  private opts() {
    return `<div class="opts"><button data-act="suono">Audio: ${save.d.sound ? 'acceso' : 'spento'}</button><button data-act="qualita">Grafica: ${save.d.quality}</button>${document.fullscreenEnabled ? '<button class="tonly" data-act="schermo">Schermo intero</button>' : ''}</div>`;
  }

  // ---------- co-op ----------
  private nick() { return cleanName(save.d.nick) || (Math.random() < 0.5 ? 'Socio' : 'Compare'); }
  private nickField() { return `<label class="nick">Il tuo soprannome<input id="nick" maxlength="14" autocomplete="off" placeholder="Socio" value="${esc(cleanName(save.d.nick))}"></label>`; }
  private coopNote(t: string) { const e = $('#coopnote', this.screen); if (e) e.textContent = t; }
  /** Prima pagina del co-op: creare, scrivere il codice o inquadrare il QR. */
  private coopHome(note = '') {
    this.menuPage = () => this.coopHome();
    this.set(`<div class="page coop"><header><h2>Gioca in due</h2><button data-act="menu">Indietro</button></header>
      <p class="note" id="coopnote" role="status">${esc(note)}</p>
      ${this.nickField()}
      <section><h3>Crea una partita</h3><p>Ricevi un codice e un QR da far inquadrare al tuo socio.</p><button class="go" data-act="coopcrea">Crea partita</button></section>
      <section><h3>Entra in una partita</h3><p>Scrivi il codice dell'altro telefono, o inquadra il suo QR.</p>
        <div class="row"><input id="codice" maxlength="80" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Codice" aria-label="Codice della partita"><button class="go" data-act="coopentra">Entra</button><button data-act="coopqr">Inquadra il QR</button></div></section>
      <small>Serve internet su tutti e due i telefoni. Per farli incontrare il gioco usa il servizio pubblico PeerJS: riceve solo il codice e i dati tecnici del collegamento. Con lo stesso Wi-Fi funziona meglio; alcune reti mobili bloccano il collegamento diretto.</small></div>`, 'menu solid');
  }
  /** Arrivo da un link o da un QR letto con la fotocamera del telefono: basta un tocco. */
  coopLink(code: string) {
    this.menuPage = () => this.coopLink(code);
    this.set(`<div class="page coop"><header><h2>Ti hanno invitato</h2><button data-act="menu">Menu</button></header>
      <p class="note" id="coopnote" role="status"></p><div class="code">${code}</div>${this.nickField()}
      <button class="go big" data-act="coopentra" data-v="${code}">Entra nella partita</button></div>`, 'menu solid');
  }
  /** Attesa: chi ospita vede codice e QR, chi entra lo stato del collegamento. */
  private lobby() {
    const g = this.g, c = g.coop;
    if (!c) { this.coopHome(); return; }
    const play = g.mode === 'play', s = c.net.state, code = c.net.code;
    if (play) this.open('coop');
    else this.menuPage = () => this.lobby();
    const stop = `<button data-act="coopchiudi">${c.active ? 'Chiudi il co-op' : 'Annulla'}</button>`, back = play ? '<button data-act="chiudi">Torna in città</button>' : '';
    if (c.guest) {
      const t = s === 'collegato' ? 'Collegati! Carico la città…' : s === 'collego' ? 'Mi collego all\'altro telefono…' : 'Cerco la partita…';
      this.set(`<div class="${play ? 'dialog' : 'page'} coop"><header><h2>${c.active ? `In città con ${esc(c.friend)}` : 'Entro nella partita'}</h2></header><div class="code">${code}</div>${c.active ? '' : `<p class="note" role="status">${t}</p>`}<div class="row">${back}${stop}</div></div>`, play ? 'modal' : 'menu solid');
      return;
    }
    const wait = s === 'avvio' ? 'Preparo la partita…' : c.active ? `${esc(c.friend)} è collegato` : s === 'collegato' ? 'Collegati! Carico la città…' : 'Aspetto il tuo socio…';
    const ready = s !== 'avvio' && !c.active;
    this.set(`<div class="${play ? 'dialog wide' : 'page'} coop"><header><h2>La tua partita</h2></header>
      <div class="lobby">${ready ? '<canvas id="qr" width="10" height="10" role="img" aria-label="QR per entrare nella partita"></canvas>' : ''}
      <div>${s === 'avvio' ? '' : `<div class="code">${code}</div>`}<p class="note" role="status">${wait}</p>
      ${ready ? `<p>L'altro inquadra il QR con la fotocamera, apre il link, o scrive il codice in «Gioca in due».</p><p class="link">${esc(joinLink(code))}</p>
      <div class="row">${typeof navigator.share === 'function' ? '<button class="go" data-act="coopcondividi">Condividi</button>' : ''}<button data-act="coopcopia">Copia il link</button></div>` : ''}
      <div class="row">${play ? back : ready ? '<button data-act="coopaspetta">Entra in città intanto</button>' : ''}${stop}</div></div></div></div>`, play ? 'modal' : 'menu solid');
    const q = $<HTMLCanvasElement>('#qr', this.screen);
    if (q) drawQR(q, joinLink(code)).catch(() => { q.hidden = true; });
  }
  private scanner() {
    this.menuPage = () => this.coopHome();
    this.set(`<div class="page coop"><header><h2>Inquadra il QR</h2><button data-act="coop">Indietro</button></header>
      <div class="scan"><video playsinline muted></video><i></i></div><p class="note" id="coopnote" role="status">Punta la fotocamera sul QR dell'altro telefono.</p></div>`, 'menu solid');
    this.scan = new Scanner($<HTMLVideoElement>('video', this.screen), (c) => { sfx.check(); this.act('coopentra', c); }, (why) => this.coopHome(why));
  }
  private async copy(t: string) {
    try { await navigator.clipboard.writeText(t); this.flash('Link copiato'); } catch { this.flash('Tieni premuto sul link per copiarlo'); }
  }
  private flash(t: string) {
    const b = $('[data-act="coopcopia"]', this.screen);
    if (b) { b.textContent = t; setTimeout(() => { b.textContent = 'Copia il link'; }, 1800); }
  }
  /** Lo stato del collegamento è cambiato: si aggiorna la pagina di attesa, se è aperta. */
  coopState() {
    const c = this.g.coop;
    if (!c || !this.screen.querySelector('.coop')) return;
    if (this.g.mode === 'play' && c.net.state === 'collegato') this.close();
    else this.lobby();
  }
  coopEnd(why: string) {
    if (/[?&]coop=/.test(location.search)) history.replaceState(null, '', location.pathname);
    if (this.g.mode === 'menu') { if (why) this.coopHome(why); return; }
    if (this.overlay === 'coop') this.close();
    if (why) this.toast(why, 5);
  }
  /** Nessuna frase a schermo: c'è spazio per una battuta. */
  get quiet() { return this.sayT <= 0; }
  get goalText(): [string, string] { return [this.cache.get('goal') ?? '', this.cache.get('goalsub') ?? '']; }

  // ---------- menu ----------
  menu() {
    // tornare al menu significa rinunciare alla partita in attesa
    if (this.g.coop) this.g.endCoop('');
    this.overlay = '';
    this.menuPage = () => this.menu();
    this.hud(false);
    const next = MISSIONS.findIndex((_, n) => !save.d.done.includes(n));
    const started = save.d.done.length > 0, res = save.d.resume;
    this.set(`
      <div class="home">
        <h1>Leonese <b>War</b></h1>
        <nav>
          ${res ? `<button data-act="continua">Continua <small>${MISSIONS[res.n].title}, dal checkpoint</small></button>` : started && next >= 0 ? `<button data-act="missione" data-v="${next}">Continua <small>Missione ${next + 1}: ${MISSIONS[next].title}</small></button>` : ''}
          <button data-act="nuova?">Nuova Campagna</button>
          <button data-act="missioni">Selezione Missione</button>
          <button data-act="aperto">Mondo Aperto ${save.d.open ? '<small>Leonese è tua</small>' : ''}</button>
          <button data-act="coop">Gioca in due <small>co-op online</small></button>
          <button data-act="mappa">Mappa Mondo <small>${progress().done} / 195 paesi</small></button>
          <button data-act="armeria">Armeria <small>${euro(save.d.money)}</small></button>
          <button data-act="guida">Guida Comandi</button>
        </nav>
        ${this.settings()}
      </div>`, 'menu');
  }
  private confirmNew() {
    this.set(`<div class="dialog"><h2>Ricominciare da zero?</h2><p>La nuova campagna cancella soldi, armi, acquisti, scoperte, missioni completate e paesi conquistati.</p>
      <div class="row"><button class="go" data-act="nuova">Ricomincia</button><button data-act="menu">Annulla</button></div></div>`, 'modal');
  }
  private missions() {
    this.menuPage = () => this.missions();
    this.set(`<div class="page"><header><h2>Selezione Missione</h2><button data-act="menu">Indietro</button></header>
      <ol class="mis">${MISSIONS.map((m, i) => `<li><button data-act="missione" data-v="${i}"><i>${i + 1}</i><span><b>${m.title}</b>${m.short}</span><em>${save.d.done.includes(i) ? 'Completata' : euro(m.reward)}</em></button></li>`).join('')}
      <li><button data-act="aperto"><i>∞</i><span><b>Mondo Aperto</b>Esplora la città, entra nei negozi, sali sui tetti, pesca al molo: corse e affari della gang quando vuoi tu.</span><em>${save.d.open ? 'Sbloccato' : 'Accesso di prova'}</em></button></li></ol></div>`, 'menu');
  }
  private guide() {
    this.set(`<div class="page"><header><h2>Guida Comandi</h2><button data-act="menu">Indietro</button></header>
      <div class="cols"><section><h3>A piedi</h3>${keysHtml(this.g.input.touch ? KEYS_T : KEYS)}</section><section><h3>In auto</h3>${keysHtml(this.g.input.touch ? KEYS_CT : KEYS_C)}<h3>In elicottero</h3>${keysHtml(this.g.input.touch ? KEYS_HT : KEYS_H)}
      <h3>Consigli</h3><p>La salute si ricarica se resti al riparo per qualche secondo. I colpi alla testa fanno più danni. I ragazzi della Nova Leone vicini a te salgono in auto e sparano dai finestrini. Mara compra le auto rubate: più sono intere, più paga. Le cadute da oltre tre metri fanno male: usa le scale gialle per scendere dai tetti.</p><h3>Da scoprire</h3><p>Venti leoni d'oro, dodici segreti (?) e cinque punti panoramici (▲). I negozi ($) si aprono dalla porta illuminata. Tutto si trova sulla mappa del telefono.</p><h3>Gioca in due</h3><p>Dal menu, «Gioca in due»: uno crea la partita, l'altro inquadra il QR o scrive il codice. In città potete salire sulla stessa auto. Le attività le avvia chi ha creato la partita. Se uno cade, si rialza vicino all'altro.</p></section></div></div>`, 'menu');
  }

  // ---------- sovrapposizioni ----------
  private open(o: Overlay) {
    this.overlay = o;
    if (this.g.mode === 'play' && !this.g.paused) this.g.setPaused(true);
  }
  private close() {
    if (this.busy) return;
    // dall'armeria aperta al banco si torna al negozio
    if (this.overlay === 'armeria' && this.shopOn && this.g.inside) { this.shop(this.shopOn); return; }
    this.overlay = '';
    this.shopOn = null;
    if (this.g.mode === 'play') { this.set('', ''); this.g.setPaused(false); }
    else if (this.g.mode === 'end') this.victory();
    else this.menuPage();
  }
  pause() {
    if (this.overlay) return;
    this.open('pausa');
    const s = this.g.session;
    const t = s?.type === 'mission' ? MISSIONS[s.n].title : s?.type === 'conquest' ? s.c.name : 'Leonese, mondo aperto';
    const city = this.g.map.kind !== 'piscina' && s?.type !== 'conquest';
    const co = this.g.coop;
    this.set(`<div class="dialog wide"><h2>${co?.active ? 'Menu' : 'Pausa'}</h2><p>${co?.active ? 'In due la città non si ferma: mettiti al riparo. ' : ''}${t}${s?.type === 'mission' ? `: ${$('#goal').textContent}` : ''}</p>
      <div class="row"><button class="go" data-act="riprendi">Riprendi</button>${s?.type === 'open' ? '' : '<button data-act="riprova">Riparti dal checkpoint</button>'}${this.g.busy ? '<button data-act="abbandona">Abbandona attività</button>' : ''}${s?.type === 'open' ? (co ? '<button data-act="cooplobby">Co-op</button>' : '<button data-act="coopcrea">Invita un amico</button>') : ''}<button data-act="tel" data-v="home">Telefono</button><button data-act="armeria">Armeria</button><button data-act="mappa">Mappa Mondo</button><button data-act="esci">Menu principale</button></div>
      ${this.diff()}
      ${city ? '<canvas id="city" width="720" height="720"></canvas><ul id="legend"></ul>' : ''}
      ${this.opts()}${keysHtml(this.g.input.touch ? (this.g.player.vehicle ? KEYS_HT : this.g.player.car ? KEYS_CT : KEYS_T) : this.g.player.vehicle ? KEYS_H : this.g.player.car ? KEYS_C : KEYS)}</div>`, 'modal');
    if (city) this.cityMap();
  }
  /** Mappa di Leonese con luoghi, obiettivo e percorso. */
  private cityMap() {
    const g = this.g, x = $<HTMLCanvasElement>('#city').getContext('2d')!, S = 720, k = S / 260, m = g.cityMini, me = g.outside, to = g.objective ?? g.waypoint;
    const at = (p: { x: number; z: number }): [number, number] => [S / 2 + p.x * k, S / 2 + p.z * k];
    x.drawImage(m, 0, 0, S, S);
    if (to) {
      x.strokeStyle = '#ffc93c';
      x.lineWidth = 7;
      x.lineJoin = 'round';
      x.beginPath();
      for (const p of route(me, to)) x.lineTo(...at(p));
      x.stroke();
    }
    const dot = (p: { x: number; z: number }, c: string, l: string, r = 17) => {
      const [a, b] = at(p);
      x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = c; x.fill(); x.lineWidth = 3; x.strokeStyle = '#000'; x.stroke();
      x.fillStyle = '#0d0e0f'; x.font = `800 ${Math.round(r * 1.25)}px Arial`; x.textAlign = 'center'; x.fillText(l, a, b + r * 0.45);
    };
    const e = g.explore, left = e?.left() ?? [];
    for (const f of left) if (e!.known(f)) dot(f.pos, FIND[f.kind].color, FIND[f.kind].icon, 13);
    if (e) for (const d of g.cityDoors) dot(d.p, SHOP_SITES.find((q) => q.id === d.id)!.fg, '$', 14);
    for (const p of g.places) dot(p.pos, p.color, p.icon);
    if (g.heli?.m.root.visible) dot(g.heli.pos, '#7ddc8a', 'H');
    if (g.waypoint) dot(g.waypoint, '#ffffff', '×');
    if (g.objective) dot(g.objective, '#ffc93c', '!');
    const bd = g.coop?.active ? g.coop.buddy : null;
    if (bd) dot(bd.pos, '#58d8ff', '2');
    const [a, b] = at(me);
    x.save(); x.translate(a, b); x.rotate(Math.PI - g.player.yaw);
    x.beginPath(); x.moveTo(0, -19); x.lineTo(13, 14); x.lineTo(0, 7); x.lineTo(-13, 14); x.closePath();
    x.fillStyle = '#fff'; x.fill(); x.lineWidth = 3; x.strokeStyle = '#000'; x.stroke(); x.restore();
    const li = (c: string, i: string, t: string) => `<li><i style="background:${c}">${i}</i>${t}</li>`;
    const finds = e ? (Object.keys(FIND) as FindKind[]).map((q) => { const n = TOTAL[q] - count(q); return n ? li(FIND[q].color, FIND[q].icon, `${FIND[q].all}: ne ${n === 1 ? 'manca 1' : `mancano ${n}`}`) : ''; }).join('') : '';
    $('#legend').innerHTML = (bd ? li('#58d8ff', '2', esc(g.coop!.friend)) : '') + (g.objective ? li('#ffc93c', '!', 'Obiettivo') : '') + (g.waypoint ? li('#fff', '×', 'La tua destinazione') : '') + finds + (e ? li('#c6ff7a', '$', 'Negozi') : '') + g.places.map((p) => li(p.color, p.icon, p.name)).join('');
  }

  // ---------- telefono e negozi ----------
  phone(app: App = 'home', arg = '') {
    if (this.g.mode !== 'play' || this.g.scene || this.g.pano) return;
    const top = this.overlay === 'telefono' && app === 'zaino' ? ($('.pbody', this.screen)?.scrollTop ?? 0) : 0;
    this.open('telefono');
    const { title, body } = phonePage(this.g, app, arg), back = app === 'registro' || app === 'chiamata' ? 'contatti' : 'home';
    this.set(`<div class="phone"><div class="pbar0"><span>Nova 5G</span><i></i><span>${euro(save.d.money)}</span></div>
      ${title ? `<header><button data-act="tel" data-v="${back}" aria-label="Indietro">‹</button><h2>${title}</h2></header>` : ''}
      <div class="pbody ${app}">${body}</div><button class="phome" data-act="chiudi">Chiudi</button></div>`, 'modal tel');
    $('.pbody', this.screen).scrollTop = top;
    if ($('#city')) this.cityMap();
    this.badge();
  }
  shop(s: Shop, note = '') {
    const g = this.g, top = this.overlay === 'negozio' ? ($('.goods', this.screen)?.scrollTop ?? 0) : 0;
    this.open('negozio');
    this.shopOn = s;
    this.set(`<div class="dialog shop"><header><div><h2>${s.name}</h2><p>${s.keeper}: «${note || s.hello}»</p></div><div class="cash">${euro(save.d.money)}</div></header>
      <div class="goods">${s.items.map((i) => {
        const st = i.state?.(g) ?? '', use = st === 'use';
        return `<article class="${st && !use ? 'own' : ''}"><div><h3>${i.name}</h3><p>${i.desc}</p></div>${use ? `<button data-act="${i.use![1]}" data-v="${i.id}">${i.use![0]}</button>` : st ? `<em>${st}</em>` : `<button class="go" data-act="articolo" data-v="${i.id}" ${save.d.money < i.cost ? 'disabled' : ''}>${euro(i.cost)}</button>`}</article>`;
      }).join('')}</div>
      <div class="row">${s.extra ? `<button data-act="${s.extra[1]}">${s.extra[0]}</button>` : ''}<button data-act="chiudi">Ho finito, grazie</button></div></div>`, 'modal');
    $('.goods', this.screen).scrollTop = top;
  }
  private buyItem(id: string) {
    const s = this.shopOn!, i = s.items.find((q) => q.id === id);
    if (!i || i.state?.(this.g) || !save.pay(i.cost)) { sfx.deny(); return; }
    sfx.cash();
    this.shop(s, i.buy(this.g));
  }
  defeat(why = '') {
    this.overlay = 'fine';
    const s = this.g.session!;
    this.set(`<div class="dialog end bad"><h2>${why ? 'Missione fallita' : 'Abbattuto'}</h2><p>${why ? why + '. Riparti dall\'ultimo checkpoint.' : s.type === 'open' ? 'Te le hanno suonate. La banda ti ha riportato in piazza.' : 'Che botta. Ma Leonardo si rialza sempre: riparti dall\'ultimo checkpoint.'}</p>
      <p class="sum">Guadagno conservato: <b>${euro(this.g.earned)}</b></p>
      <div class="row"><button class="go" data-act="riprova">Riprova</button>${this.g.checkpoint ? '<button data-act="daccapo">Dall\'inizio</button>' : ''}<button data-act="armeria">Armeria</button><button data-act="esci">Menu principale</button></div></div>`, 'modal');
  }
  victory() {
    if (this.g.player.dead) { this.defeat(); return; }
    this.overlay = 'fine';
    const s = this.g.session!;
    let h = 'Missione completata', p = '', b = '';
    if (s.type === 'mission') {
      p = MISSIONS[s.n].title;
      const world = '<button data-act="aperto">Mondo Aperto</button><button data-act="mappa">Mappa Mondo</button>';
      if (s.n < MISSIONS.length - 1) b = `<button class="go" data-act="missione" data-v="${s.n + 1}">Missione ${s.n + 2}: ${MISSIONS[s.n + 1].title}</button>`;
      if (s.n === 4) { h = 'Leonese è tua'; p = 'Il Mondo Aperto è sbloccato: da qui comincia la conquista del pianeta. Ma gli ultimi fedelissimi di Ferro non hanno finito.'; b += world; }
      if (s.n === MISSIONS.length - 1) { h = 'A Zio Tano'; p = '«Un bullo fa paura. Un boss protegge la sua gente.» Nel Mondo Aperto si torna al 2027, prima di quella notte: la strada verso il 2033 è ancora tutta da conquistare.'; b = world.replace('<button', '<button class="go"'); }
    } else if (s.type === 'conquest') {
      const t = progress(), k = progress(s.c.continent);
      h = `${s.c.name} conquistato`;
      p = t.done === t.tot ? 'Tutti i 195 paesi sono tuoi. Il sogno del 1996 è realtà: hai conquistato il pianeta!' : `Paesi: ${t.done} / 195 · ${s.c.continent}: ${k.done} / ${k.tot}`;
      if (k.done === k.tot) p += ` Continente completo: bonus ${euro(CONTINENT_BONUS)}.`;
      b = '<button class="go" data-act="mappa">Prossima conquista</button><button data-act="aperto">Torna a Leonese</button>';
    }
    this.set(`<div class="dialog end"><h2>${h}</h2><p>${p}</p>
      <p class="sum">Nemici sconfitti: <b>${this.g.kills}</b> · Guadagno: <b>${euro(this.g.earned)}</b></p>
      <div class="row">${b}<button data-act="armeria">Armeria</button><button data-act="esci">Menu principale</button></div></div>`, 'modal');
  }

  // ---------- armeria ----------
  armory() {
    const scroll = $('.arms', this.screen)?.scrollTop ?? 0;
    this.open('armeria');
    const lab: Record<Stat, (w: WeaponId) => string> = {
      danno: (w) => save.dmg(w).toFixed(0), cadenza: (w) => `${save.rate(w).toFixed(1)}/s`, caricatore: (w) => `${save.mag(w)}`,
    };
    const nm: Record<Stat, string> = { danno: 'Danno', cadenza: 'Cadenza di fuoco', caricatore: 'Caricatore' };
    const card = (id: WeaponId, i: number) => {
      const w = W[id], own = save.d.owned.includes(id);
      return `<article class="${own ? 'own' : ''}"><h3>${w.name}</h3><kbd>${i + 1}</kbd><p>${w.desc}</p>${STATS.map((s) => {
        const l = save.level(id, s), c = save.upCost(id, s), max = l >= MAX_LEVEL;
        return `<div class="stat"><span>${nm[s]}</span><b>${lab[s](id)}</b><i>${'<u class="on"></u>'.repeat(l)}${'<u></u>'.repeat(MAX_LEVEL - l)}</i>${own ? `<button data-act="migliora" data-v="${id}:${s}" ${max || save.d.money < c ? 'disabled' : ''}>${max ? 'Massimo' : euro(c)}</button>` : ''}</div>`;
      }).join('')}${own ? '' : `<button class="go" data-act="compra" data-v="${id}" ${save.d.money < w.cost ? 'disabled' : ''}>${w.exp ? 'Inventa' : 'Acquista'} · ${euro(w.cost)}</button>`}</article>`;
    };
    this.set(`<div class="page full"><header><h2>Armeria</h2><div class="cash">${euro(save.d.money)}</div><button data-act="chiudi">Chiudi</button></header>
      <div class="arms"><h4>Arsenale della banda</h4><div class="grid">${WEAPONS.map((w, i) => (w.exp ? '' : card(w.id, i))).join('')}</div>
      <h4>Laboratorio: armi sperimentali</h4><div class="grid">${WEAPONS.map((w, i) => (w.exp ? card(w.id, i) : '')).join('')}</div></div></div>`, 'menu solid');
    $('.arms', this.screen).scrollTop = scroll;
  }

  // ---------- mappa mondo ----------
  private canConquer() {
    const s = this.g.session;
    return !this.g.coop && (this.g.mode !== 'play' || s?.type === 'open');
  }
  world() {
    this.open('mappa');
    this.wm?.destroy();
    this.set(`<div class="wm"><aside><header><h2>Conquista Mondiale</h2></header><div id="tot"></div><div id="cont"></div>
      <input id="cerca" type="search" placeholder="Cerca un paese" autocomplete="off" aria-label="Cerca un paese"><div id="lista"></div></aside>
      <main><canvas></canvas><div class="maptools"><button data-act="leonese">Leonese</button><button data-act="mondo">Tutto il mondo</button><button data-act="chiudi">Chiudi</button></div><div id="paese"></div></main></div>`, 'world solid');
    this.wm = new WorldMap($<HTMLCanvasElement>('canvas', this.screen), () => this.country());
    this.wm.ready.catch(() => this.toast('Mappa non disponibile: usa l\'elenco dei paesi'));
    this.list();
    this.country();
  }
  private list() {
    const q = $<HTMLInputElement>('#cerca').value.trim().toLowerCase();
    const t = progress();
    $('#tot').innerHTML = `<b>${t.done} / ${t.tot}</b><span>paesi conquistati, più Leonese</span>`;
    $('#cont').innerHTML = CONTINENTS.map((c) => { const p = progress(c); return `<div><span>${c}</span><i><em style="width:${(p.done / p.tot) * 100}%"></em></i><b>${p.done}/${p.tot}</b></div>`; }).join('');
    const openSet = new Set([...document.querySelectorAll<HTMLDetailsElement>('#lista details[open]')].map((d) => d.dataset.k));
    const block = (c: Continent) => {
      const all = COUNTRIES.filter((k) => k.continent === c && (!q || k.name.toLowerCase().includes(q) || k.region.toLowerCase().includes(q)));
      if (!all.length) return '';
      const regs = [...new Set(all.map((k) => k.region))];
      return `<details data-k="${c}" ${q || openSet.has(c) ? 'open' : ''}><summary>${c}</summary>${regs.map((r) => `<h5>${r}</h5>${all.filter((k) => k.region === r).map((k) => {
        const own = save.d.conquered.includes(k.id);
        return `<button data-act="paese" data-v="${k.id}" class="${own ? 'own' : ''}"><span>${k.name}</span><small>${own ? 'Conquistato' : `Difesa ${k.defense}`}</small></button>`;
      }).join('')}`).join('')}</details>`;
    };
    $('#lista').innerHTML = CONTINENTS.map(block).join('') || '<p>Nessun paese trovato.</p>';
  }
  private odds(c: Country) {
    return clamp((save.power() / c.defense - 0.5) * 1.0, 0.03, 0.97);
  }
  private country() {
    const el = $('#paese'), c = this.wm?.selected;
    if (!el) return;
    if (!c) {
      el.innerHTML = `<h3>Leonese</h3><p>La tua base nel Mediterraneo. Scegli un paese sulla mappa o nell'elenco.</p><p>Forza della banda: <b>${save.power()}</b></p>`;
      return;
    }
    const own = save.d.conquered.includes(c.id), can = this.canConquer(), cost = Math.round(c.reward * 0.1), p = this.odds(c);
    el.innerHTML = `<h3>${c.name}</h3><p>${c.region}, ${c.continent}</p>
      <table><tr><td>Difesa</td><td>${c.defense}</td></tr><tr><td>Forza della banda</td><td>${save.power()}</td></tr><tr><td>Ricompensa</td><td>${euro(c.reward)}</td></tr></table>
      ${own ? '<p class="ok">Territorio conquistato</p>' : can ? `
        <button class="go" data-act="assalto">Guida l'assalto in 3D · ${euro(c.reward)}</button>
        <button data-act="invia" ${save.d.money < cost ? 'disabled' : ''}>Manda la banda · probabilità ${Math.round(p * 100)}%</button>
        <small>Mandare la banda costa ${euro(cost)} e rende metà ricompensa. Armi potenziate e inventate aumentano la forza.</small>` : this.g.coop ? '<p class="ok">In co-op le conquiste aspettano: chiudi prima la partita in due.</p>' : '<p class="ok">Finisci o abbandona la missione in corso per lanciare una conquista.</p>'}`;
  }
  private auto() {
    const c = this.wm?.selected;
    if (!c || this.busy || !this.canConquer() || save.d.conquered.includes(c.id)) return;
    const cost = Math.round(c.reward * 0.1);
    if (save.d.money < cost) { sfx.deny(); return; }
    this.busy = true;
    const win = Math.random() < this.odds(c);
    save.earn(-cost);
    const exp = save.d.owned.filter((w) => W[w].exp).map((w) => W[w].name);
    $('#paese').innerHTML = `<h3>${c.name}</h3><p>Battaglia in corso${exp.length ? `: la banda usa ${exp.join(', ')}` : ''}…</p><div class="battle"><em class="a"></em><em class="d"></em></div>`;
    const boom = setInterval(() => sfx.boom(30), 420);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const a = $('.battle .a'), d = $('.battle .d');
      if (a && d) { a.style.width = win ? '100%' : '12%'; d.style.width = win ? '0%' : '88%'; }
    }));
    setTimeout(() => {
      clearInterval(boom);
      this.busy = false;
      let msg = `Attacco respinto: persi ${euro(cost)}. Potenzia le armi e riprova.`;
      if (win) {
        const r = Math.round(c.reward / 2);
        save.earn(r);
        const full = save.conquer(c.id);
        msg = `${c.name} è tuo: +${euro(r)}` + (full ? ` · ${full} completa: +${euro(CONTINENT_BONUS)}` : '');
        if (progress().done === 195) msg = 'Hai conquistato tutti i 195 paesi: il pianeta è tuo!';
        sfx.fanfare();
      } else sfx.fail();
      if (!this.wm) return;
      this.list();
      this.country();
      this.wm.draw();
      $('#paese').insertAdjacentHTML('afterbegin', `<p class="${win ? 'win' : 'lose'}">${msg}</p>`);
    }, 2300);
  }

  // ---------- scena introduttiva ----------
  cinema(on: boolean) {
    $('#cine').hidden = !on;
  }
  card(year: string, age: string, text: string, i: number, n: number) {
    $('#cine .card').innerHTML = `<h2>${year}</h2><h3>${age}</h3><p>${text}</p><div>${Array.from({ length: n }, (_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>`;
  }

  // ---------- HUD ----------
  /** Schermo nero sopra il gioco e sotto i dialoghi, con un testo al centro. `cut`: stacco netto invece della dissolvenza. */
  black(on: boolean, html = '', cut = false) {
    const e = this.el('nero');
    e.className = (on ? 'on' : '') + (cut ? ' cut' : '');
    if (on) e.innerHTML = html;
  }
  /** Nasconde il riquadro del dialogo quando nessuno parla; con `all` anche i pulsanti in basso. */
  hush(on: boolean, all = false) {
    $('#talk').className = on ? (all ? 'muto solo' : 'muto') : '';
  }
  talking(on: boolean) {
    if (!on) this.hush(false);
    $('#talk').hidden = !on;
    this.hudEl.classList.toggle('away', on);
  }
  talk(name: string, face: string, color: string, text: string, i: number, n: number) {
    $<HTMLImageElement>('#tface').src = face;
    $('#tname').textContent = name;
    $('#tname').style.color = color;
    // il testo intero occupa subito il suo spazio: la riga non salta mentre si scrive
    $('#ttext').innerHTML = '<span></span><s></s>';
    $('#ttext s').textContent = text;
    $('#tdots').textContent = n ? `${i + 1} / ${n}` : '';
  }
  talkText(n: number) {
    const a = $('#ttext span'), b = $('#ttext s'), t = a.textContent! + b.textContent!;
    a.textContent = t.slice(0, n);
    b.textContent = t.slice(n);
  }
  hud(on: boolean) {
    this.hudEl.hidden = !on;
    this.moneyShown = save.d.money;
    this.badge();
  }
  resetHud() {
    this.boss(null);
    this.cache.clear();
    for (const i of ['say', 'toast', 'banner', 'title', 'feed']) { const e = $('#' + i); e.innerHTML = ''; if (i !== 'feed') e.className = ''; }
    this.goal('', '');
    this.ringing('');
    this.cls('notice', '');
  }
  private put(id: string, v: string) {
    if (this.cache.get(id) === v) return;
    this.cache.set(id, v);
    this.el(id).textContent = v;
  }
  private html(id: string, v: string) {
    if (this.cache.get(id) === v) return;
    this.cache.set(id, v);
    this.el(id).innerHTML = v;
  }
  private cls(id: string, v: string) {
    const e = this.el(id);
    if (e.className !== v) e.className = v;
  }
  fade(on: boolean) { this.el('fade').className = on ? 'on' : ''; }
  pano(name: string) {
    this.el('pano').hidden = !name;
    $('#pano b').textContent = name;
    this.hudEl.classList.toggle('away', !!name);
  }
  /** Telefono che squilla. */
  ringing(name: string) {
    this.html('ring', name ? `<b>${name}</b><span>ti sta chiamando…</span>` : '');
    this.cls('ring', name ? 'on' : '');
  }
  notice(who: string, text: string) {
    this.html('notice', `<b>${who}</b><span>${text}</span>`);
    this.cls('notice', 'on');
    this.noticeT = 6;
    this.badge();
  }
  private badge() {
    const n = unread(), e = this.el('badge');
    e.hidden = !n;
    e.textContent = String(n);
  }
  goal(t: string, sub: string) {
    this.put('goal', t);
    this.put('goalsub', sub);
  }
  place(t: string) {
    this.put('place', t);
  }
  say(who: string, t: string, dur = 4) {
    const w = whoIs(who);
    $('#say').innerHTML = `${w ? `<img src="${portrait(this.g, w)}" alt="">` : ''}<span><b>${who}</b>${t}</span>`;
    $('#say').className = 'on';
    this.sayT = dur;
  }
  toast(t: string, dur = 3) {
    $('#toast').textContent = t;
    $('#toast').className = 'on';
    this.toastT = dur;
  }
  banner(t: string, sub = '') {
    const e = $('#banner');
    e.innerHTML = `<b>${t}</b>${sub ? `<span>${sub}</span>` : ''}`;
    e.className = '';
    void e.offsetWidth;
    e.className = 'on';
    this.bannerT = 2.8;
  }
  title(a: string, b: string) {
    $('#title').innerHTML = `<span>${a}</span><b>${b}</b>`;
    $('#title').className = 'on';
    this.titleT = 3.6;
  }
  money(n: number, why: string) {
    const d = document.createElement('div');
    d.textContent = `+${euro(n)}  ${why}`;
    const f = $('#feed');
    f.prepend(d);
    while (f.children.length > 4) f.lastElementChild!.remove();
    setTimeout(() => d.remove(), 3200);
  }
  boss(a: Actor | null) {
    this.bossA = a;
    const e = $('#boss');
    e.hidden = !a;
    if (a) $('span', e).textContent = a.name;
  }
  hitMark(kill: boolean) {
    this.hm = 0.16;
    $('#hit').className = kill ? 'on kill' : 'on';
    if (!kill) sfx.hit();
  }
  shielded() {
    this.toast('Scudo attivo: stai sprecando colpi!', 1.2);
  }
  hurtFrom(a: number) {
    const d = document.createElement('i');
    d.style.transform = `rotate(${(-a * 180) / Math.PI}deg)`;
    const h = $('#hurt');
    h.append(d);
    while (h.children.length > 5) h.firstElementChild!.remove();
    setTimeout(() => d.remove(), 900);
  }
  frame(dt: number) {
    const g = this.g, i = g.input;
    const typing = document.activeElement instanceof HTMLInputElement;
    if (g.mode !== 'intro' && !g.scene && !this.busy && $('#load').hidden) {
      if (i.hit('Escape')) {
        if (this.overlay && this.overlay !== 'fine') this.close();
        else if (g.mode === 'play' && !this.overlay && !g.pano) this.pause();
        else if (g.mode === 'menu') this.menu();
      }
      if (!typing && i.hit('KeyT') && g.mode === 'play') this.overlay === 'telefono' ? this.close() : !this.overlay && this.phone();
      else if (!typing && i.hit('KeyB') && this.overlay !== 'negozio') this.overlay === 'armeria' ? this.close() : this.armory();
      else if (!typing && i.hit('KeyM')) this.overlay === 'mappa' ? this.close() : this.world();
    }
    this.pad.update();
    if (this.hudEl.hidden) return;
    const pl = g.player, v = pl.vehicle, c = pl.car;
    this.moneyShown += (save.d.money - this.moneyShown) * Math.min(1, dt * 8);
    this.put('money', euro(this.moneyShown));
    if (v) {
      this.put('wname', 'Mitragliatrice · Razzi');
      this.put('ammo', `${Math.floor(v.rockets)} / 8`);
    } else {
      this.put('wname', W[pl.weapon].name);
      this.put('ammo', pl.reloadT > 0 ? 'Ricarica…' : `${pl.mag} / ${save.mag(pl.weapon)}`);
    }
    const he = this.el('heli');
    if (he.hidden !== (!v && !c)) he.hidden = !v && !c;
    // dal posto di guida la velocità si legge sul quadro
    const eye = pl.dash;
    if (this.el('dash').hidden === eye) { this.el('dash').hidden = !eye; this.hudEl.classList.toggle('dash', eye); }
    if (c && eye && (!i.touch || this.tick % 2)) this.dash.draw({ speed: c.speed, rpm: pl.gear.rpm, gear: pl.gear.label, metres: pl.trip, lights: pl.torch, brake: i.key('Space'), fault: c.hp < c.maxHp * 0.35 });
    if (c) this.html('heli', `<span>${c.name}</span>${eye ? '' : `<span><b>${Math.round(kmh(c.speed))} km/h</b></span>`}<span>Carrozzeria <b>${Math.round((c.hp / c.maxHp) * 100)}%</b></span>`);
    this.mate();
    const near = !v && !c && g.mode === 'play' ? (pl.use?.label ?? '') : '';
    this.el('use').hidden = !near;
    if (near) this.html('use', `<kbd>E</kbd> ${near}`);
    this.waypoint();
    if (v) this.html('heli', `<span>Quota <b>${Math.max(0, Math.round(v.altitude))} m</b></span><span>Velocità <b>${Math.round(Math.hypot(v.vel.x, v.vel.z) * 3.6)} km/h</b></span><span>Integrità <b>${Math.round((v.hp / v.maxHp) * 100)}%</b></span>`);
    if (this.bossA) $('#boss em').style.width = `${(this.bossA.hp / this.bossA.maxHp) * 100}%`;
    $('#boss').classList.toggle('shield', !!this.bossA?.invulnerable);
    const lite = !!g.inside || g.calm;
    this.el('radar').hidden = !!g.inside;
    this.el('goal').parentElement!.hidden = !!g.inside;
    const gap = 7 + pl.bloom * 15 + (pl.aiming ? -3 : 0);
    const cr = this.el('cross');
    cr.style.setProperty('--g', `${v ? 12 : gap}px`);
    cr.style.opacity = g.mode === 'play' && !lite ? '1' : '0';
    if ((this.hm -= dt) <= 0) this.cls('hit', '');
    if ((this.sayT -= dt) <= 0) this.cls('say', '');
    if ((this.toastT -= dt) <= 0) this.cls('toast', '');
    if ((this.bannerT -= dt) <= 0) this.cls('banner', '');
    if ((this.titleT -= dt) <= 0) this.cls('title', '');
    if ((this.noticeT -= dt) <= 0) this.cls('notice', '');
    this.el('relock').hidden = i.locked || i.touch || g.paused || !!g.scene || g.mode !== 'play';
    // sul telefono il radar si ridisegna a fotogrammi alterni
    if (!g.inside && !(i.touch && this.tick++ % 2)) this.drawRadar();
  }
  /** Riquadro dell'amico: salute, distanza, e perché è fermo. */
  private mate() {
    const e = this.el('mate'), c = this.g.coop, i = c?.info, on = !!c && this.g.session?.type === 'open';
    if (e.hidden === on) e.hidden = !on;
    if (!on) return;
    this.html('mate', i ? `<b>${esc(i.name)}</b><i><em style="width:${Math.round(i.frac * 20) * 5}%"></em></i><span>${i.note ? esc(i.note) : `${i.d} m`}</span>` : `<b>${c.net.code}</b><span>aspetto il tuo socio</span>`);
  }
  /** Rombo sull'obiettivo, agganciato ai bordi quando è fuori campo. */
  private waypoint() {
    const g = this.g, e = this.el('wp'), o = g.objective ?? g.waypoint;
    e.hidden = !o || g.mode !== 'play' || g.paused || !!g.inside || !!g.pano;
    if (!o || e.hidden) return;
    const cam = g.stage.cam, p = o.clone().setY(o.y + 2.4), d = Math.hypot(o.x - g.player.pos.x, o.z - g.player.pos.z);
    p.applyMatrix4(cam.matrixWorldInverse);
    const back = p.z > -0.1;
    p.applyMatrix4(cam.projectionMatrix);
    let x = back ? -p.x : p.x, y = back ? -1 : p.y;
    const mx = 0.86, my = 0.62, k = Math.max(Math.abs(x) / mx, Math.abs(y) / my);
    if (back || k > 1) { x = back ? Math.sign(x || 1) * mx : clamp(x, -mx, mx); y = clamp(y, -my * 0.4, my); }
    e.style.transform = `translate(${((x + 1) / 2) * innerWidth}px, ${((1 - y) / 2) * innerHeight}px)`;
    e.style.opacity = d < 5 ? '0' : '1';
    $('span', e).textContent = `${Math.round(d)} m`;
  }
  private drawRadar() {
    const g = this.g, x = this.radar, m = g.map, pl = g.player, C = 210, R = 178, to = g.objective ?? g.waypoint;
    const k = (pl.vehicle ? 1.5 : pl.car ? 2.1 : 3.1) * (m.kind === 'piscina' ? 1.2 : 1);
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, 420, 420);
    x.save();
    x.beginPath();
    x.arc(C, C, R, 0, 7);
    x.fillStyle = '#17262d';
    x.fill();
    x.clip();
    x.translate(C, C);
    x.rotate(pl.yaw - Math.PI);
    x.scale(k, k);
    x.translate(-pl.pos.x, -pl.pos.z);
    const s = m.mini.width / m.miniScale;
    x.drawImage(m.mini, -s / 2, -s / 2, s, s);
    // percorso stradale fino all'obiettivo
    if (to && m.kind === 'citta' && !pl.vehicle && Math.hypot(to.x - pl.pos.x, to.z - pl.pos.z) > 22) {
      if (g.time > this.wayT || g.time < this.wayT - 2) { this.wayT = g.time + 0.4; this.way = route(pl.pos, to); }
      x.strokeStyle = '#ffc93c';
      x.lineWidth = 9 / k;
      x.lineJoin = x.lineCap = 'round';
      x.beginPath();
      for (const p of this.way) x.lineTo(p.x, p.z);
      x.stroke();
    }
    x.restore();
    const a = pl.yaw - Math.PI, ca = Math.cos(a), sa = Math.sin(a);
    const put = (wx: number, wz: number, clampR: boolean): [number, number, boolean] => {
      const dx = (wx - pl.pos.x) * k, dz = (wz - pl.pos.z) * k;
      let px = dx * ca - dz * sa, py = dx * sa + dz * ca;
      const l = Math.hypot(px, py), out = l > R - 10;
      if (out && clampR) { px *= (R - 10) / l; py *= (R - 10) / l; }
      return [C + px, C + py, out];
    };
    const dot = (p: [number, number, boolean], r: number, c: string) => { x.beginPath(); x.arc(p[0], p[1], r, 0, 7); x.fillStyle = c; x.fill(); x.lineWidth = 3; x.strokeStyle = 'rgba(0,0,0,.75)'; x.stroke(); };
    const bd = g.coop?.active ? g.coop.buddy : null;
    for (const e of g.actors) {
      if (e === bd) continue;
      if (e instanceof Car) {
        if (e.dead || (!e.marked && e.team !== 'e') || e === pl.car) continue;
        dot(put(e.pos.x, e.pos.z, true), 10, e.team === 'e' ? '#e0402c' : '#58c4e8');
        continue;
      }
      if (e.dead || !e.blip || e.hidden) continue;
      const p = put(e.pos.x, e.pos.z, e.boss || e instanceof Struct);
      if (p[2] && !e.boss && !(e instanceof Struct)) continue;
      dot(p, e.boss ? 12 : e instanceof Struct ? 10 : 7, e.team === 'a' ? '#58a7e8' : e instanceof Goon && !e.alert ? '#e88b3a' : '#e0402c');
    }
    if (bd) dot(put(bd.pos.x, bd.pos.z, true), 12, '#58d8ff');
    // scoperte e negozi: solo se rientrano nel radar, più piccoli delle attività
    if (g.explore) {
      const mini = (wx: number, wz: number, c: string, t: string) => {
        const p = put(wx, wz, false);
        if (p[2]) return;
        dot(p, 12, c);
        x.fillStyle = '#0d0e0f'; x.font = '800 17px Arial'; x.textAlign = 'center'; x.fillText(t, p[0], p[1] + 6);
      };
      for (const d of m.doors) mini(d.p.x, d.p.z, '#c6ff7a', '$');
      for (const f of g.explore.finds) if (!g.explore.has(f.id) && (g.explore.known(f) || Math.hypot(f.pos.x - pl.pos.x, f.pos.z - pl.pos.z) < 16)) mini(f.pos.x, f.pos.z, FIND[f.kind].color, FIND[f.kind].icon);
    }
    const close = g.places.length ? g.places.reduce((q, w) => (q.pos.distanceToSquared(pl.pos) < w.pos.distanceToSquared(pl.pos) ? q : w)) : null;
    for (const q of g.places) {
      const p = put(q.pos.x, q.pos.z, true);
      // al bordo resta solo l'attività più vicina: il radar rimane leggibile
      if (p[2] && q !== close) continue;
      dot(p, p[2] ? 11 : 15, q.color);
      x.fillStyle = '#0d0e0f';
      x.font = `800 ${p[2] ? 15 : 20}px Arial`;
      x.textAlign = 'center';
      x.fillText(q.icon, p[0], p[1] + (p[2] ? 5.5 : 7));
    }
    if (g.heli && !pl.vehicle && g.heli.m.root.visible) {
      const p = put(g.heli.pos.x, g.heli.pos.z, true);
      dot(p, 12, '#7ddc8a');
      x.fillStyle = '#08130a';
      x.font = '700 18px Arial';
      x.textAlign = 'center';
      x.fillText('H', p[0], p[1] + 6);
    }
    if (to) {
      const p = put(to.x, to.z, true);
      x.save();
      x.translate(p[0], p[1]);
      x.rotate(Math.PI / 4);
      x.fillStyle = '#ffc93c';
      x.strokeStyle = '#000';
      x.lineWidth = 3;
      x.fillRect(-9, -9, 18, 18);
      x.strokeRect(-9, -9, 18, 18);
      x.restore();
    }
    // Leonardo e nord
    x.beginPath();
    x.moveTo(C, C - 15);
    x.lineTo(C + 11, C + 11);
    x.lineTo(C, C + 5);
    x.lineTo(C - 11, C + 11);
    x.closePath();
    x.fillStyle = '#fff';
    x.fill();
    x.lineWidth = 3;
    x.strokeStyle = '#000';
    x.stroke();
    const n: [number, number] = [C + sa * (R - 4), C - ca * (R - 4)];
    x.beginPath(); x.arc(n[0], n[1], 15, 0, 7); x.fillStyle = '#0d0e0f'; x.fill();
    x.fillStyle = '#fff'; x.font = '700 20px Arial'; x.textAlign = 'center'; x.fillText('N', n[0], n[1] + 7);
    // archi di salute e corazza
    const arc = (f: number, left: boolean, c: string) => {
      const a0 = left ? Math.PI / 2 + 0.06 : Math.PI / 2 - 0.06, sp = (Math.PI - 0.12) * f;
      x.lineWidth = 15;
      x.strokeStyle = 'rgba(0,0,0,.6)';
      x.beginPath(); x.arc(C, C, R + 14, left ? a0 : a0 - Math.PI + 0.12, left ? a0 + Math.PI - 0.12 : a0); x.stroke();
      if (f <= 0) return;
      x.lineWidth = 9;
      x.strokeStyle = c;
      x.beginPath(); x.arc(C, C, R + 14, left ? a0 : a0 - sp, left ? a0 + sp : a0); x.stroke();
    };
    const hp = pl.vehicle ? pl.vehicle.hp / pl.vehicle.maxHp : pl.hp / pl.maxHp;
    arc(clamp(hp, 0, 1), true, hp < 0.3 ? '#e0402c' : '#6fae5a');
    arc(clamp(pl.armor / 100, 0, 1), false, '#5b93c4');
  }
}
