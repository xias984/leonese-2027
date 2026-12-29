import * as THREE from 'three';
import { cached, clamp, fin, lerp, v3, type Sculpt } from './util';
import { hand, leoBeanie, leoPart } from './leonardo';
import { GUN_LEN, gunModel } from './models';
import type { WeaponId } from './weapons';

export interface Outfit {
  id: string;
  skin: number;
  hair: number;
  top: number;
  trim: number;
  pants: number;
  boots: number;
  head: 'capelli' | 'rasato' | 'berretta' | 'cuffie' | 'cappuccio' | 'cappello' | 'coda' | 'visiera';
  headColor?: number;
  scarf?: number;
  band?: number;
  /** Occhiali smart con filo di luce. */
  shades?: number;
  /** Striscia luminosa cucita sulla giacca. */
  led?: number;
  /** Piumino trapuntato. */
  puffer?: boolean;
  /** Catena d'oro. */
  chain?: boolean;
  mask?: number;
  coat?: boolean;
  beard?: boolean;
  /** Abito elegante: camicia chiara e cravatta. */
  tie?: number;
  bulk?: number;
  scale?: number;
  /** Leonardo: testa rasata, volto scolpito e braccia incrociate da fermo. */
  leo?: boolean;
  /** Maglia emo a righe con la toppa sul petto (solo Leonardo). */
  emo?: boolean;
  /** Completo su misura: giacca, camicia bianca, cravatta (`tie`) e polsini. */
  suit?: boolean;
  /** Mani nude al posto dei guanti. */
  bare?: boolean;
  /** Pigiama: niente cintura e niente scarpe. */
  gown?: boolean;
}

const base = { skin: 0xc08a66, hair: 0x1c1410, boots: 0x15120f };
export const OUTFITS = {
  // il protagonista, dal disegno di Leonardo Sacchi: forma in leonardo.ts; `scarf` è il colore dello scollo
  leonardo: { ...base, id: 'leo', leo: true, emo: true, top: 0x6b4423, trim: 0x8b1e1e, pants: 0x0a0a0a, boots: 0x0a0a0a, head: 'rasato', scarf: 0x8b1e1e } as Outfit,
  // la Nova Leone: cappotti scuri e piumini con un filo di luce ambra
  socio: { ...base, id: 'ally', top: 0x2b2d34, trim: 0x44474f, pants: 0x1f2126, boots: 0xd8d4c8, head: 'berretta', headColor: 0xc9822a, puffer: true, led: 0xffa62e } as Outfit,
  socio2: { ...base, id: 'ally2', skin: 0x7d5238, top: 0xb98a3c, trim: 0x6a4d1e, pants: 0x25272c, boots: 0xe6e2d8, head: 'cuffie', headColor: 0x16181b, puffer: true, chain: true } as Outfit,
  // gli Zero9: tute tecniche nere, neon acido, occhiali smart
  scagnozzo: { ...base, id: 'z9a', top: 0x17191d, trim: 0x2c3036, pants: 0x3a3f47, boots: 0xdfe3dc, head: 'rasato', puffer: true, led: 0xb4ff2e, shades: 0xb4ff2e, chain: true } as Outfit,
  rapido: { ...base, id: 'z9b', top: 0x5b6169, trim: 0x23262b, pants: 0x1c1e22, boots: 0xb4ff2e, head: 'cappuccio', headColor: 0x4d535b, led: 0xb4ff2e, mask: 0x101214 } as Outfit,
  gorilla: { ...base, id: 'z9c', skin: 0xa97352, top: 0x1b1c20, trim: 0x101114, pants: 0x26282d, head: 'rasato', coat: true, tie: 0x7da81e, shades: 0xb4ff2e, chain: true, beard: true, bulk: 1.3, scale: 1.12 } as Outfit,
  ferro: { ...base, id: 'ferro', hair: 0x8c8780, top: 0x3a1c22, trim: 0x5e2c34, pants: 0x1b1b1f, head: 'capelli', coat: true, tie: 0xb4ff2e, chain: true, bulk: 1.15, scale: 1.12, shades: 0xff3a20 } as Outfit,
  tano: { ...base, id: 'tano', skin: 0xb98463, hair: 0xb9b5ac, top: 0x23242a, trim: 0x34363e, pants: 0x1f2026, head: 'cappello', headColor: 0x1b1c20, coat: true, beard: true, tie: 0x7c1c1c } as Outfit,
  nico: { ...base, id: 'nico', skin: 0xc99270, hair: 0x4a2c18, top: 0x8f2a22, trim: 0xd9d3c4, pants: 0x35445c, head: 'visiera', headColor: 0x22262c } as Outfit,
  mara: { ...base, id: 'mara', skin: 0xb77e5c, hair: 0x5a2517, top: 0x3d566e, trim: 0xc98a2c, pants: 0x3d566e, head: 'coda', band: 0xc98a2c } as Outfit,
  rocco: { ...base, id: 'rocco', skin: 0x7d5238, top: 0x5a3a24, trim: 0x3a2517, pants: 0x2f3138, head: 'visiera', headColor: 0x1d2024, puffer: true, beard: true, bulk: 1.2, scale: 1.06 } as Outfit,
  contabile: { ...base, id: 'conta', skin: 0xd0a184, hair: 0x2a2320, top: 0x6b6f76, trim: 0x50545b, pants: 0x5a5e65, head: 'capelli', coat: true, tie: 0x2c5a48 } as Outfit,
  civile1: { ...base, id: 'civ1', skin: 0xc99270, hair: 0x2b1d14, top: 0x4c6b58, trim: 0x36503f, pants: 0x3b4254, head: 'cuffie', headColor: 0xe9e6de } as Outfit,
  civile2: { ...base, id: 'civ2', skin: 0xb77e5c, hair: 0x6b4a25, top: 0xb59a6a, trim: 0x8a744c, pants: 0x4a4038, head: 'coda' } as Outfit,
  civile3: { ...base, id: 'civ3', skin: 0x7d5238, top: 0x37465e, trim: 0x28344a, boots: 0xdcd8cc, puffer: true, pants: 0x26282c, head: 'visiera', headColor: 0x7a2a22 } as Outfit,
  civile4: { ...base, id: 'civ4', skin: 0xd0a184, hair: 0xa8a49a, top: 0x7a6a5c, trim: 0x5c4f44, pants: 0x50504c, head: 'cappello', headColor: 0x4c443a, coat: true } as Outfit,
  barone: { ...base, id: 'baron', skin: 0xb07a58, hair: 0x0c0a09, top: 0xd9d3c4, trim: 0xb58a35, pants: 0xcfc8b8, boots: 0x3a2412, head: 'capelli', scarf: 0xb58a35, shades: 0x35e4ff, chain: true, coat: true, bulk: 1.35, scale: 1.2 } as Outfit,
};

