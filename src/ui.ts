import type { Game } from './game';
import type { Actor } from './actors';
import { Soldier, Struct } from './actors';
import { MISSIONS } from './missions';
import { COUNTRIES, type Country, type Continent } from './countries';
import { CONTINENTS, progress, WorldMap } from './worldmap';
import { CONTINENT_BONUS, MAX_LEVEL, save, STATS, W, WEAPONS, type Stat, type WeaponId } from './weapons';
import { clamp, euro, type V3 } from './util';
import { sfx } from './audio';
import { TouchControls } from './touch';
import { Car } from './car';
import { portrait, whoIs } from './scene';
import { route } from './roads';

const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
const KEYS: [string, string][] = [
  ['W A S D', 'Muoviti'], ['Mouse', 'Guarda e mira'], ['Click sinistro', 'Spara'], ['Click destro', 'Mira di precisione'],
  ['Shift', 'Corri'], ['Spazio', 'Salta'], ['C', 'Accovacciati dietro le coperture'], ['R', 'Ricarica'],
  ['F', 'Torcia tattica'], ['1 – 6 / rotella', 'Cambia arma'], ['E', 'Sali in auto o rubala'], ['G', 'Sali o scendi dall\'elicottero'], ['B', 'Armeria'],
  ['M', 'Mappa mondo'], ['Esc', 'Pausa'],
];
const KEYS_H: [string, string][] = [
  ['W A S D', 'Avanti, indietro, laterale'], ['E / Q', 'Sali / scendi di quota'], ['Mouse', 'Direzione e mira'],
  ['Click sinistro', 'Mitragliatrice'], ['Click destro', 'Razzi'], ['Shift', 'Spinta extra'],
];
const KEYS_C: [string, string][] = [
  ['W / S', 'Gas / freno e retromarcia'], ['A D', 'Sterzo'], ['Spazio', 'Freno a mano: derapa'], ['Mouse', 'Guarda e mira dal finestrino'],
  ['Click sinistro', 'Spara dal finestrino'], ['H', 'Clacson'], ['F', 'Fari'], ['E', 'Scendi'],
];
const KEYS_CT: [string, string][] = [
  ['Joystick', 'Su: gas. Lati: sterzo. Giù: freno e retromarcia'], ['Freno', 'Rallenta, poi va in retromarcia'], ['Derapa', 'Freno a mano per le curve strette'], ['Spara', 'Spara dal finestrino: aggancia il nemico vicino al mirino'],
  ['Trascina a destra', 'Guardati attorno: poi la visuale torna dietro l\'auto'], ['Pulsante giallo', 'Sali, ruba o scendi'],
];
const KEYS_T: [string, string][] = [
  ['Joystick', 'Muoviti: spingilo fino al bordo per correre'], ['Trascina a destra', 'Guarda e mira'], ['Spara', 'Tieni premuto; trascina per correggere la mira'],
  ['Mira', 'Attiva o disattiva la mira di precisione'], ['Salta', 'Salta'], ['Giù', 'Accovacciati dietro le coperture'], ['Ricarica', 'Ricarica l\'arma'],
  ['Arma', 'Passa all\'arma successiva'], ['Torcia', 'Accendi o spegni la torcia'], ['In alto', 'Armeria, Mappa Mondo e Menu'],
];
const KEYS_HT: [string, string][] = [
  ['Joystick', 'Avanti, indietro, laterale; al bordo dà più spinta'], ['Sali / Scendi', 'Tieni premuto per cambiare quota'], ['Trascina a destra', 'Direzione e mira'],
  ['Spara', 'Mitragliatrice'], ['Razzi', 'Lancia i razzi'], ['Esci', 'Appare quando sei atterrato'],
];
const keysHtml = (k: [string, string][]) => `<dl class="keys">${k.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;

type Overlay = '' | 'pausa' | 'armeria' | 'mappa' | 'fine';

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
  private way: V3[] = [];
  private wayT = 0;

  constructor(private g: Game) {
    this.root.innerHTML = `
      <div id="touch" hidden></div>
      <div id="hud" hidden>
        <div class="tl"><div class="goal"><b id="goal"></b><span id="goalsub"></span></div></div>
        <div class="tr"><div id="money"></div><div id="feed"></div>
          <div class="wpn"><span id="wname"></span><b id="ammo"></b></div>
          <div class="hbtns"><button data-act="armeria"><kbd>B</kbd> Armeria</button><button data-act="mappa"><kbd>M</kbd> Mappa<span class="donly"> Mondo</span></button><button data-act="pausa" class="tonly">Menu</button></div>
        </div>
        <div class="bl"><canvas id="radar" width="420" height="420"></canvas><div id="place"></div></div>
        <div id="boss" hidden><span></span><i><em></em></i></div>
        <div id="cross"><i></i><i></i><i></i><i></i><u></u></div>
        <div id="hit"></div><div id="hurt"></div>
        <div id="say"></div><div id="toast"></div>
        <div id="banner"></div><div id="title"></div>
        <div id="heli" hidden></div>
        <div id="wp" hidden><i></i><span></span></div>
        <div id="use" class="donly" hidden></div>
        <div id="relock" hidden>Clicca per riprendere il controllo del mouse</div>
      </div>
      <div id="cine" data-act="avanti" hidden><div class="bar"></div><div class="card"></div><div class="bar"><span class="donly">Spazio o click: avanti</span><span class="donly">Esc: salta la scena</span><button class="tonly" data-act="salta">Salta la scena</button><button class="tonly go" data-act="avanti">Avanti</button></div></div>
      <div id="talk" data-act="avanti" hidden><div class="bar"></div>
        <div class="box"><img id="tface" alt=""><div><b id="tname"></b><p id="ttext"></p></div></div>
        <div class="bar"><span class="donly">Click o Spazio: avanti · Esc: salta</span><button class="tonly" data-act="salta">Salta</button><i id="tdots"></i><button class="tonly go" data-act="avanti">Avanti</button></div></div>
      <div id="screen"></div>
      <div id="load" hidden><b>LEONESE 2027</b><span>Caricamento…</span></div>`;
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
      this.act(b.dataset.act!, '');
    }, { passive: false });
    this.pad = new TouchControls(g, $('#touch'));
    this.root.addEventListener('input', (e) => { if ((e.target as HTMLElement).id === 'cerca') this.list(); });
    addEventListener('pointerdown', () => sfx.init());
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
    }
  }
  private set(html: string, cls: string) {
    if (!cls.includes('world')) { this.wm?.destroy(); this.wm = null; }
    this.screen.className = cls;
    this.screen.innerHTML = html;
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
    this.screen.querySelectorAll<HTMLElement>('[data-act="qualita"]').forEach((e) => (e.textContent = `Grafica: ${save.d.quality}`));
  }
  private opts() {
    return `<div class="opts"><button data-act="suono">Audio: ${save.d.sound ? 'acceso' : 'spento'}</button><button data-act="qualita">Grafica: ${save.d.quality}</button>${document.fullscreenEnabled ? '<button class="tonly" data-act="schermo">Schermo intero</button>' : ''}</div>`;
  }

  // ---------- menu ----------
  menu() {
    this.overlay = '';
    this.menuPage = () => this.menu();
    this.hud(false);
    const next = [0, 1, 2, 3, 4].find((n) => !save.d.done.includes(n));
    const started = save.d.done.length > 0;
    this.set(`
      <div class="home">
        <h1>LEONESE<b>2027</b></h1>
        <nav>
          ${started && next !== undefined ? `<button data-act="missione" data-v="${next}">Continua <small>Missione ${next + 1}: ${MISSIONS[next].title}</small></button>` : ''}
          <button data-act="nuova?">Nuova Campagna</button>
          <button data-act="missioni">Selezione Missione</button>
          <button data-act="aperto">Mondo Aperto ${save.d.open ? '<small>Leonese è tua</small>' : ''}</button>
          <button data-act="mappa">Mappa Mondo <small>${progress().done} / 195 paesi</small></button>
          <button data-act="armeria">Armeria <small>${euro(save.d.money)}</small></button>
          <button data-act="guida">Guida Comandi</button>
        </nav>
        ${this.opts()}
      </div>`, 'menu');
  }
  private confirmNew() {
    this.set(`<div class="dialog"><h2>Ricominciare da zero?</h2><p>La nuova campagna cancella soldi, armi, missioni completate e paesi conquistati.</p>
      <div class="row"><button class="go" data-act="nuova">Ricomincia</button><button data-act="menu">Annulla</button></div></div>`, 'modal');
  }
  private missions() {
    this.menuPage = () => this.missions();
    this.set(`<div class="page"><header><h2>Selezione Missione</h2><button data-act="menu">Indietro</button></header>
      <ol class="mis">${MISSIONS.map((m, i) => `<li><button data-act="missione" data-v="${i}"><i>${i + 1}</i><span><b>${m.title}</b>${m.short}</span><em>${save.d.done.includes(i) ? 'Completata' : euro(m.reward)}</em></button></li>`).join('')}
      <li><button data-act="aperto"><i>∞</i><span><b>Mondo Aperto</b>Ruba auto, corri, scorta, consegna: tante attività per guadagnare in giro per Leonese.</span><em>${save.d.open ? 'Sbloccato' : 'Accesso di prova'}</em></button></li></ol></div>`, 'menu');
  }
  private guide() {
    this.set(`<div class="page"><header><h2>Guida Comandi</h2><button data-act="menu">Indietro</button></header>
      <div class="cols"><section><h3>A piedi</h3>${keysHtml(this.g.input.touch ? KEYS_T : KEYS)}</section><section><h3>In auto</h3>${keysHtml(this.g.input.touch ? KEYS_CT : KEYS_C)}<h3>In elicottero</h3>${keysHtml(this.g.input.touch ? KEYS_HT : KEYS_H)}
      <h3>Consigli</h3><p>La salute si ricarica se resti al riparo per qualche secondo. I colpi alla testa fanno più danni. I soldati vicini salgono in auto con te e sparano dai finestrini. Mara compra le auto rubate: più sono intere, più paga.</p></section></div></div>`, 'menu');
  }

  // ---------- sovrapposizioni ----------
  private open(o: Overlay) {
    this.overlay = o;
    if (this.g.mode === 'play' && !this.g.paused) this.g.setPaused(true);
  }
  private close() {
    if (this.busy) return;
    this.overlay = '';
    if (this.g.mode === 'play') { this.set('', ''); this.g.setPaused(false); }
    else if (this.g.mode === 'end') this.victory();
    else this.menuPage();
  }
  pause() {
    if (this.overlay) return;
    this.open('pausa');
    const s = this.g.session;
    const t = s?.type === 'mission' ? MISSIONS[s.n].title : s?.type === 'conquest' ? s.c.name : 'Leonese, mondo aperto';
    const city = this.g.map.kind === 'citta' && s?.type !== 'conquest';
    this.set(`<div class="dialog wide"><h2>Pausa</h2><p>${t}${s?.type === 'mission' ? `: ${$('#goal').textContent}` : ''}</p>
      <div class="row"><button class="go" data-act="riprendi">Riprendi</button>${s?.type === 'open' ? '' : '<button data-act="riprova">Riparti dal checkpoint</button>'}${this.g.busy ? '<button data-act="abbandona">Abbandona attività</button>' : ''}<button data-act="armeria">Armeria</button><button data-act="mappa">Mappa Mondo</button><button data-act="esci">Menu principale</button></div>
      ${city ? '<canvas id="city" width="720" height="720"></canvas><ul id="legend"></ul>' : ''}
      ${this.opts()}${keysHtml(this.g.input.touch ? (this.g.player.vehicle ? KEYS_HT : this.g.player.car ? KEYS_CT : KEYS_T) : this.g.player.vehicle ? KEYS_H : this.g.player.car ? KEYS_C : KEYS)}</div>`, 'modal');
    if (city) this.cityMap();
  }
  /** Mappa di Leonese con luoghi, obiettivo e percorso. */
  private cityMap() {
    const g = this.g, x = $<HTMLCanvasElement>('#city').getContext('2d')!, S = 720, k = S / 260, m = g.map.mini;
    const at = (p: { x: number; z: number }): [number, number] => [S / 2 + p.x * k, S / 2 + p.z * k];
    x.drawImage(m, 0, 0, S, S);
    if (g.objective) {
      x.strokeStyle = '#ffc93c';
      x.lineWidth = 7;
      x.lineJoin = 'round';
      x.beginPath();
      for (const p of route(g.player.pos, g.objective)) x.lineTo(...at(p));
      x.stroke();
    }
    const dot = (p: { x: number; z: number }, c: string, l: string, r = 17) => {
      const [a, b] = at(p);
      x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = c; x.fill(); x.lineWidth = 3; x.strokeStyle = '#000'; x.stroke();
      x.fillStyle = '#0d0e0f'; x.font = '800 21px Arial'; x.textAlign = 'center'; x.fillText(l, a, b + 7.5);
    };
    for (const p of g.places) dot(p.pos, p.color, p.icon);
    if (g.heli?.m.root.visible) dot(g.heli.pos, '#7ddc8a', 'H');
    if (g.objective) dot(g.objective, '#ffc93c', '!');
    const [a, b] = at(g.player.pos);
    x.save(); x.translate(a, b); x.rotate(Math.PI - g.player.yaw);
    x.beginPath(); x.moveTo(0, -19); x.lineTo(13, 14); x.lineTo(0, 7); x.lineTo(-13, 14); x.closePath();
    x.fillStyle = '#fff'; x.fill(); x.lineWidth = 3; x.strokeStyle = '#000'; x.stroke(); x.restore();
    $('#legend').innerHTML = [...g.places.map((p) => `<li><i style="background:${p.color}">${p.icon}</i>${p.name}</li>`), g.objective ? '<li><i style="background:#ffc93c">!</i>Obiettivo</li>' : ''].join('');
  }
  defeat(why = '') {
    this.overlay = 'fine';
    const s = this.g.session!;
    this.set(`<div class="dialog end bad"><h2>${why ? 'Missione fallita' : 'Abbattuto'}</h2><p>${why ? why + '. Riparti dall\'ultimo checkpoint.' : s.type === 'open' ? 'La banda ti ha riportato in piazza.' : 'Leonardo si rialza sempre. Riparti dall\'ultimo checkpoint.'}</p>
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
      if (s.n < 4) b = `<button class="go" data-act="missione" data-v="${s.n + 1}">Missione ${s.n + 2}: ${MISSIONS[s.n + 1].title}</button>`;
      else { h = 'Leonese è tua'; p = 'Il Mondo Aperto è sbloccato. Da qui comincia la conquista del pianeta.'; b = '<button class="go" data-act="aperto">Entra nel Mondo Aperto</button><button data-act="mappa">Mappa Mondo</button>'; }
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
    return this.g.mode !== 'play' || s?.type === 'open';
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
      el.innerHTML = `<h3>Leonese</h3><p>La tua base nel Mediterraneo, al posto della Corsica. Scegli un paese sulla mappa o nell'elenco.</p><p>Forza della banda: <b>${save.power()}</b></p>`;
      return;
    }
    const own = save.d.conquered.includes(c.id), can = this.canConquer(), cost = Math.round(c.reward * 0.1), p = this.odds(c);
    el.innerHTML = `<h3>${c.name}</h3><p>${c.region}, ${c.continent}</p>
      <table><tr><td>Difesa</td><td>${c.defense}</td></tr><tr><td>Forza della banda</td><td>${save.power()}</td></tr><tr><td>Ricompensa</td><td>${euro(c.reward)}</td></tr></table>
      ${own ? '<p class="ok">Territorio conquistato</p>' : can ? `
        <button class="go" data-act="assalto">Guida l'assalto in 3D · ${euro(c.reward)}</button>
        <button data-act="invia" ${save.d.money < cost ? 'disabled' : ''}>Manda la banda · probabilità ${Math.round(p * 100)}%</button>
        <small>Mandare la banda costa ${euro(cost)} e rende metà ricompensa. Armi potenziate e inventate aumentano la forza.</small>` : '<p class="ok">Finisci o abbandona la missione in corso per lanciare una conquista.</p>'}`;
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
  talking(on: boolean) {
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
    $('#tdots').textContent = `${i + 1} / ${n}`;
  }
  talkText(n: number) {
    const a = $('#ttext span'), b = $('#ttext s'), t = a.textContent! + b.textContent!;
    a.textContent = t.slice(0, n);
    b.textContent = t.slice(n);
  }
  hud(on: boolean) {
    this.hudEl.hidden = !on;
    this.moneyShown = save.d.money;
  }
  resetHud() {
    this.boss(null);
    this.cache.clear();
    for (const i of ['say', 'toast', 'banner', 'title', 'feed']) { const e = $('#' + i); e.innerHTML = ''; if (i !== 'feed') e.className = ''; }
    this.goal('', '');
  }
  private put(id: string, v: string) {
    if (this.cache.get(id) === v) return;
    this.cache.set(id, v);
    $('#' + id).textContent = v;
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
    this.toast('Scudo attivo: colpi inutili!', 1.2);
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
        if (this.overlay === 'armeria' || this.overlay === 'mappa' || this.overlay === 'pausa') this.close();
        else if (g.mode === 'play' && !this.overlay) this.pause();
        else if (g.mode === 'menu') this.menu();
      }
      if (!typing && i.hit('KeyB')) this.overlay === 'armeria' ? this.close() : this.armory();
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
    const he = $('#heli');
    he.hidden = !v && !c;
    if (c) he.innerHTML = `<span>${c.name}</span><span><b>${Math.round(Math.abs(c.speed) * 3.6 * 1.25)} km/h</b></span><span>Carrozzeria <b>${Math.round((c.hp / c.maxHp) * 100)}%</b></span>`;
    const near = !v && !c && g.mode === 'play' ? (pl.canBoard ? 'Sali sull\'elicottero' : pl.nearCar ? (pl.nearCar.driver === 'ia' ? 'Ruba l\'auto' : 'Sali in auto') : '') : '';
    $('#use').hidden = !near;
    if (near) $('#use').innerHTML = `<kbd>${pl.canBoard ? 'G' : 'E'}</kbd> ${near}`;
    this.waypoint();
    if (v) he.innerHTML = `<span>Quota <b>${Math.max(0, Math.round(v.altitude))} m</b></span><span>Velocità <b>${Math.round(Math.hypot(v.vel.x, v.vel.z) * 3.6)} km/h</b></span><span>Integrità <b>${Math.round((v.hp / v.maxHp) * 100)}%</b></span>`;
    if (this.bossA) $('#boss em').style.width = `${(this.bossA.hp / this.bossA.maxHp) * 100}%`;
    $('#boss').classList.toggle('shield', !!this.bossA?.invulnerable);
    const gap = 7 + pl.bloom * 15 + (pl.aiming ? -3 : 0);
    const cr = $('#cross');
    cr.style.setProperty('--g', `${v ? 12 : gap}px`);
    cr.style.opacity = g.mode === 'play' ? '1' : '0';
    if ((this.hm -= dt) <= 0) $('#hit').className = '';
    if ((this.sayT -= dt) <= 0) $('#say').className = '';
    if ((this.toastT -= dt) <= 0) $('#toast').className = '';
    if ((this.bannerT -= dt) <= 0) $('#banner').className = '';
    if ((this.titleT -= dt) <= 0) $('#title').className = '';
    $('#relock').hidden = i.locked || i.touch || g.paused || !!g.scene || g.mode !== 'play';
    this.drawRadar();
  }
  /** Rombo sull'obiettivo, agganciato ai bordi quando è fuori campo. */
  private waypoint() {
    const g = this.g, e = $('#wp'), o = g.objective;
    e.hidden = !o || g.mode !== 'play' || g.paused;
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
    const g = this.g, x = this.radar, m = g.map, pl = g.player, C = 210, R = 178;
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
    if (g.objective && m.kind === 'citta' && !pl.vehicle && Math.hypot(g.objective.x - pl.pos.x, g.objective.z - pl.pos.z) > 22) {
      if (g.time > this.wayT || g.time < this.wayT - 2) { this.wayT = g.time + 0.4; this.way = route(pl.pos, g.objective); }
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
    for (const e of g.actors) {
      if (e instanceof Car) {
        if (e.dead || (!e.marked && e.team !== 'e') || e === pl.car) continue;
        dot(put(e.pos.x, e.pos.z, true), 10, e.team === 'e' ? '#e0402c' : '#58c4e8');
        continue;
      }
      if (e.dead || !e.blip || e.hidden) continue;
      const p = put(e.pos.x, e.pos.z, e.boss || e instanceof Struct);
      if (p[2] && !e.boss && !(e instanceof Struct)) continue;
      dot(p, e.boss ? 12 : e instanceof Struct ? 10 : 7, e.team === 'a' ? '#58a7e8' : e instanceof Soldier && !e.alert ? '#e88b3a' : '#e0402c');
    }
    for (const q of g.places) {
      const p = put(q.pos.x, q.pos.z, true);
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
    if (g.objective) {
      const p = put(g.objective.x, g.objective.z, true);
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
