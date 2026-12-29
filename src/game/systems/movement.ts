/* Walking into things, and noticing what is in front of you. */
import { TILE } from '../engine/gfx';
import { world, type Hot } from '../engine/world';

/** The thing the action key would use right now. */
export interface Target {
  label?: string;
  act: () => void;
  x: number;
  y: number;
}

function solidAt(px: number, py: number): boolean {
  const m = world.map, tx = Math.floor(px / TILE), ty = Math.floor(py / TILE);
  if (tx < 0 || ty < 0 || tx >= m.w || ty >= m.h) return true;
  return m.solid[ty * m.w + tx] === 1;
}

/** Would the player hit a wall or a person at (x, y)? You can always walk away from a person. */
export function blocked(x: number, y: number): boolean {
  if (solidAt(x - 4, y - 5) || solidAt(x + 4, y - 5) || solidAt(x - 4, y - 0.01) || solidAt(x + 4, y - 0.01)) return true;
  const p = world.player;
  for (const e of world.map.ents) {
    if (!e.solid || e.dead) continue;
    const d = Math.hypot(x - e.x, (y - e.y) * 1.4), was = Math.hypot(p.x - e.x, (p.y - e.y) * 1.4);
    if (d < e.solid + 4 && d < was) return true;
  }
  return false;
}

/** The closest usable thing in reach, if any. */
export function findTarget(): Target | null {
  const p = world.player, m = world.map;
  const v = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[p.dir];
  const rx = p.x + v[0] * 11, ry = p.y - 4 + v[1] * 11;
  let best: Target | null = null, score = 1e9;
  const inside = (h: Hot, x: number, y: number) => x >= h.x - 2 && x <= h.x + h.w + 2 && y >= h.y - 2 && y <= h.y + h.h + 2;
  for (const h of m.hots) {
    if (!h.act) continue;
    if (inside(h, rx, ry) || inside(h, p.x, p.y - 4)) {
      const s = Math.hypot(h.x + h.w / 2 - rx, h.y + h.h / 2 - ry);
      if (s < score) { score = s; best = { label: h.label, act: h.act, x: h.x + h.w / 2, y: Math.max(h.y, 30) }; }
    }
  }
  for (const e of m.ents) {
    if (!e.act || e.dead) continue;
    const d = Math.hypot(e.x - rx, e.y - 4 - ry);
    if (d < (e.reach || 20) && d - 14 < score) { score = d - 14; best = { label: e.label, act: e.act, x: e.x, y: e.y - 22 }; }
  }
  return best;
}
