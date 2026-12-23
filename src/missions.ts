import type { Game } from './game';
import type { SoldierKind } from './actors';
import { Soldier } from './actors';
import { Cobra, Croc, Panther, Shark } from './animals';
import type { Country } from './countries';
import { FORT, HELIPAD, PIAZZA, type GameMap } from './maps';
import { dist2D, euro, pick, rand, v3, type V3 } from './util';
import { save } from './weapons';
import { sfx } from './audio';

/** Le missioni sono coroutine: ogni `yield` attende il fotogramma successivo. */
export type Script = Generator<void, void, void>;
export interface Mission {
  title: string;
  short: string;
  map: GameMap['kind'];
  env: string;
  reward: number;
  run(g: Game, cp: number): Script;
}

function* wait(g: Game, t: number): Script {
  const e = g.time + t;
  while (g.time < e) yield;
}
const near = (g: Game, p: V3, r: number) => dist2D(g.player.pos, p) < r;
const mix = (n: number, ...k: SoldierKind[]) => Array.from({ length: n }, (_, i) => k[i % k.length]);

function* reach(g: Game, p: V3, r: number, text: string): Script {
  g.objective = p;
  g.fx.marker(p);
  while (!near(g, p, r)) {
    g.ui.goal(text, `${Math.round(dist2D(g.player.pos, p))} m`);
    yield;
  }
  g.objective = null;
  g.fx.marker(null);
}
/** Attende l'eliminazione di tutti i nemici con una certa etichetta. */
function* clear(g: Game, tag: string, text: string, at?: V3): Script {
  if (at) g.objective = at;
  let n: number;
  while ((n = g.left(tag)) > 0) {
    if (at) g.fx.marker(near(g, at, 26) ? null : at);
    g.ui.goal(text, `Nemici rimasti: ${n}`);
    yield;
  }
  g.objective = null;
  g.fx.marker(null);
}
function refill(g: Game, n: number) {
  const have = g.actors.filter((a) => a.team === 'a' && !a.dead).length;
  if (have < n) g.allies(n - have);
}
function supplies(g: Game, x: number, z: number) {
  g.pickup('medikit', x, z);
  g.pickup('corazza', x + 1.6, z);
}

const m1: Mission = {
  title: 'Guerra urbana', short: 'Riconquista le strade di Leonese con la tua banda.', map: 'citta', env: 'tramonto', reward: 3000,
  *run(g, cp) {
    const s = [[0, 104, Math.PI], [0, 44, Math.PI], [-14, -14, -2.3], [0, -22, Math.PI]][cp];
    g.player.reset(s[0], s[1], s[2]);
    g.allies(4);
    if (cp < 1) {
      const P = v3(0, 0, 56);
      g.squad(mix(6, 'fante'), 0, 54, 9, false, 'a1');
      g.ui.say('Leonardo', 'Ragazzi, oggi ci riprendiamo casa nostra. Coperture e avanti!', 5);
      supplies(g, 3, 84);
      yield* clear(g, 'a1', 'Libera l\'avamposto di Via del Mercato', P);
      g.ui.say('Leonardo', 'Avamposto libero! Prossima fermata: la mia piazza.', 4);
    }
    if (cp < 2) {
      g.checkpoint = 1;
      refill(g, 4);
      supplies(g, 2, 30);
      g.squad(mix(4, 'fante'), 0, 2, 9, false, 'a2');
      g.squad(['fante', 'fante', 'pesante', 'fante', 'corridore'], PIAZZA.x, PIAZZA.z + 9, 9, false, 'a2');
      yield* clear(g, 'a2', 'Conquista Piazza Leonardo', PIAZZA);
      g.ui.say('Soldato', 'Capo, ne arrivano altri da tutte le strade!', 4);
    }
    if (cp < 3) {
      g.checkpoint = 2;
      refill(g, 4);
      supplies(g, PIAZZA.x + 9, PIAZZA.z + 3);
      const waves: SoldierKind[][] = [mix(6, 'fante', 'corridore'), mix(8, 'fante', 'fante', 'corridore'), [...mix(6, 'fante', 'corridore'), 'pesante', 'pesante']];
      for (let i = 0; i < waves.length; i++) {
        g.ui.banner(`Ondata ${i + 1} di ${waves.length}`);
        yield* wait(g, 3);
        g.wave(waves[i], 'w' + i, 30, 50, PIAZZA);
        yield* clear(g, 'w' + i, `Difendi la piazza: ondata ${i + 1} di ${waves.length}`);
        supplies(g, PIAZZA.x + rand(-9, 9), PIAZZA.z + 9);
      }
      g.ui.say('Leonardo', 'Sento un motore pesante. È il loro blindato: abbattiamolo!', 4);
    }
    g.checkpoint = 3;
    refill(g, 4);
    const t = g.struct('blindato', 0, 0, -78, 0, 'apc');
    g.squad(mix(5, 'fante', 'corridore'), 0, -64, 9, true, 'g3');
    g.ui.boss(t);
    yield* clear(g, 'apc', 'Distruggi il blindato in Corso Leonese', t.pos);
    g.ui.boss(null);
    yield* clear(g, 'g3', 'Elimina gli ultimi nemici');
    g.ui.say('Leonardo', 'Le strade sono nostre. Ma stanotte torneranno.', 4);
    yield* wait(g, 2);
    g.victory(m1.reward);
  },
};

