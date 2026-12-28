/* Draws the world you walk around in: map, props, people, weather, light, and the key prompt. */
import { drawChar, type CharSprites } from '../art/characters';
import { PAL, R, TILE, clamp, label, pixelText, type G } from '../engine/gfx';
import { view } from '../engine/view';
import { lit, world, type Ent } from '../engine/world';
import { drawLight } from '../systems/lighting';
import type { Target } from '../systems/movement';
import { drawWeather } from '../systems/weather';

/** How long a place name stays on screen after you arrive. */
const BANNER_SECONDS = 2.4;

/** `target` is what the action key would use, or null to hide the prompt. */
export function drawWalk(g: G, player: CharSprites, target: Target | null): void {
  const m = world.map, p = world.player, t = world.t;
  R(g, m.bg, 0, 0, view.w, view.h);
  const mw = m.w * TILE, mh = m.h * TILE;
  const sx = world.shake && !world.reduce ? Math.round((Math.random() - 0.5) * 6 * world.shake) : 0;
  const ox = (mw < view.w ? Math.round((view.w - mw) / 2) : -Math.round(view.cam.x)) + sx, oy = (mh < view.h ? Math.round((view.h - mh) / 2) : -Math.round(view.cam.y)) + sx;
  if (mw < view.w) view.cam.x = -Math.round((view.w - mw) / 2);
  if (mh < view.h) view.cam.y = -Math.round((view.h - mh) / 2);
  g.save();
  g.translate(ox, oy);
  g.drawImage(m.base, 0, 0);
  if (m.outdoor && lit()) for (const w of m.wins) R(g, w.color, w.x, w.y, w.w, w.h);
  m.under?.(g, t);
  const list: { y: number; draw: (g: G, t: number) => void }[] = [...m.props, ...m.ents.map((e: Ent) => ({ y: e.y, draw: e.draw }))];
  const step = p.moving && !world.reduce ? [1, 0, 2, 0][Math.floor(p.anim * 9) % 4] : 0;
  list.push({ y: p.y, draw: () => drawChar(g, player, p.dir, step, p.x, p.y) });
  list.sort((a, b) => a.y - b.y);
  for (const s of list) s.draw(g, t);
  m.over?.(g, t);
  g.restore();
  if (m.outdoor) drawWeather(g);
  drawLight(g);
  if (target) drawPrompt(g, target, ox, oy);
}

/** The label over a usable thing, and the key bubble over the player. */
function drawPrompt(g: G, target: Target, ox: number, oy: number): void {
  const p = world.player, t = world.t;
  const tx = Math.round(target.x + ox), ty = Math.round(target.y + oy);
  const bx = Math.round(p.x + ox), by = Math.round(p.y + oy) - 32 + (world.reduce ? 0 : Math.round(Math.sin(t * 5)));
  if (target.label) {
    let ly = ty - 13;
    if (Math.abs(tx - bx) < 46 && ly > by - 22 && ly < by + 10) ly = by - 22;
    label(g, target.label, clamp(tx, 30, view.w - 30), Math.max(2, ly));
  }
  R(g, PAL.ink, bx - 6, by - 6, 12, 12);
  R(g, PAL.ink, bx - 2, by + 6, 4, 2);
  R(g, PAL.gold, bx - 5, by - 5, 10, 10);
  const k = pixelText(world.touch ? 'A' : 'E', PAL.ink);
  g.drawImage(k, bx - Math.floor(k.width / 2), by - 6);
}

/** The name of the place you just entered. `t` is the time since then. */
export function drawBanner(g: G, text: string, t: number): void {
  if (t >= BANNER_SECONDS) return;
  const a = t < 0.3 ? t / 0.3 : t > 1.9 ? (BANNER_SECONDS - t) / 0.5 : 1;
  const tcv = pixelText(text, PAL.cream);
  g.globalAlpha = clamp(a, 0, 1);
  const w = tcv.width * 2, x = Math.round((view.w - w) / 2), y = Math.round(view.h * 0.2);
  R(g, PAL.ink, x - 8, y - 3, w + 16, 24);
  R(g, PAL.maj, x - 6, y - 1, w + 12, 20);
  g.drawImage(tcv, x, y, w, tcv.height * 2);
  g.globalAlpha = 1;
}
