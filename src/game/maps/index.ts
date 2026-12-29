/* Builds every map once, when the game starts. */
import { world } from '../engine/world';
import { buildCampus } from './campus';
import { buildParisCity } from './paris-city';
import { buildHanout } from './rooms/hanout';
import { buildHome } from './rooms/home';
import { buildLab } from './rooms/lab';
import { buildParis } from './rooms/paris';
import { buildPost } from './rooms/post';
import { buildSchool } from './rooms/school';
import { buildServer } from './rooms/server';
import { buildWork } from './rooms/work';

export function buildMaps(): void {
  const maps = [buildCampus(), buildParisCity(), buildHome(), buildSchool(), buildParis(), buildWork(), buildServer(), buildLab(), buildHanout(), buildPost()];
  for (const m of maps) world.maps[m.id] = m;
}
