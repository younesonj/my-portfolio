/* The flight between Benguerir and Paris, side view: desert, sea, rooftops. */
import { PAL, R, hash, pixelText, type G } from './gfx';
import { PLANE_W, plane, towerImage } from './paris-art';
import { css, mix, tone } from './title';
import { world } from './world';

export const FLIGHT_SECONDS = 7;
const smooth = (v: number): number => { const c = Math.max(0, Math.min(1, v)); return c * c * (3 - 2 * c); };
const TRIP = 2600, SEA = 900, PARIS = 1650;

/** k = 0 on the runway at one end … 1 stopped at the other. */
export function drawFlight(g: G, vw: number, vh: number, t: number, k: number, home: boolean): void {
  // Flying home crosses the same land the other way: the scenery runs backwards and the plane is flipped.
  const trip = home ? 1 - smooth(k) : smooth(k);
  const alt = smooth((k - 0.1) / 0.25) * (1 - smooth((k - 0.66) / 0.24));
  const n = world.night, glow = n > 0.3;
  const px = Math.round(vw / 2 - PLANE_W / 2);
  const scroll = trip * TRIP;
  const horizon = Math.round(vh * (0.6 + 0.14 * alt)), strip = Math.round(vh * (0.8 + 0.3 * alt));

  // sky
  const top = tone('#6fc0ee', '#e8855a', '#0b1034'), bot = tone('#d5eef6', '#f7d9a0', '#2c3470');
  for (let i = 0; i < 9; i++) R(g, css(mix(top, bot, i / 8)), 0, Math.floor((horizon * i) / 9), vw, Math.ceil(horizon / 9) + 1);
  if (n > 0.5) for (let i = 0; i < 46; i++) R(g, '#fff8ea', hash(i, 9) % vw, (hash(i, 9) >> 9) % Math.max(1, horizon - 20), 1, 1);

  // far away: the Atlas at one end, the tower at the other
  const mt = css(tone('#9fb6d6', '#b9728a', '#1a2150')), city = css(tone('#a9b3c6', '#a8788a', '#1f2650'));
  for (let x = 0; x < vw; x += 2) {
    const wx = x + scroll * 0.5;
    const land = 1 - smooth((wx - 420) / 260);
    const h = land * (18 + 11 * Math.sin(wx * 0.021) + 6 * Math.sin(wx * 0.053 + 2));
    if (h > 1) R(g, mt, x, horizon - h, 2, h);
    if (wx > PARIS * 0.62) R(g, city, x, horizon - 8 - (hash(Math.floor(wx / 14), 2) % 9), 2, 18);
  }
  const tw = towerImage();
  const tx = Math.round(TRIP * 0.5 + vw * 0.72 - scroll * 0.5);
  if (tx > -60 && tx < vw + 60) g.drawImage(tw, tx - 18, horizon - 71, 36, 75);

  // the ground, column by column: sand, water, then grass
  const sand = css(tone(PAL.sand, '#d99a5e', '#454072')), sea = css(tone('#3f8fc4', '#8a6a9a', '#1c2a5c')), seaL = css(tone('#7fc0e2', '#d99a9a', '#3a4a8a')), grass = css(tone('#7fae62', '#8a8a4e', '#26344e'));
  const edge = (w: number) => Math.max(0, Math.min(vw, Math.round(w + vw / 2 - scroll)));
  const a = edge(SEA), b = edge(PARIS);
  R(g, sand, 0, horizon, a, vh - horizon);
  R(g, sea, a, horizon, b - a, vh - horizon);
  R(g, grass, b, horizon, vw - b, vh - horizon);
  if (a > 0 && a < vw) R(g, '#fff8ea', a - 1, horizon, 3, vh - horizon);
  if (b > 0 && b < vw) R(g, '#fff8ea', b - 2, horizon, 3, vh - horizon);
  for (let i = 0; i < 60; i++) {
    const w = SEA + (hash(i, 21) % (PARIS - SEA - 12)), x = Math.round(w + vw / 2 - scroll);
    if (x > a && x < b) R(g, seaL, x, horizon + 3 + (hash(i, 22) % Math.max(4, vh - horizon - 4)), 7, 1);
  }

  // what stands on it
  const dark = css(tone('#b9703f', '#8a4a3a', '#22204a')), palm = css(tone('#4f8a45', '#5a4a3a', '#1c1c44'));
  const stone = css(tone('#ead9b8', '#d9a988', '#3a3c66')), roof = css(tone('#66758c', '#6a5a72', '#1a2044')), pane = glow ? '#ffd98a' : css(tone('#7f93ad', '#8a6a6a', '#2a3058'));
  for (let i = -8; i < 56; i++) {
    const w = i * 60 + (hash(i, 31) % 22), x = Math.round(w + vw / 2 - scroll), y = horizon + 7;
    if (x < -60 || x > vw + 20) continue;
    if (w < SEA - 60) {
      if (hash(i, 32) % 3 === 0) {
        R(g, dark, x, y - 15, 28, 15);
        for (let m = 0; m < 4; m++) R(g, dark, x + m * 8, y - 18, 4, 3);
        R(g, dark, x + 20, y - 25, 8, 10);
      } else {
        R(g, dark, x + 5, y - 17, 2, 17);
        R(g, palm, x, y - 20, 12, 3);
        R(g, palm, x - 2, y - 18, 3, 4);
        R(g, palm, x + 11, y - 18, 3, 4);
      }
    } else if (w > PARIS + 20) {
      const h = 20 + (hash(i, 33) % 10);
      R(g, stone, x, y - h, 44, h);
      R(g, roof, x - 1, y - h - 7, 46, 7);
      R(g, roof, x + 32, y - h - 12, 4, 6);
      for (let c = 0; c < 6; c++) for (let r = 0; r < 2; r++) R(g, pane, x + 4 + c * 7, y - h + 4 + r * 9, 3, 5);
    }
  }

  // the runway: only there while we are near the ground
  if (strip < vh) {
    R(g, css(tone('#6b7080', '#6a5a66', '#23264a')), 0, strip, vw, vh - strip);
    R(g, css(tone('#8d94a6', '#8a7a86', '#343a66')), 0, strip, vw, 2);
    const so = (home ? 1 - trip : trip) * TRIP * (home ? -1 : 1);
    for (let i = -2; i < vw / 40 + 2; i++) R(g, '#f4f0e0', i * 40 - (((so % 40) + 40) % 40), strip + 14, 20, 2);
  }

  // clouds, behind and in front of the plane
  const cloud = css(tone('#ffffff', '#ffe0cc', '#4a5490'));
  const clouds = (front: boolean) => {
    const sp = front ? 1.5 : 0.7;
    for (let i = 0; i < 26; i++) {
      if (i % 3 === 0 !== front) continue;
      const w = 350 + i * 115, x = Math.round(w * sp + vw / 2 - scroll * sp), y = Math.round(vh * (0.1 + (hash(i, 41) % 50) / 100) + (1 - alt) * -vh * 0.5);
      if (x < -60 || x > vw + 10) continue;
      g.globalAlpha = front ? 0.75 : 0.9;
      R(g, cloud, x, y, 44, 7);
      R(g, cloud, x + 7, y - 5, 26, 6);
      R(g, cloud, x + 14, y - 9, 12, 5);
      g.globalAlpha = 1;
    }
  };
  clouds(false);
  const py = Math.round(vh * 0.8 + 6 - alt * vh * 0.32 + (alt > 0.9 ? Math.sin(t * 2.2) * 2 : 0));
  g.save();
  // nose up while climbing, down while landing; mirrored on the way home
  g.translate(px + PLANE_W / 2, py - 14);
  if (home) g.scale(-1, 1);
  g.rotate(k < 0.5 ? -0.16 * Math.sin(Math.PI * smooth((k - 0.1) / 0.25)) : 0.09 * Math.sin(Math.PI * smooth((k - 0.66) / 0.24)));
  plane(g, -PLANE_W / 2, 14, glow, alt < 0.45, true);
  g.restore();
  clouds(true);

  // the route, as on the seat-back screen
  const from = pixelText(home ? 'PARIS' : 'BENGUERIR', PAL.cream), to = pixelText(home ? 'BENGUERIR' : 'PARIS', PAL.cream);
  const bar = Math.min(110, vw - from.width - to.width - 40), w = from.width + to.width + bar + 24, x0 = Math.round((vw - w) / 2), y0 = Math.round(vh * 0.2);
  R(g, PAL.ink, x0, y0, w, 17);
  R(g, PAL.majD, x0 + 1, y0 + 1, w - 2, 15);
  g.drawImage(from, x0 + 6, y0 + 4);
  g.drawImage(to, x0 + w - 5 - to.width, y0 + 4);
  R(g, PAL.maj, x0 + from.width + 12, y0 + 8, bar, 2);
  R(g, PAL.gold, x0 + from.width + 12, y0 + 8, bar * k, 2);
  R(g, PAL.gold, x0 + from.width + 10 + bar * k, y0 + 6, 5, 6);
  const skip = pixelText(world.touch ? 'A: SKIP' : 'E: SKIP', PAL.cream);
  R(g, 'rgba(27,21,48,.7)', vw - skip.width - 10, vh - 17, skip.width + 6, 13);
  g.drawImage(skip, vw - skip.width - 7, vh - 16);
}
