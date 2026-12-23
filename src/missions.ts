import type { Game } from './game';
import type { Soldier, SoldierKind } from './actors';
import { Cobra, Croc, Panther, Shark } from './animals';
import { freeRoam } from './activities';
import type { Country } from './countries';
import { FORT, HELIPAD, PIAZZA, SPOTS, type GameMap } from './maps';
import { clear, deliver, escort, chase, fail, free, gather, hold, hunter, mix, near, phone, race, reach, refill, steal, supplies, tail, talk, wait, type Goal, type Script } from './tasks';
import { dist2D, pick, rand, v3 } from './util';
import { save } from './weapons';
import { sfx } from './audio';

export type { Script } from './tasks';
export interface Mission {
  title: string;
  short: string;
  map: GameMap['kind'];
  env: string;
  reward: number;
  run(g: Game, cp: number): Script;
}
/** Davanti all'eliporto, sul marciapiede: qui si incontra Rocco. */
const BASE = v3(80, 0, -68.6);
const BASE_ROAD = v3(80, 0, -63.4);
const P = SPOTS.piazza;
/** Un obiettivo che, se fallisce, chiude la missione. */
function* must(g: Game, t: Goal, why: string): Script {
  if (!(yield* t)) yield* fail(g, why);
}

const m1: Mission = {
  title: 'Casa nostra', short: 'Ruba un\'auto, corri da Mara e riprenditi la piazza.', map: 'citta', env: 'tramonto', reward: 3000,
  *run(g, cp) {
    const s = [[P.x, P.z, 0], [-30, -9, 0], [48.6, 36, Math.PI / 2], [4, 72, Math.PI], [P.x, P.z, Math.PI]][cp];
    g.player.reset(s[0], s[1], s[2]);
    g.traffic = 6;
    g.crowd = 8;
    const car = cp < 2 ? g.car('berlina', -30, -5.75, -Math.PI / 2, 0x7f1f2a) : null;
    if (cp < 1) {
      yield* talk(g, P, 0, ['tano', 'nico'], [
        ['tano', 'Leonardo, guardati intorno. Questa piazza porta il tuo nome.', 'alto'],
        ['tano', 'Ma da stamattina gli uomini di Ferro fermano la gente e chiedono il pizzo perfino al gelataio.'],
        ['leo', 'Ferro. Quello del cortile della scuola, nel 2009.'],
        ['nico', 'Proprio lui, capo. Il bullo che ti rubava la merenda. Adesso si fa chiamare "Comandante".'],
        ['leo', 'A tredici anni ho abbassato la testa. Adesso ne ho trentuno e ho una banda intera.'],
        ['tano', 'Prima regola: un boss non va a piedi. Passa da Mara, all\'Officina. Ti serve gente fidata.'],
        ['nico', 'Lì c\'è una berlina rossa. Il proprietario è un amico di Ferro. Cioè… era sua.'],
      ], true);
      yield* must(g, steal(g, car!, 'Ruba la berlina rossa'), 'L\'auto è distrutta');
    }
    if (cp < 2) {
      g.checkpoint = 1;
      if (cp === 1) g.player.enterCar(car!);
      g.ui.say('Nico', 'Mara chiude tra poco! Passa dai checkpoint e fai fischiare le gomme!', 5);
      yield* must(g, race(g, [v3(-58, 0, 0), v3(-58, 0, 50), v3(0, 0, 58), v3(44, 0, 58), SPOTS.officina], 50, 9, 'Corri all\'Officina di Mara'), 'Mara ha chiuso l\'officina');
      if (g.player.car) { g.player.car.vel.multiplyScalar(0.2); g.player.exitCar(true); }
      g.player.pos.set(48.6, 0.16, 36);
    }
    if (cp < 3) {
      g.checkpoint = 2;
      if (cp < 2) yield* talk(g, v3(48.4, 0, 36), Math.PI / 2, ['mara'], [
        ['mara', 'Leonardo! Hai parcheggiato sopra il mio piede. Quasi.', 'largo'],
        ['leo', 'Mara, mi serve la tua officina. E la tua testa.'],
        ['mara', 'La testa costa di più. Però Ferro mi ha portato via tre casse di attrezzi: riportamele e siamo a posto.'],
        ['leo', 'Dove le tiene?'],
        ['mara', 'All\'avamposto di Via del Mercato. Portati i ragazzi: loro non bussano.'],
      ]);
      refill(g, 4);
      g.squad(mix(6, 'fante', 'fante', 'corridore'), 0, 56, 10, false, 'a1');
      supplies(g, 9.4, 70);
      yield* clear(g, 'a1', 'Libera l\'avamposto di Via del Mercato', v3(0, 0, 58));
      g.ui.say('Leonardo', 'Avamposto libero! Adesso le casse di Mara.', 4);
      yield* gather(g, 'cassa', [free(g, -9, 49, 3), free(g, 9, 68, 3), free(g, -20, 58, 4)], 'Recupera le casse di Mara');
      yield* phone(g, [
        ['mara', 'Tutte e tre? Allora sei affidabile. Sono dei vostri.'],
        ['nico', 'Capo! CAPO! Ferro ha saputo tutto: sta mandando i suoi in piazza!'],
        ['leo', 'Che nessuno tocchi il leone di bronzo. Arrivo.'],
      ]);
    }
    if (cp < 4) {
      g.checkpoint = 3;
      refill(g, 4);
      g.car('suv', 5.75, 40, Math.PI, 0x2c4434);
      yield* must(g, reach(g, v3(-29, 0, -8), 15, 'Torna in Piazza Leonardo: prendi un\'auto', 100), 'La piazza è caduta');
    }
    g.checkpoint = 4;
    if (g.player.car) g.player.exitCar(true);
    g.traffic = 0;
    refill(g, 4);
    supplies(g, PIAZZA.x + 9, PIAZZA.z + 3);
    g.ui.banner('Difendi la piazza!');
    yield* hold(g, PIAZZA, 24, 45, 'Difendi Piazza Leonardo', mix(5, 'fante', 'corridore'), 'w', 12, 10);
    yield* clear(g, 'w', 'Caccia gli ultimi uomini di Ferro');
    yield* talk(g, P, 0, ['nico', 'mara', 'tano'], [
      ['nico', 'Scappano! Uno ha perso perfino una scarpa!', 'largo'],
      ['mara', 'Numero quarantadue. La metto in vetrina.'],
      ['tano', 'Bravo, ragazzo. Ma Ferro non perde mai senza fare dispetti.'],
      ['leo', 'Che ci provi. Da oggi a Leonese nessuno abbassa più la testa.'],
    ]);
    g.victory(m1.reward);
  },
};

