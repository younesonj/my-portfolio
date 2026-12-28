/* The resume is the part that has to work without JavaScript, so its output is checked here. */
import { describe, expect, it } from 'vitest';
import { facts, profile, sectionOrder } from '../src/content';
import { factsFr } from '../src/content/fr';
import { esc } from '../src/core/html';
import { resumeHtml, resumeText, shellVars } from '../src/resume/render';

describe.each([['English', facts], ['French', factsFr]])('%s resume', (_name, f) => {
  it('has every section, in HTML', () => {
    const html = resumeHtml(f);
    for (const id of sectionOrder) expect(html).toContain(`id="resume-${id}"`);
    expect(html).toContain(`mailto:${profile.email}`);
  });

  it('lists every project and job entry, as plain text', () => {
    const text = resumeText(f);
    for (const item of [...f.paris.projects, ...f.school.projects, ...f.work.built, ...f.work.ops, ...f.projects.items]) expect(text).toContain(item.name);
  });

  it('never leaks a blank or a note to self', () => {
    for (const out of [resumeHtml(f), resumeText(f)]) expect(out).not.toMatch(/undefined|TODO|\[object/);
  });
});

it('fills every placeholder of the page shell', () => {
  for (const value of Object.values(shellVars())) expect(value).not.toMatch(/undefined|\{\{/);
});

it('escapes HTML', () => {
  expect(esc('<b a="1">&')).toBe('&lt;b a=&quot;1&quot;&gt;&amp;');
});
