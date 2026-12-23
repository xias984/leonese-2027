import { geoNaturalEarth1, geoPath, geoCentroid, geoGraticule10 } from 'd3-geo';
import type { Feature, Geometry, Polygon, MultiPolygon } from 'geojson';
import type { Topology, GeometryCollection } from 'topojson-specification';
import { COUNTRIES, CONTINENTS, type Continent, type Country } from './countries';
import { save } from './weapons';

const BW = 1000, BH = 520;
interface Shape { path: Path2D; c: Country | null; dot: [number, number] | null }
const HUE: Record<Continent, string> = {
  Europa: '#4f6377', Africa: '#7a6242', Asia: '#6d4a4c', 'Nord America': '#4c6656', 'Sud America': '#6b6a3c', Oceania: '#50617f',
};

/** Planisfero navigabile. Al posto della Corsica c'è Leonese. */
export class WorldMap {
  private x: CanvasRenderingContext2D;
  private shapes: Shape[] = [];
  private leonese: Path2D | null = null;
  private leonesePt: [number, number] = [0, 0];
  private grat = new Path2D();
  private sphere = new Path2D();
  private z = 1;
  private ox = 0;
  private oy = 0;
  private hover: Country | null = null;
  private drag: { x: number; y: number; moved: boolean } | null = null;
  private centers = new Map<string, [number, number]>();
  private ro: ResizeObserver;
  selected: Country | null = null;
  ready: Promise<void>;

