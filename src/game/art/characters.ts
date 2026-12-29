/* The people and the cat. Drawn by code; nothing is loaded from disk. */
import { R, flipH, outline, sprite, type Cv, type G } from '../engine/gfx';

/* ------------------------------- characters ------------------------------- */

const BODY = {
  down: ['...hhhhhh...', '..hhhhhhhh..', '..hhhhhhhh..', '..hssssssh..', '..sesssses..', '..ssssssss..', '...ssssss...', '..tttttttt..', '.tttttttttt.', '.sTttttttTs.', '.sTttttttTs.', '..tttttttt..', '..pppppppp..'],
  up: ['...hhhhhh...', '..hhhhhhhh..', '..hhhhhhhh..', '..hhhhhhhh..', '..hhhhhhhh..', '..hhhhhhhh..', '...ssssss...', '..tttttttt..', '.tttttttttt.', '.sTttttttTs.', '.sTttttttTs.', '..tttttttt..', '..pppppppp..'],
  side: ['...hhhhhh...', '..hhhhhhhh..', '..hhhhhhhh..', '..hhhsssss..', '..hhsssses..', '..hsssssss..', '...ssssss...', '...tttttt...', '..tttttttt..', '..tttTTttt..', '..tttssttt..', '..tttttttt..', '...pppppp...'],
};
const LEGS = {
  front: [
    ['..ppp..ppp..', '..ppp..ppp..', '..ppp..ppp..', '..bbb..bbb..'],
    ['..ppp..ppp..', '..bbb..ppp..', '.......ppp..', '.......bbb..'],
    ['..ppp..ppp..', '..ppp..bbb..', '..ppp.......', '..bbb.......'],
  ],
  side: [
    ['....pppp....', '....pppp....', '....pppp....', '....bbbbb...'],
    ['...pppppp...', '..ppp..ppp..', '..pp....pp..', '..bbb...bbb.'],
    ['....pppp....', '....ppp.....', '....ppp.....', '....bbbb....'],
  ],
  robeFront: [
    ['..tttttttt..', '..tttttttt..', '..TttttttT..', '...bb..bb...'],
    ['..tttttttt..', '..tttttttt..', '..TttttttT..', '...bb.......'],
    ['..tttttttt..', '..tttttttt..', '..TttttttT..', '.......bb...'],
  ],
  robeSide: [
    ['...tttttt...', '...tttttt...', '...TttttT...', '....bbb.....'],
    ['...tttttt...', '...tttttt...', '...TttttT...', '...bb..bb...'],
    ['...tttttt...', '...tttttt...', '...TttttT...', '.....bb.....'],
  ],
};

export interface CharPal {
  skin: string;
  hair: string;
  shirt: string;
  shirtD: string;
  pants: string;
  shoes: string;
  hat?: 'cap' | 'fez' | 'taqiyah' | 'hood';
  hatColor?: string;
  robe?: boolean;
}
export type Dir = 'down' | 'up' | 'left' | 'right';
export type CharSprites = Record<Dir, Cv[]>;

function hatRows(rows: string[], hat?: CharPal['hat']): string[] {
  if (!hat) return rows;
  const upto = hat === 'cap' ? 3 : hat === 'hood' ? 5 : 1;
  return rows.map((r, i) => (i <= upto ? r.replace(/h/g, hat === 'hood' ? 't' : 'H') : r));
}

export function makeChar(p: CharPal): CharSprites {
  const pal: Record<string, string> = { h: p.hair, s: p.skin, e: '#1d140f', t: p.shirt, T: p.shirtD, p: p.pants, b: p.shoes, H: p.hatColor || p.hair };
  const build = (body: string[], legs: string[][]) => legs.map((l) => outline(sprite([...hatRows(body, p.hat), ...l], pal)));
  const right = build(BODY.side, p.robe ? LEGS.robeSide : LEGS.side);
  return {
    down: build(BODY.down, p.robe ? LEGS.robeFront : LEGS.front),
    up: build(BODY.up, p.robe ? LEGS.robeFront : LEGS.front),
    right,
    left: right.map(flipH),
  };
}

/** Draws a character with its feet at (x, y). `step` is 0 (stand), 1 or 2. */
export function drawChar(g: G, s: CharSprites, dir: Dir, step: number, x: number, y: number): void {
  R(g, 'rgba(20,10,30,.28)', x - 5, y - 2, 10, 3);
  const img = s[dir][step];
  g.drawImage(img, Math.round(x - img.width / 2), Math.round(y - img.height + 1 - (step ? 1 : 0)));
}

