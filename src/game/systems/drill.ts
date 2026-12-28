/* The restore drill: the red button deletes the campus, then the backup brings it back. */
import { npc } from '../../content';
import { setFlag, unlock } from '../../core/state';
import { closeDialog, say } from '../../ui/dialog';
import { irc } from '../../ui/hud';
import { sfx } from '../engine/audio';
import { R, clamp, hash, pixelText, type G } from '../engine/gfx';
import { releaseAll } from '../engine/input';
import { view } from '../engine/view';
import { world } from '../engine/world';

let drill: { t: number } | null = null;
export const drillRunning = (): boolean => drill !== null;

export function startDrill(): void {
  if (drill) return;
  closeDialog();
  releaseAll();
  drill = { t: 0 };
  sfx('glitch');
  irc('* visitor ran rm -rf /campus');
}

export function updateDrill(dt: number): void {
  if (!drill) return;
  const before = drill.t;
  drill.t += dt;
  const end = world.reduce ? 4 : 7.2;
  if (drill.t < 2.4 && !world.reduce) world.shake = 1;
  if (before < 1.2 && drill.t >= 1.2) sfx('glitch');
  if (before < 3.8 && drill.t >= 3.8) sfx('restore');
  if (drill.t >= end) {
    drill = null;
    world.shake = 0;
    setFlag('restored');
    unlock('restore');
    irc('* restore.sh: done. 0 tiles lost.');
    say('RESTORE.SH', npc.drill.done);
  }
}

export function drawDrill(g: G): void {
  if (!drill) return;
  const t = drill.t, c = 16;
  // how much of the screen is gone: grows to 1, holds, then shrinks as the backup comes back
  const gone = world.reduce ? (t < 0.6 ? t / 0.6 : t > 3.4 ? Math.max(0, 1 - (t - 3.4) / 0.6) : 1) : t < 2.4 ? t / 2.4 : t < 3.8 ? 1 : Math.max(0, 1 - (t - 3.8) / 2.9);
  const restoring = t >= 3.8;
  if (world.reduce) R(g, `rgba(8,8,16,${gone})`, 0, 0, view.w, view.h);
  else
    for (let y = 0; y < view.h; y += c)
      for (let x = 0; x < view.w; x += c) {
        const order = restoring ? (y / view.h) * 0.85 + (hash(x, y) % 100) / 700 : (hash(x / c, y / c) % 1000) / 1000;
        if (restoring ? order > 1 - gone : order < gone) R(g, '#08080f', x, y, c, c);
        else if (!restoring && order < gone + 0.08) R(g, hash(x, Math.floor(t * 20)) % 2 ? '#ff3d6e' : '#3dffd2', x, y + (hash(y, x) % c), c, 2);
      }
  const D = npc.drill, top = Math.round(view.h * 0.36);
  const lines = t < 2.4 ? D.deleting.slice(0, 1 + Math.floor((t / 2.4) * D.deleting.length)) : restoring ? [...D.gone, D.restoring] : D.gone.slice(0, 1 + Math.floor(((t - 2.4) / 1.4) * D.gone.length));
  lines.forEach((l, i) => {
    if (!l) return;
    const tc = pixelText(l.toUpperCase(), '#59d98a');
    R(g, 'rgba(8,8,15,.85)', 6, top - 1 + i * 12, tc.width + 4, 12);
    g.drawImage(tc, 8, top + i * 12);
  });
  if (restoring) {
    const pr = clamp((t - 3.8) / 2.9, 0, 1), bw = Math.min(160, view.w - 24), by = top + lines.length * 12 + 2;
    R(g, '#59d98a', 8, by, bw, 7);
    R(g, '#08080f', 9, by + 1, bw - 2, 5);
    R(g, '#59d98a', 10, by + 2, (bw - 4) * pr, 3);
  }
}
