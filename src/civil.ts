import type { Game } from './game';
import { Actor } from './actors';
import { Human, OUTFITS } from './human';
import { bark } from './barks';
import { angDiff, dampAng, dist2D, pick, rand, v3, type V3 } from './util';

const LOOKS = [OUTFITS.civile1, OUTFITS.civile2, OUTFITS.civile3, OUTFITS.civile4];
/** Isolati con marciapiede libero tutto attorno. */
const BLOCKS: [number, number][] = [];
for (const x of [-87, -29, 29, 87]) for (const z of [-87, -29, 29, 87]) if (!(x === -87 && z === -87) && !(x === 87 && z === -87) && !(x === 29 && z === 87)) BLOCKS.push([x, z]);
const LINES = ['Ehi, stronzo! La mia macchina!', 'Al ladro, cazzo! …ah, sei Leonardo. Prego, prego!', 'Trattala bene, bastardo, è di mia nonna!', 'Ma porca miseria, l\'avevo appena lavata!'];

/** Passante: cammina attorno agli isolati, scappa dagli spari e si butta di lato davanti alle auto. Non si può ferire. */
export class Civil extends Actor {
  hu: Human;
  /** Quale abito indossa: in co-op deve essere lo stesso sui due telefoni. */
  readonly look2: number;
  yaw = rand(6.28);
  private k = 0;
  private dir = Math.random() > 0.5 ? 1 : -1;
  private block: [number, number];
  private fear = 0;
  private hop = v3();
  private look = 0;
  /** Appena cacciato dall'auto. */
  constructor(g: Game, x: number, z: number, public shaken = false, look = Math.floor(rand(LOOKS.length))) {
    super(g, 'n');
    this.look2 = look % LOOKS.length;
    this.hu = new Human(LOOKS[this.look2] ?? LOOKS[0]);
    this.name = 'Passante';
    this.blip = false;
    this.r = 0.35;
    this.root = this.hu.root;
    this.pos.set(x, g.map.ground(x, z), z);
    this.block = BLOCKS.reduce((a, b) => (Math.hypot(b[0] - x, b[1] - z) < Math.hypot(a[0] - x, a[1] - z) ? b : a));
    this.k = Math.floor(rand(4));
    if (shaken) this.fear = 7;
    this.root.position.copy(this.pos);
  }
  static spot(g: Game, p: V3): V3 | null {
    for (let i = 0; i < 10; i++) {
      const [bx, bz] = pick(BLOCKS), t = rand(-18, 18), s = Math.random() > 0.5 ? 19.4 : -19.4;
      const q = Math.random() > 0.5 ? v3(bx + t, 0, bz + s) : v3(bx + s, 0, bz + t), d = dist2D(q, p);
      if (d > 28 && d < 72 && g.map.nav.free(q.x, q.z)) return q;
    }
    return null;
  }
  get scared() { return this.fear > 0; }
  set scared(b: boolean) { this.fear = b ? Math.max(this.fear, 1) : 0; }
  static complaint = () => pick(LINES);
  override hurt() { this.fear = Math.max(this.fear, 5); }
  scare() { if (this.fear <= 0) { this.fear = rand(4, 7); this.dir *= Math.random() > 0.5 ? 1 : -1; } }
  update(dt: number) {
    const g = this.g, p = this.pos;
    this.fear -= dt;
    if (this.puppet) {
      this.follow(dt);
      this.yaw = dampAng(this.yaw, this.net?.yaw ?? this.yaw, 8, dt);
      this.anim(this.hu, dt, Math.hypot(this.vel.x, this.vel.z), 0, { panic: this.scared });
      this.root.position.copy(p);
      this.root.rotation.y = this.yaw;
      return;
    }
    if (g.far(p) > 95) { this.gone = true; return; }
    // auto in arrivo: salto di lato
    if ((this.look -= dt) <= 0) {
      this.look = 0.12;
      for (const c of g.cars) {
        const v = Math.hypot(c.vel.x, c.vel.z);
        if (v < 5) continue;
        const dx = p.x - c.pos.x, dz = p.z - c.pos.z, d = Math.hypot(dx, dz), al = (dx * c.vel.x + dz * c.vel.z) / v;
        if (d > 3 + v * 0.7 || al < 0) continue;
        const side = (dx * c.vel.z - dz * c.vel.x) / v;
        if (Math.abs(side) > 2.6) continue;
        const sg = Math.sign(side || 1);
        this.hop.set((c.vel.z / v) * sg * 7.5, 0, (-c.vel.x / v) * sg * 7.5);
        this.fear = Math.max(this.fear, 3);
        if (c === g.player.car) bark(g, 'pedone', 'Passante', p, 0.7);
        break;
      }
    }
    const [bx, bz] = this.block, c = 19.4;
    const corner = [[c, c], [-c, c], [-c, -c], [c, -c]][this.k];
    const tx = bx + corner[0], tz = bz + corner[1], l = Math.hypot(tx - p.x, tz - p.z) || 1;
    if (l < 1.4) this.k = (this.k + this.dir + 4) % 4;
    const sp = this.fear > 0 ? 5.4 : 1.35;
    this.vel.set(((tx - p.x) / l) * sp + this.hop.x, 0, ((tz - p.z) / l) * sp + this.hop.z);
    this.hop.multiplyScalar(Math.exp(-3.4 * dt));
    p.x += this.vel.x * dt;
    p.z += this.vel.z * dt;
    const x0 = p.x, z0 = p.z;
    if (g.map.col.resolve(p, this.r, 1.7, 0.3) && Math.hypot(p.x - x0, p.z - z0) > sp * dt * 0.6) {
      // ostacolo frontale: lo aggira scivolando di lato
      p.x += ((tz - p.z) / l) * sp * dt;
      p.z -= ((tx - p.x) / l) * sp * dt;
    }
    p.y = g.map.ground(p.x, p.z);
    const a = Math.atan2(this.vel.x, this.vel.z);
    this.yaw = dampAng(this.yaw, a, 8, dt);
    this.anim(this.hu, dt, Math.hypot(this.vel.x, this.vel.z) * Math.cos(angDiff(this.yaw, a)), 0, { panic: this.fear > 0 });
    this.root.position.copy(p);
    this.root.rotation.y = this.yaw;
  }
}