const m2: Mission = {
  title: 'Sopravvivenza notturna', short: 'Blackout e nebbia fitta: resisti fino all\'estrazione.', map: 'citta', env: 'blackout', reward: 4000,
  *run(g, cp) {
    g.player.reset(-29, -14, 0);
    g.player.torch = true;
    g.allies(2);
    const total = 5;
    if (cp < 1) {
      g.ui.say('Leonardo', `Hanno tolto la corrente a tutta la città. Torce accese${g.input.touch ? '' : ': F'}.`, 5);
      g.ui.goal('Preparati: arrivano nel buio', g.input.touch ? 'Il pulsante Torcia la accende e la spegne' : 'F accende e spegne la torcia');
      yield* wait(g, 6);
    }
    for (let i = Math.min(cp, 4); i < total; i++) {
      g.checkpoint = i;
      g.ui.banner(`Ondata ${i + 1} di ${total}`);
      sfx.impact();
      supplies(g, PIAZZA.x + rand(-9, 9), PIAZZA.z + pick([-9, 9]));
      yield* wait(g, 3);
      const k = [...mix(5 + i * 2, 'corridore', 'corridore', 'fante'), ...mix(Math.max(0, i - 1), 'pesante')];
      g.wave(k, 'n' + i, 24, 42, PIAZZA);
      const end = g.time + 60;
      let n: number;
      while ((n = g.left('n' + i)) > 0 && g.time < end) {
        g.ui.goal(`Sopravvivi: ondata ${i + 1} di ${total}`, `Nemici: ${n} · Prossima ondata tra ${Math.ceil(end - g.time)} s`);
        yield;
      }
    }
    g.ui.say('Pilota', 'Leonardo, sono all\'eliporto a nord-est. Muoviti, non resto a lungo!', 6);
    const h = g.spawnHeli(HELIPAD.x, HELIPAD.y, HELIPAD.z);
    h.power = 0.7;
    g.wave(mix(6, 'corridore', 'fante'), 'x', 26, 44);
    let next = g.time + 16;
    const P = v3(HELIPAD.x, 0, HELIPAD.z);
    g.objective = P;
    g.fx.marker(P);
    while (!near(g, P, 5.5)) {
      h.power = 0.7;
      if (Math.random() < 0.2) g.fx.smoke.emit(P.x - 7, 0.5, P.z + 7, rand(-0.5, 0.5), 3, rand(-0.5, 0.5), 0.2, 1, 0.4, 0.6, 1, 3, 1.6);
      if (g.time > next && g.left('x') < 9) { next = g.time + 14; g.wave(mix(3, 'corridore'), 'x', 24, 40); }
      g.ui.goal('Raggiungi l\'elicottero di estrazione', `${Math.round(dist2D(g.player.pos, P))} m · segui il fumo verde`);
      yield;
    }
    g.fx.marker(null);
    g.victory(m2.reward);
  },
};

