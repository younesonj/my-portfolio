/* Outdoor props. Each takes (x, y) = bottom-centre of its base, so it can be y-sorted. */
import { PAL, R, hash, pixelText, shadow, type G } from '../engine/gfx';

export function palm(g: G, x: number, y: number, sway = 0): void {
  shadow(g, x + 2, y, 16);
  for (let i = 0; i < 9; i++) {
    const ox = x - 2 + Math.round(Math.sin(i * 0.45) * 1.6);
    R(g, i % 2 ? PAL.wood : PAL.woodL, ox, y - 3 - i * 3, 4, 3);
    R(g, PAL.woodD, ox, y - 1 - i * 3, 4, 1);
  }
  const cx = x + Math.round(Math.sin(8 * 0.45) * 1.6), cy = y - 30;
  const fronds: [number, number][] = [[-1, -0.9], [1, -0.9], [0, -1.15], [-1.05, -0.25], [1.05, -0.25], [-0.7, 0.4], [0.7, 0.4]];
  fronds.forEach(([dx, dy], k) => {
    for (let i = 0; i < 9; i++) {
      const px = cx + dx * i * 1.7 + sway * (i / 8) * 2.5, py = cy + dy * i * 1.1 + i * i * 0.12;
      R(g, k < 3 ? PAL.leafD : i > 6 ? PAL.leafD : PAL.leaf, px - 1, py, 3, 2);
      if (k >= 3 && i > 1 && i < 6) R(g, PAL.leafL, px - 1, py, 2, 1);
    }
  });
  R(g, PAL.leaf, cx - 2, cy - 2, 5, 4);
  R(g, PAL.ochre, cx - 3, cy + 2, 2, 2);
  R(g, PAL.ochre, cx + 2, cy + 2, 2, 2);
}

export function olive(g: G, x: number, y: number): void {
  shadow(g, x, y, 18);
  R(g, PAL.woodD, x - 2, y - 8, 4, 8);
  R(g, PAL.wood, x - 1, y - 8, 2, 7);
  R(g, '#6f8f5a', x - 9, y - 19, 18, 10);
  R(g, '#6f8f5a', x - 7, y - 23, 14, 16);
  R(g, '#8aa870', x - 6, y - 22, 8, 5);
  R(g, '#8aa870', x - 8, y - 17, 5, 3);
  R(g, '#57764a', x + 2, y - 12, 6, 4);
  R(g, '#57764a', x - 5, y - 10, 4, 2);
  R(g, '#2b2b35', x - 3, y - 15, 1, 1);
  R(g, '#2b2b35', x + 4, y - 18, 1, 1);
}

export function cactus(g: G, x: number, y: number): void {
  shadow(g, x, y, 14);
  const pad = (px: number, py: number, w: number, h: number) => {
    R(g, '#4f9a5a', px + 1, py, w - 2, h);
    R(g, '#4f9a5a', px, py + 1, w, h - 2);
    R(g, '#6fb872', px + 1, py + 1, 2, h - 3);
    R(g, '#2f6e3c', px + w - 2, py + 2, 1, h - 4);
  };
  pad(x - 4, y - 10, 8, 10);
  pad(x - 9, y - 15, 6, 8);
  pad(x + 2, y - 17, 7, 9);
  R(g, PAL.pink, x - 7, y - 17, 2, 2);
  R(g, PAL.pink, x + 5, y - 19, 2, 2);
  R(g, PAL.ochre, x - 1, y - 12, 2, 2);
}

export function bush(g: G, x: number, y: number): void {
  shadow(g, x, y, 14);
  R(g, PAL.leafD, x - 7, y - 8, 14, 8);
  R(g, PAL.leaf, x - 6, y - 10, 12, 8);
  for (let i = 0; i < 7; i++) {
    const h = hash(x + i, y);
    R(g, i % 3 ? PAL.pink : '#f48fb8', x - 6 + (h % 11), y - 10 + ((h >> 4) % 7), 2, 2);
  }
}

export function lamp(g: G, x: number, y: number, lit: boolean): void {
  shadow(g, x, y, 8);
  R(g, '#2b2b35', x - 1, y - 20, 2, 20);
  R(g, '#2b2b35', x - 2, y - 2, 4, 2);
  R(g, '#2b2b35', x - 3, y - 27, 6, 1);
  R(g, '#2b2b35', x - 4, y - 26, 8, 6);
  R(g, lit ? '#ffe9a3' : '#c9a25a', x - 3, y - 25, 6, 4);
  R(g, '#2b2b35', x - 1, y - 25, 1, 4);
  R(g, '#2b2b35', x - 1, y - 29, 2, 2);
  if (lit) R(g, '#fff6d6', x - 2, y - 24, 1, 2);
}

