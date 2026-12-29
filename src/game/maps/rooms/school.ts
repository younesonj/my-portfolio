/* 1337: the previous school. */
import { education, npc, school } from '../../../content';
import { say } from '../../../ui/dialog';
import { CHARS } from '../../art/characters';
import * as indoor from '../../art/indoor';
import { TILE as T } from '../../engine/gfx';
import { anim, type GameMap } from '../../engine/world';
import { card, chatter, person } from '../builder';
import { floors } from '../floors';
import { campusDoor } from '../places';
import { put, room } from '../room';

export function buildSchool(): GameMap {
  const m = room('school', school.place, 'school', { wall: '#2a2d36', wallD: '#1c1e25', trim: '#59d98a', floor: floors.carpet, mat: '#59d98a' }, campusDoor('school'));
  put(m, { x: 0.8, y: 0.3, w: 1.3, h: 1.3, wall: true, draw: (g2, _t, px, py) => indoor.wallFrame(g2, px, py, 'hole') });
  put(m, { x: 4.5, y: 0.3, w: 4, h: 1.5, wall: true, label: 'WHITEBOARD', draw: (g2, _t, px, py) => indoor.whiteboard(g2, px, py),
    act: () => say('1337', [{ kicker: school.subtitle, title: school.title, text: school.intro }, ...education.steps.map((s) => ({ title: s.name, text: s.text }))]) });
  put(m, { x: 11, y: 0.3, w: 1, h: 1.7, wall: true, label: 'COFFEE', draw: (g2, _t, px, py) => indoor.coffee(g2, px, py), act: () => say('COFFEE MACHINE', npc.signs.coffee) });
  school.projects.forEach((p, i) => {
    const x = 1 + (i % 4) * 3, y = 3 + Math.floor(i / 4) * 3;
    put(m, { x, y, w: 2, h: 1, label: p.name.split(' · ')[0].toUpperCase(), draw: (g2, t, px, py) => indoor.imacDesk(g2, px, py, anim(t), i * 45), act: () => say('1337 · PROJECT', [card('1337 project', p)]) });
  });
  m.ents.push(person(CHARS.student, 12.5 * T, 5 * T + 4, 'left', npc.student.name, chatter(npc.student.name, npc.student.lines)));
  return m;
}
