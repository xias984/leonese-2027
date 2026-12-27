import { clamp, damp } from './util';

/** Giri al minimo, inizio della zona rossa e fondo scala. */
const IDLE = 850, RED = 6500, RPM = 8000;
/** Fondo scala del tachimetro: anche la sportiva col turbo ci sta dentro. */
const KMH = 160;
/** Frazione della velocità massima raggiunta in ogni marcia a inizio zona rossa. */
const TOP = [0.2, 0.37, 0.56, 0.78, 1.02];
/** m/s → km/h. */
export const kmh = (v: number) => Math.abs(v) * 3.6;

/** Cambio automatico simulato: serve solo a strumenti e suono, non tocca la fisica. */
export class Gearbox {
  /** -1 retromarcia, 0 folle, 1…5. */
  gear = 0;
  rpm = IDLE;
  private hold = 0;
  get label() { return this.gear < 0 ? 'R' : this.gear ? String(this.gear) : 'N'; }
  /** Giri da 0 a 1, per il rumore del motore. */
  get rev() { return clamp(this.rpm / RED, 0, 1); }
  update(dt: number, speed: number, max: number, gas: number) {
    const v = Math.abs(speed) / max;
    this.hold -= dt;
    if (speed < -0.4) this.gear = -1;
    else if (this.gear < 1) this.gear = speed > 0.4 || (gas > 0 && speed > -0.1) ? 1 : speed > -0.1 ? 0 : this.gear;
    else if (v < 0.01 && !gas) this.gear = 0;
    else if (this.hold <= 0) {
      // a gas pieno si tirano le marce, in rilascio si cambia presto
      const g = this.gear, up = g < TOP.length && v / TOP[g - 1] > 0.7 + 0.25 * gas, dn = g > 1 && v / TOP[g - 2] < 0.45 + 0.2 * gas;
      if (up || dn) { this.gear += up ? 1 : -1; this.hold = 0.35; }
    }
    const top = this.gear < 0 ? 9.5 / max : TOP[Math.max(0, this.gear - 1)];
    this.rpm = damp(this.rpm, Math.max(IDLE + gas * 900, RED * (v / top)), 9, dt);
  }
}

export interface Gauges { speed: number; rpm: number; gear: string; metres: number; lights: boolean; brake: boolean; fault: boolean }

// il quadro è disegnato su una griglia 960×400
const W = 960, H = 400, K = 0.75, R = 186, CY = 200, X0 = 200, X1 = W - X0;
const A0 = Math.PI * 0.75, SWEEP = Math.PI * 1.5;
const FONT = "'Bahnschrift', 'Arial Narrow', 'Roboto Condensed', 'Helvetica Neue', sans-serif";
const AMBER = '#f0a63a', TEXT = '#ece8df', DIM = '#a5a29a', HOT = '#ff5a43';

/** Quadro strumenti: contagiri a sinistra, tachimetro a destra, marcia, spie e chilometri al centro. */
export class Dash {
  private x: CanvasRenderingContext2D;
  /** Parte fissa (quadranti, tacche, numeri): si disegna una volta sola. */
  private face: HTMLCanvasElement;

