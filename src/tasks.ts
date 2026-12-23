import type { Game } from './game';
import { Goon, type GoonKind } from './actors';
import { Car } from './car';
import type { CarKind } from './carmodels';
import type { PropKind } from './models';
import type { Line, Who } from './scene';
import { RC } from './roads';
import { dist2D, pick, rand, v3, type V3 } from './util';
import { sfx } from './audio';
import { rules } from './rules';
import { CAST } from './scene';
import { save } from './weapons';

/** Le missioni sono coroutine: ogni `yield` attende il fotogramma successivo. */
export type Script = Generator<void, void, void>;
/** Obiettivo che può fallire: restituisce true se riuscito. */
export type Goal = Generator<void, boolean, void>;

export function* wait(g: Game, t: number): Script {
  const e = g.time + t;
  while (g.time < e) yield;
}
export const near = (g: Game, p: V3, r: number) => dist2D(g.player.pos, p) < r;
/** Uno qualsiasi dei due giocatori: in co-op i traguardi valgono per tutti e due. */
export const reached = (g: Game, p: V3, r: number, walk = false) => (near(g, p, r) && !(walk && g.player.ride)) || !!(g.coop?.active && !g.coop.buddy!.away && !(walk && g.coop.buddy!.car) && dist2D(g.coop.buddy!.pos, p) < r);
export const mix = (n: number, ...k: GoonKind[]) => Array.from({ length: n }, (_, i) => k[i % k.length]);
const metres = (g: Game, p: V3) => `${Math.round(dist2D(g.player.pos, p))} m`;
const clock = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.ceil(Math.max(0, s)) % 60).padStart(2, '0')}`;
function done(g: Game) {
  g.objective = null;
  g.fx.marker(null);
}

/** Scenetta. Con `intro` viene saltata quando si riprova la missione. */
export function* talk(g: Game, at: V3, yaw: number, cast: Who[], lines: Line[], intro = false): Script {
  if (intro && g.retry) return;
  g.play({ at, yaw, cast, lines });
  yield;
}
/** Telefonata: lo smartphone squilla, Leonardo risponde e la chiamata resta nel registro. */
export function* phone(g: Game, lines: Line[], cast: Who[] = []): Script {
  const who = lines.find((l) => l[0] !== 'leo')?.[0] ?? 'nico', name = CAST[who].name;
  g.ui.ringing(name);
  sfx.ring();
  g.player.calling = !g.player.car;
  yield* wait(g, 1.5);
  g.ui.ringing('');
  g.player.calling = false;
  save.d.calls.unshift(`${name}|${lines.map((l) => `${CAST[l[0]].name}: ${l[1]}`).join('\n')}`);
  save.d.calls.length = Math.min(20, save.d.calls.length);
  save.write();
  // la scenetta blocca il gioco: niente nemici addosso mentre si parla
  yield* talk(g, g.player.pos.clone(), g.player.car?.yaw ?? g.player.yaw, cast, lines);
}
/** Chiude la missione con una sconfitta e il suo perché. */
export function* fail(g: Game, why: string): Script {
  g.failed(why);
  for (;;) yield;
}

/** Raggiungere un punto, eventualmente entro un tempo. */
export function* reach(g: Game, p: V3, r: number, text: string, time = 0, raw = false): Goal {
  if (!raw) time *= rules().time;
  const end = g.time + time;
  g.objective = p;
  g.fx.marker(p);
  while (!reached(g, p, r)) {
    if ((time && g.time > end) || g.quit) { done(g); return false; }
    g.ui.goal(text, metres(g, p) + (time ? ` · tempo ${clock(end - g.time)}` : ''));
    yield;
  }
  done(g);
  sfx.check();
  return true;
}
/** Serie di checkpoint in ordine, a tempo; ogni passaggio regala qualche secondo. */
export function* race(g: Game, pts: V3[], time: number, bonus: number, text: string, walk = false): Goal {
  time *= rules().time;
  bonus = Math.round(bonus * rules().time);
  let end = g.time + time;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    g.objective = p;
    g.fx.marker(p, i === pts.length - 1 ? 0x7dff8a : 0xffc23c, walk ? 1.5 : 3.2);
    while (!reached(g, p, walk ? 3.4 : 7.5, walk)) {
      if (g.time > end || g.quit) { done(g); return false; }
      g.ui.goal(text, `Checkpoint ${i + 1} di ${pts.length} · tempo ${clock(end - g.time)}`);
      yield;
    }
    end += bonus;
    sfx.check();
    if (i < pts.length - 1) g.ui.toast(`Checkpoint! +${bonus} s`, 1);
  }
  done(g);
  return true;
}
/** Salire su un'auto precisa. */
export function* steal(g: Game, c: Car, text: string): Goal {
  c.marked = true;
  c.keep = true;
  while (g.player.car !== c) {
    if (c.dead || c.gone || g.quit) { done(g); return false; }
    g.objective = c.pos;
    g.fx.marker(near(g, c.pos, 5) ? null : c.pos);
    g.ui.goal(text, near(g, c.pos, 9) && g.player.car ? 'Scendi dalla tua auto' : near(g, c.pos, 6) ? (g.input.touch ? 'Tocca il pulsante giallo per salire' : 'E per salire') : metres(g, c.pos));
    yield;
  }
  c.marked = false;
  done(g);
  sfx.check();
  return true;
}
/** Salire su un'auto qualsiasi. */
export function* anyCar(g: Game, text: string): Goal {
  while (!g.player.car) {
    if (g.quit) return false;
    g.ui.goal(text, g.input.touch ? 'Avvicinati a un\'auto e tocca il pulsante giallo' : 'Avvicinati a un\'auto e premi E');
    yield;
  }
  return true;
}
/** Portare un'auto a destinazione e fermarsi. */
export function* deliver(g: Game, c: Car, p: V3, text: string, time = 0): Goal {
  time *= rules().time;
  const end = g.time + time;
  c.marked = true;
  for (;;) {
    if (c.dead || c.gone || (time && g.time > end) || g.quit) { done(g); return false; }
    const on = g.player.car === c, at = on ? p : c.pos, t = time ? ` · tempo ${clock(end - g.time)}` : '';
    g.objective = at;
    g.fx.marker(on || !near(g, at, 5) ? at : null);
    if (on && near(g, p, 6)) {
      if (Math.abs(c.speed) < 2.5) break;
      g.ui.goal(text, 'Fermati qui' + t);
    } else g.ui.goal(on ? text : `Risali sul veicolo: ${c.name}`, `${metres(g, at)} · carrozzeria ${Math.round((c.hp / c.maxHp) * 100)}%${t}`);
    yield;
  }
  c.marked = false;
  done(g);
  sfx.check();
  return true;
}
/** Eliminare tutti i nemici con una certa etichetta. */
export function* clear(g: Game, tag: string, text: string, at?: V3): Goal {
  if (at) g.objective = at;
  let n: number;
  while ((n = g.left(tag)) > 0) {
    if (g.quit) { done(g); return false; }
    if (at) g.fx.marker(near(g, at, 26) ? null : at);
    g.ui.goal(text, `Nemici rimasti: ${n}`);
    yield;
  }
  done(g);
  return true;
}
/** Raccogliere oggetti sparsi: basta passarci sopra, anche in auto. */
export function* gather(g: Game, kind: PropKind, pts: V3[], text: string, time = 0): Goal {
  time *= rules().time;
  const end = g.time + time;
  const items = pts.map((p) => ({ p, m: g.prop(kind, p.x, p.z, 0.7) }));
  const tot = items.length;
  while (items.length) {
    if ((time && g.time > end) || g.quit) { for (const i of items) g.unprop(i.m); done(g); return false; }
    items.sort((a, b) => dist2D(a.p, g.player.pos) - dist2D(b.p, g.player.pos));
    for (const i of items) { i.m.rotation.y += 0.03; i.m.position.y = g.map.ground(i.p.x, i.p.z) + 0.75 + Math.sin(g.time * 3) * 0.12; }
    const f = items[0];
    g.objective = f.p;
    g.fx.marker(f.p);
    g.ui.goal(text, `${tot - items.length} di ${tot} · ${metres(g, f.p)}${time ? ` · tempo ${clock(end - g.time)}` : ''}`);
    if (!g.player.vehicle && near(g, f.p, g.player.car ? 3.2 : 1.9)) {
      g.unprop(f.m);
      items.shift();
      sfx.pickup();
      g.ui.toast(items.length ? `Preso! Ne mancano ${items.length}` : 'Presi tutti!', 1.6);
    }
    yield;
  }
  done(g);
  return true;
}
/** Pedinare: né troppo vicino né troppo lontano finché non arriva. */
export function* tail(g: Game, c: Car, text: string): Goal {
  c.marked = true;
  c.sealed = true;
  c.invulnerable = true;
  const ease = rules().time, far = Math.round(80 * (0.7 + ease * 0.3)), close = ease > 1.4 ? 8 : 11, L = 9 * ease, S = 5 * ease;
  let lost = 0, seen = 0, last = g.time;
  while (!c.arrived) {
    const dt = g.time - last, d = dist2D(g.player.pos, c.pos);
    last = g.time;
    lost = d > far ? lost + dt : Math.max(0, lost - dt);
    seen = d < close ? seen + dt : Math.max(0, seen - dt * 0.6);
    if (lost > L || seen > S || g.quit) { done(g); g.ui.toast(seen > S ? 'Ti ha sgamato, cazzo!' : 'L\'hai perso di vista, porca miseria'); return false; }
    // se resta indietro il corriere rallenta: l'inseguimento non diventa frustrante
    c.cruise = d > 55 ? 5 : d < 20 ? 11 : 8.5;
    g.objective = c.pos;
    g.ui.goal(text, d > far ? `Troppo lontano! Lo perdi tra ${Math.ceil(L - lost)} s` : d < close ? `Troppo vicino! Rallenta (${Math.ceil(S - seen)} s)` : `Distanza ${Math.round(d)} m · resta tra ${close} e ${far} m`);
    yield;
  }
  c.invulnerable = false;
  done(g);
  sfx.check();
  return true;
}
/** Scortare un veicolo amico: avanza solo se la strada è libera e Leonardo è vicino. */
export function* escort(g: Game, c: Car, p: V3, text: string, ambush: { at: V3; kinds: GoonKind[] }[]): Goal {
  c.team = 'a';
  c.marked = true;
  c.sealed = true;
  c.goTo(p);
  c.lawful = false;
  const list = [...ambush];
  let n = 0;
  while (!c.arrived) {
    if (c.dead || c.burn >= 0 || g.quit) { done(g); return false; }
    if (list.length && dist2D(c.pos, list[0].at) < 32) {
      const a = list.shift()!;
      g.squad(a.kinds, a.at.x, a.at.z, 8, true, 'agguato' + n++);
      g.ui.banner('Agguato!');
      sfx.impact();
    }
    const foes = g.actors.some((a) => a instanceof Goon && a.team === 'e' && !a.dead && dist2D(a.pos, c.pos) < 30), d = dist2D(g.player.pos, c.pos);
    c.cruise = foes ? 0 : d > 40 ? 0 : 6.5;
    g.objective = c.pos;
    g.ui.goal(text, foes ? `Elimina gli assalitori · veicolo ${Math.round((c.hp / c.maxHp) * 100)}%` : d > 40 ? 'Ti aspetta: torna vicino' : `Mancano ${Math.round(dist2D(c.pos, p))} m · veicolo ${Math.round((c.hp / c.maxHp) * 100)}%`);
    yield;
  }
  c.marked = false;
  done(g);
  sfx.check();
  return true;
}
/** Un'auto nemica scappa per la città: si ferma a forza di speronate o colpi. */
export function* chase(g: Game, c: Car, text: string, stop = 0.3): Goal {
  c.team = 'e';
  c.sealed = true;
  c.marked = true;
  c.lawful = false;
  c.roam = true;
  let lost = 0, last = g.time;
  while (!c.dead && c.hp > c.maxHp * stop) {
    const dt = g.time - last, d = dist2D(g.player.pos, c.pos);
    last = g.time;
    lost = d > 120 ? lost + dt : 0;
    if (lost > 14 * rules().time || c.gone || g.quit) { done(g); return false; }
    c.cruise = (d > 70 ? 9 : d > 35 ? 13 : 16.5) / (0.6 + rules().time * 0.4);
    g.objective = c.pos;
    g.ui.goal(text, `${Math.round(d)} m · resistenza ${Math.round(Math.max(0, (c.hp / c.maxHp - stop) / (1 - stop)) * 100)}% · speronala o spara${lost ? ' · LA PERDI!' : ''}`);
    yield;
  }
  c.driver = 'nessuno';
  c.team = 'n';
  c.invulnerable = !c.dead;
  done(g);
  return true;
}
/** Restare in zona finché il lavoro non è finito, respingendo chi arriva. */
export function* hold(g: Game, p: V3, r: number, secs: number, text: string, kinds: GoonKind[], tag: string, every = 11, max = 9): Goal {
  secs *= rules().hold;
  every *= 0.7 + rules().time * 0.3;
  max = Math.max(3, Math.round(max * rules().foes));
  let k = 0, last = g.time, next = g.time + 1.5;
  while (k < secs) {
    if (g.quit) { done(g); return false; }
    const dt = g.time - last, inside = near(g, p, r);
    last = g.time;
    const foes = g.actors.filter((a) => a.tag === tag && !a.dead && dist2D(a.pos, p) < r * 0.55).length;
    if (inside && foes < 3) k += dt;
    if (g.time > next && g.left(tag) < max && k < secs - 6) { next = g.time + every; g.wave(kinds, tag, 26, 44, p); }
    g.objective = p;
    g.fx.marker(inside ? null : p);
    g.ui.goal(text, !inside ? `Torna in posizione: ${metres(g, p)}` : foes >= 3 ? 'Troppi nemici: allontanali!' : `Completato ${Math.min(100, Math.round((k / secs) * 100))}%`);
    yield;
  }
  done(g);
  sfx.check();
  return true;
}

/** Auto nemica che dà la caccia a Leonardo; i passeggeri sparano e scendono se lui è a piedi. */
export function hunter(g: Game, tag: string, kind: CarKind = 'suv') {
  const p = g.player.pos;
  const spots = RC.flatMap((x) => RC.map((z) => v3(x, 0, z))).filter((q) => { const d = dist2D(q, p); return d > 45 && d < 105 && !g.cars.some((c) => c.keep && dist2D(c.pos, q) < 14); });
  const q = pick(spots.length ? spots : [v3(0, 0, 0)]);
  const c = g.car(kind, q.x, q.z, rand(6.28), 0x17191c, tag);
  c.team = 'e';
  c.sealed = true;
  c.lawful = false;
  c.hp = c.maxHp = Math.round(190 * rules().foeHp);
  c.name = 'Auto degli Zero9';
  c.bounty = 350;
  const crew = (rules().foes < 0.6 ? [0] : [0, 1]).map(() => { const s = g.goon('rapido', q.x, q.z, true); s.riding = c; s.hidden = true; s.root.visible = false; return s; });
  let t = 0;
  g.task(() => {
    if (c.dead || c.gone) { for (const s of crew) if (s.riding === c) s.gone = true; return true; }
    if ((t -= 1 / 60) > 0) return false;
    t = 0.8;
    const pl = g.player, d = dist2D(pl.pos, c.pos);
    if (!pl.car && !pl.vehicle && d < 20) {
      c.driver = 'nessuno';
      c.team = 'n';
      c.sealed = false;
      c.keep = false;
      c.tag = '';
      crew.forEach((s, i) => {
        s.riding = null; s.hidden = false; s.root.visible = true; s.tag = tag;
        const k = i ? 1.7 : -1.7;
        s.pos.set(c.pos.x + Math.cos(c.yaw) * k, 0, c.pos.z - Math.sin(c.yaw) * k);
        g.map.col.resolve(s.pos, s.r, 1.7);
      });
      return true;
    }
    c.cruise = d < 14 ? 11 : 17;
    c.goTo(pl.pos);
    return false;
  });
  return c;
}
export function refill(g: Game, n: number) {
  const have = g.actors.filter((a) => a instanceof Goon && a.team === 'a' && !a.dead && !a.post).length;
  if (have < n) g.allies(n - have);
}
export function supplies(g: Game, x: number, z: number) {
  g.pickup('medikit', x, z);
  g.pickup('corazza', x + 1.6, z);
}
/** Punto libero e raggiungibile vicino a quello chiesto. */
export function free(g: Game, x: number, z: number, r = 5) {
  g.map.nav.flow(g.player.pos.x, g.player.pos.z);
  const q = g.map.nav.near(x, z, 0, r);
  return v3(q[0], 0, q[1]);
}