const m3: Mission = {
  title: 'Volo in elicottero', short: 'Prendi i comandi e distruggi le difese nemiche dal cielo.', map: 'citta', env: 'volo', reward: 5000,
  *run(g, cp) {
    const h = g.spawnHeli(HELIPAD.x, HELIPAD.y, HELIPAD.z);
    g.player.reset(HELIPAD.x, HELIPAD.z, -2.35);
    g.player.board(h);
    if (cp > 0) { h.pos.y = 45; h.landed = false; h.power = 1; }
    g.ui.say('Leonardo', `Tieni premuto ${g.input.touch ? 'Sali' : 'E'} per salire. Oggi il cielo di Leonese è mio.`, 5);
    if (cp < 1) {
      g.struct('antiaerea', -58, 0, 29, 0, 't');
      g.struct('antiaerea', 58, 0, 29, 0, 't');
      g.struct('antiaerea', -116, 0, -29, 0, 't');
      g.struct('radar', 0, 0, 29, 0, 't');
      g.struct('radar', 0, 0, -87, 0, 't');
      g.struct('motovedetta', -30, -1.5, -160, 0, 't');
      g.struct('motovedetta', 60, -1.5, -172, 0, 't');
      g.squad(mix(4, 'fante'), -58, 20, 8, false, 'fanti');
      g.squad(mix(4, 'fante'), 0, -78, 8, false, 'fanti');
      let n: number;
      while ((n = g.left('t')) > 0) {
        const live = g.actors.filter((a) => a.tag === 't' && !a.dead).sort((a, b) => dist2D(a.pos, h.pos) - dist2D(b.pos, h.pos));
        g.objective = live[0].pos;
        g.ui.goal('Distruggi le difese nemiche', `Obiettivi rimasti: ${n} · più vicino: ${live[0].name}, ${Math.round(dist2D(live[0].pos, h.pos))} m`);
        yield;
      }
      h.hp = Math.min(h.maxHp, h.hp + 200);
    }
    g.checkpoint = 1;
    g.ui.say('Radio', 'Attento! Due elicotteri nemici in avvicinamento!', 4);
    g.enemyHeli(-150, 55, -90, 'eli');
    g.enemyHeli(-140, 50, 100, 'eli');
    while (g.left('eli') > 0) {
      const live = g.actors.filter((a) => a.tag === 'eli' && !a.dead);
      g.objective = live[0].pos;
      g.ui.goal('Abbatti gli elicotteri nemici', `Rimasti: ${live.length}`);
      yield;
    }
    g.ui.say('Leonardo', 'Cielo pulito. Torno alla base.', 4);
    const P = v3(HELIPAD.x, 0, HELIPAD.z);
    g.objective = P;
    g.fx.marker(P);
    while (!(h.landed && near(g, P, 9))) {
      g.ui.goal('Atterra sull\'eliporto', `${Math.round(dist2D(h.pos, P))} m · quota ${Math.max(0, Math.round(h.altitude))} m · ${g.input.touch ? 'tieni premuto Scendi' : 'Q per scendere'}`);
      yield;
    }
    g.fx.marker(null);
    g.victory(m3.reward);
  },
};

