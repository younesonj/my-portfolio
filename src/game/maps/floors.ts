/* Indoor floor patterns. */
import { R, hash, TILE as T, type G } from '../engine/gfx';

export const floors = {
  terracotta: (g: G, X: number, Y: number, x: number, y: number) => {
    R(g, (x + y) % 2 ? '#d98f66' : '#cf8259', X, Y, T, T);
    R(g, '#b86b45', X, Y, T, 1);
    R(g, '#b86b45', X, Y, 1, T);
    R(g, 'rgba(255,255,255,.12)', X + 2, Y + 2, 5, 1);
  },
  carpet: (g: G, X: number, Y: number, x: number, y: number) => {
    R(g, '#3a3d4a', X, Y, T, T);
    for (let i = 0; i < 6; i++) {
      const h = hash(x * 5 + i, y * 9 + i);
      R(g, i % 2 ? '#434757' : '#32353f', X + (h % 15), Y + ((h >> 5) % 15), 2, 1);
    }
  },
  wood: (g: G, X: number, Y: number, x: number, y: number) => {
    R(g, '#c19463', X, Y, T, T);
    R(g, '#a87c4e', X, Y + 7, T, 1);
    R(g, '#a87c4e', X, Y + 15, T, 1);
    R(g, '#a87c4e', X + ((x * 7 + y * 3) % 12) + 2, Y, 1, 7);
    R(g, '#a87c4e', X + ((x * 5 + y * 11) % 12) + 2, Y + 8, 1, 7);
    R(g, '#cfa676', X + 2, Y + 2, 6, 1);
  },
  raised: (g: G, X: number, Y: number, x: number, y: number) => {
    R(g, '#2b3140', X, Y, T, T);
    R(g, '#1f2430', X, Y, T, 1);
    R(g, '#1f2430', X, Y, 1, T);
    if ((x + y * 3) % 4 === 0) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) R(g, '#151923', X + 4 + i * 3, Y + 4 + j * 3, 2, 1);
  },
  lab: (g: G, X: number, Y: number, x: number, y: number) => {
    R(g, (x + y) % 2 ? '#e9ecf2' : '#dde1ea', X, Y, T, T);
    R(g, '#c9cedb', X, Y, T, 1);
    R(g, '#c9cedb', X, Y, 1, T);
  },
  checker: (g: G, X: number, Y: number, _x: number, _y: number) => {
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) R(g, (i + j) % 2 ? '#f3e2bd' : '#c97446', X + i * 8, Y + j * 8, 8, 8);
    R(g, 'rgba(0,0,0,.08)', X, Y, T, 1);
  },
  post: (g: G, X: number, Y: number, x: number, y: number) => {
    R(g, (x + y) % 2 ? '#f6eedb' : '#efe4c8', X, Y, T, T);
    R(g, '#e3d6b6', X, Y, T, 1);
    R(g, '#e3d6b6', X, Y, 1, T);
    if ((x + y) % 2 === 0) for (let i = 0; i < 3; i++) {
      R(g, '#7f9fd0', X + 8 - i, Y + 5 + i, i * 2 + 1, 1);
      R(g, '#7f9fd0', X + 8 - i, Y + 10 - i, i * 2 + 1, 1);
    }
  },
};