/** Giacca con risvolti, camicia, cravatta annodata, bottoni e fazzoletto nel taschino. */
function suitTorso(s: Sculpt, o: Outfit, k: number) {
  const F = 0.127 * k, cloth = (pts: [number, number][], c: number, z: number, thick = 0.008) => s.add('cloth', fin(pts, thick), c, { p: [0, 0.27, F + z], r: [-0.13, 0, 0] });
  s.rbox('cloth', o.top, 0.365 * k, 0.34, 0.225 * k, 0, 0.14, 0, 0.09);
  s.rbox('cloth', o.top, 0.425 * k, 0.31, 0.25 * k, 0, 0.365, 0, 0.11);
  s.cyl('skin', o.skin, 0.055, 0.064, 0.13, 0, 0.57, -0.006, undefined, 16);
  for (const x of [-1, 1]) {
    s.sph('cloth', o.top, 0.08 * (0.4 + k * 0.6), x * 0.2 * k, 0.452, 0);
    s.rbox('cloth', o.top, 0.16 * k, 0.07, 0.15 * k, x * 0.11 * k, 0.505, -0.012, 0.03, [0, 0, -x * 0.36]);
    // colletto della camicia
    s.box('cloth', 0xf1eee6, 0.052, 0.034, 0.012, x * 0.034, 0.531, 0.073 * k, [-0.5, x * 0.42, x * 0.5]);
    s.cyl('cloth', 0xf1eee6, 0.066, 0.07, 0.03, 0, 0.527, -0.006, undefined, 18);
  }
  cloth([[-0.068, 0.262], [0.068, 0.262], [0.004, 0], [-0.004, 0]], 0xf1eee6, 0);
  for (const x of [-1, 1] as const) cloth([[x * 0.004, -0.012], [x * 0.052, 0.25], [x * 0.1, 0.262], [x * 0.118, 0.172], [x * 0.09, 0.158], [x * 0.098, 0.138]], o.trim, 0.006, 0.01);
  const tie = o.tie ?? 0x7c1c1c;
  cloth([[-0.013, 0.206], [0.013, 0.206], [0.026, 0.05], [0, 0.018], [-0.026, 0.05]], tie, 0.009, 0.01);
  cloth([[-0.02, 0.243], [0.02, 0.243], [0.012, 0.203], [-0.012, 0.203]], tie, 0.012, 0.016);
  // bordo della giacca, bottoni, taschino
  s.box('cloth', o.trim, 0.006, 0.29, 0.008, 0.012, 0.13, 0.114 * k);
  for (const y of [0.225, 0.12]) s.cyl('gloss', 0x0b0b0c, 0.009, 0.009, 0.008, -0.012, y, 0.118 * k, [Math.PI / 2, 0, 0], 10);
  s.box('cloth', 0xf1eee6, 0.044, 0.018, 0.012, 0.112 * k, 0.39, 0.12 * k, [-0.1, 0.25, 0.08]);
}

