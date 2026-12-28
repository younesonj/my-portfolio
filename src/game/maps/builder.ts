/* Building blocks shared by every map. */
import type { Item } from '../../content';
import { say, type Page } from '../../ui/dialog';
import { drawChar, makeChar, type CharPal, type Dir } from '../art/characters';
import * as outdoor from '../art/outdoor';
import { mk, TILE as T, type G } from '../engine/gfx';
import { anim, lit, type Ent, type GameMap, type MapId } from '../engine/world';

export function newMap(id: MapId, name: string, w: number, h: number, outdoor: boolean, bg: string): GameMap {
  const [base] = mk(w * T, h * T);
  return { id, name, w, h, solid: new Uint8Array(w * h), base, hots: [], props: [], ents: [], lights: [], wins: [], outdoor, bg };
}

/** Marks a rectangle of tiles as something you cannot walk through. */
export const solidRect = (m: GameMap, x: number, y: number, w: number, h: number): void => {
  for (let j = Math.floor(y); j < Math.ceil(y + h); j++)
    for (let i = Math.floor(x); i < Math.ceil(x + w); i++) if (i >= 0 && j >= 0 && i < m.w && j < m.h) m.solid[j * m.w + i] = 1;
};

/** Returns a function that fills rectangles of ground tiles. */
export const filler = (ground: Uint8Array, W: number) => (x: number, y: number, w: number, h: number, kind: number): void => {
  for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) ground[j * W + i] = kind;
};

/** A tile position. */
export type Spot = [number, number];

/** Puts something solid on one outdoor tile. `draw` gets the bottom-centre of that tile. */
export function addProp(m: GameMap, x: number, y: number, draw: (g: G, t: number, px: number, py: number) => void): void {
  const px = x * T + 8, py = y * T + 14;
  m.props.push({ y: py, draw: (g, t) => draw(g, anim(t), px, py) });
  m.solid[y * m.w + x] = 1;
}

/** A street lamp, with the light it gives at night. */
export function addLamp(m: GameMap, x: number, y: number): void {
  addProp(m, x, y, (g, _t, px, py) => outdoor.lamp(g, px, py, lit()));
  m.lights.push({ x: x * T + 8, y: y * T - 8, r: 46 });
}

/** A resume item as a dialogue card. */
export const card = (kicker: string, i: Item): Page => ({ kicker, title: i.name, text: i.text, tags: i.tags, link: i.link });

/** A standing NPC. */
export function person(pal: CharPal, x: number, y: number, dir: Dir, name: string, act: () => void, reach?: number): Ent {
  const spr = makeChar(pal);
  return { x, y, solid: 7, reach, label: name, act, draw: (g) => drawChar(g, spr, dir, 0, x, y) };
}

/** Cycles through line sets each time you talk. */
export function chatter(name: string, sets: string[][]): () => void {
  let i = 0;
  return () => say(name, sets[i++ % sets.length]);
}
