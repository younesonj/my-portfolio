/* Art for the flight and for the streets of Paris. All drawn by code, like everything else. */
import { PAL, R, hash, mk, pixelText, type Cv, type G } from './gfx';
import { shadow } from './sprites';

export const PLANE_W = 112;
/** The plane, side view, nose to the right. (x, y) is the bottom left corner, wheels included. */
export function plane(g: G, x: number, y: number, glow: boolean, gear = true, passenger = false): void {
  const top = y - 25;
  for (let i = 0; i < 16; i++) R(g, i < 5 ? PAL.greenD : PAL.green, x + 1 + i * 0.7, top - 14 + i, 13, 1);
  for (let j = 0; j < 16; j++) {
    const d = Math.abs(j - 7.5) / 7.5;
    const nose = Math.round(12 * (1 - Math.sqrt(1 - d * d))), tail = j > 7 ? (j - 7) * 3 : 0;
    R(g, j < 2 ? '#ffffff' : j === 9 || j === 10 ? PAL.maj : j > 11 ? '#c9cedb' : '#f1f3f8', x + 4 + tail, top + j, 108 - tail - nose, 1);
  }
  R(g, '#b9bfcc', x, top + 3, 16, 2);
  for (let i = 0; i < 10; i++) {
    R(g, glow ? '#ffe9a3' : '#3a4a66', x + 24 + i * 7, top + 4, 4, 4);
    if (!glow) R(g, '#6f86b0', x + 24 + i * 7, top + 4, 4, 1);
  }
  if (passenger) {
    // a visitor at the window: you
    R(g, '#3a2416', x + 73, top + 4, 4, 1);
    R(g, '#d9a273', x + 73, top + 5, 4, 2);
    R(g, '#1fa59a', x + 73, top + 7, 4, 1);
  }
  R(g, glow ? '#ffe9a3' : '#2b3346', x + 100, top + 4, 7, 3);
  R(g, '#6b7384', x + 52, top + 15, 17, 6);
  R(g, '#2b2b35', x + 68, top + 16, 2, 4);
  for (let i = 0; i < 9; i++) R(g, i < 2 ? '#dfe3ea' : '#aeb5c4', x + 60 - i * 3, top + 10 + i, 24, 1);
  if (gear) for (const wx of [40, 90]) {
    R(g, '#5a6278', x + wx + 2, top + 16, 2, 5);
    R(g, '#2b2b35', x + wx, y - 5, 6, 5);
    R(g, '#8d909c', x + wx + 2, y - 3, 2, 1);
  }
}

let towerCv: Cv | null = null;
/** The Eiffel Tower, 72 × 150, ready to draw at any size. */
export function towerImage(): Cv {
  if (towerCv) return towerCv;
  const [c, g] = mk(72, 150);
  for (let i = 0; i < 150; i++) {
    const hw = i < 8 ? 1 : 2 + 32 * Math.pow(i / 150, 2.5);
    for (let dx = -Math.round(hw); dx <= Math.round(hw); dx++) {
      const arch = i > 112 && Math.abs(dx) < Math.sqrt(Math.max(0, (i - 112) * 14));
      const gap = i > 66 && i <= 104 && Math.abs(dx) < hw - 6;
      if (arch || gap) continue;
      const edge = Math.abs(dx) > hw - 1.6;
      const lattice = (dx + i + 300) % 5 === 0 || (dx - i + 300) % 5 === 0;
      R(g, edge ? '#5a4030' : lattice ? '#6f503a' : '#94704f', 36 + dx, i, 1, 1);
    }
  }
  for (const [y, w] of [[34, 8], [64, 16], [105, 36]]) {
    R(g, '#4a3426', 36 - w / 2 - 2, y, w + 5, 4);
    R(g, '#b08a64', 36 - w / 2 - 2, y, w + 5, 1);
  }
  return (towerCv = c);
}
export function tower(g: G, x: number, y: number, lit: boolean, t: number): void {
  R(g, 'rgba(20,30,20,.25)', x - 38, y - 3, 78, 6);
  g.drawImage(towerImage(), Math.round(x - 36), Math.round(y - 150));
  if (lit) for (let i = 0; i < 26; i++) {
    const h = 20 + (hash(i, 4) % 126), hw = 2 + 32 * Math.pow(h / 150, 2.5);
    if ((hash(i, 6) + Math.floor(t * 3)) % 3) R(g, '#ffe9a3', x + (i % 2 ? hw - 2 : -hw + 1), y - 150 + h, 1, 1);
  }
}

