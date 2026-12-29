/* The post office: contact links. */
import { contact, emailLink, npc } from '../../../content';
import { say, type Page } from '../../../ui/dialog';
import { CHARS } from '../../art/characters';
import * as indoor from '../../art/indoor';
import { R, pixelText, TILE as T } from '../../engine/gfx';
import type { GameMap } from '../../engine/world';
import { chatter, person } from '../builder';
import { floors } from '../floors';
import { campusDoor } from '../places';
import { RW, put, room } from '../room';

export function buildPost(): GameMap {
  const m = room('post', contact.place, 'contact', { wall: '#f2c230', wallD: '#d4a51c', trim: '#2d5fa8', floor: floors.post, mat: '#2d5fa8' }, campusDoor('contact'));
  const g = m.base.getContext('2d')!;
  R(g, '#2d5fa8', 0, 5, 4 * T, 3);
  R(g, '#2d5fa8', 9 * T, 5, 4 * T, 3);
  const t1 = pixelText('POST', '#1f4479');
  g.drawImage(t1, Math.round(RW * T / 2 - t1.width), 1, t1.width * 2, t1.height * 2);
  put(m, { x: 3, y: 4, w: 7, h: 1, draw: (g2, _t, px, py) => indoor.counter(g2, px, py, 7 * T, '#f6eedb', '#2d5fa8') });
  m.ents.push(person(CHARS.postman, 6.5 * T, 4 * T - 1, 'down', npc.postman.name, chatter(npc.postman.name, npc.postman.lines), 34));
  const [gh, li] = contact.links;
  const email = emailLink();
  const link = (l: typeof gh): Page => ({ kicker: contact.intro, title: l.name, text: '', link: { label: l.label, href: l.href } });
  put(m, { x: 2, y: 7, w: 1, h: 1, label: 'GITHUB', draw: (g2, _t, px, py) => indoor.letterbox(g2, px, py, '#3a3d48', '#22242b', '<>'), act: () => say('LETTERBOX', [link(gh)]) });
  put(m, { x: 10, y: 7, w: 1, h: 1, label: 'LINKEDIN', draw: (g2, _t, px, py) => indoor.letterbox(g2, px, py, '#2d7fd8', '#1f5aa0', 'IN'), act: () => say('LETTERBOX', [link(li)]) });
  put(m, { x: 6, y: 6, w: 1, h: 1, label: 'EMAIL', draw: (g2, _t, px, py) => indoor.letterbox(g2, px, py, '#f2c230', '#d4a51c', '@'),
    act: () => say('LETTERBOX', [email ? { kicker: contact.intro, title: 'Email', text: '', link: email } : npc.signs.emailTodo]) });
  return m;
}