const m2: Mission = {
  title: 'La notte senza luce', short: 'Blackout: trova i fusibili, proteggi Mara, scappa nella notte.', map: 'citta', env: 'blackout', reward: 4000,
  *run(g, cp) {
    const BOX = v3(49.5, 0, -29), s = [[P.x, P.z, 0], [44, -52.2, Math.PI], [54, -29, 0]][cp];
    g.player.reset(s[0], s[1], s[2]);
    g.player.torch = true;
    const box = g.prop('centralina', BOX.x, BOX.z, 0);
    box.rotation.y = Math.PI / 2;
    g.map.col.add(BOX.x, BOX.z, 0.9, 1.6, 0, 2.1);
    if (cp < 1) {
      yield* talk(g, P, 0, ['mara', 'tano'], [
        ['tano', 'Chi ha spento Leonese? Non vedo nemmeno i miei baffi!', 'largo'],
        ['mara', 'Ferro ha rubato i fusibili della centralina. Niente luce, niente radio, niente gelato.'],
        ['leo', 'Il gelato è una faccenda seria. Dove sono?'],
        ['mara', 'Li hanno buttati in giro per la città. Brillano di azzurro: con la torcia li vedi.'],
        ['tano', 'Attento, ragazzo. Al buio i suoi uomini si muovono come gatti.'],
      ], true);
      g.allies(2);
      g.ui.say('Leonardo', `Torce accese${g.input.touch ? '' : ' (tasto F)'}. State vicini.`, 4);
      const pts = [free(g, -49, 18, 4), free(g, 9.5, -46, 4), free(g, 9.5, 34, 4)];
      for (const p of pts) g.squad(mix(3, 'corridore', 'fante'), p.x, p.z, 9, false, 'n');
      supplies(g, -9.5, 9.5);
      yield* gather(g, 'fusibile', pts, 'Trova i fusibili nel buio');
      g.ui.say('Mara', 'Li hai! Ti aspetto alla centralina di Via dei Mille.', 5);
      yield* reach(g, v3(54, 0, -29), 6, 'Porta i fusibili alla centralina');
      if (g.player.car) g.player.exitCar(true);
    }
    if (cp < 2) {
      g.checkpoint = 1;
      refill(g, 3);
      const mara = g.npc('mara', 51.4, -29, -Math.PI / 2);
      supplies(g, 50, -20);
      g.ui.say('Mara', 'Mi serve un minuto. Voi tenetemi lontani quei brutti ceffi!', 5);
      yield* hold(g, v3(54, 0, -29), 15, 45, 'Proteggi Mara mentre ripara la luce', mix(4, 'corridore', 'corridore', 'fante'), 'x', 10, 9);
      g.unprop(mara);
      g.mood('notte');
      sfx.fanfare();
      g.ui.banner('Luce!');
      g.fx.sparks(v3(BOX.x, 2.4, BOX.z), 30, 0x58d8ff, 6);
      yield* clear(g, 'x', 'Elimina chi è rimasto');
      yield* talk(g, v3(50.2, 0, -36), 0, ['mara'], [
        ['mara', 'E luce fu! Applausi, prego.', 'largo'],
        ['leo', 'Sei un genio. Perché sento dei motori?'],
        ['mara', 'Perché adesso ci vedono anche loro. Rocco ci aspetta all\'eliporto: guida tu, io chiudo gli occhi.'],
      ]);
    }
    g.checkpoint = 2;
    if (cp > 1) g.mood('notte');
    const c = g.car('suv', 63.75, -29, Math.PI, 0x24405c);
    c.hp = c.maxHp = 700;
    yield* must(g, steal(g, c, 'Sali sul fuoristrada con Mara'), 'Il fuoristrada è distrutto');
    g.later(2, () => { if (g.mode === 'play') hunter(g, 'inseg'); });
    g.later(9, () => { if (g.mode === 'play') hunter(g, 'inseg'); });
    g.ui.say('Mara', 'Ci seguono! Non passare di lì, è bloccato… fai il giro largo!', 5);
    yield* must(g, race(g, [v3(58, 0, 0), v3(100, 0, 0), v3(116, 0, -30), v3(110, 0, -58)], 48, 8, 'Semina gli inseguitori'), 'Vi hanno raggiunti');
    yield* must(g, deliver(g, c, BASE_ROAD, 'Raggiungi l\'eliporto', 45), 'Vi hanno raggiunti');
    g.sweep('inseg');
    g.player.exitCar(true);
    yield* talk(g, BASE, Math.PI, ['mara', 'rocco'], [
      ['mara', 'Siamo vivi? Posso aprire gli occhi?', 'largo'],
      ['rocco', 'Io sono Rocco. Quello lì è il mio elicottero. Si chiama Gina.'],
      ['leo', 'Rocco, sai far volare la Gina sopra le navi di Ferro?'],
      ['rocco', 'Se mi trovi il carburante, la Gina vola anche sopra la luna.'],
    ]);
    g.victory(m2.reward);
  },
};

