/* The shapes shared by every content file. */
export type Lang = 'en' | 'fr';

export type SectionId = 'about' | 'paris' | 'school' | 'work' | 'projects' | 'skills' | 'contact';

export interface Link {
  label: string;
  href: string;
}

export interface Item {
  id: string;
  name: string;
  text: string;
  tags?: string[];
  link?: Link;
}
