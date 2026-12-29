/* Indoor props. Each takes (x, y) = top-left of its footprint. */
import { PAL, R, arch, hash, pixelText, type G } from '../engine/gfx';

export function desk(g: G, x: number, y: number, w = 32): void {
  R(g, 'rgba(0,0,0,.18)', x + 1, y + 15, w, 3);
  R(g, PAL.woodL, x, y + 2, w, 8);
  R(g, PAL.wood, x, y + 9, w, 6);
  R(g, PAL.woodD, x, y + 14, w, 1);
  R(g, '#c79060', x, y + 2, w, 1);
  R(g, PAL.woodD, x + 1, y + 15, 2, 2);
  R(g, PAL.woodD, x + w - 3, y + 15, 2, 2);
}

export function screen(g: G, x: number, y: number, t: number, hue: number, lines = true): void {
  R(g, '#d9dbe3', x, y, 16, 11);
  R(g, '#14161f', x + 1, y + 1, 14, 8);
  R(g, '#b9bcc8', x + 6, y + 11, 4, 2);
  R(g, '#b9bcc8', x + 4, y + 13, 8, 1);
  if (lines) {
    const cols = [`hsl(${hue},80%,65%)`, `hsl(${(hue + 60) % 360},70%,70%)`, '#e9e9f2'];
    for (let i = 0; i < 3; i++) R(g, cols[i], x + 2 + (i % 2) * 2, y + 2 + i * 2, 4 + ((hash(hue, i) % 6)), 1);
    if (Math.floor(t * 2 + hue) % 2) R(g, '#e9e9f2', x + 11, y + 7, 2, 1);
  }
}

export function imacDesk(g: G, x: number, y: number, t: number, hue: number): void {
  desk(g, x, y);
  screen(g, x + 8, y - 9, t, hue);
  R(g, '#e9e9f2', x + 9, y + 6, 12, 2);
  R(g, '#e9e9f2', x + 23, y + 6, 2, 2);
}

export function laptop(g: G, x: number, y: number, t: number): void {
  R(g, '#b9bcc8', x, y + 6, 12, 3);
  R(g, '#8d909c', x, y + 8, 12, 1);
  R(g, '#3a3d48', x + 1, y - 2, 10, 8);
  R(g, '#14161f', x + 2, y - 1, 8, 6);
  R(g, '#59d98a', x + 3, y, 3, 1);
  R(g, '#59d98a', x + 3, y + 2, 5, 1);
  if (Math.floor(t * 2) % 2) R(g, '#59d98a', x + 3, y + 4, 1, 1);
}

export function bookshelf(g: G, x: number, y: number): void {
  R(g, PAL.woodD, x, y, 32, 30);
  const cols = [PAL.maj, PAL.terra, PAL.green, PAL.ochre, PAL.cream, PAL.pink, '#7a4e9c'];
  for (let s = 0; s < 3; s++) {
    R(g, '#3d2413', x + 2, y + 2 + s * 9, 28, 8);
    let bx = x + 3;
    for (let b = 0; bx < x + 27; b++) {
      const h = hash(s * 31 + b, x);
      const bw = 2 + (h % 2), bh = 5 + ((h >> 3) % 3);
      R(g, cols[(h >> 5) % cols.length], bx, y + 10 + s * 9 - bh, bw, bh);
      bx += bw + ((h >> 8) % 4 === 0 ? 2 : 0);
    }
  }
  R(g, PAL.wood, x, y, 32, 2);
}

export function bed(g: G, x: number, y: number): void {
  R(g, 'rgba(0,0,0,.18)', x + 1, y + 42, 30, 3);
  R(g, PAL.woodD, x, y, 30, 8);
  R(g, PAL.wood, x + 1, y + 1, 28, 5);
  R(g, PAL.white, x + 1, y + 7, 28, 34);
  R(g, '#e9dfc6', x + 4, y + 9, 22, 7);
  R(g, PAL.maj, x + 1, y + 19, 28, 20);
  R(g, PAL.majL, x + 1, y + 19, 28, 2);
  for (let i = 0; i < 4; i++) R(g, PAL.cream, x + 4 + i * 7, y + 26, 3, 3);
  R(g, PAL.woodD, x, y + 40, 30, 3);
}

