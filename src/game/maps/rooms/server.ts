/* The server room, behind the guard at Brandscan. */
import { npc, work } from '../../../content';
import { hooks } from '../../../core/hooks';
import { flag, unlock } from '../../../core/state';
import { ask, say } from '../../../ui/dialog';
import { openTerminal } from '../../../ui/terminal';
import * as indoor from '../../art/indoor';
import { R, TILE as T } from '../../engine/gfx';
import { anim, type GameMap } from '../../engine/world';
import { card } from '../builder';
import { floors } from '../floors';
import { put, room } from '../room';

export function buildServer(): GameMap {
  const m = room('server', 'Server room', undefined, { wall: '#1a1e2b', wallD: '#0e1018', trim: '#59d98a', floor: floors.raised, mat: '#59d98a' }, { map: 'work', x: 10.5 * T, y: 3 * T + 12 });
  m.dark = 0.55;
  const g = m.base.getContext('2d')!;
  for (let i = 0; i < 5; i++) {
    R(g, ['#c8372f', '#f2c230', '#2d7fd8'][i % 3], (2 + i * 2) * T - 3, 2 * T + 2, 1, 3 * T + i * 4);
    R(g, ['#c8372f', '#f2c230', '#2d7fd8'][i % 3], (2 + i * 2) * T - 3, 5 * T + 2 + i * 4, 11 * T - (2 + i * 2) * T + 6, 1);
  }
  work.ops.forEach((o, i) => {
    const x = 1 + i * 2;
    put(m, { x, y: 0, w: 1.15, h: 2, wall: true, label: o.name.toUpperCase(), draw: (g2, t, px, py) => indoor.rack(g2, px, py - 2, anim(t), i + 1), act: () => say('PRODUCTION · RACK ' + (i + 1), [card(work.opsTitle, o)]) });
    m.lights.push({ x: x * T + 9, y: 20, r: 24 });
  });
  put(m, { x: 10, y: 5, w: 2, h: 1, label: 'TERMINAL', draw: (g2, t, px, py) => indoor.termDesk(g2, px, py, anim(t)), act: () => { unlock('shell'); openTerminal(); } });
  m.lights.push({ x: 11 * T, y: 5 * T, r: 34 });
  put(m, { x: 2, y: 6, w: 1, h: 1, label: 'DO NOT PRESS', draw: (g2, t, px, py) => indoor.redButton(g2, px, py, anim(t)),
    act: () => {
      if (flag('restored')) return say('RED BUTTON', npc.signs.buttonAgain, () => ask('RED BUTTON', npc.signs.buttonConfirm, () => hooks.restoreDrill()));
      say('RED BUTTON', npc.signs.button, () => ask('RED BUTTON', npc.signs.buttonConfirm, () => hooks.restoreDrill()));
    } });
  m.lights.push({ x: 2.5 * T, y: 6 * T + 4, r: 22 });
  m.lights.push({ x: 6.5 * T, y: 9 * T, r: 26 });
  return m;
}
