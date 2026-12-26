export interface Box {
  x0: number; x1: number; y0: number; y1: number; z0: number; z1: number;
  /** Auto parcheggiata: per gli altri veicoli conta l'urto dinamico, non questo ingombro. */
  car?: boolean;
  /** Arredo che può cedere: indice nell'elenco degli oggetti della città. */
  prop?: number;
}

/** Collisioni con parallelepipedi allineati agli assi + griglia di navigazione. */
export class Colliders {
  boxes: Box[] = [];

  add(cx: number, cz: number, w: number, d: number, y0: number, y1: number): Box {
    const b = { x0: cx - w / 2, x1: cx + w / 2, z0: cz - d / 2, z1: cz + d / 2, y0, y1 };
    this.boxes.push(b);
    return b;
  }
  remove(b: Box) {
    const i = this.boxes.indexOf(b);
    if (i >= 0) this.boxes.splice(i, 1);
  }
  /** Spinge fuori un cilindro (r,h) con base in p. Ritorna true se ha toccato. `pass`: ingombri che cedono all'urto. */
  resolve(p: { x: number; y: number; z: number }, r: number, h: number, step = 0.4, noCars = false, pass?: (b: Box) => boolean) {
    let hit = false;
    for (const b of this.boxes) {
      if (p.x + r <= b.x0 || p.x - r >= b.x1 || p.z + r <= b.z0 || p.z - r >= b.z1 || (noCars && b.car)) continue;
      if (p.y + step >= b.y1 || p.y + h <= b.y0) continue;
      const cx = Math.max(b.x0, Math.min(b.x1, p.x)), cz = Math.max(b.z0, Math.min(b.z1, p.z));
      const dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz;
      if (d2 >= r * r || pass?.(b)) continue;
      hit = true;
      if (d2 > 1e-8) {
        const d = Math.sqrt(d2), k = (r - d) / d;
        p.x += dx * k;
        p.z += dz * k;
      } else {
        const l = p.x - b.x0, rr = b.x1 - p.x, n = p.z - b.z0, f = b.z1 - p.z, m = Math.min(l, rr, n, f);
        if (m === l) p.x = b.x0 - r;
        else if (m === rr) p.x = b.x1 + r;
        else if (m === n) p.z = b.z0 - r;
        else p.z = b.z1 + r;
      }
    }
    return hit;
  }
  /** Superficie calpestabile più alta sotto la quota y. `pass`: ingombri da ignorare. */
  top(x: number, z: number, y: number, r = 0.2, pass?: (b: Box) => boolean) {
    let t = -Infinity;
    for (const b of this.boxes)
      if (x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r && b.y1 <= y + 0.45 && b.y1 > t && !pass?.(b)) t = b.y1;
    return t;
  }
  ray(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, max: number, camera = false) {
    let best = max;
    const ix = 1 / (dx || 1e-9), iy = 1 / (dy || 1e-9), iz = 1 / (dz || 1e-9);
    for (const b of this.boxes) {
      // pali e auto non devono far sobbalzare la telecamera
      if (camera && (b.car || (b.x1 - b.x0 < 0.6 && b.z1 - b.z0 < 0.6))) continue;
      let a = (b.x0 - ox) * ix, c = (b.x1 - ox) * ix;
      let t0 = Math.min(a, c), t1 = Math.max(a, c);
      a = (b.y0 - oy) * iy; c = (b.y1 - oy) * iy;
      t0 = Math.max(t0, Math.min(a, c)); t1 = Math.min(t1, Math.max(a, c));
      a = (b.z0 - oz) * iz; c = (b.z1 - oz) * iz;
      t0 = Math.max(t0, Math.min(a, c)); t1 = Math.min(t1, Math.max(a, c));
      if (t1 >= Math.max(t0, 0) && t0 < best) best = Math.max(t0, 0);
    }
    return best;
  }
  los(a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }) {
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, l = Math.hypot(dx, dy, dz) || 1;
    return this.ray(a.x, a.y, a.z, dx / l, dy / l, dz / l, l) >= l - 0.05;
  }
}

/** Campo di flusso (BFS) verso un bersaglio: una sola ricerca serve a tutti gli scagnozzi. */
export class Nav {
  static CELL = 2;
  n: number;
  half: number;
  blocked: Uint8Array;
  dist: Int32Array;
  private q: Int32Array;