export function rug(g: G, x: number, y: number, w: number, h: number): void {
  R(g, '#a8322c', x, y, w, h);
  R(g, PAL.cream, x + 2, y + 2, w - 4, 1);
  R(g, PAL.cream, x + 2, y + h - 3, w - 4, 1);
  R(g, PAL.ink, x + 2, y + 4, w - 4, 1);
  R(g, PAL.ink, x + 2, y + h - 5, w - 4, 1);
  for (let cx = x + 12; cx < x + w - 8; cx += 16)
    for (let i = 0; i < 6; i++) {
      R(g, i < 2 ? PAL.gold : PAL.cream, cx - i, y + h / 2 - 6 + i, i * 2 + 1, 1);
      R(g, i < 2 ? PAL.gold : PAL.cream, cx - i, y + h / 2 + 5 - i, i * 2 + 1, 1);
    }
  for (let i = 0; i < w; i += 2) {
    R(g, PAL.cream, x + i, y - 2, 1, 2);
    R(g, PAL.cream, x + i, y + h, 1, 2);
  }
}

export function teaTable(g: G, x: number, y: number, t: number): void {
  R(g, 'rgba(0,0,0,.2)', x + 2, y + 13, 28, 3);
  R(g, '#c9a25a', x + 2, y + 2, 28, 9);
  R(g, '#e9cf8a', x + 3, y + 3, 26, 6);
  R(g, '#a8823f', x + 2, y + 10, 28, 3);
  R(g, '#d9dbe3', x + 12, y - 2, 7, 7);
  R(g, '#f4f5fa', x + 13, y - 1, 2, 3);
  R(g, '#d9dbe3', x + 14, y - 4, 3, 2);
  R(g, '#d9dbe3', x + 19, y, 3, 1);
  R(g, '#d9dbe3', x + 9, y + 1, 3, 1);
  [6, 23].forEach((dx) => {
    R(g, '#bfe6c8', x + dx, y + 3, 3, 4);
    R(g, '#8a9a3a', x + dx, y + 5, 3, 2);
  });
  const f = Math.floor(t * 3) % 3;
  R(g, 'rgba(255,255,255,.7)', x + 15 + (f === 1 ? 1 : 0), y - 8 - f, 1, 2);
  R(g, 'rgba(255,255,255,.45)', x + 14 + (f === 2 ? 1 : 0), y - 11 - f, 1, 2);
}

export function radio(g: G, x: number, y: number, t: number, playing: boolean): void {
  R(g, PAL.woodD, x, y + 8, 16, 8);
  R(g, PAL.wood, x, y + 8, 16, 2);
  R(g, '#7a3b2a', x + 2, y, 12, 8);
  R(g, '#e9cf8a', x + 3, y + 1, 6, 5);
  for (let i = 0; i < 3; i++) R(g, '#7a3b2a', x + 3, y + 2 + i * 2, 6, 1);
  R(g, PAL.cream, x + 10, y + 2, 3, 3);
  R(g, '#2b2b35', x + 13, y - 5, 1, 5);
  if (playing) {
    const f = Math.floor(t * 4) % 2;
    R(g, PAL.gold, x + 16 + f, y - 6 - f * 2, 2, 2);
    R(g, PAL.gold, x + 17 + f, y - 9 - f * 2, 1, 3);
  }
}

export function plant(g: G, x: number, y: number): void {
  R(g, 'rgba(0,0,0,.18)', x + 2, y + 14, 12, 3);
  R(g, PAL.terra, x + 4, y + 8, 8, 7);
  R(g, PAL.terraL, x + 3, y + 7, 10, 2);
  R(g, PAL.leafD, x + 2, y - 4, 12, 11);
  R(g, PAL.leaf, x + 4, y - 7, 8, 12);
  R(g, PAL.leafL, x + 5, y - 5, 2, 6);
  R(g, PAL.leafL, x + 9, y - 2, 2, 5);
}

