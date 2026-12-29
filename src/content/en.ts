/* The English facts: everything the resume and the buildings say about Younes.
   Edit freely, then mirror the change in fr.ts (`npm test` tells you if you forgot an entry).
   Anything that does not depend on the language lives in profile.ts. */
import { profile } from './profile';
import type { Item, Lang, SectionId } from './types';

export const meta = {
  name: profile.name,
  role: 'Full-stack developer',
  headline: 'Full-stack developer in Paris, strongest in backend and systems.',
  focus: 'Looking for an alternance.',
  location: 'Paris, France',
  siteUrl: profile.siteUrl,
};

export const about = {
  place: 'Dar Younes',
  title: 'About me',
  paragraphs: [
    "I'm Younes, a full-stack developer and a student at 42 Paris. I moved here from Morocco in December 2026, after studying at 1337, the 42 Network school in Benguerir.",
    'I am strongest in backend and systems: C and C++ are where I started, and at Brandscan I built an internal platform and ran it in production. I am now looking for an alternance (work-study contract).',
  ],
  facts: [
    'Based in Paris, France',
    'Student at 42 Paris, preparing an RNCP level 7 title',
    'Previously Software Engineer at Brandscan',
    'Looking for an alternance',
  ],
  languages: ['Arabic (Darija): native', 'French: professional (about B2)', 'English: professional'],
};

export const education = {
  title: 'How I got here',
  steps: [
    { name: 'Baccalaureate, 2022', text: 'Physical sciences, in Morocco.' },
    { name: '1337 Coding School, 2023 – 2026', text: 'Benguerir, Morocco. Common core and internship validated.' },
    { name: '42 Paris, since December 2026', text: 'Transferred from 1337. Preparing the RNCP level 7 title.' },
  ],
};

export const paris = {
  place: '42 Paris',
  title: '42 Paris',
  subtitle: 'Student since December 2026 · level 15',
  intro:
    'I transferred from 1337 to 42 Paris in December 2026. I am preparing the RNCP level 7 title "Expert en architecture informatique" (not obtained yet).',
  projects: [
    {
      id: 'cloud1',
      name: 'Cloud-1 (in progress)',
      text: 'Automated deployment of a containerised WordPress stack (nginx, MariaDB, phpMyAdmin) to a cloud server.',
      tags: ['Ansible', 'Docker Compose', 'Google Cloud'],
    },
  ] as Item[],
};

export const school = {
  place: '1337',
  title: '1337 Coding School',
  subtitle: '42 Network · UM6P · Benguerir, Morocco · 2023 – 2026',
  intro:
    'Project-based, peer-evaluated learning. I validated the common core and the internship, then transferred to 42 Paris.',
  projects: [
    { id: 'minishell', name: 'Minishell', text: 'A Unix shell: parsing, pipes, redirections and builtins.', tags: ['C'] },
    { id: 'philosophers', name: 'Philosophers', text: 'The dining philosophers: concurrency with threads and mutexes.', tags: ['C', 'threads', 'mutexes'] },
    { id: 'ft_irc', name: 'ft_irc', text: 'An IRC server that handles several clients and channels.', tags: ['C++98', 'TCP sockets'] },
    { id: 'cpp', name: 'CPP modules 00–09', text: 'Object-oriented C++, templates and the STL.', tags: ['C++'] },
    { id: 'netpractice', name: 'NetPractice', text: 'IP addressing, subnets and routing.', tags: ['Networking'] },
    { id: 'inception', name: 'Inception', text: 'A multi-container web infrastructure.', tags: ['Docker', 'nginx', 'MariaDB'] },
    {
      id: 'transcendence',
      name: 'ft_transcendence · "42 Roommates"',
      text: 'A roommate-finding platform for 42 students, built with microservices.',
      tags: ['NestJS', 'PostgreSQL', 'Prisma', 'Docker Compose', 'FastAPI'],
    },
    {
      id: 'iot',
      name: 'Inception-of-Things',
      text: 'Lightweight Kubernetes clusters, in a team of 3. My part was K3d and Argo CD.',
      tags: ['K3s', 'K3d', 'Argo CD', 'Vagrant'],
      link: { label: 'My Argo CD manifests', href: profile.repos.inceptionOfThings },
    },
  ] as Item[],
};