  constructor(private cv: HTMLCanvasElement, private onPick: (c: Country | null) => void) {
    this.x = cv.getContext('2d')!;
    this.ready = this.build();
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      const [mx, my] = this.at(e), k = Math.exp(-e.deltaY * 0.0014), z = Math.max(this.minZ(), Math.min(70, this.z * k));
      this.ox = mx - ((mx - this.ox) * z) / this.z;
      this.oy = my - ((my - this.oy) * z) / this.z;
      this.z = z;
      this.draw();
    }, { passive: false });
    cv.addEventListener('pointerdown', (e) => { this.drag = { x: e.clientX, y: e.clientY, moved: false }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', (e) => {
      if (this.drag) {
        const dx = e.clientX - this.drag.x, dy = e.clientY - this.drag.y;
        if (!this.drag.moved && Math.hypot(dx, dy) < 4) return;
        this.drag = { x: e.clientX, y: e.clientY, moved: true };
        const d = this.dpr;
        this.ox += dx * d;
        this.oy += dy * d;
      } else {
        const h = this.pick(e);
        if (h === this.hover) return;
        this.hover = h;
        cv.style.cursor = h ? 'pointer' : 'grab';
      }
      this.draw();
    });
    cv.addEventListener('pointerup', (e) => {
      if (this.drag && !this.drag.moved) this.select(this.pick(e), false);
      this.drag = null;
    });
    this.ro = new ResizeObserver(() => { this.size(); this.draw(); });
    this.ro.observe(cv);
  }
  destroy() {
    this.ro.disconnect();
  }
  private get dpr() {
    return Math.min(2, devicePixelRatio || 1);
  }
  private at(e: MouseEvent): [number, number] {
    const r = this.cv.getBoundingClientRect();
    return [(e.clientX - r.left) * this.dpr, (e.clientY - r.top) * this.dpr];
  }
  private minZ() {
    return Math.min(this.cv.width / BW, this.cv.height / BH) * 0.95;
  }
  private size() {
    const r = this.cv.getBoundingClientRect(), w = Math.round(r.width * this.dpr), h = Math.round(r.height * this.dpr);
    if (!w || !h || (this.cv.width === w && this.cv.height === h)) return;
    const first = this.cv.width === 300;
    this.cv.width = w;
    this.cv.height = h;
    if (first) this.home();
  }
  home() {
    this.z = this.minZ();
    this.ox = (this.cv.width - BW * this.z) / 2;
    this.oy = (this.cv.height - BH * this.z) / 2;
    this.draw();
  }
  focus(p: [number, number], z: number) {
    this.z = z * this.dpr;
    this.ox = this.cv.width / 2 - p[0] * this.z;
    this.oy = this.cv.height / 2 - p[1] * this.z;
    this.draw();
  }
  focusLeonese() {
    this.focus(this.leonesePt, 9);
  }
  private async build() {
    const [{ feature }, topo] = await Promise.all([import('topojson-client'), import('world-atlas/countries-50m.json')]);
    const t = topo.default as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
    const fs = feature(t, t.objects.countries).features as Feature<Geometry, { name: string }>[];
    const proj = geoNaturalEarth1().fitExtent([[6, 6], [BW - 6, BH - 6]], { type: 'Sphere' });
    const gp = geoPath(proj);
    const P = (g: Parameters<typeof gp>[0]) => new Path2D(gp(g) ?? '');
    this.sphere = P({ type: 'Sphere' });
    this.grat = P(geoGraticule10());
    const byId = new Map(COUNTRIES.map((c) => [c.id, c]));
    for (const f of fs) {
      if (f.id === '010') continue;
      const c = byId.get(String(f.id)) ?? null;
      let g = f.geometry as Polygon | MultiPolygon;
      if (f.id === '250' && g.type === 'MultiPolygon') {
        // la Corsica viene staccata dalla Francia e diventa Leonese
        const isl = g.coordinates.findIndex((q) => { const [a, b] = geoCentroid({ type: 'Polygon', coordinates: q }); return Math.abs(a - 9.1) < 0.6 && Math.abs(b - 42.2) < 0.6; });
        if (isl >= 0) {
          const poly: Polygon = { type: 'Polygon', coordinates: g.coordinates[isl] };
          this.leonese = P(poly);
          this.leonesePt = gp.centroid(poly) as [number, number];
          g = { type: 'MultiPolygon', coordinates: g.coordinates.filter((_, i) => i !== isl) };
        }
      }
      let dot: [number, number] | null = null;
      if (c && !this.centers.has(c.id)) {
        // il centro è quello del territorio principale
        const parts: Polygon[] = g.type === 'Polygon' ? [g] : g.coordinates.map((q) => ({ type: 'Polygon', coordinates: q }));
        const big = parts.reduce((a, b) => (gp.area(a) > gp.area(b) ? a : b));
        const p = gp.centroid(big) as [number, number];
        this.centers.set(c.id, p);
        if (gp.area(big) < 2.2) dot = p;
      }
      this.shapes.push({ path: P(g), c, dot });
    }
    for (const c of COUNTRIES)
      if (!this.centers.has(c.id) && c.ll) {
        const p = proj([c.ll[1], c.ll[0]])!;
        this.centers.set(c.id, p);
        this.shapes.push({ path: new Path2D(), c, dot: p });
      }
    this.size();
    this.home();
  }
  select(c: Country | null, move = true) {
    this.selected = c;
    if (c && move) {
      const p = this.centers.get(c.id);
      if (p) this.focus(p, Math.max(this.z / this.dpr, 4));
    }
    this.draw();
    this.onPick(c);
  }
  private pick(e: MouseEvent): Country | null {
    const [mx, my] = this.at(e), d = this.dpr;
    for (const s of this.shapes)
      if (s.dot && Math.hypot(s.dot[0] * this.z + this.ox - mx, s.dot[1] * this.z + this.oy - my) < 7 * d) return s.c;
    const X = (mx - this.ox) / this.z, Y = (my - this.oy) / this.z;
    this.x.setTransform(1, 0, 0, 1, 0, 0);
    for (const s of this.shapes) if (s.c && this.x.isPointInPath(s.path, X, Y)) return s.c;
    return null;
  }
  draw() {
    const { x, cv, z, ox, oy } = this, d = this.dpr;
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.fillStyle = '#0c0d0e';
    x.fillRect(0, 0, cv.width, cv.height);
    x.setTransform(z, 0, 0, z, ox, oy);
    x.fillStyle = '#141b20';
    x.fill(this.sphere);
    x.strokeStyle = 'rgba(160,180,190,.09)';
    x.lineWidth = d / z;
    x.stroke(this.grat);
    const mine = new Set(save.d.conquered);
    for (const s of this.shapes) {
      const own = s.c && mine.has(s.c.id);
      x.fillStyle = !s.c ? '#2a2d2f' : own ? '#f0a63a' : HUE[s.c.continent];
      if (s.c && s.c === this.hover && !own) x.fillStyle = '#93a3ad';
      x.fill(s.path);
      x.strokeStyle = own ? '#5e3c0c' : '#101416';
      x.lineWidth = (0.7 * d) / z;
      x.stroke(s.path);
    }
    if (this.selected)
      for (const s of this.shapes)
        if (s.c === this.selected) { x.strokeStyle = '#fff'; x.lineWidth = (2 * d) / z; x.stroke(s.path); }
    if (this.leonese) {
      x.fillStyle = '#e0402c';
      x.fill(this.leonese);
      x.strokeStyle = '#ffd9a0';
      x.lineWidth = (1.4 * d) / z;
      x.stroke(this.leonese);
    }
    x.setTransform(1, 0, 0, 1, 0, 0);
    for (const s of this.shapes) {
      if (!s.dot || !s.c) continue;
      const own = mine.has(s.c.id), sel = s.c === this.selected || s.c === this.hover;
      x.beginPath();
      x.arc(s.dot[0] * z + ox, s.dot[1] * z + oy, (sel ? 5.5 : 3.6) * d, 0, 7);
      x.fillStyle = own ? '#f0a63a' : sel ? '#fff' : HUE[s.c.continent];
      x.fill();
      x.strokeStyle = sel ? '#fff' : '#0a0c0d';
      x.lineWidth = 1.2 * d;
      x.stroke();
    }
    const label = (t: string, p: [number, number], big = false) => {
      x.font = `700 ${(big ? 15 : 12) * d}px "Bahnschrift","Arial Narrow",sans-serif`;
      const w = x.measureText(t).width, px = p[0] * z + ox, py = p[1] * z + oy - 14 * d;
      x.fillStyle = big ? '#e0402c' : 'rgba(8,9,10,.88)';
      x.fillRect(px - w / 2 - 7 * d, py - 17 * d, w + 14 * d, 22 * d);
      x.fillStyle = '#fff';
      x.textAlign = 'center';
      x.fillText(t, px, py);
    };
    if (this.leonese) label('LEONESE', this.leonesePt, true);
    for (const c of new Set([this.selected, this.hover])) if (c && this.centers.has(c.id)) label(c.name, this.centers.get(c.id)!);
  }
}

export const progress = (c?: Continent) => {
  const l = c ? COUNTRIES.filter((k) => k.continent === c) : COUNTRIES;
  return { done: l.filter((k) => save.d.conquered.includes(k.id)).length, tot: l.length };
};
export { CONTINENTS };
