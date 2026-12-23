import * as THREE from 'three';
import type { Game } from './game';
import type { GameMap } from './maps';
import type { Use } from './player';
import type { ShopId } from './sites';
import { SHOP_SITES } from './sites';
import { Human, OUTFITS, type Outfit } from './human';
import { carWhole, CARS, type CarKind } from './carmodels';
import { gunModel } from './models';
import { LOOKS } from './looks';
import { Colliders, Nav } from './physics';
import { textTexture } from './textures';
import { disposeTree, Sculpt, v3, type V3 } from './util';
import { save } from './weapons';

/** Articolo in vendita. `state` restituisce il motivo per cui non si può comprare, se c'è. */
export interface Item { id: string; name: string; desc: string; cost: number; state?(g: Game): string; use?: [label: string, act: string]; buy(g: Game): string }
export interface Shop { id: ShopId; name: string; keeper: string; fit: Outfit; hello: string; bye: string; items: Item[]; extra?: [label: string, act: string] }

const extra = (id: string, name: string, desc: string, cost: number, ok: string): Item => ({ id, name, desc, cost, state: () => (save.has(id) ? 'Già tuo' : ''), buy: () => { save.d.extra.push(id); save.write(); return ok; } });
const heal = (id: string, name: string, desc: string, cost: number, hp: number): Item => ({
  id, name, desc: `${desc} +${hp} salute.`, cost, state: (g) => (g.player.hp >= g.player.maxHp ? 'Sei in piena salute' : ''),
  buy: (g) => { g.player.hp = Math.min(g.player.maxHp, g.player.hp + hp); return 'Buono! Ti senti già meglio.'; },
});
/** Cibo e kit che si portano nello zaino e si usano dal telefono. */
export const BAG: Record<string, { name: string; hp: number; armor?: number; cost: number; desc: string }> = {
  panino: { name: 'Panino leonese', hp: 50, cost: 60, desc: 'Lonza, formaggio e segreti di famiglia. Una bomba, cazzo.' },
  arancina: { name: 'Arancina XL', hp: 90, cost: 110, desc: 'Sull\'articolo ci si prende a pugni, sul sapore no.' },
  gelato: { name: 'Gelato al limone', hp: 35, cost: 40, desc: 'Il gelato è una faccenda seria, cazzo.' },
  kit: { name: 'Kit medico', hp: 200, cost: 280, desc: 'Per quando il panino non basta e stai messo di merda.' },
  piastra: { name: 'Giubbotto di scorta', hp: 0, armor: 100, cost: 350, desc: 'Corazza piena, pronta nello zaino.' },
};
const bag = (id: string): Item => ({
  id, name: BAG[id].name, desc: `${BAG[id].desc} ${BAG[id].hp ? `+${BAG[id].hp} salute` : 'Corazza al massimo'}, si usa dal telefono.`, cost: BAG[id].cost,
  state: () => ((save.d.bag[id] ?? 0) >= 9 ? 'Zaino pieno' : ''),
  buy: () => { save.d.bag[id] = (save.d.bag[id] ?? 0) + 1; save.write(); return `Nello zaino: ${save.d.bag[id]}`; },
});
const car = (k: CarKind, cost: number, desc: string): Item => ({
  id: k, name: CARS[k].name, desc, cost, state: () => (save.d.garage.includes(k) ? 'Nel tuo garage' : ''),
  buy: () => { save.d.garage.push(k); save.write(); return 'È tua! Fattela portare dal telefono, app Garage.'; },
});

