/* The campus in Benguerir: the plaza, the buildings, the station and the airstrip. */
import { npc, sectionOrder, work } from '../../content';
import { hooks, type TimeMode } from '../../core/hooks';
import { flag, save, unlock } from '../../core/state';
import { ask, say } from '../../ui/dialog';
import { openBoard } from '../../ui/panels';
import { drawBuilding } from '../art/buildings';
import { CHARS } from '../art/characters';
import * as outdoor from '../art/outdoor';
import * as parisArt from '../art/paris';
import { sfx } from '../engine/audio';
import { PAL, R, TILE as T, type G } from '../engine/gfx';
import { anim, lit, world, type GameMap } from '../engine/world';
import { addLamp, addProp, card, chatter, filler, newMap, person, solidRect, type Spot } from './builder';
import { COURT, PATH, PATIO, PLAT, RAIL, TAR, WALL, ZEL, drawGround } from './ground';
import { philosophers } from './philosophers';
import { BUILDINGS, enterRoom } from './places';

const FOUNTAIN = { x: 22, y: 17, w: 4, h: 3 };

/** The pipe from the Lab to the fountain. */
function drawPipe(g: G): void {
  const seg = (x: number, y: number, w: number, h: number) => {
    R(g, 'rgba(60,30,20,.25)', x + 1, y + 2, w, h);
    R(g, '#2f8794', x, y, w, h);
    if (w > h) {
      R(g, '#62c6cf', x, y, w, 1);
      R(g, '#1f5f68', x, y + h - 1, w, 1);
      for (let i = x + 10; i < x + w - 4; i += 28) R(g, '#1f5f68', i, y - 1, 3, h + 2);
    } else {
      R(g, '#62c6cf', x, y, 1, h);
      R(g, '#1f5f68', x + w - 1, y, 1, h);
      for (let i = y + 10; i < y + h - 4; i += 28) R(g, '#1f5f68', x - 1, i, w + 2, 3);
    }
  };
  seg(26 * T + 6, 27 * T + 3, 34 * T - (26 * T + 6) + 4, 5);
  seg(26 * T + 6, 19 * T - 6, 5, 8 * T + 14);
  seg(26 * T - 2, 19 * T - 6, 12, 5);
  // valve wheel at the corner
  const vx = 26 * T + 8, vy = 27 * T + 5;
  R(g, '#c8372f', vx - 5, vy - 1, 11, 2);
  R(g, '#c8372f', vx - 1, vy - 5, 2, 11);
  R(g, '#7a1f1a', vx - 1, vy - 1, 2, 2);
}