const m3: Mission = {
  title: 'Furto e volo', short: 'Pedina il corriere, ruba il carburante e prendi il cielo.', map: 'citta', env: 'volo', reward: 5000,
  *run(g, cp) {
    const s = [[74, -66.5, 0], [29, 70, Math.PI], [HELIPAD.x, HELIPAD.z, -2.35], [HELIPAD.x, HELIPAD.z, -2.35]][cp];
    g.player.reset(s[0], s[1], s[2]);
    g.crowd = cp < 2 ? 8 : 0;
    g.traffic = cp < 2 ? 5 : 3;
    const h = g.spawnHeli(HELIPAD.x, HELIPAD.y, HELIPAD.z);
    let van = null as ReturnType<Game['car']> | null;
    if (cp < 1) {
      yield* talk(g, BASE, Math.PI, ['rocco', 'nico'], [
        ['rocco', 'Gina è pronta. Il serbatoio invece è asciutto come il deserto.', 'largo'],
        ['nico', 'Il carburante ce l\'ha Ferro! C\'è un furgone che va al deposito proprio adesso.'],
        ['leo', 'Allora lo seguiamo fino a casa.'],
        ['rocco', 'Non farti vedere, però. Se ti scopre, cambia strada e addio serbatoio.'],
      ], true);
      const my = g.car('sportiva', 74, -63.75, -Math.PI / 2, 0x15171a);
      van = g.car('furgone', 30, -60.7, -Math.PI / 2, 0x6a4a32);
      yield* must(g, steal(g, my, 'Sali sulla Falco GT'), 'L\'auto è distrutta');
      van.setNodes([v3(30, 0, -58), v3(0, 0, -58), v3(0, 0, 0), v3(-58, 0, 0), v3(-58, 0, 58), v3(0, 0, 58), v3(24, 0, 58)]);
      van.lawful = false;
      yield* must(g, tail(g, van, 'Segui il furgone del carburante'), 'Il furgone è sparito nel traffico');
      van.driver = 'nessuno';
      yield* phone(g, [
        ['nico', 'È il deposito dello Scalo Merci! Guarda quante guardie, capo.'],
        ['leo', 'Il furgone è pieno e ha le chiavi nel cruscotto. Che gentili.'],
      ]);
    }
    if (cp < 2) {
      g.checkpoint = 1;
      van ??= g.car('furgone', 24, 60.7, Math.PI / 2, 0x6a4a32);
      van.sealed = false;
      van.hp = van.maxHp = 850;
      refill(g, 3);
      g.squad(['fante', 'fante', 'pesante', 'corridore', 'fante'], van.pos.x, 62, 11, false, 'dep');
      supplies(g, 14, 48.5);
      yield* must(g, steal(g, van, 'Ruba il furgone del carburante'), 'Il carburante è saltato in aria');
      g.ui.say('Leonardo', 'Preso! Rocco, scalda la Gina: arrivo con la spesa.', 4);
      g.later(3, () => { if (g.mode === 'play') hunter(g, 'inseg'); });
      yield* must(g, deliver(g, van, BASE_ROAD, 'Porta il carburante all\'eliporto', 120), van.dead ? 'Il carburante è saltato in aria' : 'Troppo tardi: la nave di Ferro è salpata');
      g.sweep('inseg');
      g.sweep('dep');
      g.player.exitCar(true);
      yield* talk(g, BASE, Math.PI, ['rocco'], [
        ['rocco', 'Senza una goccia versata! Gina, bevi piano.', 'largo'],
        ['leo', 'Adesso tocca a me guidare. Dove sono le difese di Ferro?'],
        ['rocco', 'Contraerea in città, motovedette a nord. E occhio: anche lui ha degli elicotteri.'],
      ]);
      g.player.pos.set(HELIPAD.x, 0.35, HELIPAD.z);
    }
    for (const a of g.actors) if (a.team === 'a' && !(a as Soldier).riding) a.gone = true;
    g.crowd = 0;
    g.player.yaw = -2.35;
    g.player.board(h);
    if (cp > 2) { h.pos.y = 45; h.landed = false; h.power = 1; }
    if (cp < 3) {
      g.checkpoint = 2;
      g.ui.say('Leonardo', `Tieni premuto ${g.input.touch ? 'Sali' : 'E'} per salire. Oggi il cielo di Leonese è mio.`, 5);
      g.struct('antiaerea', -58, 0, 29, 0, 't');
      g.struct('antiaerea', 58, 0, 29, 0, 't');
      g.struct('radar', 0, 0, -87, 0, 't');
      g.struct('motovedetta', -30, -1.5, -160, 0, 't');
      g.struct('motovedetta', 60, -1.5, -172, 0, 't');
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
    g.checkpoint = 3;
    g.ui.say('Rocco', 'Attento! Due elicotteri nemici in avvicinamento!', 4);
    g.enemyHeli(-150, 55, -90, 'eli');
    g.enemyHeli(-140, 50, 100, 'eli');
    while (g.left('eli') > 0) {
      const live = g.actors.filter((a) => a.tag === 'eli' && !a.dead);
      g.objective = live[0].pos;
      g.ui.goal('Abbatti gli elicotteri nemici', `Rimasti: ${live.length}`);
      yield;
    }
    g.ui.say('Leonardo', 'Cielo pulito. Riporto la Gina a casa.', 4);
    const pad = v3(HELIPAD.x, 0, HELIPAD.z);
    g.objective = pad;
    g.fx.marker(pad);
    while (!(h.landed && near(g, pad, 9))) {
      g.ui.goal('Atterra sull\'eliporto', `${Math.round(dist2D(h.pos, pad))} m · quota ${Math.max(0, Math.round(h.altitude))} m · ${g.input.touch ? 'tieni premuto Scendi' : 'Q per scendere'}`);
      yield;
    }
    g.fx.marker(null);
    yield* talk(g, BASE, Math.PI, ['rocco', 'mara'], [
      ['rocco', 'Un solo graffio! La Gina ti adora.', 'largo'],
      ['mara', 'Leo, dalla radio di Ferro: chi paga tutto è un certo Barone. Ha una villa con piscina.'],
      ['leo', 'Una piscina? Porto il costume.'],
      ['mara', 'Porta anche il fucile. Dicono che in quella piscina non ci siano paperelle.'],
    ]);
    g.victory(m3.reward);
  },
};

const m4: Mission = {
  title: 'Il Boss della Piscina', short: 'Belve, valvole e segreti nella villa del Barone.', map: 'piscina', env: 'piscina', reward: 7000,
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
      yield* talk(g, v3(0, 0, 22.4), 0, ['nico'], [
        ['nico', 'Capo, in quell\'acqua c\'è una pinna. Le piscine normali non hanno la pinna.', 'alto'],
        ['barone', 'Benvenuto, Leonardo! Ti piacciono i miei cuccioli? Non mangiano da ieri.'],
        ['leo', 'Barone, sei tu che paghi Ferro?'],
        ['barone', 'Io pago tutti. Con Leonese in mano mia, ogni nave del Mediterraneo dovrà chiedermi permesso.'],
        ['nico', 'Io… ti aspetto in macchina. Per sicurezza. Della macchina.'],
      ], true);
      g.ui.say('Leonardo', 'Lontano dal bordo: lo squalo salta fuori.', 5);
      g.add(new Croc(g)).tag = 'b1';
      g.add(new Cobra(g, -26, -8)).tag = 'b1';
      g.add(new Cobra(g, 26, -10)).tag = 'b1';
      yield* clear(g, 'b1', 'Neutralizza coccodrillo e cobra reali');
      supplies(g, 12, 27);
    }
    if (cp < 2) {
      g.checkpoint = 1;
      g.ui.say('Mara', 'Leo, ho la pianta della villa: quattro valvole chiudono lo squalo nella sua gabbia!', 6);
      g.add(new Panther(g, -34, -24)).tag = 'b2';
      const vs = [v3(-24.4, 0, 15), v3(24.4, 0, 15), v3(24.4, 0, -14.4), v3(-24.4, 0, -14.4)].map((p) => ({ p, m: g.prop('valvola', p.x, p.z, 0), k: 0 }));
      let last = g.time, left = vs.length;
      while (left > 0) {
        const dt = g.time - last, open = vs.filter((v) => v.k < 2.2).sort((a, c) => dist2D(a.p, g.player.pos) - dist2D(c.p, g.player.pos)), v = open[0];
        last = g.time;
        const on = near(g, v.p, 2.1);
        if (on) { v.k += dt; v.m.rotation.y += dt * 5; }
        g.objective = v.p;
        g.fx.marker(on ? null : v.p);
        g.ui.goal('Chiudi le valvole della vasca', on ? `Gira! ${Math.min(100, Math.round((v.k / 2.2) * 100))}%` : `Rimaste: ${left} · ${Math.round(dist2D(v.p, g.player.pos))} m`);
        if (v.k >= 2.2) {
          left--;
          sfx.check();
          g.fx.splash(v.p, 16);
          if (left === 2) { g.ui.say('Il Barone', 'Giù le mani dalle mie valvole! Ombra, pensaci tu!', 4); g.add(new Panther(g, 34, -24)).tag = 'b2'; }
        }
        yield;
      }
      g.objective = null;
      if (!shark.dead) { shark.gone = true; g.fx.splash(v3(shark.pos.x, 0, shark.pos.z), 40, 2); sfx.splash(); }
      g.ui.banner('Squalo in gabbia!');
      yield* clear(g, 'b2', 'Neutralizza le pantere nere');
      supplies(g, 0, 28);
    } else shark.gone = true;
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
      g.ui.goal('Sconfiggi il Barone', 'Schiva i razzi: muoviti sempre');
      yield;
    }
    g.ui.boss(null);
    for (const a of g.actors) if (a.team === 'e' && !a.dead) { a.bounty = 0; a.hurt(1e6); }
    yield* wait(g, 2.2);
    yield* talk(g, v3(0, 0, 22.4), 0, ['barone', 'nico'], [
      ['barone', 'Mi arrendo! Prendi la villa, prendi tutto! Ma non dire allo squalo che ho perso.', 'largo'],
      ['leo', 'Dimmi dov\'è Ferro.'],
      ['barone', 'Chiuso nella Roccaforte. Il cancello è d\'acciaio: a mani nude non lo apri.'],
      ['nico', 'Mara sta caricando un furgone di botti di Capodanno. Tantissime botti.'],
      ['leo', 'Allora stanotte si festeggia.'],
    ]);
    g.victory(m4.reward);
  },
};