function part(o: Outfit, name: string): THREE.Group {
  const k = o.bulk ?? 1;
  return cached(`h:${o.id}:${name}`, (s) => {
    if (o.leo && leoPart(s, o, name)) return;
    switch (name) {
      case 'pelvis':
        s.rbox('cloth', o.pants, 0.33 * k, 0.22, 0.22 * k, 0, 0, 0, 0.08);
        if (o.gown) break;
        s.box('cloth', 0x17130f, 0.35 * k, 0.055, 0.235 * k, 0, 0.1, 0);
        s.box('metal', 0xa08a52, 0.06, 0.045, 0.01, 0, 0.1, 0.12 * k);
        if (o.suit) s.rbox('cloth', o.top, 0.375 * k, 0.24, 0.245 * k, 0, 0.02, -0.004, 0.08);
        if (o.coat)
          for (const x of [-1, 1]) {
            s.box('cloth', o.top, 0.17 * k, 0.5, 0.03, x * 0.09 * k, -0.17, -0.135 * k, [0.1, 0, 0]);
            s.box('cloth', o.top, 0.03, 0.44, 0.2 * k, x * 0.19 * k, -0.14, -0.03, [0, 0, x * 0.1]);
          }
        break;
      case 'thigh':
        s.cap('cloth', o.pants, 0.088 * (0.5 + k / 2), 0.29, 0, -0.21, 0);
        if (o.bulk && !o.suit) s.rbox('cloth', o.trim, 0.17, 0.24, 0.08, 0, -0.2, 0.07, 0.03);
        break;
      case 'shin':
        s.cap('cloth', o.pants, 0.07 * (0.5 + k / 2), 0.26, 0, -0.17, 0);
        if (o.gown) break;
        s.cap('cloth', o.boots, 0.076, 0.13, 0, -0.3, 0);
        s.rbox('cloth', o.boots, 0.115, 0.1, 0.28, 0, -0.41, 0.055, 0.04);
        s.box('cloth', 0x090807, 0.12, 0.03, 0.29, 0, -0.455, 0.055);
        if (!o.suit) s.box('cloth', 0xe8e4da, 0.118, 0.018, 0.285, 0, -0.44, 0.056);
        break;
      case 'torso': {
        if (o.suit) { suitTorso(s, o, k); break; }
        s.rbox('cloth', o.top, 0.35 * k, 0.32, 0.22 * k, 0, 0.17, 0, 0.09);
        s.rbox('cloth', o.top, 0.42 * k, 0.3, 0.26 * k, 0, 0.38, 0, 0.11);
        s.cyl('skin', o.skin, 0.058, 0.068, 0.13, 0, 0.57, 0);
        for (const x of [-1, 1]) s.sph('cloth', o.top, 0.078 * (0.4 + k * 0.6), x * 0.2 * k, 0.455, 0);
        if (o.puffer) for (let q = 0; q < 4; q++) s.rbox('cloth', q % 2 ? o.trim : o.top, (0.44 - q * 0.012) * k, 0.105, 0.3 * k, 0, 0.47 - q * 0.108, 0, 0.05);
        if (o.led !== undefined) {
          for (const x of [-1, 1]) s.box('glow', o.led, 0.014, 0.3, 0.012, x * 0.12 * k, 0.32, 0.152 * k, undefined, 1.8);
          s.box('glow', o.led, 0.26 * k, 0.016, 0.012, 0, 0.45, -0.152 * k, undefined, 1.8);
        }
        if (o.chain) s.add('metal', new THREE.TorusGeometry(0.095, 0.009, 6, 20), 0xe0b040, { p: [0, 0.485, 0.085 * k], r: [-0.45, 0, 0], s: [1, 1.25, 1] });
        if (o.coat) {
          for (const x of [-1, 1]) {
            s.box('cloth', o.trim, 0.09, 0.24, 0.02, x * 0.1, 0.42, 0.152 * k, [-0.05, 0, x * 0.35]);
            s.box('metal', o.trim, 0.1, 0.025, 0.12, x * 0.2 * k, 0.535, 0, [0, 0, -x * 0.3]);
          }
          s.box('cloth', o.top, 0.3 * k, 0.1, 0.06, 0, 0.56, -0.1 * k, [0.25, 0, 0]);
        }
        if (o.tie !== undefined) {
          s.box('cloth', 0xd8d4c8, 0.13, 0.26, 0.02, 0, 0.42, 0.13 * k, [-0.06, 0, 0]);
          s.box('cloth', o.tie, 0.04, 0.25, 0.02, 0, 0.4, 0.143 * k, [-0.06, 0, 0]);
        }
        if (o.scarf) {
          s.add('cloth', new THREE.TorusGeometry(0.088, 0.04, 8, 16), o.scarf, { p: [0, 0.55, 0.012], r: [Math.PI / 2 - 0.15, 0, 0] });
          s.box('cloth', o.scarf, 0.09, 0.24, 0.03, 0.05, 0.43, 0.165 * k, [-0.1, 0, 0.12]);
        }
        break;
      }
      case 'head': {
        if (!o.leo) {
          s.sph('skin', o.skin, 0.112, 0, 0.13, 0.005, [0.86, 1.12, 1], 18);
          s.rbox('skin', o.skin, 0.125, 0.09, 0.13, 0, 0.055, 0.03, 0.04);
          s.cyl('skin', o.skin, 0.01, 0.018, 0.045, 0, 0.115, 0.115, [-0.25, 0, 0], 8);
          for (const x of [-1, 1]) {
            s.sph('skin', o.skin, 0.024, x * 0.1, 0.12, 0, [0.5, 1.2, 0.9], 8);
            s.sph('gloss', 0xe6e2da, 0.0145, x * 0.038, 0.142, 0.099, [1, 0.62, 0.6], 8);
            s.sph('gloss', 0x1a100a, 0.008, x * 0.038, 0.142, 0.107, undefined, 6);
            s.box('cloth', o.hair, 0.04, 0.01, 0.014, x * 0.038, 0.166, 0.106, [0, x * 0.2, -x * 0.12]);
          }
          s.box('skin', 0x8a5545, 0.048, 0.009, 0.01, 0, 0.066, 0.099);
          if (o.id === 'baron' || o.beard) s.rbox('cloth', o.hair, 0.128, 0.065, 0.12, 0, 0.032, 0.028, 0.03);
        }
        if (o.mask !== undefined) s.sph('cloth', o.mask, 0.12, 0, 0.075, 0.012, [0.88, 0.72, 1], 14);
        // la rasatura di Leonardo è già scolpita con il volto: cuffie e berretta si appoggiano lì sopra
        const under = (r: number, y: number, z: number, k: [number, number, number], seg: number) => { if (!o.leo) s.sph('cloth', o.hair, r, 0, y, z, k, seg); };
        if (o.leo && o.head === 'rasato') {
          // niente da aggiungere
        } else if (o.leo && o.head === 'berretta') {
          leoBeanie(s, o.headColor!);
        } else if (o.leo && o.head === 'cuffie') {
          s.add('gloss', new THREE.TorusGeometry(0.1, 0.0085, 8, 28, Math.PI), o.headColor!, { p: [0, 0.132, -0.008], s: [0.96, 1.2, 1.5] });
          for (const x of [-1, 1]) {
            s.cyl('gloss', o.headColor!, 0.037, 0.034, 0.024, x * 0.1, 0.121, -0.008, [0, 0, x * -Math.PI / 2], 20);
            s.cyl('cloth', 0x121315, 0.035, 0.035, 0.018, x * 0.083, 0.121, -0.008, [0, 0, Math.PI / 2], 20);
          }
        } else if (o.head === 'capelli') {
          s.sph('cloth', o.hair, 0.12, 0, 0.165, -0.018, [0.92, 0.95, 1.02], 16);
          s.sph('cloth', o.hair, 0.09, 0.02, 0.232, 0.035, [1.05, 0.5, 0.95], 12);
          s.rbox('cloth', o.hair, 0.18, 0.11, 0.09, 0, 0.09, -0.07, 0.04);
        } else if (o.head === 'rasato') {
          s.sph('cloth', o.hair, 0.114, 0, 0.15, -0.016, [0.9, 0.96, 1], 16);
        } else if (o.head === 'cuffie') {
          under(0.12, 0.163, -0.018, [0.92, 0.96, 1.02], 16);
          s.add('gloss', new THREE.TorusGeometry(0.124, 0.012, 6, 18, Math.PI), o.headColor!, { p: [0, 0.14, -0.005] });
          for (const x of [-1, 1]) s.cyl('gloss', o.headColor!, 0.042, 0.042, 0.035, x * 0.115, 0.125, 0, [0, 0, Math.PI / 2], 14);
        } else if (o.head === 'berretta') {
          under(0.116, 0.12, -0.02, [0.92, 0.9, 1], 14);
          s.sph('cloth', o.headColor!, 0.126, 0, 0.195, -0.012, [0.95, 0.86, 1.02], 16);
          s.cyl('cloth', o.headColor!, 0.124, 0.126, 0.05, 0, 0.178, -0.008, undefined, 18);
        } else if (o.head === 'cappello') {
          // borsalino: cupola, nastro e falda larga
          s.sph('cloth', o.hair, 0.117, 0, 0.13, -0.02, [0.92, 0.95, 1], 14);
          s.cyl('cloth', o.headColor!, 0.095, 0.122, 0.12, 0, 0.27, -0.005, [0.06, 0, 0], 18);
          s.cyl('cloth', 0x6e1d1a, 0.1225, 0.1235, 0.035, 0, 0.225, -0.003, [0.06, 0, 0], 18);
          s.cyl('cloth', o.headColor!, 0.2, 0.205, 0.014, 0, 0.205, 0, [0.09, 0, 0], 24);
        } else if (o.head === 'coda') {
          s.sph('cloth', o.hair, 0.121, 0, 0.16, -0.02, [0.94, 0.98, 1.02], 16);
          s.sph('cloth', o.hair, 0.075, 0, 0.215, 0.05, [1.3, 0.5, 0.8], 10);
          s.cap('cloth', o.hair, 0.038, 0.17, 0, 0.08, -0.17, [0.25, 0, 0]);
          s.cyl('cloth', 0xc98a2c, 0.034, 0.034, 0.03, 0, 0.17, -0.135, [1.2, 0, 0]);
        } else if (o.head === 'visiera') {
          s.sph('cloth', o.hair, 0.117, 0, 0.125, -0.02, [0.92, 0.92, 1], 14);
          s.add('cloth', new THREE.SphereGeometry(0.13, 18, 9, 0, 6.283, 0, 1.5), o.headColor!, { p: [0, 0.165, -0.008], s: [0.95, 0.86, 1.04] });
          s.rbox('cloth', o.headColor!, 0.17, 0.016, 0.12, 0, 0.185, 0.155, 0.007, [0.14, 0, 0]);
        } else {
          s.sph('cloth', o.headColor!, 0.142, 0, 0.14, -0.025, [0.95, 1.12, 1.02], 16);
          s.cyl('cloth', o.headColor!, 0.09, 0.14, 0.1, 0, 0, -0.02);
        }
        if (o.shades !== undefined) {
          s.rbox('gloss', 0x08090b, 0.178, 0.042, 0.05, 0, 0.144, 0.088, 0.018);
          s.box('glow', o.shades, 0.15, 0.006, 0.006, 0, 0.162, 0.113, undefined, 2);
          for (const x of [-1, 1]) s.box('gloss', 0x08090b, 0.008, 0.012, 0.12, x * 0.095, 0.15, 0.03);
        }
        break;
      }
      case 'upper':
        s.cap('cloth', o.top, 0.057 * (0.4 + k * 0.6), 0.2, 0, -0.13, 0);
        if (o.band) s.cyl('cloth', o.band, 0.063, 0.063, 0.075, 0, -0.13, 0);
        if (o.bulk && !o.suit) s.rbox('cloth', o.trim, 0.17, 0.15, 0.19, 0, -0.03, 0, 0.05);
        break;
      case 'lower':
      case 'lower2':
        if (o.suit || o.bare) {
          s.cap('cloth', o.top, 0.05 * (0.4 + k * 0.6), 0.1, 0, -0.07, 0);
          s.cyl('cloth', o.top, 0.05 * (0.4 + k * 0.6), 0.044, 0.09, 0, -0.145, 0, undefined, 14);
          s.cyl('cloth', o.suit ? 0xf1eee6 : o.trim, 0.0395, 0.0385, 0.03, 0, -0.196, 0, undefined, 14);
          hand(s, o, name === 'lower' ? -1 : 1);
          break;
        }
        s.cap('cloth', o.top, 0.053 * (0.4 + k * 0.6), 0.17, 0, -0.11, 0);
        s.cyl('cloth', o.trim, 0.056, 0.056, 0.05, 0, -0.2, 0);
        s.rbox('cloth', 0x151312, 0.07, 0.1, 0.085, 0, -0.27, 0.01, 0.03);
        break;
    }
  });
}

