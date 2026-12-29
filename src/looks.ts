import { OUTFITS, type Outfit } from './human';
import { save } from './weapons';

export interface Look { id: string; name: string; desc: string; cost: number; fit: Outfit }
/** Gli altri vestiti cambiano solo gli abiti: testa rasata, barba corta e volto restano quelli di Leonardo. */
const L: Outfit = { ...OUTFITS.leonardo, emo: false, coat: true, chain: true };
/** Guardaroba di Leonardo. */
export const LOOKS: Look[] = [
  { id: 'classico', name: 'Cappotto del boss', desc: 'Nero, sciarpa rossa, catena d\'oro. Non passa mai di moda.', cost: 0, fit: OUTFITS.leonardo },
  { id: 'neon', name: 'Piumino Notte Neon', desc: 'Trapuntato, con filo di luce ambra. Ti vedono arrivare, ed è il bello.', cost: 900, fit: { ...L, id: 'leo-neon', top: 0x14161b, trim: 0x2a2e37, pants: 0x22252c, boots: 0xe6e2d8, coat: false, scarf: undefined, puffer: true, led: 0xffa62e, shades: 0xffa62e } },
  { id: 'porto', name: 'Tuta del Porto', desc: 'Tecnica, impermeabile, comoda per correre sui tetti.', cost: 700, fit: { ...L, id: 'leo-porto', top: 0x2f5a6b, trim: 0x1d3641, pants: 0x1c2025, boots: 0xf0a63a, coat: false, scarf: undefined, head: 'cuffie', headColor: 0xf0a63a, led: 0x58d8ff } },
  { id: 'gala', name: 'Completo da gala', desc: 'Crema con cravatta bordeaux. Per le trattative importanti.', cost: 1800, fit: { ...L, id: 'leo-gala', top: 0xd6cdbb, trim: 0xa89c84, pants: 0xcfc5b2, boots: 0x3a2412, scarf: undefined, tie: 0x7c1c28 } },
  { id: 'strada', name: 'Felpa Drop 27', desc: 'Edizione limitata: ne esistono ventisette. Una è tua.', cost: 1200, fit: { ...L, id: 'leo-drop', top: 0x5a2f8c, trim: 0x34194f, pants: 0x25272d, boots: 0xf4f0ff, coat: false, scarf: undefined, head: 'berretta', headColor: 0x16181b, led: 0xc79bff } },
  { id: 'oro', name: 'Leone d\'Oro', desc: 'Si ottiene trovando tutti e venti i leoni nascosti.', cost: -1, fit: { ...L, id: 'leo-oro', top: 0xc9962e, trim: 0x6f4d12, pants: 0x1b1a18, boots: 0xe0b040, scarf: 0x2a1c10, led: 0xffd35a } },
];
export const leoFit = (): Outfit => (LOOKS.find((l) => l.id === save.d.look) ?? LOOKS[0]).fit;