export const SHOPS: Record<ShopId, Shop> = {
  armeria: {
    id: 'armeria', name: 'Arsenale 27', keeper: 'Brando', hello: 'Boss, cazzo, che piacere! Roba nuova, tutta stampata stamattina.', bye: 'E vedi di tornare intero, coglione.',
    fit: { ...OUTFITS.rocco, id: 'brando', top: 0x33363d, trim: 0xb33a22, head: 'rasato', puffer: false },
    items: [
      { id: 'corazza', name: 'Giubbotto rinforzato', desc: 'Corazza al massimo, subito addosso.', cost: 250, state: (g) => (g.player.armor >= 100 ? 'Corazza già al massimo' : ''), buy: (g) => { g.player.armor = 100; return 'Ti sta a pennello.'; } },
      bag('piastra'), bag('kit'),
    ],
    extra: ['Armi e potenziamenti', 'armeria'],
  },
  vestiti: {
    id: 'vestiti', name: 'Drop/27', keeper: 'Zoe', hello: 'Ciao Leo! È arrivato il drop di mezzanotte. Con quella roba addosso sembri un funerale, cazzo.', bye: 'Posta una foto e taggami, stronzone!',
    fit: { ...OUTFITS.mara, id: 'zoe', top: 0x7a3bd0, trim: 0xf4f0ff, pants: 0x1c1d22, hair: 0xd96ab0, band: undefined, led: 0xd8b4ff },
    items: LOOKS.map((l) => ({
      id: l.id, name: l.name, desc: l.desc, cost: Math.max(0, l.cost), use: ['Indossa', 'indossa'] as [string, string],
      state: () => (save.d.look === l.id ? 'Lo indossi' : save.d.looks.includes(l.id) ? 'use' : l.cost < 0 ? 'Trova i 20 leoni' : ''),
      buy: (g) => { save.d.looks.push(l.id); save.d.look = l.id; save.write(); g.player.dress(); return 'Ti sta benissimo!'; },
    })),
  },
  motori: {
    id: 'motori', name: 'Volt Motors', keeper: 'Ettore', hello: 'Zero emissioni, mille cavalli del cazzo. Con quale scappiamo oggi?', bye: 'Occhio ai pali, che poi me la riporti a pezzi!',
    fit: { ...OUTFITS.contabile, id: 'ettore', top: 0x1d3a4a, trim: 0x58e0ff, tie: 0x58e0ff },
    items: [
      car('berlina', 3500, 'Silenziosa, comoda, insospettabile.'), car('suv', 6000, 'Passa dove gli altri si fermano.'), car('sportiva', 9000, 'Da zero a cento prima che finisca la frase.'), car('blindata', 14000, 'Vetri spessi così. Per giorni complicati.'),
      extra('turbo', 'Centralina sbloccata', 'Ogni auto che guidi è più veloce e più scattante.', 4500, 'Centralina pronta: vale per ogni auto che guidi.'),
      extra('scocca', 'Scocca in grafene', 'Ogni auto che guidi resiste il 50% in più.', 4000, 'Più dura della testa di Nico.'),
      extra('neon', 'Neon sottoscocca', 'Luce ambra sotto ogni auto che guidi. Serve? No. È bello? Sì.', 1500, 'Adesso ti vedono dalla luna.'),
    ],
  },
  cibo: {
    id: 'cibo', name: 'Fresco 24H', keeper: 'Signora Pina', hello: 'Leonardo, porca miseria, sei uno stecco! Prendi qualcosa.', bye: 'E mangia, cazzo, mangia!',
    fit: { ...OUTFITS.civile2, id: 'pina', hair: 0xb9b5ac, top: 0x3f7a35, trim: 0xe6e2d8 },
    items: [heal('subito', 'Focaccia calda', 'Da mangiare subito, al banco.', 25, 80), bag('panino'), bag('arancina'), bag('gelato')],
  },
  bar: {
    id: 'bar', name: 'Neon Bar', keeper: 'Dalia', hello: 'Il solito, brutto ceffo? Qui le notizie costano meno delle birre.', bye: 'Ci vediamo stasera. E non spaccarmi la vetrina.',
    fit: { ...OUTFITS.mara, id: 'dalia', top: 0x1a1a20, trim: 0xff7ad0, pants: 0x1a1a20, hair: 0x15121a, band: undefined, tie: 0xff4fb8 },
    items: [
      { id: 'zip', name: 'Chinotto turbo', desc: 'Corri più veloce per tre minuti.', cost: 50, state: (g) => (g.player.zip > 150 ? 'Hai già le ali ai piedi' : ''), buy: (g) => { g.player.zip = 180; return 'Zucchero e coraggio: per tre minuti voli.'; } },
      heal('succo', 'Spremuta di agrumi', 'Arance di Leonese, spremute davanti a te.', 30, 60),
      {
        id: 'soffiata', name: 'Una soffiata', desc: 'Dalia ti segna sulla mappa il segreto o il leone più vicino.', cost: 120,
        state: (g) => (g.explore?.left().some((f) => f.kind !== 'vista') ? '' : 'Hai già scoperto tutto'),
        buy: (g) => { const o = g.outside, l = g.explore!.left().filter((f) => f.kind !== 'vista').sort((a, b) => a.pos.distanceTo(o) - b.pos.distanceTo(o))[0]; g.waypoint = l.pos; return l.pos.y > 3 ? 'Segnato. Guarda in alto: è su un tetto.' : 'Segnato sulla mappa. Io non ti ho detto niente.'; },
      },
    ],
  },
  tech: {
    id: 'tech', name: 'ByteLab', keeper: 'Kenji', hello: 'Prima regola: l\'antivirus si aggiorna, cazzo. Seconda: niente sconti, nemmeno se piangi.', bye: 'Riavvia ogni tanto. Anche quel cervello.',
    fit: { ...OUTFITS.nico, id: 'kenji', hair: 0x0f0e10, top: 0x24304f, trim: 0x8fb4ff, head: 'cuffie', headColor: 0x8fb4ff, shades: 0x8fb4ff },
    items: [
      extra('scanner', 'Scanner urbano', 'Mostra sulla mappa e sul radar tutti i leoni d\'oro.', 2500, 'Scanner attivo: apri la mappa e buona caccia.'),
      extra('watch', 'Bio-watch', 'La salute si ricarica più in fretta.', 2200, 'Battito regolare. Ansia: zero.'),
      extra('drone', 'Drone fattorino', 'Chiama Mara dal telefono: ti fa arrivare medikit e corazza ovunque.', 3000, 'Drone registrato. Lo trovi nei contatti, sotto Mara.'),
    ],
  },
};