export function buildCampus(): GameMap {
  const W = 64, H = 40;
  const m = newMap('campus', 'Benguerir', W, H, true, PAL.sand);
  const g = m.base.getContext('2d')!;
  const gr = new Uint8Array(W * H);
  const fill = filler(gr, W);
  fill(0, 0, W, 1, WALL); fill(0, 0, 1, H, WALL); fill(W - 1, 0, 1, H, WALL); fill(0, H - 1, W, 1, WALL);
  fill(1, 36, W - 2, 2, RAIL);
  fill(8, 33, 32, 3, PLAT);
  fill(23, 23, 2, 10, PATH);
  fill(5, 18, 12, 2, PATH); fill(31, 18, 18, 2, PATH);
  fill(49, 11, 13, 17, TAR);
  fill(23, 9, 2, 6, PATH);
  fill(7, 10, 2, 8, PATH);
  fill(39, 10, 2, 8, PATH);
  fill(5, 28, 38, 2, PATH);
  fill(7, 20, 2, 8, PATH);
  fill(10, 11, 6, 6, PATIO);
  fill(17, 15, 14, 8, ZEL);
  fill(18, 16, 12, 6, COURT);
  fill(FOUNTAIN.x - 1, FOUNTAIN.y - 1, FOUNTAIN.w + 2, FOUNTAIN.h + 2, ZEL);
  drawGround(g, gr, W, H);
  drawPipe(g);
  for (let i = 0; i < 6; i++) R(g, '#f4f0e0', (50 + i * 2) * T, 24 * T, T, 3);
  R(g, '#f4f0e0', 49 * T + 4, 21 * T, 13 * T - 8, 1);

  for (let i = 0; i < W * H; i++) if (gr[i] === WALL || gr[i] === RAIL) m.solid[i] = 1;
  solidRect(m, 1, 35, W - 2, 1);
  solidRect(m, FOUNTAIN.x, FOUNTAIN.y, FOUNTAIN.w, FOUNTAIN.h);

  BUILDINGS.forEach((b) => {
    m.wins.push(...drawBuilding(g, b));
    solidRect(m, b.x, b.y, b.w, b.h);
    const cx = (b.x + b.w / 2) * T, by = (b.y + b.h) * T;
    m.hots.push({ x: cx - 8, y: by, w: 16, h: 9, dir: 'up', auto: () => enterRoom(b.to) });
    m.lights.push({ x: cx, y: by - 4, r: 26 });
  });

  // ---- nature ----
  const prop = (x: number, y: number, draw: Parameters<typeof addProp>[3]) => addProp(m, x, y, draw);
  const sway = (x: number) => (world.reduce ? 0 : Math.sin(world.t * (world.weather === 'wind' ? 3.2 : 1.1) + x) * (world.weather === 'wind' ? 1.6 : 0.6) + (world.weather === 'wind' ? 1 : 0));
  const palms: Spot[] = [[21, 10], [26, 10], [2, 3], [14, 3], [32, 3], [45, 2], [3, 13], [45, 16], [16, 20], [31, 20], [2, 22], [45, 30], [5, 31], [20, 31], [27, 31], [42, 31], [11, 32], [36, 32], [33, 12], [2, 34]];
  palms.forEach(([x, y]) => prop(x, y, (g2, _t, px, py) => outdoor.palm(g2, px, py, sway(x))));
  ([[2, 26], [4, 25], [3, 29], [45, 24], [44, 33], [14, 31], [33, 31], [30, 5], [16, 8]] as Spot[]).forEach(([x, y]) => prop(x, y, (g2, _t, px, py) => outdoor.olive(g2, px, py)));
  ([[46, 6], [45, 9], [46, 12], [1, 16], [2, 18], [46, 20], [1, 31], [46, 27], [12, 2], [33, 8]] as Spot[]).forEach(([x, y]) => prop(x, y, (g2, _t, px, py) => outdoor.cactus(g2, px, py)));
  ([[3, 10], [12, 10], [3, 7]] as Spot[]).forEach(([x, y]) => prop(x, y, (g2, _t, px, py) => outdoor.bush(g2, px, py)));
  ([[6, 10], [9, 10]] as Spot[]).forEach(([x, y]) => prop(x, y, (g2, _t, px, py) => outdoor.pot(g2, px, py)));
  ([[16, 26], [16, 27]] as Spot[]).forEach(([x, y], i) => prop(x, y, (g2, _t, px, py) => outdoor.crate(g2, px, py, i ? '#e8c53a' : '#f08a24')));
  ([[18, 21], [29, 21], [18, 16], [29, 16], [14, 34], [33, 34]] as Spot[]).forEach(([x, y]) => prop(x, y, (g2, _t, px, py) => outdoor.benchOut(g2, px, py)));
  const lamps: Spot[] = [[17, 14], [30, 14], [16, 23], [30, 23], [25, 26], [22, 31], [25, 31], [6, 17], [41, 17], [22, 12], [25, 12], [6, 27], [32, 30], [9, 32], [38, 32]];
  lamps.forEach(([x, y]) => addLamp(m, x, y));

  // ---- fountain ----
  const fx = FOUNTAIN.x * T, fy = FOUNTAIN.y * T;
  m.props.push({ y: fy + 44, draw: (g2, t) => outdoor.fountain(g2, fx, fy, t, flag('deployed')) });
  m.hots.push({
    x: fx - 2, y: fy - 2, w: 68, h: 52, label: 'FOUNTAIN',
    act: () => say('FOUNTAIN', flag('deployed') ? npc.signs.fountainUp : npc.signs.fountainDown),
  });
  m.lights.push({ x: fx + 32, y: fy + 24, r: 40 });

  // ---- sundial (time control) ----
  prop(19, 18, (g2, _t, px, py) => outdoor.sundial(g2, px, py, world.hour));
  const order: TimeMode[] = ['auto', 'dawn', 'day', 'dusk', 'night'];
  m.hots.push({
    x: 19 * T, y: 18 * T, w: T, h: T, label: 'SUNDIAL',
    act: () => {
      const next = order[(order.indexOf(world.timeMode) + 1) % order.length];
      hooks.setTime(next);
      sfx('tick');
      say('SUNDIAL', [npc.signs.sundial[next]]);
    },
  });

  // ---- the backup well ----
  prop(43, 13, (g2, t, px, py) => outdoor.well(g2, px, py, anim(t)));
  solidRect(m, 42, 13, 3, 1);
  m.hots.push({ x: 42 * T, y: 12 * T, w: 3 * T, h: 2 * T, label: npc.signs.wellName, act: () => say(npc.signs.wellName, [...npc.signs.well, card('Brandscan · production', work.ops[2])], () => unlock('well')) });

  // ---- café des philosophes ----
  philosophers(m, 13 * T, 14 * T + 8);
  solidRect(m, 12, 13, 2, 2);

  // ---- a stork, nesting on the tallest roof ----
  m.props.push({ y: 3 * T, draw: (g2, t) => outdoor.stork(g2, 27 * T + 6, 3 * T + 4, anim(t)) });

  // ---- the airstrip: the plane to Paris ----
  m.props.push({ y: 16 * T, draw: (g2) => { R(g2, 'rgba(20,20,30,.3)', 51 * T, 16 * T - 3, 118, 5); parisArt.plane(g2, 51 * T + 2, 16 * T, lit()); } });
  solidRect(m, 51, 15, 8, 1);
  m.hots.push({ x: 51 * T, y: 14 * T, w: 7 * T, h: 2 * T + 6, label: 'PLANE TO PARIS', act: () => ask('PLANE', npc.signs.plane, () => world.fly('ville'), 'Fly to Paris', 'Stay here') });
  m.ents.push(person(CHARS.pilot, 59.5 * T, 17 * T + 8, 'left', npc.pilot.name, chatter(npc.pilot.name, npc.pilot.lines)));
  prop(60, 13, (g2, t, px, py) => parisArt.windsock(g2, px, py, anim(t)));
  prop(46, 17, (g2, _t, px, py) => outdoor.signpost(g2, px, py, 'TO PARIS'));
  for (const [x, y] of [[48, 17], [50, 21], [60, 21]]) addLamp(m, x, y);

  // ---- station ----
  const trainX = 10 * T, trainY = 35 * T + 2;
  m.props.push({ y: trainY + 34, draw: (g2) => outdoor.trainTop(g2, trainX, trainY, 384, lit()) });
  m.hots.push({ x: trainX, y: 34 * T + 8, w: 384, h: 22, label: 'TRAIN', act: () => say('TRAIN', npc.signs.train) });
  prop(13, 32, (g2, _t, px, py) => outdoor.signpost(g2, px, py, 'BENGUERIR'));
  prop(30, 32, (g2, t, px, py) => outdoor.board(g2, px, py, anim(t)));
  solidRect(m, 29, 32, 3, 1);
  m.hots.push({ x: 29 * T, y: 31 * T, w: 3 * T, h: 2 * T, label: npc.signs.board, act: openBoard });
  const sm = npc.stationMaster;
  let met = false;
  m.ents.push(
    person(CHARS.master, 27 * T, 34 * T, 'down', sm.name, () => {
      if (save.visited.length >= sectionOrder.length) say(sm.name, sm.done);
      else if (!met) say(sm.name, sm.first);
      else say(sm.name, sm.again);
      met = true;
    }),
  );
  return m;
}
