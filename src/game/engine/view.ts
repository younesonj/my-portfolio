/* The visible part of the world: screen size in game pixels, and where the camera is. */
import { TILE, clamp } from './gfx';
import { world } from './world';

export const view = { w: 320, h: 180, cam: { x: 0, y: 0 } };

/** Where the camera wants to be: on the player, without showing past the edge of the map. */
function goal(): { x: number; y: number } {
  const p = world.player, m = world.map;
  return { x: clamp(p.x - view.w / 2, 0, Math.max(0, m.w * TILE - view.w)), y: clamp(p.y - 12 - view.h / 2, 0, Math.max(0, m.h * TILE - view.h)) };
}

export function snapCam(): void {
  view.cam = goal();
}

/** Glides towards the player. Jumps straight there with reduced motion. */
export function followCam(dt: number): void {
  const to = goal(), k = world.reduce ? 1 : 1 - Math.exp(-dt * 9);
  view.cam.x += (to.x - view.cam.x) * k;
  view.cam.y += (to.y - view.cam.y) * k;
}
