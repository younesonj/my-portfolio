/* The clock: real local time, the sundial, and the colour of the sky. */
import { FIXED_HOURS, TIME_ZONES } from '../config';
import { clamp } from '../engine/gfx';
import { world } from '../engine/world';
import { inParis } from '../maps/places';

/** The hour the clock is moving towards; null until the first tick. */
let targetHour: number | null = null;

function localHour(): number {
  try {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: inParis(world.map?.id) ? TIME_ZONES.paris : TIME_ZONES.morocco, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const n = (t: string) => Number(p.find((x) => x.type === t)?.value || 0);
    return (n('hour') % 24) + n('minute') / 60;
  } catch {
    const d = new Date();
    return d.getHours() + d.getMinutes() / 60;
  }
}

// [hour, r, g, b, alpha] keyframes for the outdoor tint
const SKY = [[0, 16, 20, 70, 0.62], [5, 16, 20, 70, 0.62], [6.2, 200, 110, 120, 0.34], [7.5, 255, 190, 120, 0.1], [8.5, 255, 240, 200, 0], [16.5, 255, 240, 200, 0], [18, 255, 150, 60, 0.16], [19, 190, 80, 90, 0.32], [20.2, 40, 30, 100, 0.52], [21, 16, 20, 70, 0.62], [24, 16, 20, 70, 0.62]];
/** The outdoor tint at a given hour: colour and strength. */
export function sky(h: number): { c: string; a: number } {
  let i = 0;
  while (i < SKY.length - 2 && SKY[i + 1][0] <= h) i++;
  const A = SKY[i], B = SKY[i + 1], t = clamp((h - A[0]) / (B[0] - A[0]), 0, 1);
  const m = (k: number) => A[k] + (B[k] - A[k]) * t;
  return { c: `${m(1) | 0},${m(2) | 0},${m(3) | 0}`, a: m(4) };
}
export const clockText = (): string => {
  const h = Math.floor(world.hour), m = Math.floor((world.hour - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};
export function tickClock(dt: number): void {
  const want = world.timeMode === 'auto' ? localHour() : FIXED_HOURS[world.timeMode];
  if (targetHour === null) world.hour = want;
  else {
    const diff = (want - world.hour + 24) % 24;
    if (diff < 0.05 || diff > 23.9 || world.reduce) world.hour = want;
    else world.hour = (world.hour + Math.min(diff, dt * 9)) % 24;
  }
  targetHour = want;
  world.night = clamp((sky(world.hour).a - 0.08) / 0.5, 0, 1);
}
