import type { DataConnection, Peer } from 'peerjs';

/**
 * Collegamento diretto tra due telefoni (WebRTC). Il gioco non ha un server: per farli incontrare si usa il servizio
 * pubblico e gratuito PeerJS (0.peerjs.com), che scambia solo il codice della partita e i dati tecnici del collegamento.
 * I dati di gioco viaggiano da telefono a telefono.
 */
export type NetState = 'avvio' | 'attesa' | 'collego' | 'collegato' | 'perso' | 'chiuso';
export type Msg = { k: string } & Record<string, unknown>;
/** Cambia quando i messaggi non sono più compatibili: due versioni diverse del gioco non si collegano. */
export const PROTO = 1;
const PREFIX = 'leonesewar-2027-';
/** Niente 0/O, 1/I/L: il codice si detta a voce senza errori. */
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const CODE_LEN = 5;
export const newCode = () => Array.from(crypto.getRandomValues(new Uint32Array(CODE_LEN)), (n) => ABC[n % ABC.length]).join('');
export const cleanCode = (s: string) => [...s.toUpperCase()].filter((c) => ABC.includes(c)).join('').slice(0, CODE_LEN);
/** Il codice si ricava sia da un link completo sia da un codice scritto a mano. */
export function codeFrom(s: string): string {
  const m = /[?&#]coop=([A-Za-z0-9]+)/.exec(s), c = cleanCode(m ? m[1] : s);
  return c.length === CODE_LEN && (m || s.trim().length <= 12) ? c : '';
}
export const joinLink = (code: string) => `${location.origin}${location.pathname}?coop=${code}`;

const WHY: Record<string, string> = {
  'peer-unavailable': 'Nessuna partita con questo codice. Controllalo, e che l\'altro abbia ancora il gioco aperto.',
  'browser-incompatible': 'Questo browser non supporta il collegamento diretto. Prova con Chrome o Safari aggiornati.',
  network: 'Il servizio che fa incontrare i telefoni non risponde. Controlla la connessione e riprova.',
  'server-error': 'Il servizio che fa incontrare i telefoni non risponde. Riprova tra poco.',
  'socket-error': 'Il servizio che fa incontrare i telefoni non risponde. Riprova tra poco.',
  'socket-closed': 'Il servizio che fa incontrare i telefoni ha chiuso il collegamento. Riprova.',
};
/** Server pubblici (Google e Cloudflare) che dicono a ogni telefono il suo indirizzo visto da internet. */
const STUN: RTCIceServer[] = [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun.cloudflare.com:3478' }];
/**
 * Ripetitore TURN per le reti che impediscono il collegamento diretto (alcune reti mobili e aziendali).
 * Quelli gratuiti di PeerJS non esistono più: per averne uno serve un account presso un fornitore. Esempio:
 * { urls: 'turn:server.esempio:3478', username: 'nome', credential: 'chiave' }
 */
const RELAY: RTCIceServer[] = [];
const GRACE = 30_000, SILENCE = 9_000, AWAY = 90_000;

export class Net {
  state: NetState = 'avvio';
  /** Spiegazione dell'ultimo errore, da mostrare così com'è. */
  why = '';
  /** Andata e ritorno in millisecondi. */
  ping = 0;
  private peer: Peer | null = null;
  private con: DataConnection | null = null;
  private last = 0;
  private lostAt = 0;
  private timer = 0;
  private tries = 0;
  private away = false;
  private dead = false;
  private readonly token = Math.random().toString(36).slice(2, 10);
  private friend = '';

  constructor(readonly host: boolean, public code: string, private on: { state(s: NetState): void; msg(m: Msg): void; ready(): void }) {
    void this.open();
    this.timer = window.setInterval(() => this.beat(), 1000);
  }
  private set(s: NetState, why = '') {
    if (this.dead && s !== 'chiuso') return;
    this.why = why;
    if (this.state === s && !why) return;
    this.state = s;
    this.on.state(s);
  }
  private async open() {
    let P: typeof Peer;
    try { P = (await import('peerjs')).Peer; } catch { this.end('Non riesco a caricare il modulo di rete: controlla la connessione.'); return; }
    if (this.dead) return;
    const opt = { config: { iceServers: [...STUN, ...RELAY] } };
    const p = this.host ? new P(PREFIX + this.code, opt) : new P(opt);
    this.peer = p;
    p.on('open', () => {
      if (this.host) { if (!this.con) this.set('attesa'); }
      else this.dial();
    });
    p.on('connection', (c) => this.host && this.incoming(c));
    p.on('disconnected', () => { if (!this.dead && !p.destroyed) window.setTimeout(() => { if (!this.dead && !p.destroyed && p.disconnected) p.reconnect(); }, 2500); });
    p.on('error', (e) => {
      const t = e.type as string;
      if (this.dead) return;
      if (t === 'unavailable-id' && this.host && this.state === 'avvio') {
        // codice già in uso da un'altra partita nel mondo: se ne prende un altro
        p.destroy();
        this.code = newCode();
        void this.open();
        return;
      }
      // a partita avviata il servizio d'incontro non serve più: gli errori non interrompono il gioco
      if (this.state === 'collegato') return;
      if (this.state === 'perso') return;
      if (this.host && this.state === 'attesa' && (t === 'network' || t === 'webrtc')) return;
      this.end(WHY[t] ?? 'Collegamento non riuscito. Riprova.');
    });
  }
  private dial() {
    if (!this.peer || this.dead || this.con?.open) return;
    if (this.state !== 'perso') this.set('collego');
    this.con?.close();
    this.wire(this.peer.connect(PREFIX + this.code, { reliable: true, serialization: 'raw' }));
    if (this.state === 'collego') {
      const c = this.con;
      window.setTimeout(() => { if (!this.dead && this.con === c && this.state === 'collego') this.end('I due telefoni non riescono a parlarsi: una delle reti blocca il collegamento. Provate entrambi con lo stesso Wi-Fi, o uno in hotspot.'); }, 22_000);
    }
  }
  private incoming(c: DataConnection) {
    c.on('open', () => {
      // il primo messaggio dice chi è: si accetta un solo amico, o lo stesso che ritorna
      c.once('data', (d) => {
        const m = parse(d);
        if (!m || m.k !== 'ciao') { c.close(); return; }
        const no = m.v !== PROTO ? 'Avete due versioni diverse del gioco: ricaricate la pagina tutti e due.' : this.con?.open && this.state === 'collegato' && m.t !== this.friend ? 'La partita è già al completo.' : '';
        if (no) { void c.send(JSON.stringify({ k: 'no', why: no })); window.setTimeout(() => c.close(), 600); return; }
        const old = this.con;
        this.con = null;
        old?.close();
        this.friend = String(m.t);
        this.wire(c);
        this.up();
        this.on.msg(m);
      });
    });
  }
  private wire(c: DataConnection) {
    this.con = c;
    if (!this.host) c.on('open', () => { void c.send(JSON.stringify({ k: 'ciao', v: PROTO, t: this.token, ...this.hello })); this.up(); });
    c.on('data', (d) => {
      if (this.con !== c) return;
      this.last = performance.now();
      const m = parse(d);
      if (!m || m.k === 'ciao') return;
      if (m.k === 'ping') { this.send({ k: 'pong', t: m.t }); return; }
      if (m.k === 'pong') { this.ping = Math.round(performance.now() - Number(m.t)); return; }
      if (m.k === 'no') { this.end(typeof m.why === 'string' && m.why.length < 120 ? m.why : 'Partita non disponibile.'); return; }
      if (m.k === 'addio') { this.bye(); return; }
      if (m.k === 'via') this.away = !!m.on;
      this.on.msg(m);
    });
    c.on('close', () => { if (this.con === c) this.drop(); });
    c.on('error', () => { if (this.con === c && this.state === 'collegato') this.drop(); });
  }
  /** Dati di presentazione inviati da chi entra. */
  hello: Record<string, unknown> = {};
  private up() {
    this.last = performance.now();
    this.away = false;
    this.tries = 0;
    this.set('collegato');
    this.on.ready();
  }
  /** L'altro ha chiuso di proposito. */
  private bye() {
    this.con?.close();
    this.con = null;
    if (this.host) this.set('attesa');
    else this.end('L\'altro giocatore ha chiuso la partita.');
  }
  private drop() {
    if (this.dead || this.state !== 'collegato') return;
    this.con?.close();
    this.con = null;
    this.lostAt = performance.now();
    this.set('perso');
  }
  private beat() {
    const now = performance.now();
    if (this.state === 'collegato') {
      this.send({ k: 'ping', t: Math.round(now) });
      if (now - this.last > (this.away ? AWAY : SILENCE)) this.drop();
    } else if (this.state === 'perso') {
      if (now - this.lostAt > GRACE) { if (this.host) this.set('attesa'); else this.end('Collegamento perso: l\'altro giocatore non risponde più.'); }
      else if (!this.host && ++this.tries % 4 === 1) { if (this.peer?.disconnected && !this.peer.destroyed) this.peer.reconnect(); else this.dial(); }
    }
  }
  /** Coda in uscita piena: conviene saltare un aggiornamento, non accumulare ritardo. */
  get jammed() { return (this.con?.dataChannel?.bufferedAmount ?? 0) > 24_000; }
  send(m: Msg) {
    if (!this.con?.open) return;
    try { void this.con.send(JSON.stringify(m)); } catch { /* canale in chiusura: se ne accorge il controllo periodico */ }
  }
  private end(why: string) {
    if (this.dead) return;
    this.set('chiuso', why);
    this.close();
  }
  close() {
    if (this.dead) return;
    this.dead = true;
    clearInterval(this.timer);
    this.send({ k: 'addio' });
    const p = this.peer;
    this.peer = null;
    // un attimo per far partire il saluto
    window.setTimeout(() => p?.destroy(), 250);
  }
}
function parse(d: unknown): Msg | null {
  if (typeof d !== 'string' || d.length > 60_000) return null;
  try { const m = JSON.parse(d) as Msg; return m && typeof m === 'object' && typeof m.k === 'string' ? m : null; } catch { return null; }
}

/** Disegna il QR del link in un canvas, con il bordo chiaro che serve ai lettori. */
export async function drawQR(c: HTMLCanvasElement, text: string) {
  const qrcode = (await import('qrcode-generator')).default, q = qrcode(0, 'M');
  q.addData(text);
  q.make();
  const n = q.getModuleCount(), S = Math.max(4, Math.floor(480 / (n + 8)));
  c.width = c.height = (n + 8) * S;
  const x = c.getContext('2d')!;
  x.fillStyle = '#fff';
  x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = '#000';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (q.isDark(i, j)) x.fillRect((j + 4) * S, (i + 4) * S, S, S);
}

interface Detector { detect(s: CanvasImageSource): Promise<{ rawValue: string }[]> }
/** Fotocamera che cerca un QR con il codice della partita. */
export class Scanner {
  private stream: MediaStream | null = null;
  private stop = false;
  constructor(private video: HTMLVideoElement, private found: (code: string) => void, private fail: (why: string) => void) { void this.run(); }
  private async run() {
    if (!navigator.mediaDevices?.getUserMedia) { this.fail('La fotocamera funziona solo su una pagina https. Scrivi il codice a mano.'); return; }
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 } }, audio: false });
      if (this.stop) { for (const t of s.getTracks()) t.stop(); return; }
      this.stream = s;
      this.video.srcObject = s;
      await this.video.play();
    } catch (e) {
      if (!this.stop) this.fail((e as Error).name === 'NotAllowedError' ? 'Permesso negato: consenti la fotocamera nel browser, o scrivi il codice a mano.' : 'Fotocamera non disponibile. Scrivi il codice a mano.');
      return;
    }
    const BD = (window as unknown as { BarcodeDetector?: new (o: { formats: string[] }) => Detector }).BarcodeDetector;
    let det: Detector | null = null;
    try { det = BD ? new BD({ formats: ['qr_code'] }) : null; } catch { /* formato non supportato: si usa jsQR */ }
    const jsQR = (await import('jsqr')).default, c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true })!;
    while (!this.stop) {
      const w = this.video.videoWidth, h = this.video.videoHeight;
      if (w && h) {
        let t = '';
        if (det) try { t = (await det.detect(this.video))[0]?.rawValue ?? ''; } catch { det = null; }
        if (!t && !this.stop) {
          const k = Math.min(1, 560 / Math.min(w, h));
          c.width = Math.round(w * k);
          c.height = Math.round(h * k);
          x.drawImage(this.video, 0, 0, c.width, c.height);
          t = jsQR(x.getImageData(0, 0, c.width, c.height).data, c.width, c.height, { inversionAttempts: 'dontInvert' })?.data ?? '';
        }
        const code = t && codeFrom(t);
        if (code && !this.stop) { this.close(); this.found(code); return; }
      }
      await new Promise((r) => setTimeout(r, 140));
    }
  }
  close() {
    this.stop = true;
    for (const t of this.stream?.getTracks() ?? []) t.stop();
    this.stream = null;
    this.video.srcObject = null;
  }
}
