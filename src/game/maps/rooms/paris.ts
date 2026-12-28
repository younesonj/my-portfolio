/* Inside 42 Paris. The door leads back to the street. */
import { about, npc, paris } from '../../../content';
import { say } from '../../../ui/dialog';
import { CHARS } from '../../art/characters';
import * as indoor from '../../art/indoor';
import { PAL, TILE as T } from '../../engine/gfx';
import { anim, lit, type GameMap } from '../../engine/world';
import { card, chatter, person, type Spot } from '../builder';
import { floors } from '../floors';
import { notice } from '../notice';
import { CITY_DOOR } from '../places';
import { put, room } from '../room';

export function buildParis(): GameMap {
  const m = room('paris', paris.place, 'paris', { wall: '#e9ecf2', wallD: '#b9bfcc', trim: PAL.ink, floor: floors.carpet, mat: PAL.maj }, CITY_DOOR);
  put(m, { x: 0.8, y: 0.3, w: 1.2, h: 1.5, wall: true, draw: (g2, _t, px, py) => indoor.windowIn(g2, px, py, lit() ? '#1a2360' : '#b9c6d6') });
  put(m, { x: 4.5, y: 0.3, w: 4, h: 1.5, wall: true, label: 'WHITEBOARD', draw: (g2, _t, px, py) => indoor.whiteboard(g2, px, py, '42'),
    act: () => say('42 PARIS', [{ kicker: paris.subtitle, title: paris.title, text: paris.intro }]) });
  put(m, { x: 9.8, y: 0.5, w: 1.7, h: 1, wall: true, label: 'NOTICE', draw: (g2, _t, px, py) => indoor.wallFrame(g2, px, py, 'plaque'),
    act: notice });
  paris.projects.forEach((p, i) => {
    put(m, { x: 2 + i * 4, y: 4, w: 2, h: 1, label: p.name.toUpperCase(), draw: (g2, t, px, py) => indoor.imacDesk(g2, px, py, anim(t), 210), act: () => say('42 PARIS · PROJECT', [card('42 Paris project', p)]) });
  });
  ([[9, 4], [2, 7], [9, 7]] as Spot[]).forEach(([x, y], i) => put(m, { x, y, w: 2, h: 1, draw: (g2, t, px, py) => indoor.imacDesk(g2, px, py, anim(t), 40 + i * 90) }));
  put(m, { x: 12, y: 2, w: 1, h: 1, draw: (g2, _t, px, py) => indoor.plant(g2, px, py) });
  m.ents.push(person(CHARS.younes, 5 * T, 5 * T + 4, 'left', 'YOUNES', () => say('YOUNES', about.paragraphs)));
  m.ents.push(person(CHARS.student, 8 * T, 5 * T + 8, 'down', npc.parisStudent.name, chatter(npc.parisStudent.name, npc.parisStudent.lines)));
  return m;
}
