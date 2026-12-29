/* The hanout: one shelf per group of skills. */
import { npc, skills } from '../../../content';
import { say } from '../../../ui/dialog';
import { CHARS } from '../../art/characters';
import * as indoor from '../../art/indoor';
import * as outdoor from '../../art/outdoor';
import { PAL, TILE as T } from '../../engine/gfx';
import type { GameMap } from '../../engine/world';
import { chatter, person } from '../builder';
import { floors } from '../floors';
import { campusDoor } from '../places';
import { put, room } from '../room';

export function buildHanout(): GameMap {
  const m = room('hanout', skills.place, 'skills', { wall: '#cf9d5e', wallD: '#a8763c', trim: PAL.green, floor: floors.checker, mat: PAL.greenD }, campusDoor('skills'));
  skills.groups.forEach((gr, i) => {
    put(m, { x: 0.25 + i * 2.5, y: 0, w: 2.125, h: 2, wall: true, label: gr.name.toUpperCase(), draw: (g2, _t, px, py) => indoor.shelf(g2, px, py, i),
      act: () => say('HANOUT · SHELF ' + (i + 1), [{ kicker: 'In stock', title: gr.name, text: '', tags: gr.items }]) });
  });
  put(m, { x: 4, y: 5, w: 5, h: 1, draw: (g2, _t, px, py) => { indoor.counter(g2, px, py, 5 * T); indoor.scale(g2, px + 6, py - 6); } });
  m.ents.push(person(CHARS.shop, 6.5 * T, 5 * T - 1, 'down', npc.shopkeeper.name, chatter(npc.shopkeeper.name, npc.shopkeeper.lines), 34));
  put(m, { x: 10, y: 7, w: 2, h: 1, label: 'SPICES', draw: (g2, _t, px, py) => indoor.spices(g2, px, py), act: () => say('SPICES', npc.signs.spices) });
  put(m, { x: 0, y: 7, w: 1, h: 1, draw: (g2, _t, px, py) => outdoor.crate(g2, px + 8, py + 14) });
  put(m, { x: 1, y: 7, w: 1, h: 1, draw: (g2, _t, px, py) => outdoor.crate(g2, px + 8, py + 14, '#7fbf4a') });
  return m;
}
