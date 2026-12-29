/* Save file (localStorage) + a tiny event bus for progress. */
import { achievements, sectionOrder, type AchievementId, type SectionId } from '../content';

const KEY = 'younes-campus-v1';

/** Things the visitor has done that change the world. */
export type Flag = 'deployed' | 'fez' | 'gate' | 'key' | 'restored' | 'tea';

export interface Save {
  visited: SectionId[];
  ach: AchievementId[];
  flags: Partial<Record<Flag, boolean>>;
}

export const save: Save = { visited: [], ach: [], flags: {} };

try {
  const raw = JSON.parse(localStorage.getItem(KEY) || 'null') as Partial<Save> | null;
  if (raw) {
    if (Array.isArray(raw.visited)) save.visited = raw.visited.filter((v) => (sectionOrder as string[]).includes(v));
    if (Array.isArray(raw.ach)) save.ach = raw.ach.filter((a) => a in achievements);
    if (raw.flags && typeof raw.flags === 'object') save.flags = raw.flags;
  }
} catch {
  /* private mode, corrupted save: start fresh */
}

export function persist(): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {
    /* ignore */
  }
}

interface Events { ach: AchievementId; visit: SectionId }
const subs: { [E in keyof Events]: ((id: Events[E]) => void)[] } = { ach: [], visit: [] };
export const on = <E extends keyof Events>(ev: E, fn: (id: Events[E]) => void): void => void subs[ev].push(fn);
const emit = <E extends keyof Events>(ev: E, id: Events[E]): void => subs[ev].forEach((f) => f(id));

export function unlock(id: AchievementId): boolean {
  if (save.ach.includes(id)) return false;
  save.ach.push(id);
  persist();
  emit('ach', id);
  return true;
}

export function visit(id: SectionId): void {
  if (save.visited.includes(id)) return;
  save.visited.push(id);
  persist();
  emit('visit', id);
  if (save.visited.length === sectionOrder.length) unlock('tour');
}

export const flag = (k: Flag): boolean => !!save.flags[k];
export function setFlag(k: Flag, v = true): void {
  if (!!save.flags[k] === v) return;
  save.flags[k] = v;
  persist();
}

export function resetSave(): void {
  save.visited = [];
  save.ach = [];
  save.flags = {};
  persist();
}
