/* The English and French facts must describe the same things, and must fit the rooms they are shown in. */
import { describe, expect, it } from 'vitest';
import { facts, profile, sectionOrder } from '../src/content';
import { factsFr } from '../src/content/fr';

/** Everything except the wording: keys, list lengths, and ids. */
function shape(value: unknown, key = ''): unknown {
  if (Array.isArray(value)) return value.map((v) => shape(v));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v, k)]));
  return key === 'id' || key === 'href' ? value : typeof value;
}

describe('content', () => {
  it('has the same entries in English and French', () => {
    expect(shape(factsFr)).toEqual(shape(facts));
  });

  it('names every section once', () => {
    expect([...sectionOrder].sort()).toEqual(Object.keys(facts.sectionNames).sort());
    expect(new Set(sectionOrder).size).toBe(sectionOrder.length);
  });

  it('fits the rooms: one desk, rack, bench or shelf each', () => {
    expect(facts.work.built.length).toBeLessThanOrEqual(6);
    expect(facts.work.ops.length).toBeLessThanOrEqual(5);
    expect(facts.projects.items.length).toBeLessThanOrEqual(6);
    expect(facts.school.projects.length).toBeLessThanOrEqual(8);
    expect(facts.skills.groups.length).toBeLessThanOrEqual(5);
  });

  it('keeps the backups third, where the well on campus looks for them', () => {
    expect(facts.work.ops[2].id).toBe('backups');
  });

  it('only links to https pages', () => {
    for (const link of profile.links) expect(link.href).toMatch(/^https:\/\//);
  });
});
