/* Night, dark rooms, and the lamps that fight them. */
import { mk, type Cv, type G } from '../engine/gfx';
import { view } from '../engine/view';
import { lit, world } from '../engine/world';
import { sky } from './clock';

let lightCv: Cv, lg: G;

/** The darkness layer covers the screen, so it is rebuilt when the window changes. */
export function resizeLight(): void {
  [lightCv, lg] = mk(view.w, view.h);
}

/** Darkens the scene, then cuts holes in the dark around every light. */
export function drawLight(g: G): void {
  const m = world.map;
  const s = m.outdoor ? sky(world.hour) : { c: '10,12,40', a: m.dark || 0 };
  if (s.a < 0.01) return;
  lg.globalCompositeOperation = 'source-over';
  lg.globalAlpha = 1;
  lg.clearRect(0, 0, view.w, view.h);
  lg.fillStyle = `rgba(${s.c},${s.a})`;
  lg.fillRect(0, 0, view.w, view.h);
  if (!m.outdoor || lit()) {
    lg.globalCompositeOperation = 'destination-out';
    lg.fillStyle = '#000';
    const hole = (x: number, y: number, r: number) => {
      const sx = Math.round(x - view.cam.x), sy = Math.round(y - view.cam.y);
      if (sx < -r || sy < -r || sx > view.w + r || sy > view.h + r) return;
      for (const [k, a] of [[1, 0.2], [0.7, 0.26], [0.42, 0.32]]) {
        lg.globalAlpha = a;
        lg.beginPath();
        lg.arc(sx, sy, r * k, 0, Math.PI * 2);
        lg.fill();
      }
    };
    m.lights.forEach((l) => hole(l.x, l.y, l.r));
    m.wins.forEach((w) => hole(w.x + w.w / 2, w.y + w.h / 2, 13 + w.w * 0.3));
    hole(world.player.x, world.player.y - 8, m.outdoor ? 22 : 34);
    lg.globalAlpha = 1;
  }
  g.drawImage(lightCv, 0, 0);
  if (m.outdoor && lit()) {
    g.fillStyle = 'rgba(255,196,96,.10)';
    for (const l of m.lights) {
      const sx = Math.round(l.x - view.cam.x), sy = Math.round(l.y - view.cam.y);
      if (sx < -l.r || sy < -l.r || sx > view.w + l.r || sy > view.h + l.r) continue;
      for (const k of [0.75, 0.45]) {
        g.beginPath();
        g.arc(sx, sy, l.r * k, 0, Math.PI * 2);
        g.fill();
      }
    }
  }
}