const CRYSTAL = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, roughness: 0.04, metalness: 0.2, depthWrite: false });
const BOWL = new THREE.LatheGeometry([[0.006, 0], [0.018, 0.022], [0.026, 0.06], [0.027, 0.1], [0.024, 0.145]].map(([x, y]) => new THREE.Vector2(x, y)), 16);
CRYSTAL.userData.shared = BOWL.userData.shared = true;
/** Calice di champagne: gambo impugnato all'origine, coppa in alto. */
export function fluteModel() {
  const g = cached('flute', (s) => {
    s.cyl('gloss', 0xe9eef2, 0.027, 0.029, 0.005, 0, -0.085, 0, undefined, 18);
    s.cyl('gloss', 0xe9eef2, 0.0035, 0.0045, 0.105, 0, -0.032, 0, undefined, 8);
    s.cyl('glow', 0xf2c04a, 0.0245, 0.012, 0.075, 0, 0.062, 0, undefined, 16, 0.75);
    s.cyl('glow', 0xfff3cf, 0.0245, 0.0245, 0.004, 0, 0.1, 0, undefined, 16, 0.95);
  });
  const m = new THREE.Mesh(BOWL, CRYSTAL);
  m.position.y = 0.018;
  g.add(m);
  return g;
}

const DOWN = v3(0, -1, 0);
const A = 0.28, B = 0.27;
const _d = v3(), _p = v3(), _e = v3(), _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion();