  constructor(c: HTMLCanvasElement) {
    c.width = W * K;
    c.height = H * K;
    this.x = c.getContext('2d')!;
    this.face = document.createElement('canvas');
    this.face.width = c.width;
    this.face.height = c.height;
    const f = this.face.getContext('2d')!;
    f.scale(K, K);
    this.x.scale(K, K);
    f.fillStyle = 'rgba(10, 11, 12, 0.86)';
    f.beginPath();
    f.roundRect(X0, 48, X1 - X0, H - 96, 24);
    f.fill();
    this.dial(f, X0, RPM, 1000, 2000, 1000, RED);
    this.dial(f, X1, KMH, 10, 40, 1, KMH);
    f.fillStyle = DIM;
    f.textAlign = 'center';
    f.font = `600 27px ${FONT}`;
    f.fillText('giri × 1000', X0, CY + 128);
    f.fillText('km/h', X1, CY + 128);
  }
  private dial(f: CanvasRenderingContext2D, cx: number, full: number, step: number, label: number, unit: number, red: number) {
    f.beginPath();
    f.arc(cx, CY, R, 0, 7);
    f.fillStyle = '#0b0c0d';
    f.fill();
    f.lineWidth = 6;
    f.strokeStyle = '#4b4f53';
    f.stroke();
    if (red < full) {
      f.beginPath();
      f.arc(cx, CY, R - 14, A0 + (red / full) * SWEEP, A0 + SWEEP);
      f.lineWidth = 14;
      f.strokeStyle = HOT;
      f.stroke();
    }
    f.textAlign = 'center';
    f.textBaseline = 'middle';
    f.font = `700 42px ${FONT}`;
    for (let v = 0; v <= full; v += step) {
      const a = A0 + (v / full) * SWEEP, c = Math.cos(a), s = Math.sin(a), big = v % label === 0;
      f.beginPath();
      f.moveTo(cx + c * (R - 8), CY + s * (R - 8));
      f.lineTo(cx + c * (R - (big ? 36 : 24)), CY + s * (R - (big ? 36 : 24)));
      f.lineWidth = big ? 8 : 4;
      f.strokeStyle = f.fillStyle = v >= red && red < full ? HOT : TEXT;
      f.stroke();
      if (big) f.fillText(String(v / unit), cx + c * (R - 66), CY + s * (R - 66));
    }
    f.textBaseline = 'alphabetic';
  }
  private needle(cx: number, k: number) {
    const x = this.x, a = A0 + clamp(k, 0, 1) * SWEEP;
    x.save();
    x.translate(cx, CY);
    x.rotate(a);
    x.fillStyle = AMBER;
    x.beginPath();
    x.moveTo(62, -8);
    x.lineTo(R - 20, -2.5);
    x.lineTo(R - 20, 2.5);
    x.lineTo(62, 8);
    x.fill();
    x.restore();
  }
  private lamp(cx: number, on: boolean, color: string, t: string) {
    const x = this.x;
    x.fillStyle = on ? color : '#2b2e30';
    x.beginPath();
    x.roundRect(cx - 34, 68, 68, 40, 10);
    x.fill();
    x.fillStyle = on ? '#0b0c0d' : '#6d7174';
    x.font = `700 25px ${FONT}`;
    x.fillText(t, cx, 97);
  }
  draw(d: Gauges) {
    const x = this.x, mid = W / 2;
    x.clearRect(0, 0, W, H);
    x.drawImage(this.face, 0, 0, W, H);
    x.textAlign = 'center';
    this.needle(X0, d.rpm / RPM);
    this.needle(X1, kmh(d.speed) / KMH);
    // il valore esatto si legge al centro del tachimetro, senza inseguire la lancetta
    x.fillStyle = TEXT;
    x.font = `700 86px ${FONT}`;
    x.fillText(String(Math.round(kmh(d.speed))), X1, CY + 30);
    x.font = `700 62px ${FONT}`;
    x.fillStyle = d.rpm >= RED ? HOT : TEXT;
    x.fillText((d.rpm / 1000).toFixed(1).replace('.', ','), X0, CY + 22);
    this.lamp(mid - 72, d.lights, '#7ddc8a', 'FARI');
    this.lamp(mid, d.brake, HOT, 'P');
    this.lamp(mid + 72, d.fault, AMBER, '!');
    x.fillStyle = d.gear === 'R' ? HOT : AMBER;
    x.font = `700 170px ${FONT}`;
    x.fillText(d.gear, mid, 268);
    x.fillStyle = DIM;
    x.font = `600 34px ${FONT}`;
    x.fillText(`${(d.metres / 1000).toFixed(2).replace('.', ',')} km`, mid, 326);
  }
}
