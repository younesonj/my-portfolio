/* The shell every interior starts from, and how furniture is placed in it. */
import type { SectionId } from '../../content';
import { R, TILE as T, type G } from '../engine/gfx';
import { world, type GameMap, type Hot, type MapId } from '../engine/world';
import { newMap, solidRect } from './builder';

/** Every room is the same size, in tiles. */
export const RW = 13, RH = 10;
interface RoomLook { wall: string; wallD: string; trim: string; floor: (g: G, X: number, Y: number, x: number, y: number) => void; mat: string }

/** An empty room: walls, floor, and a door mat that leads `back`. */
export function room(id: MapId, name: string, section: SectionId | undefined, look: RoomLook, back: { map: MapId; x: number; y: number }): GameMap {
  const m = newMap(id, name, RW, RH, false, '#130f1f');
  m.section = section;
  const g = m.base.getContext('2d')!;
  R(g, look.wall, 0, 0, RW * T, 2 * T);
  R(g, look.wallD, 0, 0, RW * T, 3);
  R(g, look.trim, 0, 2 * T - 4, RW * T, 2);
  R(g, look.wallD, 0, 2 * T - 2, RW * T, 2);
  for (let y = 2; y < RH - 1; y++) for (let x = 0; x < RW; x++) look.floor(g, x * T, y * T, x, y);
  R(g, 'rgba(0,0,0,.18)', 0, 2 * T, RW * T, 3);
  R(g, '#130f1f', 0, (RH - 1) * T, RW * T, T);
  R(g, look.wallD, 0, (RH - 1) * T, RW * T, 3);
  look.floor(g, 6 * T, (RH - 1) * T, 6, RH - 1);
  R(g, look.mat, 6 * T + 1, (RH - 1) * T + 2, 14, 12);
  R(g, 'rgba(255,255,255,.25)', 6 * T + 3, (RH - 1) * T + 4, 10, 1);
  R(g, 'rgba(255,255,255,.25)', 6 * T + 3, (RH - 1) * T + 11, 10, 1);
  R(g, '#130f1f', 0, 0, 2, RH * T);
  R(g, '#130f1f', RW * T - 2, 0, 2, RH * T);
  solidRect(m, 0, 0, RW, 2);
  solidRect(m, 0, RH - 1, 6, 1);
  solidRect(m, 7, RH - 1, 6, 1);
  m.hots.push({
    x: 6 * T, y: (RH - 1) * T + 6, w: T, h: 12, dir: 'down',
    auto: () => world.goto(back.map, back.x, back.y, 'down'),
  });
  return m;
}

interface Put { x: number; y: number; w: number; h: number; draw: (g: G, t: number, px: number, py: number) => void; solid?: boolean; label?: string; act?: () => void; wall?: boolean }
/** Places furniture (tile units). Wall-mounted things get a hot zone reaching down to the floor line. */
export function put(m: GameMap, o: Put): void {
  const px = o.x * T, py = o.y * T;
  m.props.push({ y: o.wall ? 2 * T - 1 : (o.y + o.h) * T, draw: (g, t) => o.draw(g, t, px, py) });
  if (o.solid !== false && !o.wall) solidRect(m, o.x, o.y, o.w, o.h);
  if (o.act) {
    const hot: Hot = o.wall ? { x: px, y: 0, w: o.w * T, h: 2 * T + 2, label: o.label, act: o.act } : { x: px - 2, y: py - 2, w: o.w * T + 4, h: o.h * T + 4, label: o.label, act: o.act };
    m.hots.push(hot);
  }
}
