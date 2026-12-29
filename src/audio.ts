import { save } from './weapons';

/** Effetti e musica interamente sintetizzati con WebAudio: nessun file esterno. */
class Sfx {
  private ctx?: AudioContext;
  private out!: GainNode;
  private noise!: AudioBuffer;
  private rotorG?: GainNode;
  private musicG!: GainNode;
  private next = 0;
  private step = 0;
  tension = 0;

  /** Va chiamato da un gesto dell'utente. */
  init() {
    if (this.ctx) {
      if (this.ctx.state !== 'running') void this.ctx.resume();
      return;
    }
    try {
      this.ctx = new AudioContext();
    } catch {
      return;
    }
    const c = this.ctx;
    const comp = c.createDynamicsCompressor();
    this.out = c.createGain();
    this.out.gain.value = save.d.sound ? 0.55 : 0;
    this.out.connect(comp).connect(c.destination);
    this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.musicG = c.createGain();
    this.musicG.gain.value = 0.28;
    this.musicG.connect(this.out);
    // vento di fondo
    const w = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    w.buffer = this.noise;
    w.loop = true;
    f.type = 'lowpass';
    f.frequency.value = 260;
    g.gain.value = 0.05;
    w.connect(f).connect(g).connect(this.out);
    w.start();
  }
  setOn(on: boolean) {
    save.d.sound = on;
    save.write();
    if (this.ctx) this.out.gain.setTargetAtTime(on ? 0.55 : 0, this.ctx.currentTime, 0.05);
  }
  /** Contesto attivo: da sospeso i suoni si accumulerebbero senza mai finire. */
  private get live() { return this.ctx?.state === 'running' ? this.ctx : undefined; }
  private burst(dur: number, freq: number, vol: number, type: BiquadFilterType = 'lowpass', end = freq * 0.3, q = 0.7) {
    const c = this.live;
    if (!c) return;
    const t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise;
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(freq, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(30, end), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f).connect(g).connect(this.out);
    s.start(t, Math.random());
    s.stop(t + dur);
    s.onended = () => { s.disconnect(); f.disconnect(); g.disconnect(); };
  }
  private tone(f0: number, f1: number, dur: number, vol: number, type: OscillatorType = 'sine', delay = 0, dest?: AudioNode) {
    const c = this.live;
    if (!c) return;
    const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g).connect(dest ?? this.out);
    o.start(t);
    o.stop(t + dur + 0.02);
    o.onended = () => { o.disconnect(); g.disconnect(); };
  }
  shot(kind: string, dist = 0) {
    const v = 1 / (1 + dist * 0.07);
    if (v < 0.09) return;
    if (kind === 'plasma') {
      this.tone(1500, 240, 0.16, 0.22 * v, 'sawtooth');
      this.tone(700, 90, 0.2, 0.25 * v, 'square');
    } else if (kind === 'razzo') {
      this.burst(0.7, 900, 0.6 * v, 'bandpass', 180);
      this.tone(140, 50, 0.3, 0.4 * v);
    } else if (kind === 'onda') {
      this.tone(320, 32, 0.7, 0.8 * v, 'sawtooth');
      this.burst(0.6, 2400, 0.35 * v, 'bandpass', 90, 3);
    } else {
      const big = kind === 'pallettoni';
      this.burst(big ? 0.32 : 0.15, big ? 2400 : 4200, (big ? 0.8 : 0.42) * v, 'lowpass', 260);
      this.tone(big ? 150 : 210, 45, big ? 0.2 : 0.1, 0.5 * v, 'triangle');
    }
  }
  boom(dist = 0) {
    const v = 1 / (1 + dist * 0.035);
    this.burst(1.3, 1300, 1.0 * v, 'lowpass', 50);
    this.tone(95, 26, 0.9, 0.9 * v);
  }
  hit() { this.tone(1500, 1150, 0.05, 0.13, 'square'); }
  kill() { this.tone(900, 1500, 0.1, 0.14, 'triangle'); }
  hurt() { this.tone(180, 85, 0.16, 0.3, 'triangle'); this.burst(0.1, 900, 0.25); }
  reload() { this.burst(0.05, 3200, 0.25, 'bandpass', 2500, 4); setTimeout(() => this.burst(0.06, 2300, 0.3, 'bandpass', 1500, 4), 260); }
  empty() { this.burst(0.03, 4000, 0.15, 'highpass'); }
  click() { this.tone(520, 740, 0.06, 0.13, 'triangle'); }
  cash() { this.tone(1180, 1180, 0.09, 0.14, 'triangle'); this.tone(1570, 1570, 0.18, 0.14, 'triangle', 0.08); }
  deny() { this.tone(200, 140, 0.16, 0.16, 'square'); }
  pickup() { this.tone(520, 1040, 0.16, 0.18, 'triangle'); }
  splash() { this.burst(0.5, 1800, 0.4, 'bandpass', 400); }
  growl(p = 1) { this.tone(105 * p, 58 * p, 0.7, 0.32, 'sawtooth'); this.burst(0.6, 420 * p, 0.35, 'bandpass', 160, 2); }
  hiss() { this.burst(0.7, 6500, 0.22, 'highpass', 4200); }
  fanfare() { [262, 330, 392, 523, 659].forEach((f, i) => { this.tone(f, f, 0.55, 0.16, 'sawtooth', i * 0.14); this.tone(f / 2, f / 2, 0.6, 0.16, 'triangle', i * 0.14); }); }
  fail() { [220, 196, 165, 110].forEach((f, i) => this.tone(f, f * 0.98, 0.6, 0.17, 'sawtooth', i * 0.24)); }
  impact() { this.tone(70, 28, 1.6, 0.8); this.burst(1.2, 300, 0.4); }

  rotor(v: number) {
    const c = this.ctx;
    if (!c) return;
    if (!this.rotorG) {
      if (v <= 0) return;
      const s = c.createBufferSource(), f = c.createBiquadFilter(), am = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
      this.rotorG = c.createGain();
      this.rotorG.gain.value = 0;
      s.buffer = this.noise;
      s.loop = true;
      f.type = 'lowpass';
      f.frequency.value = 420;
      lfo.frequency.value = 13;
      lg.gain.value = 0.5;
      am.gain.value = 0.5;
      lfo.connect(lg).connect(am.gain);
      s.connect(f).connect(am).connect(this.rotorG).connect(this.out);
      s.start();
      lfo.start();
    }
    this.rotorG.gain.setTargetAtTime(v * 0.55, c.currentTime, 0.2);
  }
  private eng?: { g: GainNode; o: OscillatorNode[]; f: BiquadFilterNode; sk: GainNode };
  /** Motore dell'auto: k 0…1 di giri, gas 0…1, slitta 0…1; spento con on=false. */
  /** `k`: giri del motore da 0 a 1, gli stessi del contagiri. */
  engine(on: boolean, k = 0, gas = 0, slip = 0) {
    const c = this.ctx;
    if (!c || (!on && !this.eng)) return;
    if (!this.eng) {
      const g = c.createGain(), f = c.createBiquadFilter(), sk = c.createGain(), n = c.createBufferSource(), bp = c.createBiquadFilter();
      f.type = 'lowpass';
      g.gain.value = sk.gain.value = 0;
      const o = (['sawtooth', 'square'] as const).map((t) => { const q = c.createOscillator(); q.type = t; q.connect(f); q.start(); return q; });
      f.connect(g).connect(this.out);
      n.buffer = this.noise;
      n.loop = true;
      bp.type = 'bandpass';
      bp.frequency.value = 1500;
      bp.Q.value = 5;
      n.connect(bp).connect(sk).connect(this.out);
      n.start();
      this.eng = { g, o, f, sk };
    }
    const { g, o, f, sk } = this.eng, t = c.currentTime;
    const rev = 0.25 + k * 0.78;
    o[0].frequency.setTargetAtTime(38 + rev * 85, t, 0.05);
    o[1].frequency.setTargetAtTime(19 + rev * 42.5, t, 0.05);
    f.frequency.setTargetAtTime(220 + rev * 500 + gas * 500, t, 0.08);
    g.gain.setTargetAtTime(on ? 0.07 + gas * 0.07 : 0, t, 0.08);
    sk.gain.setTargetAtTime(on ? Math.min(0.32, slip * 0.32) : 0, t, 0.05);
  }
  crash(k: number, dist = 0) {
    const v = k / (1 + dist * 0.05);
    this.burst(0.35, 2600, 0.9 * v, 'lowpass', 200);
    this.burst(0.5, 5200, 0.35 * v, 'bandpass', 2400, 3);
    this.tone(120, 40, 0.25, 0.7 * v, 'triangle');
  }
  /** Vetro in frantumi. */
  glass(dist = 0) {
    const v = 1 / (1 + dist * 0.06);
    if (v < 0.12) return;
    this.burst(0.28, 7000, 0.55 * v, 'highpass', 3600);
    for (let i = 0; i < 5; i++) { const f = 2300 + Math.random() * 3200; this.tone(f, f * 0.92, 0.12 + Math.random() * 0.15, 0.07 * v, 'triangle', 0.03 + Math.random() * 0.3); }
  }
  /** Suoni delle scene filmate: frenata, cardiofrequenzimetro, calici, tappo, accordo tenuto. */
  brake() { this.burst(1.1, 2600, 0.5, 'bandpass', 1500, 9); this.burst(1.1, 3400, 0.3, 'bandpass', 2100, 12); }
  beep(v = 1) { this.tone(880, 880, 0.12, 0.1 * v, 'sine'); }
  clink() { for (let i = 0; i < 5; i++) { const f = 2500 + Math.random() * 1900; this.tone(f, f * 0.995, 0.7 + Math.random() * 0.5, 0.05, 'sine', i * 0.09 + Math.random() * 0.05); } }
  cork() { this.tone(260, 900, 0.07, 0.4, 'triangle'); this.burst(0.09, 1800, 0.5, 'bandpass', 700, 2); setTimeout(() => this.burst(0.9, 7000, 0.12, 'highpass', 5000), 90); }
  pad(notes: number[], dur = 5, v = 1) {
    const c = this.live;
    if (!c) return;
    const t = c.currentTime;
    for (const f of notes)
      for (const k of [0.997, 1.004]) {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'triangle';
        o.frequency.value = f * k;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime((0.11 * v) / notes.length, t + dur * 0.3);
        g.gain.linearRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(this.out);
        o.start(t);
        o.stop(t + dur + 0.05);
        o.onended = () => { o.disconnect(); g.disconnect(); };
      }
  }
  horn() { for (const f of [392, 494]) this.tone(f, f, 0.4, 0.14, 'sawtooth'); }
  land(k: number) { this.burst(0.12 + k * 0.15, 500, 0.9 * k, 'lowpass', 80); this.tone(110, 38, 0.18, 0.6 * k, 'triangle'); }
  ring() { for (const d of [0, 0.42]) for (let i = 0; i < 4; i++) this.tone(i % 2 ? 1320 : 1047, i % 2 ? 1320 : 1047, 0.07, 0.12, 'triangle', d + i * 0.07); }
  ping() { this.tone(1175, 1175, 0.09, 0.13, 'sine'); this.tone(1568, 1568, 0.2, 0.13, 'sine', 0.09); }
  meow() { this.tone(620, 900, 0.16, 0.12, 'triangle'); this.tone(900, 480, 0.34, 0.12, 'triangle', 0.15); }
  door() { this.burst(0.09, 700, 0.6, 'lowpass', 120); }
  /** Bip di dialogo, più grave o acuto secondo chi parla. */
  voice(p: number) { this.tone(150 * p, 130 * p, 0.05, 0.05, 'triangle'); }
  check() { this.tone(660, 660, 0.09, 0.16, 'triangle'); this.tone(990, 990, 0.16, 0.16, 'triangle', 0.08); }
  /** Sequencer di tensione: basso e percussioni crescono con il combattimento. */
  music(on: boolean) {
    const c = this.ctx;
    if (!c || !on || !save.d.sound || c.state !== 'running') { this.next = 0; return; }
    if (this.next < c.currentTime) this.next = c.currentTime + 0.05;
    while (this.next < c.currentTime + 0.12) {
      const s = this.step++ % 64, d = this.next - c.currentTime, root = [41.2, 41.2, 36.7, 49][Math.floor(s / 16)];
      if (s % 4 === 0) this.tone(root * 2, root * 2, 0.32, 0.3, 'triangle', d, this.musicG);
      if (s % 16 === 0) for (const k of [2, 3, 4.757]) this.tone(root * k, root * k, 3, 0.06, 'sawtooth', d, this.musicG);
      if (this.tension > 0.3) {
        if (s % 8 === 0) this.tone(120, 34, 0.24, 0.75, 'sine', d, this.musicG);
        if (s % 2 === 0) this.tone(root * (s % 8 === 6 ? 6 : 4), root * 4, 0.1, 0.1, 'square', d, this.musicG);
        if (s % 8 === 4) this.tone(320, 110, 0.12, 0.4, 'triangle', d, this.musicG);
      }
      this.next += 0.135;
    }
  }
}
export const sfx = new Sfx();
