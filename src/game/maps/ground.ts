/* Outdoor ground tiles: sand, zellige, cobbles, water and the rest. */
import { PAL, R, hash, TILE as T, type G } from '../engine/gfx';

/** Kinds of ground tile. */
export const SAND = 0, PATH = 1, ZEL = 2, PLAT = 3, RAIL = 4, WALL = 5, PATIO = 6, COURT = 7, TAR = 8, COBBLE = 9, GRASS = 10, WATER = 11, HEDGE = 12;

/** Draws the whole ground layer from a grid of tile kinds. */
export function drawGround(g: G, gr: Uint8Array, W: number, H: number): void {
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= W || y >= H ? WALL : gr[y * W + x]);
  const paved = (k: number) => k === PATH || k === ZEL || k === PLAT || k === PATIO || k === COURT || k === TAR;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const X = x * T, Y = y * T, k = at(x, y), r = hash(x, y);
      if (k === SAND || k === WALL || k === RAIL) {
        R(g, PAL.sand, X, Y, T, T);
        for (let i = 0; i < 5; i++) {
          const h = hash(x * 9 + i, y * 7 + i);
          R(g, i % 2 ? PAL.sandD : PAL.sandL, X + (h % 15), Y + ((h >> 5) % 15), 1 + ((h >> 9) % 2), 1);
        }
        if (r % 7 === 0) {
          const tx = X + 3 + ((r >> 4) % 9), ty = Y + 5 + ((r >> 8) % 8);
          R(g, '#a89a52', tx, ty, 1, 3);
          R(g, '#bfae62', tx + 2, ty + 1, 1, 2);
          R(g, '#a89a52', tx - 2, ty + 1, 1, 2);
        } else if (r % 11 === 0) {
          R(g, '#c9a877', X + 4 + ((r >> 4) % 8), Y + 6 + ((r >> 8) % 6), 3, 2);
          R(g, '#f0d6a6', X + 4 + ((r >> 4) % 8), Y + 6 + ((r >> 8) % 6), 2, 1);
        }
      }
      if (k === TAR) {
        R(g, '#6b7080', X, Y, T, T);
        for (let i = 0; i < 4; i++) {
          const h = hash(x * 7 + i, y * 5 + i);
          R(g, i % 2 ? '#7b8192' : '#5c6172', X + (h % 15), Y + ((h >> 5) % 15), 2, 1);
        }
      } else if (k === COBBLE) {
        R(g, '#c9c6bf', X, Y, T, T);
        for (let j = 0; j < 4; j++) {
          R(g, '#b1ada5', X, Y + j * 4 + 3, T, 1);
          for (let i = 0; i < 3; i++) R(g, '#b1ada5', X + ((i * 6 + (j % 2) * 3) % 16), Y + j * 4, 1, 3);
        }
        if (r % 3 === 0) R(g, '#d8d5ce', X + 2 + (r % 9), Y + ((r >> 5) % 4) * 4, 3, 2);
      } else if (k === GRASS) {
        R(g, '#7fae62', X, Y, T, T);
        for (let i = 0; i < 6; i++) {
          const h = hash(x * 9 + i, y * 7 + i);
          R(g, i % 2 ? '#6d9c52' : '#95c276', X + (h % 15), Y + ((h >> 5) % 14), 1, 2);
        }
      } else if (k === WATER) {
        R(g, '#4a86a8', X, Y, T, T);
        if (at(x, y - 1) !== WATER) { R(g, '#a39d92', X, Y, T, 6); R(g, '#8a847a', X, Y + 5, T, 1); R(g, '#3a6c8a', X, Y + 6, T, 2); }
        if (r % 2) R(g, '#6fa6c4', X + (r % 10), Y + 9 + ((r >> 4) % 6), 5, 1);
      } else if (k === HEDGE) {
        R(g, PAL.leafD, X, Y, T, T);
        for (let i = 0; i < 9; i++) {
          const h = hash(x * 5 + i, y * 3 + i);
          R(g, i % 2 ? PAL.leaf : '#245a2d', X + (h % 14), Y + ((h >> 5) % 14), 2, 2);
        }
      }
      if (k === PATH) {
        R(g, PAL.stone, X, Y, T, T);
        R(g, PAL.stoneD, X, Y + 7, T, 1);
        R(g, PAL.stoneD, X + (y % 2 ? 4 : 11), Y, 1, 7);
        R(g, PAL.stoneD, X + (y % 2 ? 11 : 4), Y + 8, 1, 8);
        if (r % 5 === 0) R(g, '#f8ecd0', X + 2 + ((r >> 3) % 10), Y + 2 + ((r >> 6) % 3), 3, 1);
      } else if (k === ZEL) {
        for (let j = 0; j < T; j++)
          for (let i = 0; i < T; i++) {
            const dx = Math.abs(i - 7.5), dy = Math.abs(j - 7.5), d = dx + dy, c = Math.max(dx, dy);
            let col = PAL.cream;
            if (d < 2.5) col = PAL.ochre;
            else if (d < 8 && c < 5.5) col = (x + y) % 2 ? PAL.maj : PAL.green;
            else if (d < 8 || c < 5.5) col = '#f3e2bd';
            else if (dx > 6.6 && dy > 6.6) col = PAL.terra;
            R(g, col, X + i, Y + j, 1, 1);
          }
      } else if (k === COURT) {
        R(g, '#f6e9cb', X, Y, T, T);
        R(g, '#e6d3a8', X, Y, T, 1);
        R(g, '#e6d3a8', X, Y, 1, T);
        if ((x + y) % 2 === 0) for (let d = -2; d <= 2; d++) R(g, (x + y) % 4 ? PAL.maj : PAL.green, X + 8 - (2 - Math.abs(d)), Y + 8 + d, (2 - Math.abs(d)) * 2 + 1, 1);
      } else if (k === PATIO) {
        R(g, PAL.terraL, X, Y, T, T);
        R(g, '#e39a6e', X + 1, Y + 1, 6, 6);
        R(g, '#e39a6e', X + 9, Y + 9, 6, 6);
        R(g, '#c97446', X + 7, Y, 1, T);
        R(g, '#c97446', X, Y + 7, T, 1);
        R(g, '#c97446', X + 15, Y, 1, T);
        R(g, '#c97446', X, Y + 15, T, 1);
      } else if (k === PLAT) {
        R(g, '#ded6c6', X, Y, T, T);
        R(g, '#c4baa6', X, Y + 15, T, 1);
        R(g, '#c4baa6', X + (y % 2 ? 7 : 15), Y, 1, T);
        if (at(x, y + 1) === RAIL || at(x, y + 1) === SAND) {
          R(g, '#f2c230', X, Y + 10, T, 2);
          R(g, '#8d8474', X, Y + 13, T, 3);
        }
      } else if (k === RAIL) {
        R(g, '#8a7b70', X, Y, T, T);
        for (let i = 0; i < 6; i++) {
          const h = hash(x * 5 + i, y * 3 + i);
          R(g, i % 2 ? '#75675d' : '#a09086', X + (h % 15), Y + ((h >> 5) % 15), 2, 1);
        }
        R(g, PAL.woodD, X + 2, Y, 3, T);
        R(g, PAL.woodD, X + 10, Y, 3, T);
        R(g, '#d6dae4', X, Y + 7, T, 2);
        R(g, '#8d909c', X, Y + 9, T, 1);
      } else if (k === WALL) {
        R(g, '#b85f38', X, Y, T, T);
        R(g, '#d98558', X, Y, T, 6);
        R(g, '#9c4b2c', X, Y + 6, T, 1);
        if (r % 3 === 0) R(g, '#a8552f', X + (r % 10), Y + 9 + ((r >> 4) % 5), 4, 1);
        R(g, '#e9a07a', X + 2, Y + 1, 5, 1);
        R(g, '#e9a07a', X + 10, Y + 3, 4, 1);
      }
      if (paved(k) && k !== PLAT) {
        if (!paved(at(x, y - 1))) R(g, 'rgba(120,80,40,.35)', X, Y, T, 1);
        if (!paved(at(x, y + 1))) R(g, 'rgba(120,80,40,.45)', X, Y + T - 1, T, 1);
        if (!paved(at(x - 1, y))) R(g, 'rgba(120,80,40,.35)', X, Y, 1, T);
        if (!paved(at(x + 1, y))) R(g, 'rgba(120,80,40,.35)', X + T - 1, Y, 1, T);
      }
    }
}