export function tree(g: G, x: number, y: number, sway = 0): void {
  shadow(g, x, y, 20);
  R(g, '#7a6a58', x - 2, y - 22, 4, 22);
  R(g, '#a39682', x - 1, y - 13, 1, 3);
  const s = Math.round(sway);
  for (const [dx, dy, w, h, c] of [[-11, -34, 22, 14, PAL.leafD], [-9, -39, 18, 20, PAL.leaf], [-6, -41, 11, 6, PAL.leafL]] as const) R(g, c, x + dx + s, y + dy, w, h);
  for (let i = 0; i < 9; i++) R(g, i % 2 ? PAL.leafL : PAL.leafD, x - 8 + s + (hash(i, 3) % 16), y - 36 + (hash(i, 5) % 14), 2, 1);
}

/** An advertising column, green with a dome. */
export function column(g: G, x: number, y: number): void {
  shadow(g, x, y, 18);
  R(g, '#1f4a38', x - 7, y - 34, 14, 34);
  R(g, PAL.cream, x - 6, y - 27, 12, 21);
  R(g, PAL.maj, x - 4, y - 25, 8, 5);
  R(g, PAL.ink, x - 4, y - 17, 8, 1);
  R(g, PAL.ink, x - 4, y - 14, 6, 1);
  R(g, PAL.terra, x - 4, y - 11, 8, 3);
  R(g, '#2f6a50', x - 9, y - 37, 18, 4);
  R(g, '#2f6a50', x - 6, y - 41, 12, 4);
  R(g, '#2f6a50', x - 1, y - 45, 2, 4);
}

export function metro(g: G, x: number, y: number): void {
  shadow(g, x, y, 30);
  R(g, '#22242b', x - 14, y - 8, 28, 8);
  for (let i = 0; i < 4; i++) R(g, '#5a5e6c', x - 11 + i, y - 7 + i * 2, 22 - i * 2, 1);
  R(g, '#2f6a50', x - 15, y - 26, 2, 26);
  R(g, '#2f6a50', x + 13, y - 26, 2, 26);
  const t = pixelText('METRO', PAL.greenD);
  R(g, '#2f6a50', x - 18, y - 34, 37, 13);
  R(g, PAL.gold, x - 17, y - 33, 35, 11);
  g.drawImage(t, Math.round(x + 1 - t.width / 2), y - 33);
}

/** A bookseller's box on the river wall. */
export function books(g: G, x: number, y: number): void {
  shadow(g, x, y, 16);
  R(g, '#2f6a50', x - 8, y - 14, 16, 13);
  R(g, '#1f4a38', x - 8, y - 17, 16, 3);
  for (let i = 0; i < 6; i++) R(g, [PAL.terra, PAL.maj, PAL.cream, PAL.ochre, PAL.pink][hash(x, i) % 5], x - 6 + i * 2, y - 12, 2, 6);
}

export function pigeon(g: G, x: number, y: number, t: number, left: boolean): void {
  shadow(g, x, y, 8);
  const s = left ? -1 : 1, peck = Math.floor(t * 1.7 + x) % 4 === 0 ? 3 : 0;
  R(g, '#8d94a6', x - 4, y - 6, 8, 4);
  R(g, '#5a6278', x - 4 - (s > 0 ? 2 : -6), y - 5, 4, 2);
  R(g, '#5f8a7a', x + s * 4 - 1, y - 9 + peck, 3, 4);
  R(g, PAL.ochre, x + s * 6, y - 7 + peck, 1, 1);
  R(g, PAL.terra, x - 1, y - 2, 1, 2);
  R(g, PAL.terra, x + 1, y - 2, 1, 2);
}

export function windsock(g: G, x: number, y: number, t: number): void {
  shadow(g, x, y, 8);
  R(g, '#d6dae4', x, y - 34, 2, 34);
  for (let i = 0; i < 5; i++) R(g, i % 2 ? PAL.white : '#e0603a', x + 2 + i * 4, y - 34 + Math.round(Math.sin(t * 3 + i) * (i / 4)), 4, 7 - i);
}
