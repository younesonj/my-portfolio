/* Where things are: buildings, doors, and where you land. */
import type { SectionId } from '../../content';
import type { BDef } from '../art/buildings';
import { TILE as T } from '../engine/gfx';
import { world, type Destination, type MapId } from '../engine/world';

/** The buildings on campus, in tiles. `id` is the resume section, `to` is the room behind the door. */
export const BUILDINGS: (BDef & { id: SectionId; to: MapId })[] = [
  { id: 'about', to: 'home', style: 'home', x: 4, y: 5, w: 8, h: 5, sign: 'DAR YOUNES' },
  { id: 'school', to: 'school', style: 's1337', x: 18, y: 2, w: 12, h: 7, sign: '1337' },
  { id: 'work', to: 'work', style: 'brandscan', x: 35, y: 4, w: 10, h: 6, sign: 'BRANDSCAN' },
  { id: 'skills', to: 'hanout', style: 'hanout', x: 9, y: 23, w: 7, h: 5, sign: 'HANOUT' },
  { id: 'contact', to: 'post', style: 'post', x: 17, y: 23, w: 6, h: 5, sign: 'POST' },
  { id: 'projects', to: 'lab', style: 'lab', x: 34, y: 22, w: 10, h: 6, sign: 'THE LAB' },
];

/** Just outside a campus building's door. */
export const campusDoor = (id: SectionId): { map: MapId; x: number; y: number } => {
  const b = BUILDINGS.find((b) => b.id === id)!;
  return { map: 'campus', x: (b.x + b.w / 2) * T, y: (b.y + b.h) * T + 12 };
};
/** Just outside the door of 42 Paris. */
export const CITY_DOOR = { map: 'ville' as MapId, x: 18 * T, y: 11 * T + 12 };

/** The room a section lives in. 42 Paris is not on campus: you get there by plane. */
export const roomOf = (id: SectionId): MapId => (id === 'paris' ? 'paris' : BUILDINGS.find((b) => b.id === id)!.to);
/** The two maps that run on Paris time. */
export const inParis = (id: MapId): boolean => id === 'ville' || id === 'paris';

/** Where you step off the train. */
export const SPAWN = { x: 24 * T, y: 34 * T + 6 };
/** Where you stand after getting off the plane. */
export const LANDING: Record<Destination, { x: number; y: number }> = { ville: { x: 18 * T, y: 28 * T + 8 }, campus: { x: 50 * T, y: 18 * T + 12 } };

/** Just inside the door: every room has the same one. */
export const ROOM_ENTRY = { x: 6.5 * T, y: 8 * T + 10 };
export const enterRoom = (id: MapId): void => world.goto(id, ROOM_ENTRY.x, ROOM_ENTRY.y, 'up');