  constructor(half: number) {
    this.half = half;
    this.n = Math.ceil((half * 2) / Nav.CELL);
    this.blocked = new Uint8Array(this.n * this.n);
    this.dist = new Int32Array(this.n * this.n).fill(-1);
    this.q = new Int32Array(this.n * this.n);
  }
  bake(col: Colliders, extra?: (x: number, z: number) => boolean, bx = this.half, bz = this.half) {
    const { n } = this;
    this.blocked.fill(0);
    const m = 0.55;
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const x = this.w(i), z = this.w(j);
        let b = Math.abs(x) > bx || Math.abs(z) > bz || !!extra?.(x, z);
        if (!b) for (const c of col.boxes) if (c.y0 < 1.2 && c.y1 > 0.55 && x > c.x0 - m && x < c.x1 + m && z > c.z0 - m && z < c.z1 + m) { b = true; break; }
        if (b) this.blocked[j * n + i] = 1;
      }
  }
  private w(i: number) {
    return (i + 0.5) * Nav.CELL - this.half;
  }
  private c(x: number) {
    return Math.max(0, Math.min(this.n - 1, Math.floor((x + this.half) / Nav.CELL)));
  }
  free(x: number, z: number) {
    return !this.blocked[this.c(z) * this.n + this.c(x)];
  }
  reachable(x: number, z: number) {
    return this.dist[this.c(z) * this.n + this.c(x)] >= 0;
  }
  flow(x: number, z: number) {
    const { n, q, dist, blocked } = this;
    dist.fill(-1);
    let h = 0, t = 0;
    const s = this.c(z) * n + this.c(x);
    dist[s] = 0;
    q[t++] = s;
    // se il bersaglio sta sopra un ostacolo si parte dalle celle libere vicine
    if (blocked[s]) {
      const ci = this.c(x), cj = this.c(z);
      for (let r = 1; r < 14 && t < 2; r++)
        for (let j = cj - r; j <= cj + r; j++)
          for (let i = ci - r; i <= ci + r; i++) {
            if (i < 0 || j < 0 || i >= n || j >= n) continue;
            const k = j * n + i;
            if (!blocked[k] && dist[k] < 0) { dist[k] = r; q[t++] = k; }
          }
    }
    while (h < t) {
      const k = q[h++], i = k % n, j = (k / n) | 0, d = dist[k] + 1;
      if (i > 0 && !blocked[k - 1] && dist[k - 1] < 0) { dist[k - 1] = d; q[t++] = k - 1; }
      if (i < n - 1 && !blocked[k + 1] && dist[k + 1] < 0) { dist[k + 1] = d; q[t++] = k + 1; }
      if (j > 0 && !blocked[k - n] && dist[k - n] < 0) { dist[k - n] = d; q[t++] = k - n; }
      if (j < n - 1 && !blocked[k + n] && dist[k + n] < 0) { dist[k + n] = d; q[t++] = k + n; }
    }
  }
  /** Direzione da seguire; [0,0] se non c'è percorso. */
  dir(x: number, z: number): [number, number] {
    const { n, dist, blocked } = this;
    const i = this.c(x), j = this.c(z);
    let best = dist[j * n + i], bi = i, bj = j;
    if (best < 0) best = 1e9;
    for (let dj = -1; dj <= 1; dj++)
      for (let di = -1; di <= 1; di++) {
        const a = i + di, b = j + dj;
        if ((!di && !dj) || a < 0 || b < 0 || a >= n || b >= n) continue;
        const d = dist[b * n + a];
        if (d < 0) continue;
        if (di && dj && (blocked[j * n + a] || blocked[b * n + i])) continue;
        const s = d + (di && dj ? 0 : 0.5);
        if (s < best) { best = s; bi = a; bj = b; }
      }
    if (bi === i && bj === j) return [0, 0];
    const dx = this.w(bi) - x, dz = this.w(bj) - z, l = Math.hypot(dx, dz) || 1;
    return [dx / l, dz / l];
  }
  /** Punto libero e raggiungibile vicino a (x,z). */
  near(x: number, z: number, r0: number, r1: number): [number, number] {
    for (let k = 0; k < 60; k++) {
      const a = Math.random() * 6.283, r = r0 + Math.random() * (r1 - r0);
      const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
      if (Math.abs(px) < this.half - 3 && Math.abs(pz) < this.half - 3 && this.free(px, pz) && this.reachable(px, pz)) return [px, pz];
    }
    return [x, z];
  }
}
