/** Tastiera + mouse con blocco del puntatore (e ripiego senza blocco se il browser lo nega), più lo stato dei comandi touch. */
export class Input {
  down = new Set<string>();
  private hits = new Set<string>();
  btn = [false, false, false];
  private clicks = [false, false, false];
  mx = 0;
  my = 0;
  wheel = 0;
  locked = false;
  onUnlock?: () => void;
  onClear?: () => void;
  /** Vero su smartphone e tablet; segue l'ultimo puntatore usato, così i portatili ibridi funzionano in entrambi i modi. */
  touch = false;
  /** Joystick virtuale: laterale, avanti e corsa. */
  ax = 0;
  ay = 0;
  dash = false;
  /** In co-op il mondo continua anche con un menu aperto: i comandi però tacciono. */
  mute = false;
  private skip = 0;

  constructor(private el: HTMLElement) {
    this.setTouch(matchMedia('(pointer: coarse)').matches);
    addEventListener('pointerdown', (e) => this.setTouch(e.pointerType !== 'mouse'), true);
    // zoom a due dita di iOS, che ignora user-scalable=no
    addEventListener('gesturestart', (e) => e.preventDefault());
    addEventListener('touchmove', (e) => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false });
    addEventListener('keydown', (e) => {
      if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'AltLeft'].includes(e.code) && !(e.target instanceof HTMLInputElement)) e.preventDefault();
      if (!e.repeat) this.hits.add(e.code);
      this.down.add(e.code);
    });
    addEventListener('keyup', (e) => this.down.delete(e.code));
    addEventListener('blur', () => this.clear());
    el.addEventListener('mousedown', (e) => {
      if (e.button > 2 || this.touch) return;
      this.btn[e.button] = true;
      this.clicks[e.button] = true;
    });
    addEventListener('mouseup', (e) => { if (e.button < 3) this.btn[e.button] = false; });
    addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('mousemove', (e) => {
      // il primo evento dopo il blocco può contenere un salto enorme
      if (this.touch) return;
      if (this.skip > 0) { this.skip--; return; }
      if (this.locked || e.target === el) {
        this.mx += Math.max(-250, Math.min(250, e.movementX));
        this.my += Math.max(-250, Math.min(250, e.movementY));
      }
    });
    addEventListener('wheel', (e) => (this.wheel += Math.sign(e.deltaY)), { passive: true });
    document.addEventListener('pointerlockchange', () => {
      const was = this.locked;
      this.locked = document.pointerLockElement === el;
      this.skip = this.locked ? 2 : 0;
      if (was && !this.locked) { this.clear(); this.onUnlock?.(); }
    });
  }
  private setTouch(b: boolean) {
    this.touch = b;
    document.documentElement.classList.toggle('touch', b);
    if (b) this.unlock();
  }
  lock() {
    if (this.locked || this.touch) return;
    try {
      const p = this.el.requestPointerLock() as unknown as Promise<void> | undefined;
      p?.catch?.(() => undefined);
    } catch {
      /* si gioca comunque, senza blocco */
    }
  }
  unlock() {
    if (document.pointerLockElement) document.exitPointerLock();
  }
  /** Avanti/indietro e laterale, da tastiera o joystick (-1…1). */
  get fwd() { return this.mute ? 0 : Math.max(-1, Math.min(1, +this.key('KeyW') - +this.key('KeyS') + this.ay)); }
  get side() { return this.mute ? 0 : Math.max(-1, Math.min(1, +this.key('KeyD') - +this.key('KeyA') + this.ax)); }
  get run() { return !this.mute && (this.key('ShiftLeft') || this.dash); }
  /** Pressioni simulate dai pulsanti touch. */
  tap(c: string) { this.hits.add(c); }
  press(b: number) { this.btn[b] = this.clicks[b] = true; }
  key(c: string) { return !this.mute && this.down.has(c); }
  hit(c: string) { return !this.mute && this.hits.has(c); }
  click(b: number) { return !this.mute && this.clicks[b]; }
  end() {
    this.hits.clear();
    this.clicks = [false, false, false];
    this.mx = this.my = this.wheel = 0;
  }
  clear() {
    this.down.clear();
    this.btn = [false, false, false];
    this.onClear?.();
    this.end();
  }
}
