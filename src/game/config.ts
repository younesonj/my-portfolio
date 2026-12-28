/* Every number you might want to tune, in one place. Distances are in pixels, times in seconds. */
import type { TimeMode, Weather } from '../core/hooks';

/** Walking speed, in pixels per second. The fez comes from the Konami code. */
export const WALK_SPEED = 84;
export const FEZ_SPEED = 128;

/** How long the opening train ride and the flight take. */
export const ARRIVAL_SECONDS = 2.8;
export const FLIGHT_SECONDS = 7;

/** Benguerir and Paris each keep their own time. */
export const TIME_ZONES = { morocco: 'Africa/Casablanca', paris: 'Europe/Paris' } as const;

/** The hour the sundial jumps to for each setting. */
export const FIXED_HOURS: Record<Exclude<TimeMode, 'auto'>, number> = { dawn: 6.4, day: 12.5, dusk: 18.4, night: 22.5 };

/** Chance of each weather when the game starts. Must add up to 1. */
export const WEATHER_ODDS: [Weather, number][] = [['clear', 0.74], ['wind', 0.18], ['rain', 0.08]];

/** Floating particles on screen for each weather. */
export const PARTICLES: Record<Weather, number> = { rain: 80, wind: 46, clear: 10 };

/** The cat autoscaler's quota. */
export const MAX_CATS = 9;