const m5: Mission = {
  title: 'La Presa Finale', short: 'Scorta il furgone, assalta la Roccaforte, insegui Ferro.', map: 'citta', env: 'assalto', reward: 12000,
  *run(g, cp) {
    const s = [[P.x, P.z, 0], [-58, -76, -2.4], [-58, -87, -1.57], [-60.5, -78, 0]][cp], GATE = v3(FORT.x + 20, 0, FORT.z);
    g.player.reset(s[0], s[1], s[2]);
    if (cp < 1) {
      yield* talk(g, P, 0, ['tano', 'mara', 'rocco'], [
        ['tano', 'Ci siamo tutti. Diciotto anni fa eri un ragazzino con la merenda rubata. Guardati adesso.', 'alto'],
        ['mara', 'Il furgone è carico. Se prende troppi colpi, i fuochi li vediamo da qui.'],
        ['rocco', 'Guido io. Tu tienimi puliti i fianchi.'],
        ['leo', 'Il cancello salta, noi entriamo, Ferro esce. Per sempre.'],
        ['tano', 'E ricorda, ragazzo: un bullo fa paura. Un boss protegge.'],
      ], true);
      g.allies(5);
      const van = g.car('furgone', -13, -2.7, -Math.PI / 2, 0xb9b5a8);
      van.hp = van.maxHp = 1500;
      van.name = 'Furgone dei botti';
      yield* must(g, escort(g, van, v3(-58, 0, -84), 'Scorta il furgone fino alla Roccaforte', [
        { at: v3(-58, 0, -30), kinds: mix(5, 'fante', 'corridore') },
        { at: v3(-58, 0, -62), kinds: [...mix(5, 'fante', 'corridore'), 'pesante'] },
      ]), 'Il furgone è esploso troppo presto');
      g.ui.say('Rocco', 'Freno a mano tolto, io salto giù! Tutti al riparo!', 4);
      yield* wait(g, 2.6);
      van.gone = true;
      if (g.player.car) g.player.exitCar(true);
    }
    g.openGate(cp < 2);
    if (cp < 2) {
      g.checkpoint = 1;
      g.ui.say('Leonardo', 'Cancello aperto! Dentro, dentro, dentro!', 4);
      refill(g, 6);
      supplies(g, -60, -92);
      yield* wait(g, 0.5);
      g.squad(['pesante', 'fante', 'fante', 'fante', 'pesante', 'fante', 'corridore', 'corridore'], FORT.x + 8, FORT.z, 13, true, 'f3');
      yield* clear(g, 'f3', 'Conquista il cortile della Roccaforte', v3(FORT.x + 9, 0, FORT.z));
      yield* talk(g, v3(FORT.x + 12, 0, FORT.z), -Math.PI / 2, ['ferro'], [
        ['ferro', 'Ma guarda chi si vede: Leonardino della seconda B.', 'largo'],
        ['leo', 'Ferro. Nel 2009 eravate in cinque contro uno.'],
        ['ferro', 'E tu scappavi. Perché oggi dovrebbe essere diverso?'],
        ['leo', 'Perché oggi non sono solo. E non scappo più.'],
      ]);
    }
    const flee = v3(-60.7, 0, -40);
    if (cp < 3) {
      g.checkpoint = 2;
      refill(g, 6);
      supplies(g, FORT.x + 15, FORT.z + 6);
      g.map.nav.flow(g.player.pos.x, g.player.pos.z);
      const b = g.soldier('comandante', FORT.x + 1, FORT.z + 4, true, 'boss');
      g.ui.banner('COMANDANTE FERRO');
      sfx.impact();
      g.ui.boss(b);
      let ph = 0;
      while (b.hp > b.maxHp * 0.12 && !b.dead) {
        if (ph < 2 && b.hp < b.maxHp * [0.7, 0.4][ph]) {
          b.invulnerable = true;
          g.ui.say('Comandante Ferro', ph ? 'Tutti gli uomini su di loro!' : 'Guardie! Scudo attivo!', 4);
          g.wave(ph ? ['pesante', 'corridore', 'corridore', 'fante'] : ['fante', 'fante', 'corridore', 'corridore'], 'r' + ph, 14, 34);
          supplies(g, FORT.x + 12, FORT.z - 8);
          yield* clear(g, 'r' + ph, 'Il comandante ha lo scudo: elimina le guardie');
          b.invulnerable = false;
          g.ui.toast('Scudo disattivato: colpisci il comandante!', 3);
          ph++;
        }
        g.objective = b.pos;
        g.ui.goal('Sconfiggi il Comandante Ferro', 'Usa le coperture e allontanati se carica l\'onda d\'urto');
        yield;
      }
      g.ui.boss(null);
      g.objective = null;
      b.gone = true;
      yield* talk(g, v3(FORT.x + 12, 0, FORT.z), -Math.PI / 2, ['ferro'], [
        ['ferro', 'Basta! Ho… ho un appuntamento! Addio!', 'largo'],
        ['leo', 'Sta scappando verso l\'auto. Nico, le chiavi!'],
        ['nico', 'Falco GT, serbatoio pieno, davanti al cancello! Prendilo, capo!'],
      ]);
      g.player.pos.set(GATE.x + 3.4, 0, GATE.z);
    }
    g.checkpoint = 3;
    const my = g.car('sportiva', -60.7, -84, 0, 0xc9c5b8);
    my.hp = my.maxHp = 520;
    yield* must(g, steal(g, my, 'Sali sulla Falco GT e insegui Ferro'), 'Ferro è fuggito');
    const fc = g.car('blindata', flee.x, flee.z, 0, 0x2a1b1d);
    fc.name = 'Auto di Ferro';
    fc.hp = fc.maxHp = 620;
    fc.wander(v3(-58, 0, -58), v3(-58, 0, 0));
    g.later(12, () => { if (g.mode === 'play') hunter(g, 'inseg'); });
    g.ui.say('Leonardo', 'Stavolta sei tu che scappi, Ferro!', 4);
    yield* must(g, chase(g, fc, 'Ferma l\'auto di Ferro'), 'Ferro è fuggito');
    g.sweep('inseg');
    for (const a of g.actors) if (a.team === 'e' && !a.dead) a.hurt(1e6);
    g.reward(5000, 'Comandante Ferro sconfitto');
    yield* wait(g, 1.8);
    if (g.player.car) g.player.exitCar(true);
    yield* talk(g, P, 0, ['ferro', 'tano', 'nico'], [
      ['ferro', 'Avanti, fallo. Vendicati. È quello che farei io.', 'largo'],
      ['leo', 'Lo so. Per questo tu sei un bullo e io sono il boss.'],
      ['leo', 'Prendi la prima nave e non tornare più a Leonese. Ah… Ferro?'],
      ['ferro', 'Che c\'è?'],
      ['leo', 'Mi devi una merenda.'],
      ['nico', 'Leonese è nostra! Capo, e adesso?'],
      ['leo', 'Da bambino sognavo di conquistare tutto il pianeta. Tano, hai una mappa del mondo?'],
      ['tano', 'Ragazzo mio, ce l\'ho in tasca dal 1996.'],
    ]);
    g.victory(m5.reward);
  },
};