const m4: Mission = {
  title: 'Il Boss della Piscina', short: 'Squalo, coccodrillo, cobra, pantera… e il Barone.', map: 'piscina', env: 'piscina', reward: 7000,
  *run(g, cp) {
    g.player.reset(0, 29, Math.PI);
    const b = g.soldier('barone', 0, -27, false, 'boss');
    b.passive = b.invulnerable = true;
    b.pos.y = 1;
    b.yaw = 0;
    const shark = g.add(new Shark(g));
    supplies(g, -12, 27);
    supplies(g, 30, 8);
    if (cp < 1) {
      g.ui.say('Il Barone', 'Benvenuto nella mia piscina, Leonardo. I miei cuccioli non mangiano da ieri!', 6);
      g.ui.goal('Sopravvivi alle belve', 'Stai lontano dal bordo: lo squalo salta fuori');
      yield* wait(g, 3.5);
      g.add(new Croc(g)).tag = 'b1';
      g.add(new Cobra(g, -26, -8)).tag = 'b1';
      g.add(new Cobra(g, 26, -10)).tag = 'b1';
      yield* clear(g, 'b1', 'Neutralizza coccodrillo e cobra reali');
      supplies(g, 12, 27);
    }
    if (cp < 2) {
      g.checkpoint = 1;
      g.ui.say('Il Barone', 'Non male. Ma lei non l\'hai sentita arrivare, vero?', 5);
      yield* wait(g, 2);
      g.add(new Panther(g, -34, -24)).tag = 'b2';
      g.add(new Panther(g, 34, -24)).tag = 'b2';
      if (cp > 0) g.add(new Cobra(g, 0, -20)).tag = 'b2';
      yield* clear(g, 'b2', 'Neutralizza le pantere nere');
      supplies(g, 0, 28);
    }
    g.checkpoint = 2;
    g.ui.banner('BOSS: IL BARONE');
    sfx.impact();
    g.ui.say('Il Barone', 'Basta giochi. Adesso te la vedi con me!', 4);
    b.passive = b.invulnerable = false;
    b.alert = true;
    g.ui.boss(b);
    let called = 0;
    while (!b.dead) {
      if (called < 1 && b.hp < b.maxHp * 0.6) { called = 1; g.add(new Croc(g)).tag = 'b3'; g.ui.say('Il Barone', 'Bestiolina, a cuccia no: a pranzo!', 3); supplies(g, -30, 8); }
      if (called < 2 && b.hp < b.maxHp * 0.3) { called = 2; g.add(new Panther(g, 30, -24)).tag = 'b3'; g.ui.say('Il Barone', 'Finiscilo, ombra nera!', 3); supplies(g, 30, 12); }
      g.objective = b.pos;
      g.ui.goal('Sconfiggi il Barone', shark.dead ? 'Attento ai razzi: muoviti' : 'Attento ai razzi e allo squalo');
      yield;
    }
    g.ui.boss(null);
    for (const a of g.actors) if (a.team === 'e' && !a.dead) { a.bounty = 0; a.hurt(1e6); }
    g.ui.say('Leonardo', 'Festa in piscina finita. Resta solo la Roccaforte.', 4);
    yield* wait(g, 2.5);
    g.victory(m4.reward);
  },
};

const m5: Mission = {
  title: 'La Presa Finale', short: 'Assalto alla Roccaforte: Leonese sarà tua.', map: 'citta', env: 'assalto', reward: 12000,
  *run(g, cp) {
    const s = [[0, -40, -1.8], [-40, -58, -1.6], [-58, -76, -2.4], [-58, -87, -1.57]][cp];
    g.player.reset(s[0], s[1], s[2]);
    g.allies(6);
    if (cp < 1) {
      g.ui.say('Leonardo', 'Tutta la banda è qui. Stanotte dormiamo nella Roccaforte!', 5);
      g.squad(['fante', 'fante', 'fante', 'pesante', 'corridore', 'fante', 'corridore', 'fante'], -54, -58, 13, false, 'f1');
      supplies(g, -22, -56);
      yield* clear(g, 'f1', 'Sfonda la linea in Via Bastione', v3(-54, 0, -58));
    }
    if (cp < 2) {
      g.checkpoint = 1;
      refill(g, 6);
      supplies(g, -46, -56);
      g.struct('generatore', -53, 0, -72, 0, 'gen');
      g.struct('generatore', -53, 0, -104, 0, 'gen');
      g.squad(mix(6, 'fante', 'corridore'), -58, -88, 10, true, 'f2');
      g.ui.say('Soldato', 'Il cancello è alimentato da due generatori. Facciamoli saltare!', 5);
      while (g.left('gen') > 0) {
        const t = g.actors.find((a) => a.tag === 'gen' && !a.dead)!;
        g.objective = t.pos;
        g.ui.goal('Distruggi i generatori del cancello', `Rimasti: ${g.left('gen')}`);
        yield;
      }
    }
    yield* wait(g, 0.8);
    g.openGate(true);
    if (cp < 3) {
      g.checkpoint = 2;
      g.ui.say('Leonardo', 'Cancello aperto! Dentro, dentro, dentro!', 4);
      refill(g, 6);
      supplies(g, -60, -92);
      yield* wait(g, 0.5);
      g.squad(['pesante', 'fante', 'fante', 'fante', 'pesante', 'fante', 'fante', 'corridore', 'corridore'], FORT.x + 8, FORT.z, 13, true, 'f3');
      yield* clear(g, 'f3', 'Conquista il cortile della Roccaforte', v3(FORT.x + 9, 0, FORT.z));
      yield* clear(g, 'f2', 'Elimina i difensori rimasti');
    }
    g.checkpoint = 3;
    refill(g, 6);
    supplies(g, FORT.x + 15, FORT.z + 6);
    g.map.nav.flow(g.player.pos.x, g.player.pos.z);
    const b = g.soldier('comandante', FORT.x + 1, FORT.z + 4, true, 'boss');
    g.ui.banner('COMANDANTE FERRO');
    sfx.impact();
    g.ui.boss(b);
    g.ui.say('Comandante Ferro', 'Leonese è mia, ragazzino. Vieni a prendertela!', 5);
    let ph = 0;
    while (!b.dead) {
      if (ph < 2 && b.hp < b.maxHp * [0.66, 0.33][ph]) {
        b.invulnerable = true;
        g.ui.say('Comandante Ferro', ph ? 'Tutti gli uomini su di loro!' : 'Guardie! Scudo attivo!', 4);
        g.wave(ph ? ['pesante', 'pesante', 'corridore', 'corridore', 'fante'] : ['fante', 'fante', 'corridore', 'corridore'], 'r' + ph, 14, 34);
        supplies(g, FORT.x + 12, FORT.z - 8);
        while (g.left('r' + ph) > 0) {
          g.ui.goal('Il comandante ha lo scudo: elimina le guardie', `Guardie rimaste: ${g.left('r' + ph)}`);
          yield;
        }
        b.invulnerable = false;
        g.ui.toast('Scudo disattivato: colpisci il comandante!', 3);
        ph++;
      }
      g.objective = b.pos;
      g.ui.goal('Sconfiggi il Comandante Ferro', 'Usa le coperture e allontanati se carica l\'onda d\'urto');
      yield;
    }
    g.ui.boss(null);
    for (const a of g.actors) if (a.team === 'e' && !a.dead) a.hurt(1e6);
    g.ui.say('Leonardo', 'Leonese è nostra. E adesso… il mondo.', 5);
    yield* wait(g, 3);
    g.victory(m5.reward);
  },
};

