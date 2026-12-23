import * as THREE from 'three';
import { rng } from './util';

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}
function tex(c: HTMLCanvasElement, srgb = true, repeat = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
function speckle(x: CanvasRenderingContext2D, w: number, h: number, n: number, a: number, r: () => number) {
  for (let i = 0; i < n; i++) {
    const v = r() > 0.5 ? 255 : 0;
    x.fillStyle = `rgba(${v},${v},${v},${r() * a})`;
    x.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
  }
}
function stains(x: CanvasRenderingContext2D, w: number, h: number, n: number, a: number, r: () => number) {
  for (let i = 0; i < n; i++) {
    const cx = r() * w, cy = r() * h, rad = 20 + r() * 90;
    const v = r() > 0.6 ? 200 : 0;
    // disegnata anche oltre i bordi: la texture resta ripetibile
    for (const ox of [-w, 0, w])
      for (const oy of [-h, 0, h]) {
        const g = x.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, rad);
        g.addColorStop(0, `rgba(${v},${v},${v},${a})`);
        g.addColorStop(1, `rgba(${v},${v},${v},0)`);
        x.fillStyle = g;
        x.fillRect(cx + ox - rad, cy + oy - rad, rad * 2, rad * 2);
      }
  }
}

const memo = new Map<string, unknown>();
/** Le texture memorizzate servono a più mappe: non vanno liberate insieme a una sola. */
function share(v: unknown) {
  if (v instanceof THREE.Texture) v.userData.shared = true;
  else if (v && typeof v === 'object') Object.values(v).forEach(share);
}
function once<T>(k: string, f: () => T): T {
  if (!memo.has(k)) {
    const v = f();
    share(v);
    memo.set(k, v);
  }
  return memo.get(k) as T;
}

/** Mappa delle normali ricavata dalla luminosità di una tela ripetibile. */
function normals(src: HTMLCanvasElement, k: number) {
  const w = src.width, h = src.height, s = src.getContext('2d')!.getImageData(0, 0, w, h).data;
  const [c, x] = canvas(w, h);
  const im = x.createImageData(w, h), at = (i: number, j: number) => s[(((j + h) % h) * w + ((i + w) % w)) * 4];
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const nx = ((at(i - 1, j) - at(i + 1, j)) / 255) * k, ny = ((at(i, j + 1) - at(i, j - 1)) / 255) * k, l = Math.hypot(nx, ny, 1), o = (j * w + i) * 4;
      im.data[o] = (nx / l) * 127 + 128;
      im.data[o + 1] = (ny / l) * 127 + 128;
      im.data[o + 2] = (1 / l) * 127 + 128;
      im.data[o + 3] = 255;
    }
  x.putImageData(im, 0, 0);
  return tex(c, false);
}

export const asphalt = () =>
  once('asphalt', () => {
    const N = 1024;
    const [c, x] = canvas(N, N);
    const r = rng(11);
    x.fillStyle = '#38383a';
    x.fillRect(0, 0, N, N);
    stains(x, N, N, 60, 0.13, r);
    // rappezzi: rettangoli più scuri o più chiari con giunto di bitume
    for (let i = 0; i < 9; i++) {
      const w = 90 + r() * 220, h = 60 + r() * 170, px = r() * (N - w), py = r() * (N - h);
      x.fillStyle = r() > 0.4 ? 'rgba(20,20,21,.5)' : 'rgba(92,90,86,.3)';
      x.fillRect(px, py, w, h);
      x.strokeStyle = 'rgba(8,8,9,.75)';
      x.lineWidth = 3;
      x.strokeRect(px, py, w, h);
    }
    speckle(x, N, N, 52000, 0.2, r);
    // ragnatela di crepe
    for (let i = 0; i < 16; i++) {
      let px = 80 + r() * 860, py = 80 + r() * 860, a = r() * 6.28;
      for (let b = 0; b < 3; b++) {
        x.strokeStyle = `rgba(6,6,6,${0.85 - b * 0.2})`;
        x.lineWidth = 2.2 - b * 0.6;
        x.beginPath();
        x.moveTo(px, py);
        let qx = px, qy = py;
        for (let k = 0; k < 16; k++) { a += (r() - 0.5) * 1.1; qx += Math.cos(a) * 12; qy += Math.sin(a) * 12; x.lineTo(qx, qy); if (k === 7) { px = qx; py = qy; } }
        x.stroke();
        a += 1.3;
      }
    }
    // chiazze d'olio
    for (let i = 0; i < 12; i++) {
      const cx = 60 + r() * 900, cy = 60 + r() * 900, q = 10 + r() * 34, g = x.createRadialGradient(cx, cy, 0, cx, cy, q);
      g.addColorStop(0, 'rgba(5,5,6,.75)');
      g.addColorStop(1, 'rgba(5,5,6,0)');
      x.fillStyle = g;
      x.fillRect(cx - q, cy - q, q * 2, q * 2);
    }
    return { map: tex(c), normal: normals(c, 1.5) };
  });

