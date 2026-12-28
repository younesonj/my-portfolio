/* The streets of Paris: where the plane lands. */
import { npc } from '../../content';
import { ask, say } from '../../ui/dialog';
import { drawBuilding, type BDef } from '../art/buildings';
import { CHARS } from '../art/characters';
import * as outdoor from '../art/outdoor';
import * as parisArt from '../art/paris';
import { R, hash, TILE as T } from '../engine/gfx';
import { anim, lit, world, type GameMap } from '../engine/world';
import { addLamp, addProp, chatter, filler, newMap, person, solidRect, type Spot } from './builder';
import { COBBLE, GRASS, HEDGE, PATH, TAR, WATER, drawGround } from './ground';
import { notice } from './notice';
import { enterRoom } from './places';

const HOUSES: BDef[] = [
  { id: 'ecole', style: 'ecole42', x: 12, y: 4, w: 12, h: 7, sign: '42' },
  { id: 'immeuble', style: 'haussmann', x: 2, y: 4, w: 8, h: 7, sign: '' },
  { id: 'boulangerie', style: 'haussmann', x: 2, y: 19, w: 10, h: 6, sign: 'BOULANGERIE' },
  { id: 'immeuble2', style: 'haussmann', x: 24, y: 19, w: 10, h: 6, sign: '' },
];

export function buildParisCity(): GameMap {
  const W = 36, H = 34;
  const m = newMap('ville', 'Paris', W, H, true, '#2c3a30');
  const g = m.base.getContext('2d')!;
  const gr = new Uint8Array(W * H).fill(COBBLE);
  const fill = filler(gr, W);
  fill(25, 2, 10, 11, GRASS);
  fill(1, 14, W - 2, 3, WATER);
  fill(16, 13, 4, 5, PATH);
  fill(17, 11, 2, 2, PATH);
  fill(17, 18, 2, 9, PATH);
  fill(5, 27, 26, 6, TAR);
  fill(0, 0, W, 2, HEDGE); fill(0, 0, 1, H, HEDGE); fill(W - 1, 0, 1, H, HEDGE); fill(0, H - 1, W, 1, HEDGE);
  drawGround(g, gr, W, H);
  // bridge parapets, runway line
  for (const x of [16 * T, 20 * T - 4]) { R(g, '#a39d92', x, 14 * T - 4, 4, 3 * T + 8); R(g, '#d8d2c4', x, 14 * T - 4, 2, 3 * T + 8); }
  for (let i = 0; i < 12; i++) R(g, '#f4f0e0', (6 + i * 2) * T, 32 * T, T, 2);
  for (let i = 0; i < W * H; i++) if (gr[i] === HEDGE || gr[i] === WATER) m.solid[i] = 1;

  HOUSES.forEach((b) => { m.wins.push(...drawBuilding(g, b)); solidRect(m, b.x, b.y, b.w, b.h); });
  m.hots.push({ x: 18 * T - 8, y: 11 * T, w: 16, h: 9, dir: 'up', auto: () => enterRoom('paris') });
  m.lights.push({ x: 18 * T, y: 11 * T - 4, r: 26 });

  const prop = (x: number, y: number, draw: Parameters<typeof addProp>[3]) => addProp(m, x, y, draw);
  const hot = (x: number, y: number, w: number, h: number, label: string, act: () => void) => m.hots.push({ x: x * T, y: y * T, w: w * T, h: h * T, label, act });

  // ripples on the Seine
  m.under = (g2, t) => {
    for (let i = 0; i < 26; i++) {
      const x = 16 + ((hash(i, 3) + (world.reduce ? 0 : Math.floor(t * (5 + (i % 4))))) % (34 * T - 8)), y = 14 * T + 10 + (hash(i, 8) % 36);
      if (x < 15.6 * T || x > 20 * T) R(g2, 'rgba(190,225,240,.55)', x, y, 6, 1);
    }
  };

  const sway = (x: number) => (world.reduce ? 0 : Math.sin(world.t + x) * (world.weather === 'wind' ? 1.4 : 0.5));
  ([[2, 12], [6, 12], [10, 12], [25, 12], [33, 12], [3, 18], [9, 18], [25, 18], [32, 18], [13, 23], [22, 23], [2, 26], [33, 26]] as Spot[]).forEach(([x, y]) => prop(x, y, (g2, _t, px, py) => parisArt.tree(g2, px, py, sway(x))));
  ([[13, 12], [22, 12], [13, 18], [22, 18]] as Spot[]).forEach(([x, y]) => prop(x, y, (g2, _t, px, py) => outdoor.benchOut(g2, px, py)));
  ([[15, 12], [20, 12], [15, 18], [20, 18], [16, 22], [19, 22], [16, 26], [19, 26]] as Spot[]).forEach(([x, y]) => addLamp(m, x, y));

  const st = npc.ville;
  ([5, 6, 27, 28] as const).forEach((x) => prop(x, 17, (g2, _t, px, py) => parisArt.books(g2, px, py)));
  hot(5, 17, 2, 1, 'BOOKS', () => say('BOOKSELLER', st.books));
  hot(27, 17, 2, 1, 'BOOKS', () => say('BOOKSELLER', st.books));
  m.props.push({ y: 12 * T, draw: (g2, t) => parisArt.tower(g2, 29.5 * T, 12 * T, lit(), anim(t)) });
  solidRect(m, 27, 10, 5, 2);
  hot(27, 10, 5, 2, 'EIFFEL TOWER', () => say('EIFFEL TOWER', st.tower));
  m.lights.push({ x: 29.5 * T, y: 9 * T, r: 60 });
  prop(21, 20, (g2, _t, px, py) => parisArt.column(g2, px, py));
  hot(21, 20, 1, 1, 'POSTER', notice);
  prop(14, 20, (g2, _t, px, py) => parisArt.metro(g2, px, py));
  hot(14, 20, 1, 1, 'METRO', () => say('METRO', st.metro));
  m.ents.push(person(CHARS.baker, 7 * T, 25 * T + 13, 'down', st.baker.name, chatter(st.baker.name, st.baker.lines)));

  const coo = chatter(st.pigeon.name, st.pigeon.lines);
  ([[17, 20.4, false], [19.6, 24.6, true], [12, 13.6, false]] as [number, number, boolean][]).forEach(([x, y, left]) =>
    m.ents.push({ x: x * T, y: y * T, solid: 4, label: st.pigeon.name, act: coo, draw: (g2, t) => parisArt.pigeon(g2, x * T, y * T, world.reduce ? 1 : t, left) }));

  // the plane home
  m.props.push({ y: 31 * T, draw: (g2) => { R(g2, 'rgba(20,20,30,.3)', 21 * T, 31 * T - 3, 118, 5); parisArt.plane(g2, 21 * T + 2, 31 * T, lit()); } });
  solidRect(m, 21, 30, 8, 1);
  hot(21, 29, 7, 2.4, 'PLANE TO BENGUERIR', () => ask('PLANE', npc.signs.planeHome, () => world.fly('campus'), 'Fly back', 'Stay in Paris'));
  return m;
}
