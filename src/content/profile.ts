/* Facts that are the same in every language. Change them here, once. */
import type { Lang, Link, SectionId } from './types';

export const profile = {
  name: 'Younes Ounajjar',
  /** TODO(younes): the final public URL, used for share links / og:url (e.g. https://younes.dev). */
  siteUrl: '',
  /** Public email address. Set it to '' to hide it everywhere. */
  email: 'younesounajjar5@gmail.com',
  links: [
    { id: 'github', name: 'GitHub', label: 'github.com/younesonj', href: 'https://github.com/younesonj' },
    { id: 'linkedin', name: 'LinkedIn', label: 'linkedin.com/in/younes-ounajjar', href: 'https://www.linkedin.com/in/younes-ounajjar/' },
  ],
  repos: {
    inceptionOfThings: 'https://github.com/younesonj/younajja_iot_argocd',
  },
};

/** The email as a link, or undefined while there is no public address. */
export const emailLink = (): Link | undefined => (profile.email ? { label: profile.email, href: `mailto:${profile.email}` } : undefined);

/** TODO(younes): fill these in once decided. Each line stays hidden everywhere until it has a value.
    Example: start: { en: 'September 2027', fr: 'septembre 2027' }. */
export const alternance: Record<'start' | 'duration' | 'rhythm', Record<Lang, string>> = {
  start: { en: '', fr: '' },
  duration: { en: '', fr: '' },
  rhythm: { en: '', fr: '' },
};

/** Order of the sections, in the resume and on the ticket. */
export const sectionOrder: SectionId[] = ['about', 'paris', 'school', 'work', 'projects', 'skills', 'contact'];
