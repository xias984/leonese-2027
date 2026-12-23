import type { Game } from './game';
import { clamp } from './util';

const svg = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ICON = {
  spara: svg('M12 2v5M12 17v5M2 12h5M17 12h5M12 12h.01M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z'),
  mira: svg('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M12 9.5v5M9.5 12h5'),
  razzi: svg('M12 2c3 3 4 6 4 10v4H8v-4c0-4 1-7 4-10ZM8 13l-3 4v3l3-2M16 13l3 4v3l-3-2M12 19v3'),
  salta: svg('M6 13l6-6 6 6M6 19l6-6 6 6'),
  torcia: svg('M7 3h10v4l-3 4v10h-4V11L7 7V3ZM12 14v2'),
  ricarica: svg('M20 11a8 8 0 1 0-2.3 6.3M20 4v7h-7'),
  arma: svg('M3 8h18v4h-8l-1 3H8l-1 5H3l2-8H3V8Z'),
  giu: svg('M5 9l7 7 7-7M5 20h14'),
  sali: svg('M12 20V5M5 12l7-7 7 7'),
  freno: svg('M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM9 8.5h6M9 12h6M9 15.5h6'),
  derapa: svg('M4 20c0-6 3-9 8-9h7M15 7l4 4-4 4M4 13c0-5 3-8 7-8'),
  clacson: svg('M4 10v4h4l7 5V5L8 10H4ZM18 9c1.4 1.6 1.4 4.4 0 6'),
  scendi: svg('M12 4v15M5 12l7 7 7-7'),
};
/** Comandi: tap:<tasto>, hold:<tasto>, fire:<pulsante mouse>, aim (interruttore), next (arma successiva). */
const BTNS: [cls: string, cmd: string, icon: string, label: string, where: '' | 'foot' | 'fly' | 'drive' | 'foot drive'][] = [
  ['spara', 'fire:0', ICON.spara, 'Spara', ''],
  ['mira', 'aim', ICON.mira, 'Mira', 'foot'],
  ['salta', 'tap:Space', ICON.salta, 'Salta', 'foot'],
  ['torcia', 'tap:KeyF', ICON.torcia, 'Torcia', 'foot'],
  ['ricarica', 'tap:KeyR', ICON.ricarica, 'Ricarica', 'foot drive'],
  ['arma', 'next', ICON.arma, 'Arma', 'foot drive'],
  ['freno', 'hold:KeyS', ICON.freno, 'Freno', 'drive'],
  ['derapa', 'hold:Space', ICON.derapa, 'Derapa', 'drive'],
  ['clacson', 'tap:KeyH', ICON.clacson, 'Clacson', 'drive'],
  ['giu', 'tap:KeyC', ICON.giu, 'Giù', 'foot'],
  ['sali', 'hold:KeyE', ICON.sali, 'Sali', 'fly'],
  ['scendi', 'hold:KeyQ', ICON.scendi, 'Scendi', 'fly'],
  ['razzi', 'fire:2', ICON.razzi, 'Razzi', 'fly'],
];
/** Radianti per pixel del mouse × LOOK: su uno schermo piccolo il pollice percorre poca strada. */
const LOOK = 2.6;
const DEAD = 0.14;

interface Finger { kind: 'stick' | 'look' | 'btn'; x: number; y: number; btn?: HTMLElement; cmd?: string }

/** Joystick, trascinamento della visuale e pulsanti: ogni dito è seguito in modo indipendente. */
export class TouchControls {
  private el: HTMLElement;
  private stick: HTMLElement;
  private knob: HTMLElement;
  private use: HTMLElement;
  private fingers = new Map<number, Finger>();
  private modeOn = 'foot';

  constructor(private g: Game, host: HTMLElement) {
    this.el = host;
    host.dataset.mode = 'foot';
    host.innerHTML = `<div class="stick"><i></i></div>
      ${BTNS.map(([c, cmd, icon, label, w]) => `<button type="button" tabindex="-1" class="tb ${c} ${w}" data-t="${cmd}">${icon}<span>${label}</span></button>`).join('')}
      <button type="button" tabindex="-1" class="use" data-t="tap:KeyG" hidden></button>`;
    this.stick = host.querySelector('.stick')!;
    this.knob = host.querySelector('.stick i')!;
    this.use = host.querySelector('.use')!;
    // niente click simulati, lente di selezione o gesti del browser sull'area di gioco
    host.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    host.addEventListener('pointerdown', (e) => this.start(e));
    host.addEventListener('pointermove', (e) => this.move(e));
    for (const t of ['pointerup', 'pointercancel'] as const) host.addEventListener(t, (e) => this.release(e.pointerId));
    g.input.onClear = () => this.reset();
  }