export function benchOut(g: G, x: number, y: number): void {
  shadow(g, x, y, 22);
  R(g, PAL.woodD, x - 11, y - 12, 22, 3);
  R(g, PAL.wood, x - 11, y - 8, 22, 4);
  R(g, PAL.woodL, x - 11, y - 8, 22, 1);
  R(g, PAL.woodD, x - 10, y - 4, 2, 4);
  R(g, PAL.woodD, x + 8, y - 4, 2, 4);
  R(g, PAL.woodD, x - 10, y - 10, 1, 2);
  R(g, PAL.woodD, x + 9, y - 10, 1, 2);
}

/** Plaza fountain; (x, y) is the top-left of its 64×48 footprint. */
export function fountain(g: G, x: number, y: number, t: number, on: boolean): void {
  const W = 64, H = 48;
  R(g, 'rgba(60,30,20,.22)', x + 3, y + H - 2, W - 4, 4);
  const cols = [PAL.maj, PAL.cream, PAL.green, PAL.cream];
  for (let j = 0; j < H; j += 4)
    for (let i = 0; i < W; i += 4) {
      const edge = i < 8 || j < 8 || i >= W - 8 || j >= H - 8;
      const corner = (i < 4 || i >= W - 4) && (j < 4 || j >= H - 4);
      if (edge && !corner) R(g, cols[(i / 4 + j / 4) % 4], x + i, y + j, 4, 4);
    }
  R(g, PAL.majD, x + 8, y + 8, W - 16, H - 16);
  if (on) {
    R(g, '#2f7fc4', x + 9, y + 9, W - 18, H - 18);
    R(g, '#4a9ee0', x + 10, y + 10, W - 20, H - 21);
    for (let k = 0; k < 9; k++) {
      const sx = x + 11 + ((hash(k, 1) % (W - 26)) + Math.floor(t * 6 + k * 5)) % (W - 26);
      const sy = y + 11 + (hash(k, 2) % (H - 24));
      R(g, '#cfeaff', sx, sy, 3, 1);
    }
  } else {
    R(g, '#b9a37a', x + 9, y + 9, W - 18, H - 18);
    R(g, '#a38c62', x + 14, y + 30, 9, 1);
    R(g, '#a38c62', x + 22, y + 31, 5, 1);
    R(g, '#a38c62', x + 42, y + 14, 7, 1);
    R(g, '#8a9a4a', x + 46, y + 32, 3, 2);
  }
  const cx = x + W / 2, cy = y + H / 2;
  R(g, PAL.cream, cx - 6, cy - 4, 12, 9);
  R(g, PAL.cream, cx - 4, cy - 6, 8, 13);
  R(g, PAL.maj, cx - 4, cy - 4, 8, 9);
  R(g, PAL.cream, cx - 2, cy - 12, 4, 12);
  R(g, PAL.stoneD, cx + 1, cy - 12, 1, 12);
  R(g, PAL.green, cx - 4, cy - 14, 8, 3);
  if (on) {
    const f = Math.floor(t * 8) % 3;
    R(g, '#cfeaff', cx - 1, cy - 22 - f, 2, 8 + f);
    R(g, '#cfeaff', cx - 4, cy - 19 + f, 1, 4);
    R(g, '#cfeaff', cx + 3, cy - 19 + (2 - f), 1, 4);
    R(g, '#cfeaff', cx - 6, cy - 15 + f, 1, 3);
    R(g, '#cfeaff', cx + 5, cy - 15 + (2 - f), 1, 3);
    R(g, '#3fd07a', cx - 1, cy - 1, 2, 2);
  } else {
    R(g, Math.floor(t * 2) % 2 ? '#ff5a4d' : '#7a1f1a', cx - 1, cy - 1, 2, 2);
  }
}

