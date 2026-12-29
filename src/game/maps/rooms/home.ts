/* Dar Younes: about me. */
import { about, education, npc } from '../../../content';
import { hooks } from '../../../core/hooks';
import { flag, setFlag, unlock } from '../../../core/state';
import { say } from '../../../ui/dialog';
import { openMenu } from '../../../ui/panels';
import { CHARS } from '../../art/characters';
import * as indoor from '../../art/indoor';
import { musicPlaying, sfx } from '../../engine/audio';
import { PAL, R, TILE as T } from '../../engine/gfx';
import { anim, lit, world, type GameMap } from '../../engine/world';
import { person } from '../builder';
import { floors } from '../floors';
import { campusDoor } from '../places';
import { RW, put, room } from '../room';

export function buildHome(): GameMap {
  const m = room('home', about.place, 'about', { wall: '#f6eedb', wallD: '#d9cdb2', trim: PAL.maj, floor: floors.terracotta, mat: PAL.majD }, campusDoor('about'));
  const g = m.base.getContext('2d')!;
  for (let i = 0; i < RW * T; i += 4) R(g, [PAL.maj, PAL.cream, PAL.green, PAL.cream][(i / 4) % 4], i, 2 * T - 8, 4, 4);
  indoor.rug(g, 4 * T, 4 * T + 2, 5 * T, 3 * T - 4);

  put(m, { x: 0.75, y: 0.3, w: 1.2, h: 1.5, wall: true, draw: (g2, _t, px, py) => indoor.windowIn(g2, px, py, lit() ? '#1a2360' : world.night > 0.15 ? '#f29b6a' : '#9fd3f0') });
  put(m, { x: 2.6, y: 0.4, w: 1.7, h: 1.2, wall: true, label: 'THE JOURNEY', draw: (g2, _t, px, py) => indoor.wallFrame(g2, px, py, 'map'),
    act: () => say(education.title.toUpperCase(), education.steps.map((s) => ({ title: s.name, text: s.text }))) });
  put(m, { x: 5.3, y: 0.4, w: 1.4, h: 1.2, wall: true, label: 'ABOUT ME', draw: (g2, _t, px, py) => indoor.wallFrame(g2, px, py, 'casa'),
    act: () => say(about.title.toUpperCase(), [...about.paragraphs, about.facts.join(' · ')]) });
  put(m, { x: 8, y: 0.1, w: 2, h: 1.9, wall: true, label: 'LANGUAGES', draw: (g2, _t, px, py) => indoor.bookshelf(g2, px, py),
    act: () => say('BOOKSHELF', [{ title: 'Languages', text: about.languages.join(' · ') }]) });
  put(m, { x: 0, y: 2, w: 2, h: 3, label: 'BED', draw: (g2, _t, px, py) => indoor.bed(g2, px + 1, py + 2), act: () => say('BED', npc.signs.bed) });
  put(m, { x: 3, y: 2, w: 1, h: 1, label: 'RADIO', draw: (g2, t, px, py) => indoor.radio(g2, px, py - 2, t, musicPlaying()), act: () => say('RADIO', [npc.signs.radio], openMenu) });
  put(m, { x: 12, y: 2, w: 1, h: 1, draw: (g2, _t, px, py) => indoor.plant(g2, px, py) });
  put(m, { x: 5, y: 5, w: 2, h: 1, label: 'MINT TEA', draw: (g2, t, px, py) => indoor.teaTable(g2, px, py, anim(t)),
    act: () => {
      sfx('pour');
      say('ATAY', flag('tea') ? npc.signs.teaAgain : npc.signs.tea, () => { setFlag('tea'); unlock('tea'); });
    } });
  put(m, { x: 10, y: 4, w: 2, h: 1, label: '~/.ssh', draw: (g2, t, px, py) => { indoor.desk(g2, px, py); indoor.laptop(g2, px + 4, py - 2, t); },
    act: () => {
      if (flag('key')) return say('LAPTOP', npc.signs.keyAgain);
      sfx('item');
      say('LAPTOP', npc.signs.key, () => { setFlag('key'); unlock('key'); hooks.irc('* visitor picked up id_ed25519'); });
    } });
  m.ents.push(person(CHARS.younes, 11.6 * T, 5 * T + 14, 'up', 'YOUNES', () => say('YOUNES', [...about.paragraphs, 'Languages: ' + about.languages.join(' · ') + '.'])));
  return m;
}