export function wallFrame(g: G, x: number, y: number, kind: 'casa' | 'map' | 'plaque' | 'ring' | 'hole'): void {
  if (kind === 'casa') {
    R(g, PAL.woodD, x, y, 22, 17);
    R(g, '#f7c9a0', x + 2, y + 2, 18, 13);
    R(g, '#f29b6a', x + 2, y + 8, 18, 3);
    R(g, '#2f7fc4', x + 2, y + 11, 18, 4);
    R(g, PAL.white, x + 11, y + 3, 3, 9);
    R(g, PAL.green, x + 11, y + 2, 3, 2);
    R(g, PAL.white, x + 4, y + 8, 7, 4);
    R(g, PAL.white, x + 14, y + 9, 5, 3);
    R(g, '#fff3b0', x + 5, y + 4, 3, 3);
  } else if (kind === 'map') {
    R(g, PAL.woodD, x, y, 26, 17);
    R(g, '#efe2c0', x + 1, y + 1, 24, 15);
    R(g, PAL.terraD, x + 4, y + 11, 2, 2);
    R(g, PAL.terraD, x + 12, y + 7, 2, 2);
    R(g, PAL.maj, x + 20, y + 3, 3, 3);
    for (let i = 0; i < 3; i++) R(g, '#8d7a5a', x + 7 + i * 2, y + 10 - i, 1, 1);
    for (let i = 0; i < 3; i++) R(g, '#8d7a5a', x + 15 + i * 2, y + 6 - i, 1, 1);
  } else if (kind === 'plaque') {
    R(g, '#2a1c14', x, y, 26, 15);
    R(g, PAL.gold, x + 1, y + 1, 24, 13);
    R(g, '#2a1c14', x + 4, y + 4, 18, 1);
    R(g, '#2a1c14', x + 4, y + 7, 14, 1);
    R(g, '#2a1c14', x + 4, y + 10, 16, 1);
  } else if (kind === 'ring') {
    g.strokeStyle = '#f3e3d3';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(x + 9, y + 9, 6, 0.8, Math.PI * 2 - 0.2);
    g.stroke();
    R(g, '#f3e3d3', x + 13, y + 12, 2, 2);
    R(g, '#f3e3d3', x + 15, y + 14, 2, 2);
  } else {
    R(g, '#0c0c12', x, y, 20, 20);
    g.fillStyle = '#000';
    g.beginPath();
    g.arc(x + 10, y + 10, 5, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#f08a24';
    g.lineWidth = 1;
    g.beginPath();
    g.ellipse(x + 10, y + 10, 8, 3, -0.3, 0, Math.PI * 2);
    g.stroke();
  }
}

export function windowIn(g: G, x: number, y: number, sky: string): void {
  arch(g, PAL.majD, x + 9, y + 22, 18, 22);
  arch(g, sky, x + 9, y + 21, 14, 19);
  R(g, PAL.majD, x + 8, y + 2, 2, 20);
  R(g, PAL.majD, x + 2, y + 12, 14, 1);
}

export function whiteboard(g: G, x: number, y: number, text = '1337'): void {
  R(g, '#9a9daa', x, y, 64, 22);
  R(g, '#f6f7fb', x + 1, y + 1, 62, 19);
  const t = pixelText(text, '#1b1530');
  g.drawImage(t, x + 4, y + 2);
  R(g, '#c8372f', x + 4, y + 12, 16, 1);
  R(g, '#2d5fa8', x + 26, y + 5, 10, 6);
  R(g, '#2d5fa8', x + 44, y + 5, 10, 6);
  R(g, '#1b1530', x + 36, y + 8, 8, 1);
  R(g, '#2f8a5a', x + 28, y + 14, 24, 1);
  R(g, '#2f8a5a', x + 28, y + 16, 16, 1);
  R(g, '#1b1530', x + 56, y + 20, 5, 2);
}

export function coffee(g: G, x: number, y: number): void {
  R(g, '#3a3d48', x + 2, y, 12, 26);
  R(g, '#5a5e6c', x + 3, y + 1, 10, 8);
  R(g, '#c8372f', x + 4, y + 3, 8, 3);
  R(g, '#14161f', x + 4, y + 12, 8, 8);
  R(g, PAL.cream, x + 6, y + 16, 4, 4);
  R(g, '#f08a24', x + 11, y + 10, 1, 1);
}

export function rack(g: G, x: number, y: number, t: number, seed: number): void {
  R(g, '#0e1018', x, y, 18, 36);
  R(g, '#262a38', x + 1, y + 1, 16, 33);
  for (let u = 0; u < 7; u++) {
    const uy = y + 3 + u * 4;
    R(g, '#141722', x + 2, uy, 14, 3);
    for (let k = 0; k < 3; k++) {
      const on = hash(seed * 13 + u, k + Math.floor(t * (2 + ((seed + u + k) % 3)))) % 4 !== 0;
      R(g, on ? (k === 2 ? '#ffb83d' : '#59d98a') : '#1f3a2c', x + 3 + k * 2, uy + 1, 1, 1);
    }
    R(g, '#3a4056', x + 10, uy + 1, 5, 1);
  }
  R(g, '#0e1018', x, y + 34, 18, 2);
}

export function termDesk(g: G, x: number, y: number, t: number): void {
  desk(g, x, y);
  R(g, '#cfc7b0', x + 7, y - 12, 18, 15);
  R(g, '#0c1410', x + 9, y - 10, 14, 10);
  R(g, '#59d98a', x + 10, y - 9, 6, 1);
  R(g, '#59d98a', x + 10, y - 7, 9, 1);
  R(g, '#59d98a', x + 10, y - 5, 4, 1);
  if (Math.floor(t * 2) % 2) R(g, '#59d98a', x + 15, y - 5, 2, 1);
  R(g, '#cfc7b0', x + 9, y + 5, 14, 3);
}

export function redButton(g: G, x: number, y: number, t: number): void {
  R(g, 'rgba(0,0,0,.25)', x + 1, y + 14, 14, 3);
  R(g, '#f2c230', x + 1, y + 2, 14, 13);
  for (let i = 0; i < 4; i++) R(g, '#1b1530', x + 1 + i * 4, y + 12, 2, 3);
  R(g, '#8d909c', x + 3, y + 3, 10, 6);
  const p = Math.floor(t * 2) % 2;
  R(g, p ? '#ff5a4d' : '#c8372f', x + 4, y - 1, 8, 6);
  R(g, '#ff9a8f', x + 5, y, 3, 1);
}

/** Lab workbench with one of six gizmos on top. */
export function labBench(g: G, x: number, y: number, t: number, kind: number): void {
  R(g, 'rgba(0,0,0,.18)', x + 1, y + 15, 32, 3);
  R(g, '#5f7a9c', x, y + 2, 32, 8);
  R(g, '#7f9abc', x, y + 2, 32, 1);
  R(g, '#3f5878', x, y + 9, 32, 6);
  R(g, '#2f4460', x, y + 14, 32, 1);
  R(g, '#2f4460', x + 2, y + 15, 2, 2);
  R(g, '#2f4460', x + 28, y + 15, 2, 2);
  const bx = x + 8, by = y - 8;
  if (kind === 0) {
    screen(g, bx, by, t, 200, false);
    for (let i = 0; i < 4; i++) R(g, ['#59d98a', '#ffb83d', '#6f80f0', '#e2578f'][i], bx + 3 + i * 3, by + 7 - (hash(i, Math.floor(t)) % 5), 2, 1 + (hash(i, Math.floor(t)) % 5));
  } else if (kind === 1) {
    g.strokeStyle = '#326ce5';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(bx + 8, by + 6, 6, 0, Math.PI * 2);
    g.stroke();
    const a = t * 0.8;
    for (let i = 0; i < 6; i++) R(g, '#326ce5', bx + 8 + Math.cos(a + i * 1.047) * 8 - 1, by + 6 + Math.sin(a + i * 1.047) * 8 - 1, 2, 2);
    R(g, '#e9e9f2', bx + 7, by + 5, 2, 2);
  } else if (kind === 2) {
    R(g, PAL.terra, bx, by + 4, 7, 7);
    R(g, PAL.terraD, bx - 1, by + 2, 9, 2);
    R(g, PAL.maj, bx + 9, by + 3, 7, 8);
    R(g, PAL.majD, bx + 8, by + 1, 9, 2);
    R(g, PAL.gold, bx + 2, by + 7, 2, 2);
    R(g, PAL.gold, bx + 11, by + 6, 2, 2);
    R(g, PAL.ink, bx + 7, by + 7, 2, 1);
  } else if (kind === 3) {
    const cols = ['#2d7fd8', '#e0603a', '#59b06a', '#e0a03a', '#7a4e9c', '#2d7fd8'];
    for (let i = 0; i < 6; i++) {
      const cxp = bx - 2 + (i % 3) * 7, cyp = by + 6 - Math.floor(i / 3) * 5;
      R(g, cols[i], cxp, cyp, 6, 4);
      R(g, 'rgba(0,0,0,.25)', cxp + 2, cyp, 1, 4);
      R(g, 'rgba(0,0,0,.25)', cxp + 4, cyp, 1, 4);
    }
  } else if (kind === 4) {
    R(g, '#2b2b35', bx + 7, by - 4, 1, 12);
    R(g, '#c8372f', bx + 6, by - 5, 3, 2);
    R(g, PAL.cream, bx - 1, by + 1, 8, 5);
    R(g, PAL.cream, bx + 1, by + 6, 2, 2);
    R(g, '#59d98a', bx + 10, by + 4, 8, 5);
    R(g, '#59d98a', bx + 15, by + 9, 2, 2);
    if (Math.floor(t * 2) % 2) R(g, PAL.ink, bx + 1, by + 3, 4, 1);
  } else {
    R(g, '#2b2b35', bx - 3, by + 9, 22, 2);
    R(g, '#3f9447', bx - 2, by + 3, 20, 6);
    R(g, '#63b35a', bx + 2, by + 3, 4, 6);
    R(g, '#63b35a', bx + 10, by + 3, 4, 6);
    R(g, '#14161f', bx - 3, by - 3, 22, 6);
    const hue = (Math.floor(t * 1.5) % 3) * 110;
    R(g, `hsl(${hue},80%,60%)`, bx - 2, by - 2, 20, 4);
    R(g, '#fff', bx + 1 + (Math.floor(t * 6) % 10), by - 1, 4, 2);
  }
}

export function pipelineConsole(g: G, x: number, y: number, t: number, ok: boolean): void {
  R(g, '#2b3140', x, y, 40, 40);
  R(g, '#3a4256', x + 1, y + 1, 38, 30);
  R(g, '#0c1410', x + 4, y + 4, 32, 14);
  for (let i = 0; i < 5; i++) {
    const bad = !ok && i >= 1;
    const blink = !ok && i === 1 && Math.floor(t * 3) % 2;
    R(g, ok ? '#59d98a' : bad ? (blink ? '#ff5a4d' : '#7a1f1a') : '#59d98a', x + 6 + i * 6, y + 8, 4, 4);
    if (i < 4) R(g, '#5a6278', x + 10 + i * 6, y + 10, 2, 1);
  }
  R(g, ok ? '#59d98a' : '#ffb83d', x + 6, y + 14, ok ? 28 : 10, 1);
  R(g, '#5a6278', x + 4, y + 22, 10, 6);
  R(g, '#c8372f', x + 18, y + 22, 5, 5);
  R(g, '#f2c230', x + 26, y + 22, 5, 5);
  R(g, '#1c2130', x, y + 31, 40, 9);
  R(g, '#4a8fd0', x + 30, y + 33, 10, 4);
}

/** Hanout shelf; `kind` picks the stock colours. */
export function shelf(g: G, x: number, y: number, kind: number): void {
  R(g, PAL.woodD, x, y, 34, 32);
  const sets = [
    ['#5a6fd8', '#8d909c', '#3178c6', '#f2c230', '#e0603a'],
    ['#e0234e', '#2d3748', '#336791', '#e9e9f2', '#59b06a'],
    ['#14161f', '#61dafb', '#38bdf8', '#e9e9f2', '#61dafb'],
    ['#2d7fd8', '#326ce5', '#ef7b4d', '#009639', '#f2c230'],
    ['#d50c2d', '#f38020', '#e9e9f2', '#6f80f0', '#f38020'],
  ];
  const cols = sets[kind % sets.length];
  for (let s = 0; s < 3; s++) {
    R(g, '#3d2413', x + 2, y + 2 + s * 10, 30, 8);
    for (let b = 0; b < 5; b++) {
      const h = hash(kind * 7 + s, b), col = cols[(b + s) % cols.length];
      const jx = x + 3 + b * 6;
      if (h % 3 === 0) {
        R(g, col, jx, y + 4 + s * 10, 5, 6);
        R(g, 'rgba(255,255,255,.35)', jx, y + 4 + s * 10, 1, 6);
        R(g, PAL.cream, jx + 1, y + 6 + s * 10, 3, 2);
      } else if (h % 3 === 1) {
        R(g, 'rgba(255,255,255,.25)', jx, y + 5 + s * 10, 4, 5);
        R(g, col, jx, y + 7 + s * 10, 4, 3);
        R(g, PAL.wood, jx, y + 4 + s * 10, 4, 1);
      } else {
        R(g, col, jx, y + 3 + s * 10, 4, 7);
        R(g, 'rgba(0,0,0,.25)', jx + 3, y + 3 + s * 10, 1, 7);
      }
    }
    R(g, PAL.wood, x + 1, y + 10 + s * 10, 32, 2);
  }
  R(g, PAL.wood, x, y, 34, 2);
}

export function counter(g: G, x: number, y: number, w: number, top = '#e9cf8a', front = PAL.wood): void {
  R(g, 'rgba(0,0,0,.18)', x + 1, y + 16, w, 3);
  R(g, top, x, y, w, 9);
  R(g, 'rgba(255,255,255,.35)', x, y, w, 1);
  R(g, front, x, y + 9, w, 7);
  R(g, 'rgba(0,0,0,.25)', x, y + 15, w, 1);
  for (let i = 8; i < w; i += 16) R(g, 'rgba(0,0,0,.18)', x + i, y + 10, 1, 5);
}

export function spices(g: G, x: number, y: number): void {
  R(g, PAL.woodD, x, y + 8, 30, 8);
  R(g, PAL.wood, x, y + 8, 30, 2);
  ['#c8372f', '#e0a03a', '#8a5a2a', '#f2c230'].forEach((c, i) => {
    for (let k = 0; k < 6; k++) R(g, c, x + 1 + i * 7 + (5 - k) / 2, y + 3 + k, k + 1, 1);
  });
}

export function scale(g: G, x: number, y: number): void {
  R(g, '#c9a25a', x + 7, y, 2, 8);
  R(g, '#c9a25a', x + 1, y + 1, 14, 1);
  R(g, '#e9cf8a', x, y + 4, 5, 2);
  R(g, '#e9cf8a', x + 11, y + 5, 5, 2);
  R(g, '#c9a25a', x + 4, y + 8, 8, 2);
}

export function letterbox(g: G, x: number, y: number, col: string, colD: string, mark: string): void {
  R(g, 'rgba(0,0,0,.2)', x + 1, y + 14, 14, 3);
  R(g, colD, x + 1, y - 8, 14, 23);
  R(g, col, x + 1, y - 8, 13, 22);
  R(g, col, x + 3, y - 10, 10, 2);
  R(g, PAL.ink, x + 4, y - 4, 8, 2);
  const m = pixelText(mark, PAL.ink);
  g.drawImage(m, Math.round(x + 8 - m.width / 2), y + 1);
}

export function innerDoor(g: G, x: number, y: number, open: boolean): void {
  R(g, '#14161f', x - 1, y + 4, 18, 28);
  R(g, open ? '#0c1410' : '#5a6278', x + 1, y + 6, 14, 26);
  if (!open) {
    R(g, '#3a4256', x + 3, y + 9, 10, 8);
    R(g, PAL.gold, x + 12, y + 20, 2, 2);
  } else {
    R(g, '#59d98a', x + 3, y + 12, 2, 1);
    R(g, '#59d98a', x + 9, y + 18, 2, 1);
    R(g, '#ffb83d', x + 6, y + 24, 2, 1);
  }
  R(g, '#c8372f', x + 2, y, 12, 4);
}

export function waterCooler(g: G, x: number, y: number): void {
  R(g, '#e9ecf2', x + 4, y + 6, 8, 18);
  R(g, '#9fd3f0', x + 5, y - 4, 6, 10);
  R(g, '#cfeaff', x + 6, y - 3, 2, 6);
  R(g, '#c8372f', x + 5, y + 11, 2, 2);
  R(g, '#2d5fa8', x + 9, y + 11, 2, 2);
}