export const MISSIONS = [m1, m2, m3, m4, m5];

const CROSS = [-116, -58, 0, 58, 116];

export function* openWorld(g: Game): Script {
  g.player.reset(P.x, P.z, 0);
  g.spawnHeli(HELIPAD.x, HELIPAD.y, HELIPAD.z);
  g.openGate(false);
  g.allies(2);
  g.traffic = 11;
  g.crowd = 12;
  g.car('sportiva', -36, -5.75, -Math.PI / 2, 0x7f1f2a);
  if (!save.d.tour) {
    save.d.tour = true;
    save.write();
    yield* talk(g, P, 0, ['tano', 'nico'], [
      ['tano', 'La città è tutta tua da girare, ragazzo. Prendi l\'auto che vuoi: qui ti conoscono tutti.', 'alto'],
      ['nico', 'I simboli sul radar siamo noi! C\'è sempre qualcosa da fare: corse, scorte, inseguimenti, pizze…'],
      ['tano', 'E Mara compra le auto che trovi. Non chiederle dove finiscono.'],
      ['leo', 'Con i soldi potenziamo le armi. E poi si parte alla conquista del mondo.'],
    ]);
  }
  let patrolT = g.time + 20, allyT = g.time + 20;
  const roam = freeRoam(g);
  for (;;) {
    const now = g.time, p = g.player.pos;
    if (now > patrolT) {
      patrolT = now + 6;
      for (const a of g.actors) if (a.tag === 'pattuglia' && !a.dead && (g.busy || dist2D(a.pos, p) > 115)) a.gone = true;
      if (!g.busy && g.left('pattuglia') < 4 && !(g.player.vehicle && p.y > 30)) {
        g.map.nav.flow(p.x, p.z);
        for (let i = 0; i < 12; i++) {
          const x = pick(CROSS) + rand(-4, 4), z = pick(CROSS) + rand(-4, 4), d = Math.hypot(x - p.x, z - p.z);
          if (d < 55 || d > 100) continue;
          g.squad(pick<SoldierKind[]>([mix(3, 'fante'), ['fante', 'fante', 'corridore'], ['fante', 'pesante']]), x, z, 5, false, 'pattuglia');
          break;
        }
      }
    }
    if (now > allyT) { allyT = now + 30; if (!g.player.vehicle && !g.player.car) refill(g, 2); }
    roam.next();
    yield;
  }
}