export function sundial(g: G, x: number, y: number, hour: number): void {
  shadow(g, x, y, 16);
  R(g, PAL.stoneD, x - 7, y - 9, 14, 9);
  R(g, PAL.stone, x - 8, y - 12, 16, 6);
  R(g, PAL.white, x - 7, y - 12, 14, 4);
  for (let i = 0; i < 5; i++) R(g, PAL.maj, x - 6 + i * 3, y - 12, 1, 1);
  const a = ((hour - 6) / 12) * Math.PI;
  const sx = Math.round(Math.cos(a) * -5);
  R(g, 'rgba(40,30,60,.55)', Math.min(x, x + sx), y - 10, Math.abs(sx) + 1, 1);
  R(g, PAL.ochre, x, y - 15, 1, 5);
  R(g, PAL.gold, x - 1, y - 16, 3, 1);
}

export function well(g: G, x: number, y: number, t: number): void {
  shadow(g, x, y, 22);
  R(g, '#9a8f86', x - 10, y - 10, 20, 10);
  R(g, '#b7aca2', x - 10, y - 12, 20, 4);
  for (let i = 0; i < 5; i++) R(g, '#7d736b', x - 9 + i * 4 + (i % 2), y - 6 + (i % 2) * 3, 3, 1);
  R(g, '#14203a', x - 7, y - 11, 14, 2);
  R(g, PAL.woodD, x - 10, y - 28, 2, 18);
  R(g, PAL.woodD, x + 8, y - 28, 2, 18);
  R(g, PAL.terra, x - 13, y - 32, 26, 4);
  R(g, PAL.terraD, x - 13, y - 29, 26, 1);
  R(g, PAL.wood, x - 8, y - 25, 16, 2);
  const bob = Math.round(Math.sin(t * 1.5) * 1);
  R(g, '#d9cfc0', x, y - 23, 1, 6 + bob);
  R(g, '#f38020', x - 3, y - 17 + bob, 7, 5);
  R(g, '#c8641a', x - 3, y - 13 + bob, 7, 1);
  R(g, '#7fc4f0', x - 2, y - 17 + bob, 5, 1);
}

/** Café table with a tagine; forks[i] true = fork i is on the table. */
export function cafeTable(g: G, x: number, y: number, forks: boolean[]): void {
  R(g, 'rgba(60,30,20,.22)', x - 15, y - 3, 30, 5);
  R(g, PAL.woodD, x - 2, y - 8, 4, 8);
  R(g, PAL.majD, x - 14, y - 22, 28, 16);
  R(g, PAL.majD, x - 11, y - 25, 22, 22);
  R(g, PAL.maj, x - 13, y - 23, 26, 13);
  R(g, PAL.maj, x - 10, y - 25, 20, 18);
  R(g, PAL.cream, x - 6, y - 19, 12, 7);
  R(g, PAL.terra, x - 5, y - 21, 10, 5);
  R(g, PAL.terraL, x - 3, y - 24, 6, 4);
  R(g, PAL.terraL, x - 1, y - 27, 2, 3);
  R(g, PAL.terraD, x - 5, y - 17, 10, 1);
  const spots: [number, number][] = [[0, -11], [10, -16], [7, -24], [-8, -24], [-11, -16]];
  spots.forEach(([dx, dy], i) => {
    if (forks[i]) {
      R(g, '#e9e9f2', x + dx, y + dy, 1, 4);
      R(g, '#e9e9f2', x + dx - 1, y + dy, 3, 1);
    }
  });
}

export function stork(g: G, x: number, y: number, t: number): void {
  R(g, '#6b4a2a', x - 9, y - 3, 18, 5);
  R(g, '#8d6a3e', x - 8, y - 4, 16, 2);
  R(g, '#4a3018', x - 6, y - 1, 4, 1);
  R(g, '#4a3018', x + 2, y, 5, 1);
  R(g, '#c8372f', x - 1, y - 8, 1, 5);
  R(g, '#c8372f', x + 2, y - 8, 1, 5);
  R(g, '#fff8ea', x - 4, y - 13, 8, 6);
  R(g, '#1b1530', x - 5, y - 11, 4, 4);
  R(g, '#fff8ea', x + 2, y - 18, 2, 6);
  R(g, '#fff8ea', x + 2, y - 20, 3, 3);
  R(g, '#1b1530', x + 3, y - 19, 1, 1);
  const clap = Math.floor(t * 0.4) % 5 === 0 && Math.floor(t * 9) % 2;
  R(g, '#e0603a', x + 5, y - 19, 5, 1);
  R(g, '#e0603a', x + 5, y - 18 + (clap ? 1 : 0), 4, 1);
}