export interface Motion {
  aiming?: boolean; pitch?: number; crouch?: boolean; air?: boolean; swim?: boolean; dead?: boolean; talk?: boolean; panic?: boolean;
  /** Arma riposta; seduto; su una scala; telefono all'orecchio. */
  holster?: boolean; seat?: boolean; climb?: boolean; phone?: boolean;
  /** Nuoto a pelo d'acqua (fontana): corpo disteso e bracciate in movimento, a galla con le spalle da fermi. */
  float?: boolean;
  /** Metri già percorsi in caduta; velocità di svolta per inclinare il busto. */
  drop?: number; turn?: number;
  /** Per le scene filmate: mani in un punto preciso (rispetto al busto), gambe bloccate [coscia, ginocchio]×2, testa girata o china. */
  l?: THREE.Vector3; r?: THREE.Vector3;
  legs?: [number, number, number, number];
  gaze?: number; bow?: number;
  /** Calice nella mano destra; niente braccia incrociate. */
  glass?: boolean; still?: boolean;
}

/** Manichino articolato con cinematica inversa delle braccia sull'arma. Fronte = +Z. */
export class Human {
  root = new THREE.Group();
  body = new THREE.Group();
  torso = new THREE.Group();
  head = new THREE.Group();
  gunMount = new THREE.Group();
  muzzleL = v3();
  private pelvis: THREE.Group;
  private legs: { t: THREE.Group; s: THREE.Group }[] = [];
  private arms: { u: THREE.Group; l: THREE.Group; s: THREE.Vector3 }[] = [];
  private phase = Math.random() * 6;
  private recoil = 0;
  private dead = 0;
  private fall = Math.random() > 0.5 ? 1 : -1;
  private gunLen = 0.7;
  private twoHand = true;
  private armed = false;
  private still = Math.random() * 9;
  private lookX = 0;
  // pesi delle pose: ognuno scivola verso il suo valore, così nessun passaggio è uno scatto
  private v = 0;
  private fw = 0;
  private sd = 0;
  private lean = 0;
  private aim = 0;
  private hold = 0;
  private crouch = 0;
  private air = 0;
  private long = 0;
  private swim = 0;
  private float = 0;
  private land = 0;
  private seat = 0;
  private climb = 0;
  private call = 0;
  private talk = 0;
  private panic = 0;
  /** Braccia incrociate (solo Leonardo): da quanto è fermo e peso della posa. */
  private rest = 0;
  private fold = 0;
  private cell: THREE.Group | null = null;
  private flute: THREE.Group | null = null;
  /** Mani guidate dalla regia: [destra, sinistra], peso e posizione. */
  private grip = [0, 0];
  private gripAt = [v3(), v3()];
  private gaze = 0;
  private bow = 0;
  private casts = true;