export const CHARS = {
  visitor: { skin: '#d9a273', hair: '#3a2416', shirt: '#1fa59a', shirtD: '#157a72', pants: '#3b3550', shoes: '#f4ead6' },
  visitorFez: { skin: '#d9a273', hair: '#3a2416', shirt: '#1fa59a', shirtD: '#157a72', pants: '#3b3550', shoes: '#f4ead6', hat: 'fez', hatColor: '#c8372f' },
  younes: { skin: '#c98b5e', hair: '#1d140f', shirt: '#3d4fd8', shirtD: '#27349b', pants: '#2a2a38', shoes: '#f2f2f2' },
  master: { skin: '#b97a4e', hair: '#3b3b3b', shirt: '#2f4a7a', shirtD: '#22365a', pants: '#22365a', shoes: '#1d140f', hat: 'cap', hatColor: '#c8372f' },
  guard: { skin: '#c98b5e', hair: '#1d140f', shirt: '#4a4f5c', shirtD: '#343843', pants: '#2a2d36', shoes: '#111', hat: 'cap', hatColor: '#e0603a' },
  student: { skin: '#e0b48a', hair: '#1d140f', shirt: '#2b2b2b', shirtD: '#1a1a1a', pants: '#5b6b8c', shoes: '#eee', hat: 'hood' },
  pilot: { skin: '#b97a4e', hair: '#1d140f', shirt: '#f4f5fa', shirtD: '#cfd4de', pants: '#22365a', shoes: '#1d140f', hat: 'cap', hatColor: '#22365a' },
  baker: { skin: '#e0b48a', hair: '#8d5a33', shirt: '#fbf0d6', shirtD: '#d9cdb2', pants: '#5b6b8c', shoes: '#1d140f', hat: 'taqiyah', hatColor: '#fff8ea' },
  shop: { skin: '#b97a4e', hair: '#777', shirt: '#e9e1cf', shirtD: '#cfc5ad', pants: '#e9e1cf', shoes: '#e0a03a', hat: 'taqiyah', hatColor: '#fff8ea', robe: true },
  postman: { skin: '#d9a273', hair: '#3a2416', shirt: '#f2c230', shirtD: '#d4a51c', pants: '#2d5fa8', shoes: '#1d140f', hat: 'cap', hatColor: '#2d5fa8' },
  philo: [
    { skin: '#c98b5e', hair: '#eee', shirt: '#7a4e9c', shirtD: '#5d3a7a', pants: '#7a4e9c', shoes: '#e0a03a', robe: true, hat: 'fez', hatColor: '#c8372f' },
    { skin: '#b97a4e', hair: '#1d140f', shirt: '#2f8a5a', shirtD: '#1f6440', pants: '#2f8a5a', shoes: '#e0a03a', robe: true },
    { skin: '#e0b48a', hair: '#999', shirt: '#c4683f', shirtD: '#9c4b2c', pants: '#c4683f', shoes: '#e0a03a', robe: true, hat: 'taqiyah', hatColor: '#fff8ea' },
    { skin: '#a86b42', hair: '#1d140f', shirt: '#2d5fa8', shirtD: '#1f4479', pants: '#2d5fa8', shoes: '#e0a03a', robe: true, hat: 'hood' },
    { skin: '#d9a273', hair: '#5a3a22', shirt: '#e0a03a', shirtD: '#b97f22', pants: '#e0a03a', shoes: '#8d5a33', robe: true },
  ],
} satisfies Record<string, CharPal | CharPal[]>;

/* ---------------------------------- cat ---------------------------------- */

const CATPAL = { o: '#e39a3b', d: '#b8701f', e: '#1d140f', p: '#f29bb1', w: '#fff3dd' };
const CAT_ROWS = {
  walkA: ['o........o.o.', 'o........oooo', '.o.......oeoe', '.ooooooooooop', '..ddoodooooo.', '..oooooooooo.', '..oooooooooo.', '..o.o....o.o.', '..w.w....w.w.'],
  walkB: ['.........o.o.', 'oo.......oooo', '..o......oeoe', '..oooooooooop', '..ddoodooooo.', '..oooooooooo.', '..oooooooooo.', '...oo....oo..', '...ww....ww..'],
  sit: ['.........o.o.', '.........oooo', '.........oeoe', '....oooooooop', '...ooodooooo.', '..oooodooooo.', '.ooooooooooo.', 'oo.ooooo.oo..', 'o..www...ww..'],
  sleep: ['.............', '.............', '.........o.o.', '....oooooooo.', '..oooddooddo.', '.oooooooooooo', 'ooooooooooooo', 'o.ooooooooo..', '.............'],
};
export interface CatSprites { walk: Cv[]; walkL: Cv[]; sit: Cv; sitL: Cv; sleep: Cv }
export function makeCat(): CatSprites {
  const a = outline(sprite(CAT_ROWS.walkA, CATPAL)), b = outline(sprite(CAT_ROWS.walkB, CATPAL));
  const sit = outline(sprite(CAT_ROWS.sit, CATPAL));
  return { walk: [a, b], walkL: [flipH(a), flipH(b)], sit, sitL: flipH(sit), sleep: outline(sprite(CAT_ROWS.sleep, CATPAL)) };
}