export function* conquest(g: Game, c: Country): Script {
  g.map.place = () => `Fronte: ${c.name}`;
  g.player.reset(0, 104, Math.PI);
  const L = c.level;
  g.openGate(false);
  g.allies(3 + Math.min(3, Math.floor(save.d.conquered.length / 8)));

  // le difese crescono con il livello del paese: servono armi potenziate
  const tough = (list: Soldier[]) => { for (const s of list) { s.hp = s.maxHp *= 0.85 + L * 0.13; s.mul = 0.8 + L * 0.07; } return list; };
  yield* talk(g, v3(0, 0, 104), Math.PI, ['rocco', 'nico'], [
    ['rocco', `Siamo arrivati: ${c.region}. Laggiù c'è ${c.name}.`, 'largo'],
    ['nico', pick(['Ho letto che qui si mangia benissimo!', 'Capo, io tengo la bandiera!', 'Difesa livello ' + L + '. Ho visto di peggio. Forse.'])],
    ['leo', `Banda di Leonese, avanti! Stasera ${c.name} avrà un nuovo boss.`],
  ], true);
  g.car('blindata', 5.75, 92, Math.PI, 0x101113).hp = 900;
  g.car('suv', -5.75, 92, Math.PI, 0x2c4434);
  tough(g.squad(mix(4 + Math.ceil(L / 3), 'fante', 'fante', 'corridore'), 0, 54, 10, false, 'c0'));
  supplies(g, 3, 84);
  yield* clear(g, 'c0', `Sfonda la prima linea: ${c.name}`, v3(0, 0, 56));
  // metà dei paesi si conquista anche con il sabotaggio, l'altra metà con il colpo ai rifornimenti
  if (+c.id % 2) {
    for (const [x, z] of [[52.5, 14], [-52.5, 14]]) { const t = g.struct('generatore', x, 0, z, 0, 'sab'); g.squad(mix(2, 'fante'), t.pos.x, t.pos.z, 7, false, 'sab'); }
    yield* clear(g, 'sab', 'Sabota i generatori nemici');
  } else yield* gather(g, 'cassa', [free(g, 48, 9, 5), free(g, -48, 9, 5), free(g, 9, -46, 5)], 'Ruba i rifornimenti nemici');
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
  for (; k < 5; ) {
    if (near(g, PIAZZA, 13)) k += g.time - last;
    last = g.time;
    g.ui.goal('Resta in piazza e alza la bandiera di Leonese', `${Math.min(100, Math.round(k * 20))}%`);
    yield;
  }
  g.fx.marker(null);
  g.victory(c.reward);
}