export const MISSIONS = [m1, m2, m3, m4, m5];

const CROSS = [-116, -58, 0, 58, 116];

export function* openWorld(g: Game): Script {
  g.player.reset(-20, -10, 0.6);
  g.spawnHeli(HELIPAD.x, HELIPAD.y, HELIPAD.z);
  g.openGate(false);
  g.allies(2);
  g.ui.say('Leonardo', save.d.open ? 'La mia città. Ripulisco le strade e poi conquisto il resto del mondo.' : 'Un giro per Leonese a sistemare qualche pattuglia.', 5);
  let patrolT = 0, allyT = g.time + 20, opT = g.time + 10;
  let op: Script | null = null;
  for (;;) {
    const now = g.time;
    const p = g.player.pos;
    if (now > patrolT) {
      patrolT = now + 4;
      for (const a of g.actors) if (a.tag === 'pattuglia' && !a.dead && dist2D(a.pos, p) > 115) a.gone = true;
      if (g.left('pattuglia') < 8 && !(g.player.vehicle && p.y > 30)) {
        g.map.nav.flow(p.x, p.z);
        for (let i = 0; i < 12; i++) {
          const x = pick(CROSS) + rand(-4, 4), z = pick(CROSS) + rand(-4, 4), d = Math.hypot(x - p.x, z - p.z);
          if (d < 45 || d > 100) continue;
          g.squad(pick<SoldierKind[]>([mix(3, 'fante'), ['fante', 'fante', 'corridore'], ['fante', 'pesante'], mix(3, 'corridore')]), x, z, 5, false, 'pattuglia');
          break;
        }
      }
    }
    if (now > allyT) { allyT = now + 30; if (!g.player.vehicle) refill(g, 2); }
    if (op) {
      if (op.next().done) { op = null; opT = now + 12; }
    } else {
      g.ui.goal('Mondo aperto: esplora Leonese', g.input.touch ? (near(g, HELIPAD, 25) ? 'Avvicinati all\'elicottero per salire' : 'Elicottero all\'eliporto a nord-est') : near(g, HELIPAD, 25) ? 'G per salire sull\'elicottero' : 'M mappa mondo · B armeria · elicottero all\'eliporto a nord-est');
      if (now > opT) op = operation(g);
    }
    yield;
  }
}

