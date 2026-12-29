/* The dining philosophers, running live at the cafe on campus. */
import { npc, school } from '../../content';
import { unlock } from '../../core/state';
import { say } from '../../ui/dialog';
import { CHARS, drawChar, makeChar, type Dir } from '../art/characters';
import * as outdoor from '../art/outdoor';
import { PAL, R, hash } from '../engine/gfx';
import { world, type GameMap } from '../engine/world';
import { card } from './builder';

/** Five philosophers share five forks. Each takes the lower-numbered fork first, so nobody deadlocks. */
export function philosophers(m: GameMap, cx: number, cy: number): void {
  const N = 5;
  const forks = [true, true, true, true, true];
  const pos: [number, number, Dir][] = [[0, 20, 'up'], [27, 2, 'left'], [17, -22, 'down'], [-17, -22, 'down'], [-27, 2, 'right']];
  const state = pos.map((_, i) => ({ s: 0, timer: 1 + i * 0.9, has: [false, false] }));
  const sprs = CHARS.philo.map((p) => makeChar(p));
  const lines = npc.philosophers;
  let talked = 0;
  pos.forEach(([dx, dy, dir], i) => {
    const x = cx + dx, y = cy + dy, st = state[i];
    const lo = Math.min(i, (i + 1) % N), hi = Math.max(i, (i + 1) % N);
    m.ents.push({
      x, y, solid: 7, label: lines.name,
      update(dt) {
        st.timer -= dt;
        if (st.s === 0 && st.timer <= 0) st.s = 1;
        if (st.s === 1) {
          if (!st.has[0] && forks[lo]) { forks[lo] = false; st.has[0] = true; }
          if (st.has[0] && !st.has[1] && forks[hi]) { forks[hi] = false; st.has[1] = true; st.s = 2; st.timer = 2.5 + (hash(i, Math.floor(world.t)) % 20) / 10; }
        } else if (st.s === 2 && st.timer <= 0) {
          forks[lo] = forks[hi] = true;
          st.has = [false, false];
          st.s = 0;
          st.timer = 2 + (hash(i * 3, Math.floor(world.t)) % 35) / 10;
        }
      },
      draw(g, t) {
        const eat = st.s === 2;
        drawChar(g, sprs[i], dir, eat && !world.reduce && Math.floor(t * 5) % 2 ? 1 : 0, x, y);
        const bx = x + 7, by = y - 24;
        if (st.s === 1) {
          R(g, PAL.ink, bx - 1, by - 1, 5, 9);
          R(g, PAL.gold, bx, by, 3, 4);
          R(g, PAL.gold, bx + 1, by + 5, 1, 2);
          R(g, PAL.ink, bx + 1, by + 4, 1, 1);
        } else if (st.s === 0) {
          const n = world.reduce ? 3 : 1 + (Math.floor(t * 2 + i) % 3);
          for (let k = 0; k < n; k++) R(g, PAL.cream, bx + k * 3, by + 3, 2, 2);
        } else {
          R(g, '#e9e9f2', bx, by, 1, 6);
          R(g, '#e9e9f2', bx - 1, by, 3, 2);
          R(g, '#e9e9f2', bx + 4, by, 1, 6);
          R(g, '#e9e9f2', bx + 3, by, 3, 2);
        }
      },
      act() {
        const set = st.s === 0 ? lines.thinking : st.s === 1 ? lines.hungry : lines.eating;
        say(lines.name, [set[talked++ % set.length]], () => unlock('philo'));
      },
    });
  });
  m.props.push({ y: cy, draw: (g) => outdoor.cafeTable(g, cx, cy, forks) });
  m.hots.push({
    x: cx - 16, y: cy - 28, w: 32, h: 30, label: 'CAFE DES PHILOSOPHES',
    act: () => say('CAFE DES PHILOSOPHES', [lines.table, card('Running live at this table', school.projects[1])], () => unlock('philo')),
  });
}