const W = 13, D = 10, H = 3.7;
/** Interno di un negozio: una stanza vera, separata dalla città, da percorrere a piedi. */
export class Interior {
  map: GameMap;
  private keeper: Human;
  private folk: Human[] = [];
  private car: THREE.Group | null = null;
  constructor(public shop: Shop) {
    const s = new Sculpt(), col = new Colliders(), g = new THREE.Group(), id = shop.id, site = SHOP_SITES.find((q) => q.id === id)!;
    const lit = new THREE.Color(site.fg).getHex();
    const pal = { armeria: [0x3b3a3c, 0x2a2b2e, 0x4a3b30], vestiti: [0xcfc8d8, 0x8f86a0, 0xb8a58c], motori: [0xb9c2c8, 0x5a646b, 0x767d82], cibo: [0xe2dcc6, 0x8f9a7a, 0xb99a6a], bar: [0x2c2030, 0x1e1822, 0x5c3a2a], tech: [0x2b3346, 0x1d2434, 0x3a4256] }[id];
    const solid = (x: number, z: number, w: number, d: number, h: number, y = 0) => col.add(x, z, w, d, y, h);
    // guscio: pavimento a doghe, pareti, soffitto con travi luminose
    s.box('matte', 0x111214, W + 0.4, 0.1, D + 0.4, 0, -0.06, 0);
    for (let i = 0; i < 13; i++) s.box('gloss', i % 2 ? pal[2] : new THREE.Color(pal[2]).multiplyScalar(0.9).getHex(), W / 13 - 0.015, 0.02, D, -W / 2 + (i + 0.5) * (W / 13), 0, 0);
    for (const [x, z, w, d] of [[0, -D / 2, W, 0.3], [0, D / 2, W, 0.3], [-W / 2, 0, 0.3, D], [W / 2, 0, 0.3, D]]) {
      s.box('matte', pal[0], w, H, d, x, H / 2, z);
      s.box('matte', pal[1], w + 0.05, 0.5, d + 0.05, x, 0.25, z);
      s.box('glow', lit, w > 1 ? w - 0.6 : 0.34, 0.03, d > 1 ? d - 0.6 : 0.34, x, 3.05, z, undefined, 0.9);
      solid(x, z, w + 0.1, d + 0.1, H + 1);
    }
    s.box('matte', pal[1], W, 0.15, D, 0, H, 0);
    solid(0, 0, W, D, H + 1, H - 0.1);
    for (const x of [-4, 0, 4]) { s.box('metal', 0x24262a, 0.34, 0.1, D - 1.4, x, H - 0.13, 0); s.box('glow', 0xfff1dc, 0.2, 0.03, D - 1.6, x, H - 0.19, 0, undefined, 1.5); }
    // porta d'ingresso a vetri
    s.box('metal', 0x24262a, 2.5, 2.8, 0.2, 0, 1.4, D / 2 - 0.12);
    s.box('glow', 0xcfe4f2, 2.1, 2.4, 0.04, 0, 1.3, D / 2 - 0.23, undefined, 0.5);
    s.box('metal', 0x24262a, 0.07, 2.4, 0.08, 0, 1.3, D / 2 - 0.25);
    s.box('cloth', 0x24262a, 2.4, 0.02, 1.3, 0, 0.02, D / 2 - 0.95);
    // banco e cassa
    const cx = id === 'motori' ? 4 : 0, cw = id === 'motori' ? 3 : id === 'bar' ? 7 : 4.4;
    s.rbox('matte', pal[1], cw, 1.02, 0.8, cx, 0.51, -2.7, 0.05);
    s.box('gloss', id === 'bar' ? 0x5c3620 : 0xd8d4ca, cw + 0.2, 0.07, 1, cx, 1.05, -2.7);
    s.box('glow', lit, cw - 0.2, 0.04, 0.04, cx, 0.9, -2.28, undefined, 1.8);
    s.box('gloss', 0x101216, 0.4, 0.28, 0.05, cx + cw / 2 - 0.6, 1.26, -2.75, [-0.3, 0, 0]);
    s.box('glow', 0x8fd8ff, 0.34, 0.22, 0.02, cx + cw / 2 - 0.6, 1.265, -2.78, [-0.3, Math.PI, 0], 0.8);
    solid(cx, -2.7, cw + 0.2, 1, 1.1);
    const shelf = (x: number, z: number, w: number, rot: boolean, fill: (px: number, y: number, pz: number, i: number) => void, rows = 3) => {
      const a = rot ? 0.5 : w, b = rot ? w : 0.5;
      s.box('matte', pal[1], a, 0.12, b, x, 0.1, z);
      for (let r = 1; r <= rows; r++) {
        s.box('matte', pal[1], a, 0.05, b, x, r * 0.62, z);
        s.box('glow', 0xfff0d8, rot ? 0.03 : a - 0.1, 0.02, rot ? b - 0.1 : 0.03, x, r * 0.62 - 0.04, z, undefined, 0.8);
        const n = Math.floor(w / 0.36);
        for (let i = 0; i < n; i++) { const t = (i + 0.5) * 0.36 - (n * 0.36) / 2; fill(x + (rot ? 0 : t), r * 0.62 + 0.03, z + (rot ? t : 0), i + r * 7); }
      }
      solid(x, z, a, b, rows * 0.62 + 0.5);
    };
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.8), new THREE.MeshBasicMaterial({ map: textTexture([site.sign], site.fg, site.bg, 512, 98) }));
    sign.position.set(cx, 2.55, -D / 2 + 0.2);
    g.add(sign);
    const back = -D / 2 + 0.42, bright = [0xd8402c, 0xf0a63a, 0x3f8f4a, 0x2f6fb0, 0xe8e2d2, 0x8a4fb0];
    if (id === 'armeria') {
      for (const x of [-4.6, 4.6]) {
        s.box('matte', 0x8d9299, 2.8, 1.9, 0.08, x, 1.6, back - 0.2); s.box('glow', 0xfff0d8, 2.8, 0.04, 0.12, x, 2.58, back - 0.14, undefined, 1.6);
        for (let i = 0; i < 5; i++) s.box('metal', 0x3c3f45, 2.6, 0.02, 0.1, x, 0.85 + i * 0.38, back - 0.15);
      }
      (['fucile', 'pompa', 'plasma', 'multirazzo', 'onda', 'pistola'] as const).forEach((w, i) => { const m = gunModel(w); m.position.set((i < 3 ? -4.6 : 4.6) - 0.35, 1.05 + (i % 3) * 0.5, back - 0.05); m.rotation.y = Math.PI / 2; m.scale.setScalar(1.5); g.add(m); });
      for (const x of [-3.6, 3.6]) {
        s.rbox('matte', 0x202226, 1.8, 0.85, 1, x, 0.43, 0.8, 0.05); s.box('glass', 0x27323a, 1.7, 0.22, 0.9, x, 0.96, 0.8); s.box('glow', lit, 1.6, 0.03, 0.8, x, 0.87, 0.8, undefined, 0.6); solid(x, 0.8, 1.8, 1, 1.1);
      }
      for (const z of [-1.5, 0.6, 2.6]) { s.cap('cloth', 0x34373d, 0.2, 0.42, W / 2 - 0.5, 1.35, z); s.box('glow', 0xff6a55, 0.03, 0.05, 0.3, W / 2 - 0.71, 1.4, z, undefined, 1.4); s.cyl('metal', 0x15161a, 0.03, 0.2, 1, W / 2 - 0.5, 0.5, z); solid(W / 2 - 0.5, z, 0.5, 0.5, 1.8); }
      // poligono: sagoma sul fondo
      s.box('cloth', 0xd8d0b8, 0.02, 1.2, 0.7, -W / 2 + 0.2, 1.6, 1.4); s.cyl('cloth', 0xb33a22, 0.24, 0.24, 0.03, -W / 2 + 0.22, 1.7, 1.4, [0, 0, Math.PI / 2], 20); s.cyl('cloth', 0xe8e2d2, 0.12, 0.12, 0.04, -W / 2 + 0.22, 1.7, 1.4, [0, 0, Math.PI / 2], 20);
    } else if (id === 'vestiti') {
      for (const [x, z] of [[-4.4, 1.2], [4.4, 1.2], [-4.4, -1.6]]) {
        s.box('metal', 0x24262a, 2.2, 0.04, 0.04, x, 1.6, z);
        for (const q of [-1.1, 1.1]) s.box('metal', 0x24262a, 0.05, 1.6, 0.5, x + q, 0.8, z);
        for (let i = 0; i < 11; i++) s.rbox('cloth', [0x5a2f8c, 0x1d1f26, 0xd6cdbb, 0x2f5a6b, 0xb98a3c, 0x8f2a22][i % 6], 0.09, 0.78, 0.44, x - 0.95 + i * 0.19, 1.16, z, 0.04);
        solid(x, z, 2.3, 0.6, 1.7);
      }
      // manichini con i capi in vendita
      [LOOKS[1], LOOKS[3], LOOKS[2]].forEach((l, i) => { const h = new Human(l.fit); h.update(0.4, 0, 0); h.root.position.set(-1.9 + i * 1.9, 0.3, 1.9); h.root.rotation.y = 0.4 - i * 0.4; g.add(h.root); s.cyl('gloss', 0xf4f0ff, 0.6, 0.66, 0.3, -1.9 + i * 1.9, 0.15, 1.9, undefined, 24); s.cyl('glow', lit, 0.62, 0.62, 0.02, -1.9 + i * 1.9, 0.31, 1.9, undefined, 24, 0.8); solid(-1.9 + i * 1.9, 1.9, 1, 1, 2); });
      s.box('metal', 0xb9b2c4, 0.06, 2.1, 1.2, W / 2 - 0.22, 1.25, -1.4); s.box('glass', 0x9fb4c8, 0.03, 1.95, 1.05, W / 2 - 0.27, 1.25, -1.4);
    } else if (id === 'motori') {
      this.car = carWhole('sportiva', 0xb3341f);
      this.car.position.set(-2.4, 0.2, -0.4);
      g.add(this.car);
      s.cyl('gloss', 0x2a2f34, 3, 3.1, 0.18, -2.4, 0.09, -0.4, undefined, 40); s.cyl('glow', lit, 3.04, 3.04, 0.02, -2.4, 0.17, -0.4, undefined, 40, 1.3);
      solid(-2.4, -0.4, 4.6, 4.6, 1.3);
      for (const z of [0.4, 2.6]) { s.add('matte', new THREE.TorusGeometry(0.3, 0.12, 8, 18), 0x121315, { p: [W / 2 - 0.5, 0.5, z], r: [0, Math.PI / 2, 0] }); s.cyl('metal', 0xa8adb2, 0.2, 0.2, 0.14, W / 2 - 0.5, 0.5, z, [0, 0, Math.PI / 2], 12); solid(W / 2 - 0.5, z, 0.5, 0.9, 1); }
      // colonnina di ricarica
      s.rbox('gloss', 0xe6eaec, 0.6, 1.8, 0.45, 3, 0.9, 2.9, 0.1); s.box('glow', lit, 0.36, 0.5, 0.02, 3, 1.35, 2.66, undefined, 1.1); solid(3, 2.9, 0.7, 0.6, 1.9);
    } else if (id === 'cibo') {
      const goods = (x: number, y: number, z: number, i: number) => { if (i % 3 === 0) s.cyl('gloss', bright[i % 6], 0.08, 0.08, 0.28, x, y + 0.14, z, undefined, 8); else if (i % 3 === 1) s.box('cloth', bright[(i * 5) % 6], 0.24, 0.32, 0.18, x, y + 0.16, z); else for (const q of [-0.07, 0.07]) s.sph('gloss', bright[(i + 2) % 6], 0.09, x + q, y + 0.09, z, undefined, 8); };
      for (const x of [-3.7, 3.7]) for (const z of [-0.6, 1.9]) shelf(x, z, 3, false, goods);
      shelf(-W / 2 + 0.45, -2.9, 2.6, true, goods);
      // frigo e bancone della focaccia
      s.box('gloss', 0xdfe4e6, 2.4, 2.2, 0.7, 4.8, 1.1, back + 0.05); s.box('glow', 0xbfe8ff, 2.1, 1.8, 0.04, 4.8, 1.2, back + 0.42, undefined, 0.4); for (let r = 0; r < 4; r++) for (let i = 0; i < 8; i++) s.cyl('gloss', bright[(i + r) % 6], 0.06, 0.06, 0.26, 3.95 + i * 0.24, 0.55 + r * 0.44, back + 0.46, undefined, 6); solid(4.8, back, 2.4, 0.9, 2.3);
      s.box('glass', 0x40505a, 2, 0.36, 0.5, -0.8, 1.28, -2.75); for (let i = 0; i < 4; i++) s.rbox('cloth', 0xc98a3c, 0.4, 0.07, 0.34, -1.5 + i * 0.46, 1.14, -2.75, 0.03);
    } else if (id === 'bar') {
      for (let r = 0; r < 3; r++) { s.box('gloss', 0x3a2418, 6.4, 0.05, 0.34, 0, 1.15 + r * 0.42, back - 0.1); s.box('glow', r % 2 ? 0x58d8ff : lit, 6.4, 0.02, 0.03, 0, 1.12 + r * 0.42, back + 0.08, undefined, 1.8); for (let i = 0; i < 18; i++) if (Math.abs(i - 8.5) > 5 || r === 0) s.cyl('glass', [0x3f8f4a, 0xb8641c, 0x2f6fb0, 0xc23a5a][(i * 3 + r) % 4], 0.045, 0.055, 0.28, -3 + i * 0.353, 1.32 + r * 0.42, back - 0.1, undefined, 8); }
      for (let i = 0; i < 5; i++) { const x = -2.8 + i * 1.4; s.cyl('cloth', 0xb03a7a, 0.2, 0.2, 0.09, x, 0.74, -1.75, undefined, 16); s.cyl('metal', 0x9aa0a6, 0.035, 0.035, 0.7, x, 0.36, -1.75); s.cyl('metal', 0x9aa0a6, 0.2, 0.22, 0.03, x, 0.02, -1.75, undefined, 16); if (i !== 2) solid(x, -1.75, 0.4, 0.4, 0.8); }
      for (const [x, z] of [[-4.6, 1.2], [4.6, 1.2], [-4.6, 3.2]]) { s.cyl('gloss', 0x1a1216, 0.55, 0.55, 0.05, x, 0.76, z, undefined, 24); s.cyl('metal', 0x9aa0a6, 0.04, 0.04, 0.74, x, 0.37, z); s.cyl('glow', lit, 0.06, 0.06, 0.1, x, 0.84, z, undefined, 10, 1.6); for (const q of [-0.95, 0.95]) { s.rbox('cloth', 0x57233f, 0.5, 0.42, 0.6, x + q, 0.24, z, 0.08); s.rbox('cloth', 0x57233f, 0.14, 0.8, 0.6, x + q * 1.22, 0.5, z, 0.06); } solid(x, z, 2.4, 1.1, 0.9); }
      // jukebox
      s.rbox('gloss', 0x32141f, 0.7, 1.6, 1, W / 2 - 0.55, 0.8, 3.2, 0.2); for (let i = 0; i < 4; i++) s.box('glow', [0xff7ad0, 0x58d8ff, 0xffc23c, 0x9dff7a][i], 0.04, 0.05, 0.8, W / 2 - 0.92, 0.6 + i * 0.26, 3.2, undefined, 1.8); solid(W / 2 - 0.55, 3.2, 0.8, 1, 1.7);
    } else {
      const gear = (x: number, y: number, z: number, i: number) => { if (i % 2) s.rbox('gloss', 0x14171d, 0.05, 0.24, 0.13, x, y + 0.13, z, 0.02, [0, 0, 0.25]); else s.rbox('gloss', [0xe6eaf2, 0x2a3140, 0x5a7fd0][i % 3], 0.24, 0.12, 0.2, x, y + 0.06, z, 0.03); if (i % 2) s.box('glow', 0x8fb4ff, 0.005, 0.2, 0.1, x + 0.025, y + 0.135, z, [0, 0, 0.25], 0.9); };
      shelf(-W / 2 + 0.45, 0.4, 4.2, true, gear); shelf(W / 2 - 0.45, 0.4, 4.2, true, gear);
      for (const x of [-2.6, 2.6]) { s.rbox('gloss', 0xdfe4ee, 2, 0.8, 1.1, x, 0.4, 1.1, 0.06); solid(x, 1.1, 2, 1.1, 0.95); for (let i = 0; i < 4; i++) { s.rbox('gloss', 0x101318, 0.16, 0.015, 0.32, x - 0.66 + i * 0.44, 0.83, 1.1, 0.01); s.box('glow', 0x9fc4ff, 0.14, 0.006, 0.29, x - 0.66 + i * 0.44, 0.84, 1.1, undefined, 0.7); } }
      // drone in volo e parete di schermi
      s.rbox('gloss', 0xe6eaf2, 0.4, 0.12, 0.4, 0, 2.3, 0.2, 0.05); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { s.cyl('metal', 0x2a3140, 0.02, 0.02, 0.3, a * 0.26, 2.32, 0.2 + b * 0.26, [Math.PI / 2, 0, (a * b * Math.PI) / 4], 6); s.cyl('glass', 0x8fb4ff, 0.2, 0.2, 0.01, a * 0.36, 2.38, 0.2 + b * 0.36, undefined, 18); } s.sph('glow', 0x8fb4ff, 0.05, 0, 2.24, 0.3, undefined, 8, 2);
      for (const x of [-4.4, 4.4]) for (let r = 0; r < 2; r++) { s.box('gloss', 0x0c0e12, 2.4, 1, 0.08, x, 1.2 + r * 1.1, back - 0.2); s.box('glow', r ? 0x35508f : 0x24668f, 2.25, 0.86, 0.02, x, 1.2 + r * 1.1, back - 0.15, undefined, 0.7); for (let i = 0; i < 6; i++) s.box('glow', 0xbfd4ff, 0.18, 0.1 + ((i * 5 + r * 3) % 6) * 0.09, 0.02, x - 0.9 + i * 0.36, 0.86 + r * 1.1 + ((i * 5 + r * 3) % 6) * 0.045, back - 0.13, undefined, 0.8); }
    }
    g.add(s.build());
    this.keeper = new Human(shop.fit);
    this.keeper.root.position.set(cx, 0, -3.6);
    g.add(this.keeper.root);
    // un paio di clienti danno vita al locale
    const seats: Partial<Record<ShopId, [number, number, number]>> = { cibo: [1.7, 0.6, -2.4], tech: [-4.4, 2.9, -1.9], bar: [2.2, 1.6, 2.6], motori: [1.6, 1.6, -1.9], vestiti: [3.6, -0.6, 0.5], armeria: [-1.8, 2.4, 2.5] };
    const at = seats[id]!, c = new Human([OUTFITS.civile1, OUTFITS.civile3, OUTFITS.civile2][id.length % 3]);
    c.root.position.set(at[0], 0, at[1]);
    c.root.rotation.y = at[2];
    solid(at[0], at[1], 0.6, 0.6, 1.8);
    this.folk.push(c);
    g.add(c.root);
    const mini = document.createElement('canvas');
    mini.width = mini.height = 2;
    this.counter = v3(cx, 0, -1.75);
    const none = new THREE.MeshBasicMaterial();
    this.map = {
      kind: 'interno', group: g, col, nav: new Nav(8), bx: W / 2 - 0.5, bz: D / 2 - 0.5, ground: () => 0, inWater: () => false, place: () => shop.name,
      lamps: [[-4, -2.6], [4, -2.6], [0, 0.4], [-4, 3], [4, 3], [0, -3.9]].map(([x, z]) => v3(x, 3, z)), facadeMats: [], signMat: none, poolMat: none, waters: [], mini, miniScale: 1, parks: [], doors: [], ladders: [], rebake: () => undefined,
    };
  }
  private counter: V3;
  readonly start = v3(0, 0, D / 2 - 1.6);
  spot(g: Game): Use | null {
    const p = g.player.pos;
    if (Math.hypot(p.x - this.counter.x, (p.z - this.counter.z) * 1.4) < 1.7) return { label: `Parla con ${this.shop.keeper}`, run: () => g.ui.shop(this.shop) };
    if (p.z > D / 2 - 1.5 && Math.abs(p.x) < 1.5) return { label: 'Esci', run: () => g.leave() };
    return null;
  }
  update(dt: number, p: V3) {
    const k = this.keeper, d = Math.hypot(p.x - k.root.position.x, p.z - k.root.position.z);
    k.update(dt, 0, 0, { talk: d < 3.2 });
    k.root.rotation.y += (Math.atan2(p.x - k.root.position.x, p.z - k.root.position.z) - k.root.rotation.y) * (1 - Math.exp(-4 * dt));
    for (const f of this.folk) f.update(dt, 0, 0);
    if (this.car) this.car.rotation.y += dt * 0.25;
  }
  get shades() { return [this.keeper, ...this.folk].map((h) => ({ x: h.root.position.x, y: 0, z: h.root.position.z, w: 1, l: 1, yaw: 0 })); }
  dispose() { disposeTree(this.map.group); }
}