  constructor(public o: Outfit, gun?: WeaponId | 'rpg') {
    const k = o.bulk ?? 1;
    this.root.add(this.body);
    this.pelvis = part(o, 'pelvis');
    this.pelvis.position.y = 0.95;
    this.body.add(this.pelvis);
    for (const x of [-1, 1]) {
      const t = part(o, 'thigh'), s = part(o, 'shin');
      t.position.set(x * 0.095 * k, -0.04, 0);
      s.position.y = -0.44;
      t.add(s);
      this.pelvis.add(t);
      this.legs.push({ t, s });
    }
    this.torso.position.y = 0.07;
    this.torso.add(part(o, 'torso'));
    this.pelvis.add(this.torso);
    this.head.position.y = o.leo ? 0.589 : 0.6;
    this.head.add(part(o, 'head'));
    this.torso.add(this.head);
    for (const x of [-1, 1]) {
      const u = part(o, 'upper'), l = part(o, ((o.leo && o.emo && !o.puffer) || o.suit || o.bare) && x > 0 ? 'lower2' : 'lower');
      l.position.y = -A;
      u.add(l);
      const s = v3(x * 0.222 * k, 0.45, 0);
      u.position.copy(s);
      this.torso.add(u);
      this.arms.push({ u, l, s });
    }
    this.torso.add(this.gunMount);
    this.root.scale.setScalar(o.scale ?? 1);
    if (gun) this.setGun(gun);
  }
  setGun(g: WeaponId | 'rpg') {
    this.armed = true;
    this.gunMount.clear();
    this.gunMount.add(gunModel(g));
    this.casts = true;
    this.gunLen = GUN_LEN[g];
    this.twoHand = g !== 'pistola';
  }
  kick(a = 1) {
    this.recoil = Math.min(1.4, this.recoil + a);
    this.hold = 1;
  }
  /** Atterraggio: le gambe si piegano in proporzione all'urto e poi si raddrizzano. */
  impact(k: number) {
    this.land = Math.max(this.land, Math.min(1.25, k));
  }
  /** Da lontano basta la macchia di contatto: la vera ombra costa quanto disegnare il personaggio due volte. */
  shadow(on: boolean) {
    if (this.casts === on) return;
    this.casts = on;
    this.root.traverse((o) => { o.castShadow = on; });
  }
  muzzle(out: THREE.Vector3) {
    this.gunMount.updateWorldMatrix(true, false);
    return this.gunMount.localToWorld(out.set(0, 0.07, this.gunLen));
  }
  private reach(i: number, t: THREE.Vector3, f = 0) {
    const a = this.arms[i];
    _d.copy(t).sub(a.s);
    const L = clamp(_d.length(), 0.12, A + B - 0.005);
    _d.normalize();
    // a braccia incrociate i gomiti stanno davanti al corpo
    _p.set(i ? 0.6 : -0.6, lerp(-1, -0.75, f), lerp(-0.25, 0.4, f));
    _p.addScaledVector(_d, -_p.dot(_d)).normalize();
    const c = clamp((A * A + L * L - B * B) / (2 * A * L), -1, 1);
    _e.copy(_d).multiplyScalar(c).addScaledVector(_p, Math.sqrt(1 - c * c));
    a.u.quaternion.copy(_q1.setFromUnitVectors(DOWN, _e));
    _p.copy(a.s).addScaledVector(_d, L).sub(_e.multiplyScalar(A).add(a.s)).normalize();
    a.l.quaternion.copy(_q1.invert()).multiply(_q2.setFromUnitVectors(DOWN, _p));
    if (f) a.l.rotateY((i ? -1 : 1) * Math.PI * 0.5 * f);
  }
  /** fwd/side: velocità locale in m/s. */
  update(dt: number, fwd: number, side: number, opt: Motion = {}) {
    if (opt.dead) {
      this.dead = Math.min(1, this.dead + dt * 1.9);
      if (this.float) { this.float = 0; this.body.position.z = 0; }
      this.rest = 0;
      if (this.fold) {
        // le braccia si aprono cadendo
        this.fold = Math.max(0, this.fold - dt * 4);
        for (const i of [0, 1]) this.reach(i, this.cross(i, _t.set(i ? 0.29 : -0.29, -0.06, 0.05), this.fold), this.fold);
      }
      // ci si affloscia, si cade, un piccolo rimbalzo a terra
      const d = this.dead, e = d * d * (3 - 2 * d), b = Math.sin(clamp((d - 0.72) / 0.28, 0, 1) * Math.PI) * 0.05;
      this.body.rotation.set(-e * 1.5 + b, 0, this.fall * e * 0.25);
      this.body.position.y = e * 0.14 + b;
      this.legs.forEach((l, i) => {
        l.t.rotation.x += ((i ? -0.1 : -0.35) - l.t.rotation.x) * Math.min(1, dt * 7);
        l.s.rotation.x += ((i ? 0.15 : 0.7) - l.s.rotation.x) * Math.min(1, dt * 7);
      });
      return;
    }
    if (this.dead > 0) {
      // ci si rialza da terra
      this.dead = Math.max(0, this.dead - dt * 1.5);
      const e = smooth(this.dead, 0, 1);
      this.body.rotation.set(-e * 1.5, 0, this.fall * e * 0.25);
      this.body.position.y = e * 0.14;
    }
    const to = (a: number, b: number | boolean | undefined, k: number) => a + (Number(b ?? 0) - a) * (1 - Math.exp(-k * dt));
    const was = this.v;
    this.v = to(this.v, Math.hypot(fwd, side), 11);
    this.fw = to(this.fw, clamp(fwd / 1.4, -1, 1), 9);
    this.sd = to(this.sd, clamp(side / 4, -1, 1), 9);
    this.lean = to(this.lean, clamp((this.v - was) / Math.max(dt, 0.004) / 60, -0.16, 0.16), 6);
    this.talk = to(this.talk, opt.talk, 6);
    this.aim = to(this.aim, opt.aiming && !opt.float, 13);
    this.hold = to(this.hold, this.armed && !opt.holster && !opt.float, 9);
    this.crouch = to(this.crouch, opt.crouch, 9);
    this.air = to(this.air, opt.air, opt.air ? 10 : 13);
    this.long = to(this.long, opt.air && (opt.drop ?? 0) > 2.5, 4);
    this.swim = to(this.swim, opt.swim, 7);
    const wet = this.float;
    this.float = to(this.float, opt.float && this.dead <= 0, 7);
    if (!opt.float && this.float < 0.004) this.float = 0;
    this.seat = to(this.seat, opt.seat, 11);
    this.climb = to(this.climb, opt.climb, 10);
    this.call = to(this.call, opt.phone, 7);
    this.panic = to(this.panic, opt.panic, 8);
    this.land = to(this.land, 0, 6.5);
    this.recoil = to(this.recoil, 0, 13);
    this.gaze = to(this.gaze, opt.gaze, 4);
    this.bow = to(this.bow, opt.bow, 4);
    if (this.o.leo) {
      // solo da fermo e a mani libere: ogni altra azione le scioglie subito
      const calm = Math.hypot(fwd, side) < 0.25 && !(this.armed && !opt.holster) && !opt.aiming && !opt.crouch && !opt.air && !opt.swim && !opt.float && !opt.seat && !opt.climb && !opt.phone && !opt.talk && !opt.panic && !opt.still && !opt.l && !opt.r;
      this.rest = calm ? this.rest + dt : 0;
      this.fold = to(this.fold, this.rest > 0.7, calm ? 4.5 : 15);
      if (!calm && this.fold < 0.004) this.fold = 0;
    }
    this.still += dt;
    const sp = this.v, go = smooth(sp, 0.12, 1.2), idle = 1 - go;
    this.phase += dt * lerp(1.4, 3 + sp * 1.35, go) * (1 - this.swim * 0.3) * (1 - this.air * 0.7);
    const run = clamp((sp - 1) / 5.5, 0, 1), ph = this.phase;
    // passando da avanti a indietro il passo si accorcia e si inverte, senza salti
    const dir = this.fw < 0 ? 1 + 2 * Math.max(-1, this.fw * 1.3) : 1;
    const amp = go * lerp(0.35, 0.95, run), ground = 1 - Math.max(this.air, this.swim, this.climb, this.seat);
    const bend = Math.min(1.15, this.crouch + this.land * 0.85);
    const w = Math.sin(this.still * 0.5) * 0.05 * idle * ground * (1 - this.crouch);
    const fl = this.float;
    if (fl || wet) {
      // ci si distende ruotando attorno al bacino, che resta sopra l'origine; un filo di rollio segue le bracciate
      const a = fl * lerp(0.1, 1.2, go);
      this.body.rotation.set(a, 0, Math.sin(ph) * 0.12 * go * fl);
      this.body.position.set(0, 0.95 * (1 - Math.cos(a)) + fl * (0.28 * go + Math.sin(this.still * 1.9) * 0.035), -0.95 * Math.sin(a));
    }
    this.legs.forEach((l, i) => {
      const p = ph + i * Math.PI, sg = i ? 1 : -1;
      let th = -Math.sin(p) * amp * dir, kn = Math.max(0, Math.cos(p)) * amp * 1.35 + 0.04;
      const kick = Math.sin(this.still * 11 + i * Math.PI) * 0.45 * this.long;
      th = lerp(th, (i ? -0.7 : 0.25) + kick, this.air);
      kn = lerp(kn, i ? 1 : 0.5, this.air);
      th = lerp(th, Math.sin(p * 2) * 0.4 + 0.3, this.swim);
      kn = lerp(kn, 0.4, this.swim);
      const beat = this.still * 3.4 + i * Math.PI;
      th = lerp(th, lerp(-0.45 + Math.sin(beat) * 0.3, 0.2 + Math.sin(p * 2) * 0.3, go), fl);
      kn = lerp(kn, lerp(0.85 + Math.cos(beat) * 0.35, 0.2 + Math.cos(p * 2) * 0.18, go), fl);
      const c = Math.sin(this.still * 7 + i * Math.PI);
      th = lerp(th, -0.85 + c * 0.45, this.climb);
      kn = lerp(kn, 1.25 - c * 0.4, this.climb);
      th = lerp(th - bend * 1.05, -1.4, this.seat);
      kn = lerp(kn + bend * 1.7, 1.4, this.seat);
      l.t.rotation.set(th * (1 - Math.abs(this.sd) * 0.4 * ground), 0, -this.sd * Math.sin(p) * 0.3 * ground + (sg * 0.05 - w) * idle * ground);
      l.s.rotation.x = kn;
      if (opt.legs) { l.t.rotation.set(opt.legs[i * 2], 0, sg * 0.04); l.s.rotation.x = opt.legs[i * 2 + 1]; }
    });
    this.pelvis.position.x = w * 0.45;
    const bob = lerp(Math.sin(ph) * 0.006, Math.abs(Math.sin(ph)) * 0.05 * (0.4 + run), go) * ground;
    this.pelvis.position.y = 0.95 - bend * 0.36 - run * 0.03 - this.seat * 0.42 + bob;
    this.pelvis.rotation.y = Math.sin(ph) * amp * 0.16 * ground;
    this.pelvis.rotation.z = (Math.cos(ph) * amp * 0.045 - this.sd * 0.05) * ground;
    const pitch = opt.pitch ?? 0;
    this.torso.rotation.set(lerp(run * 0.24 * dir + this.lean, -pitch * 0.75, this.aim) + bend * 0.2 - this.long * 0.15 + this.climb * 0.12, -this.pelvis.rotation.y * 1.9 + this.aim * 0.12, -this.pelvis.rotation.z * 1.3 + Math.sin(this.still * 0.5) * 0.012 - (opt.turn ?? 0) * 0.12 * run);
    // sguardo che vaga, cenni del capo quando parla
    this.lookX = to(this.lookX, idle * (1 - this.talk) * Math.sin(this.still * 0.37) * Math.sin(this.still * 0.23) * 0.5, 3);
    const nod = Math.sin(this.still * 7.3) * 0.05 + Math.sin(this.still * 3.1) * 0.05;
    this.head.rotation.set(lerp(-run * 0.15, -pitch * 0.25, this.aim) + nod * this.talk - this.climb * 0.3 - fl * go * 0.75 + this.fold * 0.06 + this.bow, (this.lookX + Math.sin(this.still * 2.2) * 0.08 * this.talk) * (1 - this.aim) - this.aim * 0.1 + this.gaze, Math.sin(this.still * 1.7) * 0.05 * this.talk + this.call * 0.1);
    // arma: in mano o riposta sotto la giacca
    const g = this.gunMount, a = this.aim, h = this.hold * (1 - this.climb) * (1 - this.seat), rc = this.recoil;
    if (this.armed) {
      const sway = Math.sin(ph) * 0.025 * (amp + 0.1) * (1 - a);
      g.position.set(lerp(-0.12, -0.115, a) + sway, lerp(0.18, 0.44, a) - (1 - h) * 0.2, lerp(0.24, this.twoHand ? 0.23 : 0.42, a) - rc * 0.05 - (1 - h) * 0.14);
      g.rotation.set(lerp(0.55, -pitch * 0.25, a) - rc * 0.07 + (1 - h) * 0.8, lerp(0.62, -this.aim * 0.12, a), 0);
      g.updateMatrix();
      g.visible = h > 0.3;
    }
    const k = this.o.bulk ?? 1;
    for (const i of [0, 1]) {
      // mani libere: braccia che oscillano, gesti all'italiana mentre parla
      const sg = i ? 1 : -1, sw = Math.sin(ph + (i ? 0 : Math.PI)) * amp, tk = this.talk * (i ? 1 : 0.55), q = this.still * (i ? 5.1 : 4.3);
      const t = _t.set(sg * (0.27 + 0.02 * k), -0.06 + run * 0.12 + Math.abs(sw) * 0.05, 0.05 + sw * 0.32 + run * 0.08);
      const mix = (x: number, y: number, z: number, f: number) => t.set(lerp(t.x, x, f), lerp(t.y, y, f), lerp(t.z, z, f));
      mix(sg * (0.2 + Math.sin(q) * 0.05), 0.24 + Math.sin(q * 1.3) * 0.08, 0.32 + Math.cos(q) * 0.05, tk);
      mix(sg * 0.2, 0.75, 0.12 + Math.sin(ph * 2 + i) * 0.06, this.panic);
      if (h > 0.01) {
        const other = i === 1 && !this.twoHand;
        if (!other || a > 0.02) {
          const u = other ? _u.set(0.03, -0.03, 0.02) : i ? _u.set(0.01, 0.01, 0.34) : _u.set(0, -0.02, -0.01);
          u.applyMatrix4(g.matrix);
          mix(u.x, u.y, u.z, other ? h * a : h);
        }
      }
      mix(sg * (0.42 + Math.sin(this.still * 9 + i) * 0.05), 0.5 + Math.sin(this.still * 12 + i * 2) * 0.12, 0.1, Math.max(this.long, this.air * 0.35 * (1 - h)));
      mix(sg * 0.16, 0.78 + Math.sin(this.still * 7 + i * Math.PI) * 0.17, 0.3, this.climb);
      mix(sg * 0.15, 0.14, 0.36, this.seat * (1 - tk * 0.85));
      if (fl > 0.01) {
        // stile libero: presa davanti, spinta sotto il corpo, recupero fuori dall'acqua; da fermi le mani remano piano
        const a = ph + i * Math.PI, sn = Math.sin(a), row = this.still * 2.6 + i;
        mix(sg * lerp(0.42 + Math.sin(row) * 0.1, 0.2 + Math.max(0, -sn) * 0.16, go), lerp(0.32, 0.46 + Math.cos(a) * 0.46, go), lerp(0.2 + Math.cos(row) * 0.08, 0.04 + sn * (sn > 0 ? 0.4 : 0.32), go), fl);
      }
      if (!i) mix(-0.15, 0.66, 0.07, this.call);
      const at = i ? opt.l : opt.r;
      if (at) { if (this.grip[i] < 0.01) this.gripAt[i].copy(at); else this.gripAt[i].lerp(at, 1 - Math.exp(-5 * dt)); }
      this.grip[i] = to(this.grip[i], !!at, 7);
      if (this.grip[i] > 0.004) mix(this.gripAt[i].x, this.gripAt[i].y, this.gripAt[i].z, this.grip[i]);
      if (!i && this.flute) this.flute.position.set(t.x + 0.024, t.y + 0.012, t.z + 0.03);
      // un braccio parte prima dell'altro, così le mani non si attraversano
      const cr = this.fold && smooth(this.fold, i ? 0.12 : 0, i ? 1 : 0.8);
      this.reach(i, this.cross(i, t, cr), cr);
    }
    if (opt.glass && !this.flute) this.torso.add((this.flute = fluteModel()));
    if (this.flute) this.flute.visible = !!opt.glass;
    if (opt.phone && !this.cell) {
      this.cell = cached('cell', (s) => { s.rbox('gloss', 0x0b0c0e, 0.018, 0.15, 0.075, 0, 0, 0, 0.008); s.box('glow', 0x9fd8ff, 0.004, 0.13, 0.062, 0.01, 0, 0, undefined, 0.9); });
      this.cell.position.set(-0.13, 0.71, 0.05);
      this.cell.rotation.x = 0.25;
      this.torso.add(this.cell);
    }
    if (this.cell) this.cell.visible = this.call > 0.6;
  }
  /** Avvicina la mano alla posa a braccia incrociate: una sopra il bicipite, l'altra infilata sotto. */
  private cross(i: number, t: THREE.Vector3, f: number) {
    if (!f) return t;
    const br = Math.sin(this.still * 1.6) * 0.003;
    return t.lerp(i ? _u.set(-0.115, 0.225 + br, 0.2) : _u.set(0.1, 0.175 + br, 0.155), f);
  }
  sit() {
    this.legs.forEach((l) => { l.t.rotation.x = -1.4; l.s.rotation.x = 1.4; });
    this.reach(0, _t.set(-0.14, 0.12, 0.36));
    this.reach(1, _t.set(0.14, 0.12, 0.36));
  }
}
const _t = v3();
const _u = v3();
const smooth = (x: number, a: number, b: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