export const wetness = () =>
  once('wet', () => {
    const [c, x] = canvas(256, 256);
    const r = rng(5);
    x.fillStyle = '#e0e0e0';
    x.fillRect(0, 0, 256, 256);
    stains(x, 256, 256, 16, 0.6, r);
    return tex(c, false);
  });

export const paving = () =>
  once('paving', () => {
    const N = 1024;
    const [c, x] = canvas(N, N);
    const r = rng(23);
    x.fillStyle = '#3f3d39';
    x.fillRect(0, 0, N, N);
    // lastre sfalsate, alcune rotte o sostituite
    for (let j = 0; j < 8; j++)
      for (let i = 0; i < 4; i++) {
        const v = 92 + r() * 34, px = i * 256 + (j % 2) * 128, w = 252;
        for (const ox of [0, -N]) {
          x.fillStyle = `rgb(${v + 4},${v},${v - 8})`;
          x.fillRect(px + ox + 2, j * 128 + 2, w, 124);
          x.fillStyle = 'rgba(255,250,235,.14)';
          x.fillRect(px + ox + 2, j * 128 + 2, w, 3);
          x.fillStyle = 'rgba(0,0,0,.22)';
          x.fillRect(px + ox + 2, j * 128 + 122, w, 4);
        }
        if (r() < 0.22) {
          x.strokeStyle = 'rgba(15,13,10,.7)';
          x.lineWidth = 2;
          x.beginPath();
          x.moveTo(px + r() * 200, j * 128 + 3);
          x.lineTo(px + r() * 200, j * 128 + 60 + r() * 20);
          x.lineTo(px + r() * 220, j * 128 + 124);
          x.stroke();
        }
      }
    stains(x, N, N, 46, 0.17, r);
    speckle(x, N, N, 30000, 0.13, r);
    // gomme da masticare e macchie
    for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(20,18,16,${0.2 + r() * 0.35})`; x.beginPath(); x.arc(r() * N, r() * N, 2 + r() * 5, 0, 7); x.fill(); }
    return { map: tex(c), normal: normals(c, 1.2) };
  });

export const concrete = () =>
  once('concrete', () => {
    const [c, x] = canvas(512, 512);
    const r = rng(31);
    x.fillStyle = '#85827b';
    x.fillRect(0, 0, 512, 512);
    stains(x, 512, 512, 24, 0.14, r);
    speckle(x, 512, 512, 12000, 0.1, r);
    x.strokeStyle = 'rgba(0,0,0,.28)';
    x.lineWidth = 2;
    for (let i = 0; i <= 512; i += 256) {
      x.strokeRect(i, -4, 256, 600);
      x.strokeRect(-4, i, 600, 256);
    }
    return tex(c);
  });

export const tiles = () =>
  once('tiles', () => {
    const [c, x] = canvas(256, 256);
    const r = rng(41);
    x.fillStyle = '#d5e4e4';
    x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        const l = 38 + r() * 14;
        x.fillStyle = `hsl(${188 + r() * 10},55%,${l}%)`;
        x.fillRect(i * 32 + 1, j * 32 + 1, 30, 30);
      }
    return tex(c);
  });

export const waterNormal = () =>
  once('water', () => {
    const N = 256;
    const [c, x] = canvas(N, N);
    const r = rng(7);
    const waves = Array.from({ length: 22 }, () => {
      const kx = Math.round((r() - 0.5) * 18), ky = Math.round((r() - 0.5) * 18);
      return { kx, ky, p: r() * 6.28, a: 1 / (1 + Math.hypot(kx, ky)) };
    });
    const im = x.createImageData(N, N);
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        let dx = 0, dy = 0;
        for (const w of waves) {
          const s = Math.cos(((w.kx * i + w.ky * j) / N) * 6.2832 + w.p) * w.a;
          dx += s * w.kx;
          dy += s * w.ky;
        }
        const nx = -dx * 0.16, ny = -dy * 0.16, l = Math.hypot(nx, ny, 1);
        const o = (j * N + i) * 4;
        im.data[o] = (nx / l) * 127 + 128;
        im.data[o + 1] = (ny / l) * 127 + 128;
        im.data[o + 2] = (1 / l) * 127 + 128;
        im.data[o + 3] = 255;
      }
    x.putImageData(im, 0, 0);
    return tex(c, false);
  });

export interface Facade {
  map: THREE.Texture;
  glow: THREE.Texture;
  /** Verde: ruvidità, blu: metallo. I vetri riflettono il cielo, l'intonaco no. */
  surf: THREE.Texture;
  normal: THREE.Texture;
}
/** Una texture copre 8 campate x 8 piani (24 x 25.6 m). */
export const facades = () =>
  once('facades', () => {
    const styles = [
      { wall: '#7d4a38', kind: 'brick', frame: '#c9bda6' },
      { wall: '#b08a5a', kind: 'plaster', frame: '#5d4630' },
      { wall: '#8c8980', kind: 'concrete', frame: '#3e3f42' },
      { wall: '#a8604a', kind: 'plaster', frame: '#49624f' },
      { wall: '#2e353b', kind: 'glass', frame: '#1b1f23' },
      { wall: '#a9a28c', kind: 'plaster', frame: '#3f5668' },
    ];
    return styles.map((st, si): Facade => {
      const S = 1024, B = 128;
      const [c, x] = canvas(S, S);
      const [g, y] = canvas(S, S);
      const [m, q2] = canvas(S / 2, S / 2);
      q2.scale(0.5, 0.5);
      q2.fillStyle = '#00e000';
      q2.fillRect(0, 0, S, S);
      const r = rng(100 + si);
      x.fillStyle = st.wall;
      x.fillRect(0, 0, S, S);
      y.fillStyle = '#000';
      y.fillRect(0, 0, S, S);
      if (st.kind === 'brick')
        for (let j = 0; j < 128; j++)
          for (let i = 0; i < 43; i++) {
            const v = r();
            x.fillStyle = `rgba(${v > 0.5 ? '255,200,170' : '20,5,0'},${Math.abs(v - 0.5) * 0.4})`;
            x.fillRect(i * 24 + (j % 2) * 12, j * 8, 22.5, 6.6);
          }
      stains(x, S, S, 34, 0.13, r);
      speckle(x, S, S, 14000, 0.08, r);
      if (st.kind === 'plaster' || st.kind === 'concrete')
        for (let i = 0; i < 16; i++) {
          // intonaco scrostato: sotto affiora il muro grezzo
          const cx = 50 + r() * 920, cy = 50 + r() * 920;
          x.fillStyle = `rgba(${st.kind === 'plaster' ? '116,92,74' : '66,64,60'},.6)`;
          x.beginPath();
          for (let k = 0; k < 11; k++) { const a = (k / 11) * 6.283, d = 8 + r() * 30; x.lineTo(cx + Math.cos(a) * d * 1.5, cy + Math.sin(a) * d); }
          x.fill();
        }
      const glass = st.kind === 'glass';
      for (let j = 0; j < 8; j++) {
        if (!glass) {
          x.fillStyle = 'rgba(0,0,0,.22)';
          x.fillRect(0, j * B + B - 5, S, 5);
          x.fillStyle = 'rgba(255,255,255,.12)';
          x.fillRect(0, j * B + B - 9, S, 4);
        }
        for (let i = 0; i < 8; i++) {
          const ww = glass ? 118 : 56, wh = glass ? 100 : 78;
          const wx = i * B + (B - ww) / 2, wy = j * B + (glass ? 12 : 22);
          x.fillStyle = st.frame;
          x.fillRect(wx - 6, wy - 6, ww + 12, wh + 12);
          const gr = x.createLinearGradient(wx, wy, wx + ww * 0.6, wy + wh);
          const k = r() * 14;
          gr.addColorStop(0, `rgb(${70 + k},${82 + k},${92 + k})`);
          gr.addColorStop(0.5, `rgb(${30 + k},${36 + k},${44 + k})`);
          gr.addColorStop(1, `rgb(${15 + k},${19 + k},${24 + k})`);
          x.fillStyle = gr;
          x.fillRect(wx, wy, ww, wh);
          q2.fillStyle = glass ? '#001a90' : '#002240';
          q2.fillRect(wx, wy, ww, wh);
          const lit = r() < (glass ? 0.32 : 0.26);
          if (lit) {
            const warm = r() < 0.8;
            y.fillStyle = warm ? `hsl(${30 + r() * 14},85%,${40 + r() * 24}%)` : `hsl(200,45%,${45 + r() * 18}%)`;
            y.fillRect(wx, wy, ww, wh);
            y.fillStyle = 'rgba(0,0,0,.5)';
            if (r() < 0.6) y.fillRect(wx, wy, ww * (0.2 + r() * 0.3), wh);
            y.fillRect(wx, wy + wh * 0.72, ww * r(), wh * 0.28);
          } else if (r() < 0.45) {
            x.fillStyle = 'rgba(196,184,160,.4)';
            x.fillRect(wx, wy, ww, wh * (0.2 + r() * 0.6));
          }
          x.fillStyle = st.frame;
          x.fillRect(wx + ww / 2 - 2, wy, 4, wh);
          y.fillStyle = '#000';
          y.fillRect(wx + ww / 2 - 2, wy, 4, wh);
          if (!glass) {
            x.fillRect(wx, wy + wh * 0.42, ww, 3);
            // persiane mediterranee
            if (st.kind === 'plaster' && r() < 0.8) {
              for (const sx of [wx - 28, wx + ww + 4]) {
                x.fillStyle = st.frame;
                x.fillRect(sx, wy - 2, 24, wh + 4);
                x.fillStyle = 'rgba(0,0,0,.3)';
                for (let q = 0; q < wh; q += 7) x.fillRect(sx + 3, wy + q, 18, 3);
              }
            }
            x.fillStyle = 'rgba(225,216,200,.6)';
            x.fillRect(wx - 10, wy + wh + 6, ww + 20, 6);
            const d = x.createLinearGradient(0, wy + wh + 12, 0, wy + wh + 44);
            d.addColorStop(0, 'rgba(0,0,0,.5)');
            d.addColorStop(1, 'rgba(0,0,0,0)');
            x.fillStyle = d;
            x.fillRect(wx - 8, wy + wh + 12, ww + 16, 30);
            // colature di ruggine e pioggia
            if (r() < 0.5) {
              const lx = wx + r() * ww, ll = 30 + r() * 60, gd = x.createLinearGradient(0, wy + wh + 12, 0, wy + wh + 12 + ll);
              gd.addColorStop(0, 'rgba(40,24,12,.5)');
              gd.addColorStop(1, 'rgba(40,24,12,0)');
              x.fillStyle = gd;
              x.fillRect(lx, wy + wh + 12, 4 + r() * 8, ll);
            }
          }
        }
      }
      return { map: tex(c), glow: tex(g), surf: tex(m, false), normal: normals(c, glass ? 0.5 : 1.1) };
    });
  });

export const SIGNS = [
  ['BAR LEONESE', '#ffb347', '#23120a'], ['FARMACIA 24H', '#4dffa0', '#07190f'], ['POKE LAB', '#ffd9a0', '#2a1608'],
  ['HOTEL PORTO', '#ff5a7d', '#1d0812'], ['VR ARENA', '#c86bff', '#160a25'], ['E-BIKE & GO', '#8fd0ff', '#0a1420'],
  ['DRONE SHOP', '#ffffff', '#0c2748'], ['MARKET SMART', '#c6ff7a', '#122008'], ['TRATTORIA', '#ff9b6b', '#240f07'],
  ['LAVA & VAI', '#9cf1ff', '#08202a'], ['GYM 24H', '#ffe45e', '#251a05'], ['PIZZERIA', '#ff7a5a', '#260b05'],
];
export const signAtlas = () =>
  once('signs', () => {
    const [c, x] = canvas(1024, 128 * SIGNS.length);
    SIGNS.forEach(([t, f, b], i) => {
      x.fillStyle = b;
      x.fillRect(0, i * 128, 1024, 128);
      x.strokeStyle = f;
      x.lineWidth = 5;
      x.strokeRect(12, i * 128 + 12, 1000, 104);
      x.font = '700 82px "Arial Narrow", Impact, sans-serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillStyle = f;
      x.fillText(t, 512, i * 128 + 68, 940);
    });
    return tex(c, true, false);
  });

export function textTexture(lines: string[], fg: string, bg: string, w = 1024, h = 256) {
  const [c, x] = canvas(w, h);
  x.fillStyle = bg;
  x.fillRect(0, 0, w, h);
  const s = (h / lines.length) * 0.66;
  x.fillStyle = fg;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  lines.forEach((l, i) => {
    x.font = `800 ${s}px "Arial Narrow", Impact, sans-serif`;
    x.fillText(l, w / 2, ((i + 0.54) * h) / lines.length, w * 0.92);
  });
  return tex(c, true, false);
}

/** Targhe stradali: una riga per via. */
export function plates(names: string[]) {
  const [c, x] = canvas(512, 64 * names.length);
  names.forEach((n, i) => {
    x.fillStyle = '#e4e1d6';
    x.fillRect(0, i * 64, 512, 64);
    x.fillStyle = '#1f3f6b';
    x.fillRect(5, i * 64 + 5, 502, 54);
    x.fillStyle = '#f1efe6';
    x.font = '700 36px "Arial Narrow", Arial, sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(n.toUpperCase(), 256, i * 64 + 34, 470);
  });
  return tex(c, true, false);
}

export const softDisc = () =>
  once('disc', () => {
    const [c, x] = canvas(128, 128);
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    return tex(c, true, false);
  });

/** Scritte sui muri e manifesti: danno vita ai vicoli. */
export const WALLS = ['NOVA LEONE', 'VIVA LEO', 'ZERO9 OUT', 'QUI COMANDA LEO', 'LEONESE 27'];
export const graffiti = () =>
  once('graffiti', () => {
    const [c, x] = canvas(1024, 256 * WALLS.length);
    const col = ['#d8412f', '#e8b13a', '#e6e2d6', '#4fa3c7', '#7fb556'];
    WALLS.forEach((w, i) => {
      x.save();
      x.translate(512, i * 256 + 132);
      x.rotate((i % 2 ? 1 : -1) * 0.04);
      x.font = 'italic 900 128px Impact, "Arial Black", sans-serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.lineWidth = 16;
      x.lineJoin = 'round';
      x.strokeStyle = 'rgba(12,12,14,.85)';
      x.strokeText(w, 0, 0, 940);
      x.fillStyle = col[i];
      x.fillText(w, 0, 0, 940);
      x.restore();
    });
    return tex(c, true, false);
  });

export const helipadTex = () =>
  once('pad', () => {
    const [c, x] = canvas(512, 512);
    x.fillStyle = '#4a4c4e';
    x.fillRect(0, 0, 512, 512);
    stains(x, 512, 512, 14, 0.2, rng(3));
    x.strokeStyle = '#e8c545';
    x.lineWidth = 16;
    x.beginPath();
    x.arc(256, 256, 205, 0, 7);
    x.stroke();
    x.fillStyle = '#eee';
    x.font = '800 300px Arial';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText('H', 256, 272);
    return tex(c, true, false);
  });