  private start(e: PointerEvent) {
    if (e.pointerType === 'mouse') return;
    const i = this.g.input;
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-t]');
    const f: Finger = { kind: 'look', x: e.clientX, y: e.clientY };
    if (btn) {
      f.kind = 'btn';
      f.btn = btn;
      f.cmd = btn.dataset.t!;
      const [op, arg] = f.cmd.split(':');
      btn.classList.add('down');
      if (op === 'tap') i.tap(arg);
      else if (op === 'hold') i.down.add(arg);
      else if (op === 'fire') i.press(+arg);
      else if (op === 'aim') i.btn[2] = !i.btn[2];
      else if (op === 'next') i.wheel = 1;
    } else if (e.clientX < innerWidth * 0.45 && ![...this.fingers.values()].some((o) => o.kind === 'stick')) {
      // il joystick nasce sotto il pollice, senza uscire dallo schermo
      f.kind = 'stick';
      const r = this.radius;
      f.x = Math.max(r + 8, e.clientX);
      f.y = Math.min(innerHeight - r - 8, e.clientY);
      this.stick.style.left = `${f.x - r}px`;
      this.stick.style.top = `${f.y - r}px`;
      this.stick.style.bottom = 'auto';
      this.stick.classList.add('on');
    }
    this.fingers.set(e.pointerId, f);
    if (f.kind === 'stick') this.move(e);
  }
  private get radius() {
    return this.stick.offsetWidth / 2;
  }
  private move(e: PointerEvent) {
    const f = this.fingers.get(e.pointerId), i = this.g.input;
    if (!f) return;
    const dx = e.clientX - f.x, dy = e.clientY - f.y;
    if (f.kind === 'stick') {
      const r = this.radius, d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / r);
      const a = clamp((m - DEAD) / (0.8 - DEAD), 0, 1);
      i.ax = (dx / d) * a;
      i.ay = (-dy / d) * a;
      i.dash = m >= 0.95;
      this.stick.classList.toggle('run', i.dash);
      this.knob.style.transform = `translate(${(dx / d) * m * r}px, ${(dy / d) * m * r}px)`;
      return;
    }
    // anche il pollice che tiene premuto SPARA può correggere la mira
    if (f.kind === 'btn' && !f.cmd!.startsWith('fire')) return;
    i.mx += dx * LOOK;
    i.my += dy * LOOK;
    f.x = e.clientX;
    f.y = e.clientY;
  }
  private release(id: number) {
    const f = this.fingers.get(id), i = this.g.input;
    if (!f) return;
    this.fingers.delete(id);
    if (f.kind === 'stick') this.center();
    if (!f.btn) return;
    f.btn.classList.remove('down');
    const [op, arg] = f.cmd!.split(':');
    if (op === 'hold') i.down.delete(arg);
    else if (op === 'fire') i.btn[+arg] = false;
  }
  private center() {
    const i = this.g.input;
    i.ax = i.ay = 0;
    i.dash = false;
    this.stick.removeAttribute('style');
    this.stick.className = 'stick';
    this.knob.style.transform = '';
  }
  private reset() {
    for (const id of [...this.fingers.keys()]) this.release(id);
    this.center();
  }
  /** Una volta per fotogramma: mostra solo i comandi utili in questo momento. */
  update() {
    const { g } = this, i = g.input, pl = g.player;
    const show = i.touch && g.mode === 'play' && !g.paused && !g.scene;
    if (this.el.hidden === show) {
      this.el.hidden = !show;
      if (!show) this.reset();
    }
    if (!show) return;
    const v = pl.vehicle;
    const mode = v ? 'fly' : pl.car ? 'drive' : 'foot';
    if (this.modeOn !== mode) {
      // cambiano i pulsanti sotto le dita: si riparte da comandi neutri
      this.modeOn = mode;
      this.el.dataset.mode = mode;
      i.clear();
    }
    this.el.querySelector('.mira')!.classList.toggle('active', i.btn[2]);
    this.el.querySelector('.torcia')!.classList.toggle('active', pl.torch);
    this.el.querySelector('.giu')!.classList.toggle('active', pl.crouched);
    const label = v ? (v.altitude <= 1.2 ? 'Esci dall\'elicottero' : '') : pl.car ? 'Scendi dall\'auto' : pl.canBoard ? 'Sali sull\'elicottero' : pl.nearCar ? (pl.nearCar.driver === 'ia' ? 'Ruba l\'auto' : 'Sali in auto') : '';
    this.use.hidden = !label;
    if (this.use.textContent !== label) this.use.textContent = label;
  }
}
