/* Rain, wind, dust and fireflies. */
import type { Weather } from '../../core/hooks';
import { PARTICLES, WEATHER_ODDS } from '../config';
import { R, type G } from '../engine/gfx';
import { view } from '../engine/view';
import { lit, world } from '../engine/world';

const parts: { x: number; y: number; s: number }[] = [];

export function pickWeather(): Weather {
  let r = Math.random();
  for (const [weather, chance] of WEATHER_ODDS) if ((r -= chance) < 0) return weather;
  return 'clear';
}

/** Scatters new particles. Call it when the map, the weather or the window changes. */
export function resetWeather(): void {
  parts.length = 0;
  if (world.reduce || !world.map?.outdoor) return;
  const n = PARTICLES[world.weather];
  for (let i = 0; i < n; i++) parts.push({ x: Math.random() * view.w, y: Math.random() * view.h, s: 0.6 + Math.random() * 0.8 });
}

export function updateWeather(dt: number): void {
  const w = world.weather;
  for (const q of parts) {
    if (w === 'rain') { q.x -= 60 * dt * q.s; q.y += 260 * dt * q.s; }
    else if (w === 'wind') { q.x += 190 * dt * q.s; q.y += Math.sin(world.t * 3 + q.s * 9) * 14 * dt; }
    else { q.x += Math.sin(world.t * 0.7 + q.s * 20) * 6 * dt; q.y += Math.cos(world.t * 0.5 + q.s * 30) * 5 * dt; }
    if (q.x < -4) q.x += view.w + 8; else if (q.x > view.w + 4) q.x -= view.w + 8;
    if (q.y > view.h + 4) q.y -= view.h + 8; else if (q.y < -4) q.y += view.h + 8;
  }
}

export function drawWeather(g: G): void {
  const w = world.weather;
  if (w === 'rain') R(g, 'rgba(40,60,110,.14)', 0, 0, view.w, view.h);
  for (const q of parts) {
    if (w === 'rain') { R(g, 'rgba(200,225,255,.75)', q.x, q.y, 1, 4); R(g, 'rgba(200,225,255,.5)', q.x + 1, q.y - 3, 1, 3); }
    else if (w === 'wind') R(g, 'rgba(250,225,170,.7)', q.x, q.y, 5 * q.s + 2, 1);
    else if (lit()) { if (Math.floor(world.t * 2 + q.s * 10) % 3) R(g, '#fff3a0', q.x, q.y, 1, 1); }
    else R(g, 'rgba(255,250,225,.5)', q.x, q.y, 1, 1);
  }
}