export function pot(g: G, x: number, y: number): void {
  shadow(g, x, y, 10);
  R(g, PAL.terra, x - 4, y - 7, 8, 7);
  R(g, PAL.terraL, x - 5, y - 8, 10, 2);
  R(g, PAL.leaf, x - 4, y - 13, 8, 5);
  R(g, PAL.leafL, x - 2, y - 15, 4, 3);
  R(g, PAL.pink, x - 3, y - 12, 2, 2);
  R(g, PAL.pink, x + 2, y - 14, 2, 2);
}

export function crate(g: G, x: number, y: number, fruit = '#f08a24'): void {
  shadow(g, x, y, 14);
  R(g, PAL.wood, x - 6, y - 8, 12, 8);
  R(g, PAL.woodD, x - 6, y - 5, 12, 1);
  R(g, PAL.woodD, x - 6, y - 1, 12, 1);
  for (let i = 0; i < 3; i++) {
    R(g, fruit, x - 5 + i * 4, y - 11, 3, 3);
    R(g, '#ffc27a', x - 5 + i * 4, y - 11, 1, 1);
  }
}

export function signpost(g: G, x: number, y: number, text: string): void {
  const t = pixelText(text, PAL.cream);
  const w = t.width + 6;
  shadow(g, x, y, 12);
  R(g, PAL.woodD, x - w / 2 + 3, y - 12, 2, 12);
  R(g, PAL.woodD, x + w / 2 - 5, y - 12, 2, 12);
  R(g, PAL.majD, x - w / 2, y - 25, w, 14);
  R(g, PAL.maj, x - w / 2 + 1, y - 24, w - 2, 12);
  g.drawImage(t, Math.round(x - t.width / 2), y - 23);
}

export function board(g: G, x: number, y: number, t: number): void {
  shadow(g, x, y, 30);
  R(g, '#2b2b35', x - 13, y - 10, 2, 10);
  R(g, '#2b2b35', x + 11, y - 10, 2, 10);
  R(g, '#2b2b35', x - 17, y - 34, 34, 25);
  R(g, '#11131c', x - 15, y - 32, 30, 21);
  for (let i = 0; i < 3; i++) {
    R(g, '#ffb83d', x - 13, y - 30 + i * 6, 12 + ((i * 5) % 7), 1);
    R(g, i === 2 ? (Math.floor(t * 2) % 2 ? '#ff5a4d' : '#7a1f1a') : '#59d98a', x + 10, y - 30 + i * 6, 3, 1);
    R(g, '#7a6a3a', x - 13, y - 28 + i * 6, 18, 1);
  }
}

/** Top-down train, (x, y) = top-left. Length in px. */
export function trainTop(g: G, x: number, y: number, len: number, lit: boolean): void {
  const cars = Math.round(len / 96);
  R(g, 'rgba(40,20,20,.28)', x + 2, y + 30, len - 4, 4);
  for (let c = 0; c < cars; c++) {
    const cx = x + c * 96, w = 94, loco = c === cars - 1;
    R(g, '#3a3340', cx + 6, y + 26, 14, 5);
    R(g, '#3a3340', cx + w - 20, y + 26, 14, 5);
    R(g, '#e9dfc6', cx, y + 2, w, 14);
    R(g, '#fbf3df', cx + 2, y + 3, w - 4, 4);
    R(g, '#cfc3a6', cx, y + 14, w, 2);
    for (let v = 0; v < 3; v++) R(g, '#b9ad90', cx + 14 + v * 28, y + 7, 10, 4);
    R(g, '#d8743a', cx, y + 16, w, 12);
    R(g, PAL.maj, cx, y + 24, w, 2);
    R(g, '#a8552a', cx, y + 28, w, 1);
    if (loco) {
      R(g, '#e9dfc6', cx + w, y + 5, 2, 9);
      R(g, '#d8743a', cx + w, y + 16, 2, 10);
      R(g, lit ? '#ffe9a3' : '#3a4a66', cx + w - 14, y + 18, 11, 6);
      R(g, PAL.gold, cx + w - 2, y + 23, 3, 2);
      R(g, '#3a3340', cx + 30, y + 4, 22, 2);
    } else {
      for (let k = 0; k < 6; k++) {
        R(g, lit ? '#ffe9a3' : '#3a4a66', cx + 8 + k * 14, y + 18, 9, 5);
        if (!lit) R(g, '#6f86b0', cx + 8 + k * 14, y + 18, 3, 1);
      }
      R(g, '#3a3340', cx - 2, y + 19, 2, 4);
    }
  }
}
