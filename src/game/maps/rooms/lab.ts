/* The Lab: projects, and the pipeline console. */
import { projects } from '../../../content';
import { flag } from '../../../core/state';
import { say } from '../../../ui/dialog';
import { openPipeline } from '../../../ui/pipeline';
import * as indoor from '../../art/indoor';
import { R, TILE as T } from '../../engine/gfx';
import { anim, type GameMap } from '../../engine/world';
import { card, type Spot } from '../builder';
import { floors } from '../floors';
import { campusDoor } from '../places';
import { put, room } from '../room';

export function buildLab(): GameMap {
  const m = room('lab', projects.place, 'projects', { wall: '#cfd4de', wallD: '#8d94a6', trim: '#2f8794', floor: floors.lab, mat: '#2f8794' }, campusDoor('projects'));
  const g = m.base.getContext('2d')!;
  R(g, '#2f8794', 0, 10, 10 * T, 4);
  R(g, '#62c6cf', 0, 10, 10 * T, 1);
  for (let i = 12; i < 10 * T; i += 30) R(g, '#1f5f68', i, 9, 3, 6);
  const spots: Spot[] = [[1, 4], [4, 4], [7, 4], [1, 7], [4, 7], [7, 7]];
  projects.items.forEach((p, i) => {
    const [x, y] = spots[i];
    put(m, { x, y, w: 2, h: 1, label: p.name.toUpperCase(), draw: (g2, t, px, py) => indoor.labBench(g2, px, py, anim(t), i), act: () => say('THE LAB · PROJECT', [card('Project', p)]) });
  });
  put(m, { x: 10, y: -0.25, w: 2.5, h: 2.25, wall: true, label: 'PIPELINE', draw: (g2, t, px, py) => indoor.pipelineConsole(g2, px, py, anim(t), flag('deployed')), act: openPipeline });
  return m;
}
