/* Colour blending for the side-view scenes (title and flight). */
import { world } from './world';

type RGB = [number, number, number];
const hex = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const css = (c: RGB): string => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
/** day → dusk → night blend, driven by world.night. */
export function tone(day: string, dusk: string, night: string): RGB {
  const n = world.night;
  return n < 0.35 ? mix(hex(day), hex(dusk), n / 0.35) : mix(hex(dusk), hex(night), (n - 0.35) / 0.65);
}
