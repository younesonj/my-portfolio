/* Brandscan: the desks, and the guard in front of the server room. */
import { npc, work } from '../../../content';
import { hooks } from '../../../core/hooks';
import { flag, setFlag, unlock } from '../../../core/state';
import { say } from '../../../ui/dialog';
import { CHARS, drawChar, makeChar } from '../../art/characters';
import * as indoor from '../../art/indoor';
import { sfx } from '../../engine/audio';
import { PAL, TILE as T } from '../../engine/gfx';
import { anim, world, type Ent, type GameMap } from '../../engine/world';
import { card, type Spot } from '../builder';
import { floors } from '../floors';
import { campusDoor, enterRoom } from '../places';
import { put, room } from '../room';

export function buildWork(): GameMap {
  const m = room('work', work.place, 'work', { wall: PAL.terra, wallD: PAL.terraD, trim: PAL.cream, floor: floors.wood, mat: PAL.terraD }, campusDoor('work'));
  put(m, { x: 0.8, y: 0.5, w: 1.7, h: 1, wall: true, label: 'MY ROLE', draw: (g2, _t, px, py) => indoor.wallFrame(g2, px, py, 'plaque'),
    act: () => say('BRANDSCAN', [{ kicker: work.subtitle, title: work.title, text: work.intro }, work.outro]) });
  put(m, { x: 5.5, y: 0.4, w: 1.2, h: 1.2, wall: true, draw: (g2, _t, px, py) => indoor.wallFrame(g2, px, py, 'ring') });
  put(m, { x: 0, y: 2, w: 1, h: 1, draw: (g2, _t, px, py) => indoor.plant(g2, px, py) });
  put(m, { x: 12, y: 2, w: 1, h: 1, draw: (g2, _t, px, py) => indoor.waterCooler(g2, px, py - 8) });
  const spots: Spot[] = [[1, 4], [4, 4], [1, 7], [4, 7], [8, 4], [8, 7]];
  work.built.forEach((b, i) => {
    const [x, y] = spots[i];
    put(m, { x, y, w: 2, h: 1, label: b.name.toUpperCase(), draw: (g2, t, px, py) => indoor.imacDesk(g2, px, py, anim(t), 20 + i * 70), act: () => say('BRANDSCAN · ' + work.builtTitle.toUpperCase(), [card(work.builtTitle, b)]) });
  });
  // server room door + the firewall guard
  put(m, { x: 10, y: 0, w: 1, h: 2, wall: true, label: 'SERVER ROOM', draw: (g2, _t, px, py) => indoor.innerDoor(g2, px, py, flag('gate')),
    act: () => { if (!flag('gate')) guardTalk(); } });
  m.hots.push({ x: 10 * T, y: 2 * T, w: T, h: 8, dir: 'up', auto: () => { if (flag('gate')) enterRoom('server'); } });
  const gl = npc.guard;
  const knocks: number[] = [];
  let limitedUntil = 0, tries = 0;
  const guardTalk = () => {
    if (flag('gate')) return say(gl.name, gl.open);
    if (flag('key')) {
      sfx('ok');
      return say(gl.name, gl.withKey, () => { setFlag('gate'); hooks.irc('* FIREWALL allows visitor: publickey'); });
    }
    const now = world.t;
    if (now < limitedUntil) return say(gl.name, gl.rateLimited);
    knocks.push(now);
    while (knocks.length && now - knocks[0] > 12) knocks.shift();
    if (knocks.length >= 4) {
      limitedUntil = now + 10;
      knocks.length = 0;
      sfx('bad');
      return say(gl.name, gl.rateLimited, () => unlock('ratelimit'));
    }
    say(gl.name, tries++ === 0 ? gl.noKey : [gl.noKeyAgain[(tries - 2) % gl.noKeyAgain.length]]);
  };
  const gspr = makeChar(CHARS.guard);
  const guard: Ent = {
    x: 10.5 * T, y: 2 * T + 13, solid: 8, label: gl.name, act: guardTalk,
    update(dt) {
      const tx = flag('gate') ? 11.9 * T : 10.5 * T;
      guard.x += Math.sign(tx - guard.x) * Math.min(Math.abs(tx - guard.x), dt * 30);
    },
    draw: (g2) => drawChar(g2, gspr, 'down', 0, guard.x, guard.y),
  };
  m.ents.push(guard);
  return m;
}