function* operation(g: Game): Script {
  const p = g.player.pos;
  const spots = CROSS.flatMap((x) => CROSS.map((z) => v3(x, 0, z))).filter((q) => { const d = dist2D(q, p); return d > 45 && d < 130; });
  const at = pick(spots);
  const pay = 1500 + save.d.conquered.length * 40;
  const kind = pick(['avamposto', 'blindato', 'consegna'] as const);
  const id = 'op' + Math.floor(g.time);
  g.map.nav.flow(p.x, p.z);
  g.ui.banner('Nuova operazione');
  if (kind === 'avamposto') {
    g.squad(['fante', 'fante', 'fante', 'corridore', 'pesante'], at.x, at.z, 9, false, id);
    yield* clear(g, id, 'Operazione: smantella l\'avamposto', at);
  } else if (kind === 'blindato') {
    const q = v3(at.x, 0, at.z + (at.z > 60 ? -20 : 20));
    const t = g.struct('blindato', q.x, 0, q.z, 0, id);
    g.squad(mix(3, 'fante'), q.x, q.z, 8, false, id);
    yield* clear(g, id, 'Operazione: distruggi il blindato', t.pos);
    t.release();
  } else {
    const end = g.time + 40 + dist2D(p, at) / 3;
    g.fx.marker(at);
    g.objective = at;
    while (!near(g, at, 6)) {
      if (g.time > end) {
        g.fx.marker(null);
        g.objective = null;
        g.ui.toast('Tempo scaduto: il carico è perso');
        return;
      }
      g.ui.goal('Operazione: recupera il carico', `${Math.round(dist2D(p, at))} m · ${Math.ceil(end - g.time)} s`);
      yield;
    }
    g.fx.marker(null);
    g.wave(mix(4, 'corridore', 'fante'), id, 22, 40);
    yield* clear(g, id, 'Operazione: difendi il carico');
  }
  g.reward(pay, 'Operazione completata');
  g.ui.banner('Operazione completata', euro(pay));
  sfx.fanfare();
}

export function* conquest(g: Game, c: Country): Script {
  g.map.place = () => `Fronte: ${c.name}`;
  g.player.reset(0, 104, Math.PI);
  g.openGate(false);
  g.allies(3 + Math.min(3, Math.floor(save.d.conquered.length / 8)));
  const L = c.level;
  // le difese crescono con il livello del paese: servono armi potenziate
  const tough = (list: Soldier[]) => { for (const s of list) { s.hp = s.maxHp *= 0.85 + L * 0.13; s.mul = 0.8 + L * 0.07; } return list; };
  g.ui.say('Leonardo', `Banda di Leonese, siamo in ${c.region}. Obiettivo: ${c.name}!`, 5);
  tough(g.squad(mix(4 + Math.ceil(L / 3), 'fante', 'fante', 'corridore'), 0, 54, 10, false, 'c0'));
  supplies(g, 3, 84);
  yield* clear(g, 'c0', `Sfonda la prima linea: ${c.name}`, v3(0, 0, 56));
  refill(g, 3);
  supplies(g, 2, 30);
  yield* reach(g, PIAZZA, 13, 'Raggiungi la piazza centrale');
  const waves = 1 + Math.floor(L / 3);
  for (let i = 0; i < waves; i++) {
    g.ui.banner(`Contrattacco ${i + 1} di ${waves}`);
    yield* wait(g, 2);
    tough(g.wave([...mix(4 + Math.ceil(L / 2), 'fante', 'corridore'), ...mix(Math.floor((L + i) / 4), 'pesante')], 'c' + (i + 1), 28, 48, PIAZZA));
    yield* clear(g, 'c' + (i + 1), `Respingi il contrattacco ${i + 1} di ${waves}`);
    supplies(g, PIAZZA.x + 9, PIAZZA.z + rand(-6, 6));
  }
  if (L >= 6) {
    const t = g.struct('blindato', 0, 0, -20, 0, 'apc');
    t.hp = t.maxHp *= 0.7 + L * 0.06;
    g.ui.boss(t);
    yield* clear(g, 'apc', 'Distruggi il blindato', t.pos);
    g.ui.boss(null);
  }
  let k = 0, last = g.time;
  g.fx.marker(PIAZZA);
  g.objective = PIAZZA;
  while (k < 5) {
    if (near(g, PIAZZA, 13)) k += g.time - last;
    last = g.time;
    g.ui.goal('Resta in piazza e alza la bandiera di Leonese', `${Math.min(100, Math.round(k * 20))}%`);
    yield;
  }
  g.fx.marker(null);
  g.victory(c.reward);
}
