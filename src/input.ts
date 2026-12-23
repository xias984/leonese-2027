/** Tastiera + mouse con blocco del puntatore (e ripiego senza blocco se il browser lo nega). */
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
  private skip = 0;

  constructor(private el: HTMLElement) {
    addEventListener('keydown', (e) => {
      if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'AltLeft'].includes(e.code) && !(e.target instanceof HTMLInputElement)) e.preventDefault();
      if (!e.repeat) this.hits.add(e.code);
      this.down.add(e.code);
    });
    addEventListener('keyup', (e) => this.down.delete(e.code));
    addEventListener('blur', () => this.clear());
    el.addEventListener('mousedown', (e) => {
      if (e.button > 2) return;
      this.btn[e.button] = true;
      this.clicks[e.button] = true;
    });
    addEventListener('mouseup', (e) => { if (e.button < 3) this.btn[e.button] = false; });
    addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('mousemove', (e) => {
      // il primo evento dopo il blocco può contenere un salto enorme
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
  lock() {
    if (this.locked) return;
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
  key(c: string) { return this.down.has(c); }
  hit(c: string) { return this.hits.has(c); }
  click(b: number) { return this.clicks[b]; }
  end() {
    this.hits.clear();
    this.clicks = [false, false, false];
    this.mx = this.my = this.wheel = 0;
  }
  clear() {
    this.down.clear();
    this.btn = [false, false, false];
    this.end();
  }
}