export const work = {
  place: 'Brandscan',
  title: 'Software Engineer at Brandscan',
  subtitle: 'B2B social listening startup, Morocco · 2026',
  intro:
    "I joined for my final-year internship (1 April – 31 July 2026), then worked full-time and remotely as a Software Engineer from September to December 2026. I built the company's internal platform, supervised by the CEO. It has been in production since July 2026.",
  builtTitle: 'What I built',
  // One desk each: the office has room for six.
  built: [
    { id: 'mentions', name: 'Mentions', text: 'Mention management, with manual entry, bulk CSV import and export.', tags: ['CSV'] },
    { id: 'chat', name: 'Real-time chat', text: 'An internal chat, in real time.', tags: ['Socket.io'] },
    { id: 'extension', name: 'Chrome extension', text: 'Captures mentions and fills in the form with AI.', tags: ['Chrome extension', 'AI'] },
    { id: 'reports', name: 'Client reports', text: 'Automated daily, weekly and monthly reports, with AI-written commentary and PPTX export. This work was previously done in Excel.', tags: ['PPTX export', 'AI'] },
    { id: 'analytics', name: 'Analytics', text: 'An analytics module with charts.', tags: ['Analytics'] },
    { id: 'portal', name: 'Client portal', text: "A separate portal for the company's clients.", tags: ['Client portal'] },
  ] as Item[],
  opsTitle: 'What I ran in production',
  // One rack each (five). The backup well on campus shows ops[2]: keep the backups third.
  ops: [
    { id: 'containers', name: 'Deployment', text: 'Containerised deployment with Docker Compose.', tags: ['Docker', 'Docker Compose'] },
    { id: 'https', name: 'Front door', text: 'nginx, over HTTPS.', tags: ['nginx', 'HTTPS'] },
    { id: 'backups', name: 'Backups', text: 'Automated daily database backups, checked with a restore test.', tags: ['PostgreSQL', 'restore test'] },
    { id: 'server', name: 'Server access', text: 'A hardened server: key-only SSH and a firewall.', tags: ['SSH keys', 'firewall'] },
    { id: 'login', name: 'Login routes', text: 'Rate limiting on login routes.', tags: ['rate limiting'] },
  ] as Item[],
  outro: "Brandscan's analysts use the platform every day. I also trained them on it.",
};

export const projects = {
  place: 'The Lab',
  title: 'Projects',
  intro: 'Things I built at work, at school and at a hackathon.',
  // One workbench each: the Lab has room for six.
  items: [
    {
      id: 'brandscan',
      name: 'Brandscan platform',
      text: "The company's internal social listening platform, in production since July 2026: mentions, analytics, automated reports, chat and a client portal.",
      tags: ['NestJS', 'Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Socket.io', 'Docker', 'nginx'],
    },
    {
      id: 'iot',
      name: 'Inception-of-Things',
      text: 'Lightweight Kubernetes clusters: K3s on Vagrant VMs, then K3d on Docker. Team of 3; my part was K3d and Argo CD. A new version pushed to GitHub is deployed automatically to the cluster (GitOps).',
      tags: ['Kubernetes (K3s, K3d)', 'Argo CD', 'Vagrant', 'Docker', 'Bash'],
      link: { label: 'My Argo CD manifests', href: profile.repos.inceptionOfThings },
    },
    {
      id: 'roommates',
      name: '42 Roommates',
      text: 'ft_transcendence: a roommate-finding platform for 42 students, built with microservices. OAuth2 login (42, Google), JWT, and an AI service that scores compatibility between roommates.',
      tags: ['NestJS', 'PostgreSQL', 'Prisma', 'Docker Compose', 'FastAPI'],
    },
    {
      id: 'cloud1',
      name: 'Cloud-1 (in progress)',
      text: 'Automated deployment of a containerised WordPress stack to a cloud server, at 42 Paris.',
      tags: ['Ansible', 'Docker Compose', 'Google Cloud'],
    },
    { id: 'ft_irc', name: 'ft_irc', text: 'An IRC server that handles several clients and channels.', tags: ['C++98', 'TCP sockets'] },
    {
      id: 'adly',
      name: 'Adly',
      text: 'FootTech Hackathon, Casablanca, 6–7 June 2026, in a team of 4. A B2B marketplace for programmatic advertising on football screens in the MENA region.',
      tags: ['Hackathon', 'Team project'],
    },
  ] as Item[],
};

export const skills = {
  place: 'Hanout',
  title: 'Skills',
  intro: 'Everything in stock.',
  // One shelf each: the shop has room for five.
  groups: [
    { id: 'languages', name: 'Languages', items: ['TypeScript', 'JavaScript', 'C', 'C++', 'Python', 'SQL', 'Bash'] },
    { id: 'backend', name: 'Backend', items: ['NestJS', 'Node.js', 'FastAPI', 'REST APIs', 'PostgreSQL', 'Prisma', 'Socket.io', 'OAuth2', 'JWT'] },
    { id: 'frontend', name: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
    { id: 'devops', name: 'DevOps', items: ['Docker', 'Docker Compose', 'nginx', 'Linux', 'Kubernetes (K3s, K3d)', 'Argo CD', 'Vagrant', 'Git'] },
    { id: 'more', name: 'AI & learning', items: ['Integrating AI models into web applications', 'Learning now: Ansible', 'Learning now: Google Cloud'] },
  ],
};

export const contact = {
  place: 'Post office',
  title: 'Contact',
  intro: "I'm looking for an alternance. Write to me:",
  links: profile.links,
  email: profile.email,
};

export const sectionNames: Record<SectionId, { place: string; label: string }> = {
  about: { place: 'Dar Younes', label: 'About' },
  paris: { place: '42 Paris', label: 'Current school' },
  school: { place: '1337', label: 'Previous school' },
  work: { place: 'Brandscan', label: 'Work' },
  projects: { place: 'The Lab', label: 'Projects' },
  skills: { place: 'Hanout', label: 'Skills' },
  contact: { place: 'Post office', label: 'Contact' },
};

/** Small headings the resume needs around the facts. */
export const labels = {
  languages: 'Languages',
  projects: 'Projects',
  nav: 'Resume sections',
  start: 'Start',
  duration: 'Duration',
  rhythm: 'Rhythm',
};

/** Everything the resume is made of, in one language. fr.ts exports the French one. */
export const facts = { lang: 'en' as Lang, meta, about, education, paris, school, work, projects, skills, contact, sectionNames, labels };
export type Facts = typeof facts;
