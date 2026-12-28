/* ==========================================================================
   content.ts — the English text of the whole site lives in this one file.

   Part 1: facts about you (resume + buildings). Edit freely, then mirror the
           change in content.fr.ts, which holds the French resume.
   Part 2: game flavour (NPC lines, achievements, the pipeline game, music).

   Search for "TODO(younes)" to find the blanks only you can fill.
   ========================================================================== */

export type SectionId = 'about' | 'paris' | 'school' | 'work' | 'projects' | 'skills' | 'contact';

export interface Item {
  id: string;
  name: string;
  text: string;
  tags?: string[];
  link?: { label: string; href: string };
}

/* ------------------------------ PART 1: FACTS ------------------------------ */

/** TODO(younes): fill these in once decided. Each line stays hidden everywhere until it has a value.
    Example: start: { en: 'September 2027', fr: 'septembre 2027' }. */
export const alternance = {
  start: { en: '', fr: '' },
  duration: { en: '', fr: '' },
  rhythm: { en: '', fr: '' },
};

export const meta = {
  name: 'Younes Ounajjar',
  role: 'Full-stack developer',
  headline: 'Full-stack developer in Paris, strongest in backend and systems.',
  focus: 'Looking for an alternance.',
  location: 'Paris, France',
  /** TODO(younes): the final public URL, used for share links / og:url (e.g. https://younes.dev). */
  siteUrl: '',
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
      link: { label: 'My Argo CD manifests', href: 'https://github.com/younesonj/younajja_iot_argocd' },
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
      link: { label: 'My Argo CD manifests', href: 'https://github.com/younesonj/younajja_iot_argocd' },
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
  links: [
    { id: 'github', name: 'GitHub', label: 'github.com/younesonj', href: 'https://github.com/younesonj' },
    { id: 'linkedin', name: 'LinkedIn', label: 'linkedin.com/in/younes-ounajjar', href: 'https://www.linkedin.com/in/younes-ounajjar/' },
  ],
  /** Public email address. Set it to '' to hide it everywhere. */
  email: 'younesounajjar5@gmail.com',
};

/** Order of the sections, in the resume and on the ticket. */
export const sectionOrder: SectionId[] = ['about', 'paris', 'school', 'work', 'projects', 'skills', 'contact'];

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

/** Everything the resume is made of, in one language. content.fr.ts exports the French one. */
export const facts = { lang: 'en' as 'en' | 'fr', meta, about, education, paris, school, work, projects, skills, contact, sectionNames, labels };
export type Facts = typeof facts;

/* --------------------------- PART 2: GAME FLAVOUR --------------------------- */
/* Nothing below states a fact about you. It is banter, jokes and game text.   */

export const ui = {
  titleKicker: 'Casablanca → Benguerir → Paris',
  titleSub: 'A portfolio you can walk around.',
  start: 'Arrive at Benguerir',
  resume: 'Plain resume',
  resumeHint: 'In a hurry? The plain resume has everything, no walking required.',
  controlsKeyboard: 'Walk: arrows, WASD or ZQSD · Talk / use: E or Space · Read this place: R · Ticket: T',
  controlsTouch: 'Walk with the stick · A to talk and use',
  resumeBanner: 'This resume is also a small game.',
  resumeBannerCta: 'Walk around the campus',
};

export const npc = {
  stationMaster: {
    name: 'STATION MASTER',
    first: [
      'Benguerir, terminus! Everybody off. Mind the gap between Casablanca and here.',
      'Six buildings on this campus, each one a piece of Younes. Your ticket gets punched at every door.',
      'One stop is not on this map: Paris, where he lives and studies now. Walk east to the airstrip. The plane is waiting.',
      'The plaza is straight ahead. The fountain is... well. Ask the Lab about the fountain.',
    ],
    again: ['The train waits as long as you like. That is the nice thing about a pixel train.', 'In a hurry? The plain resume is top right. No shame in it.'],
    done: ['A full ticket! Seven punches, Paris included. The post office is where you write to him.', 'Safe travels, wherever you get off.'],
  },
  cat: {
    name: 'SEGFAULT',
    first: ['Meow. I am Segfault, the campus cat. I crash wherever I want.', 'His house is north-west, his old school north, his last job north-east. These days he is in Paris. The plane is east of the plaza.', 'Tip: he keeps a key in ~/.ssh at home. Some doors only open with keys. I prefer windows.'],
    hintKey: 'The guard at Brandscan wants a key, not a password. Keys live in ~/.ssh. ~ is home. You do the maths.',
    hintFountain: 'The fountain has been in CrashLoopBackOff since this morning. The Lab has a pipeline console. I have no thumbs.',
    hintServer: 'You have the key. The server room is behind the guard at Brandscan. There is a button in there. Do not press it. (Press it.)',
    hintTerminal: 'In the server room terminal, try: kubectl scale deployment cat --replicas=5. For science.',
    hintVisit: 'Still unvisited: {places}. I would show you, but I am busy doing nothing.',
    allDone: ['You saw everything. Not bad, for a human.', 'If you liked it, the yellow post office is how you reach him. Tell him the cat sent you.'],
    pet: ['Purrrr.', 'Acceptable.', 'Left a bit. LEFT.', 'I will allow it.', 'You may continue.'],
    rain: 'I am a pod, not a fish. Make it stop.',
    night: 'Zzz... kernel panic... zzz...',
    replica: ['I am also Segfault.', 'Meow. Replica reporting.', 'We are legion. We are hungry.', 'Same cat, different pod.'],
  },
  guard: {
    name: 'FIREWALL',
    noKey: ['Halt. Server room. Authorised keys only.', 'Password? We do not do passwords here. Key-only.'],
    noKeyAgain: ['No key, no entry.', 'Still no key. Still no entry.', 'I can do this all day. Default policy: deny.'],
    rateLimited: ['429. Too many attempts.', 'You are rate limited. Go for a walk. Come back with a key.'],
    withKey: ['...ed25519. Fingerprint matches.', 'Welcome. Do not touch the red button.'],
    open: ['Go ahead. And I mean it about the button.'],
  },
  student: {
    name: 'STUDENT',
    lines: [
      ['My minishell leaks. I have been here since Tuesday. What day is it?'],
      ['Every screen in here is one of his projects. Go on, press E in front of them.'],
      ['No teachers here. Just projects, and other students reviewing them. And the Black Hole.'],
      ['If you see the norminette, tell her I am sorry.'],
    ],
  },
  shopkeeper: {
    name: 'MOUL L7ANOUT',
    lines: [
      ['Salam! Welcome, welcome. Everything on the shelves is in stock.'],
      ['Fresh Docker this morning. The Kubernetes comes in small sizes: K3s, K3d.'],
      ['You want it on credit? Write it in the notebook. Everyone writes it in the notebook.'],
      ['C and C++ are in the heavy jars. Careful, no garbage collection.'],
    ],
  },
  postman: {
    name: 'POSTMAN',
    lines: [
      ["Letters for Younes? Use the boxes. He's looking for an alternance."],
      ['GitHub on the left, LinkedIn on the right. The email box is in the middle.'],
      ['We deliver over TCP. No lost packets, only late ones.'],
    ],
  },
  pilot: {
    name: 'PILOT',
    lines: [
      ['Benguerir to Paris, one desert and one sea. Window seats only.'],
      ['Tray tables up, laptops closed. Yes, that one too.'],
    ],
  },
  ville: {
    tower: ['The Eiffel Tower. Uptime: since 1889.', 'It was meant to be temporary. Every engineer knows how that goes.'],
    metro: ['The metro. Next train in 2 minutes. It has said 2 minutes for a while.'],
    books: ['Old books, older maps, and one C manual with coffee on it.'],
    baker: {
      name: 'BAKER',
      lines: [
        ['Bonjour! Baguettes at 7, croissants until they are gone. They are always gone.'],
        ['The school? Cross the bridge, the big glass building. They come here at strange hours.'],
      ],
    },
    pigeon: { name: 'PIGEON', lines: [['Rrrou.'], ['Rrrou. You smell of tagine. I respect that.'], ['There is a cat in Benguerir? I am staying here.']] },
  },
  parisStudent: {
    name: '42 STUDENT',
    lines: [
      ['Welcome to Paris. Same projects, same peer reviews, much less sun.'],
      ['Mind the cables. And the deadlines.'],
      ['Cloud-1 is on that screen. It says "in progress". Everything here says "in progress".'],
    ],
  },
  philosophers: {
    name: 'PHILOSOPHER',
    thinking: ['I think, therefore I wait.', 'Is the tagine getting cold, or am I getting slow?', 'Thinking. Do not interrupt my thread.'],
    hungry: ['I need two forks. I have opinions and zero forks.', 'Waiting on a mutex. Politely.'],
    eating: ['Mmh. Critical section.', 'Do not talk to me, I hold two locks.'],
    table: 'Five philosophers, five forks, one tagine. Everyone picks up the lower-numbered fork first, so nobody deadlocks and nobody starves.',
  },
  signs: {
    well: ['THE BACKUP WELL', 'Every night a bucket of PostgreSQL goes down the well.', 'And yes: pulling it back up has been tested.'],
    wellName: 'BACKUP WELL',
    fountainDown: ['fountain-v0   0/1   CrashLoopBackOff', 'The fountain is down. A pipe runs east to the Lab. The pipeline console is in there.'],
    fountainUp: ['fountain-v1   1/1   Running', 'Deployed by you. The plaza says thanks.'],
    sundial: {
      auto: 'The sundial is synced to real Casablanca time again. NTP is a beautiful thing.',
      dawn: 'You turn the sundial. Dawn.',
      day: 'You turn the sundial. Midday.',
      dusk: 'You turn the sundial. Golden hour.',
      night: 'You turn the sundial. Night. The lamps come on.',
    },
    bed: ['A bed. Tempting.', 'You should not nap in someone else\'s portfolio.'],
    key: ['On the desk, a laptop. In the laptop, ~/.ssh/id_ed25519.', 'You pocket the SSH key. Some door on this campus is key-only.'],
    keyAgain: ['The laptop hums. You already have the key.'],
    tea: ['You pour the mint tea from very high up, the way it should be done.', 'Not a drop spilled. Atay is served.'],
    teaAgain: ['Another glass. You are among friends.'],
    coffee: ['The coffee machine. Out of order since the last exam.'],
    radio: 'The radio. Press play in the Ticket menu, or right here.',
    train: ['The train you came in on. It goes back to Casablanca, not to Paris.', 'For Paris you need the plane. The airstrip is on the east side of the campus.'],
    plane: 'The plane to Paris. That is where Younes is now. Get on?',
    planeHome: 'The plane back to Benguerir. Leave Paris already?',
    planeBoard: 'by plane, airstrip east',
    button: ['A big red button. A sticker says: DO NOT PRESS.', 'Below it, in smaller letters: "rm -rf /campus".'],
    buttonConfirm: 'Press it?',
    buttonAgain: ['You pressed it once already. Everything came back. That is the whole point of backups.'],
    spices: ['Cumin, paprika, ras el hanout. None of these are JavaScript frameworks, surprisingly.'],
    board: 'DEPARTURES',
    boardDelayed: 'delayed',
    emailTodo: 'The email box is still being painted. Use GitHub or LinkedIn for now.',
  },
  drill: {
    deleting: ['$ rm -rf /campus', 'removing plaza...', 'removing palms...', 'removing cat... (the cat objects)'],
    gone: ['ls: /campus: No such file or directory', '', '$ ./restore.sh --from backup://campus/nightly'],
    restoring: 'pulling last night\'s backup from the well',
    done: ['Restore complete. Every tile is back where it was.', 'A backup you have never restored is a hope, not a backup. This one is tested.'],
  },
};

export const achievements: Record<string, { name: string; text: string }> = {
  arrived: { name: 'Terminus', text: 'Took the train to Benguerir.' },
  flight: { name: 'Boarding pass', text: 'Flew from Benguerir to Paris.' },
  tour: { name: 'Full ticket', text: 'Visited all six buildings, and Paris.' },
  pet: { name: 'Core petted', text: 'Petted Segfault.' },
  key: { name: 'Key-only', text: 'Found the SSH key.' },
  ratelimit: { name: '429', text: 'Got rate limited by the firewall.' },
  shell: { name: 'Shell access', text: 'Opened the server room terminal.' },
  deploy: { name: 'Green pipeline', text: 'Fixed the pipeline. The fountain runs.' },
  restore: { name: 'Tested restore', text: 'Deleted the campus, then restored it from backup.' },
  scale: { name: 'Horizontal Cat Autoscaler', text: 'Scaled the cat deployment.' },
  tea: { name: 'Atay', text: 'Poured the mint tea.' },
  konami: { name: 'Old school', text: 'Entered the Konami code.' },
  philo: { name: 'Nobody starves', text: 'Had a word with the philosophers.' },
  night: { name: 'Night shift', text: 'Went for a walk after dark.' },
  sl: { name: 'Choo choo', text: 'Typed sl. Classic.' },
  well: { name: 'Bucket storage', text: 'Found the backup well.' },
};

/** The "deploy the fountain" mini-game in the Lab. Three incidents; pick the fix. */
export const pipeline = {
  title: 'fountain · deploy pipeline',
  intro: 'The plaza fountain is down. The pipeline is red. Read the log, pick the fix.',
  stages: ['lint', 'build', 'image', 'deploy', 'sync'],
  incidents: [
    {
      stage: 1,
      file: 'Dockerfile',
      code: ['FROM node:22-alpine AS build', 'WORKDIR /app', 'RUN npm ci', 'COPY package*.json ./', 'COPY . .', 'RUN npm run build'],
      log: ['#7 [build 3/6] RUN npm ci', 'npm error code ENOENT', "npm error path /app/package.json", 'ERROR: process "npm ci" did not complete: exit code 254'],
      question: 'The build stage fails. What do you change?',
      options: [
        { text: 'Copy package*.json before running npm ci', right: true, reply: 'Yes. Install needs the manifest first, and the layer caches properly now.' },
        { text: 'Run npm ci with sudo', right: false, reply: 'Still no package.json. Now with more privileges.' },
        { text: 'Delete node_modules and retry', right: false, reply: 'There is no node_modules. There is no package.json either. That is the problem.' },
      ],
    },
    {
      stage: 3,
      file: 'nginx.conf  +  compose.yml',
      code: ['location / {', '    proxy_pass http://fountain:3000;', '}', '', 'services:', '  fountain:', '    expose: ["8080"]'],
      log: ['fountain  | listening on :8080', 'nginx     | connect() failed (111: Connection refused)', 'nginx     | upstream: "http://fountain:3000/"', 'GET /  502 Bad Gateway'],
      question: 'The container is healthy, but nginx answers 502. The fix?',
      options: [
        { text: 'Restart nginx until it works', right: false, reply: 'It restarts beautifully. Still 502.' },
        { text: 'Point proxy_pass at port 8080, where the app listens', right: true, reply: 'Upstream and container finally agree on a port.' },
        { text: 'Open port 3000 in ufw', right: false, reply: 'Nothing listens on 3000. You opened a door onto a wall.' },
      ],
    },
    {
      stage: 4,
      file: 'argocd app get fountain',
      code: ['Sync Status:   OutOfSync', 'Health Status: Degraded', '', 'live:    image: fountain:hotfix-friday', 'git:     image: fountain:v1'],
      log: ['Someone ran kubectl edit on the live cluster.', 'Git says v1. The cluster says hotfix-friday.', 'Argo CD is confused, and frankly so are we.'],
      question: 'Live state drifted from Git. What is the GitOps answer?',
      options: [
        { text: 'kubectl edit it again, carefully this time', right: false, reply: 'Two wrongs. Still OutOfSync.' },
        { text: 'Turn off auto-sync so it stops complaining', right: false, reply: 'The smoke detector is quiet now. The kitchen is still on fire.' },
        { text: 'Git is the source of truth: commit the tag there and let Argo CD sync', right: true, reply: 'Synced. Healthy. Nobody touched prod by hand.' },
      ],
    },
  ],
  success: ['All stages green.', 'argocd: fountain  Synced  Healthy', 'Go look at the plaza.'],
  already: 'The pipeline is green and the fountain is running. Nothing to fix. Enjoy the feeling, it never lasts.',
};

export const terminal = {
  motd: ['campus-prod-01 · Benguerir · uptime: since you got off the train', 'Type "help". Type "exit" to leave. Do not type rm -rf /.'],
  help: [
    'ls, cat <file>, cd <dir>, pwd      look around',
    'whoami, uname, uptime, date        the usual',
    'kubectl get pods|deploy|nodes      what runs on campus',
    'kubectl scale deployment cat --replicas=N',
    'kubectl delete pod <name>          it comes back. that is the point',
    'kubectl logs <pod>',
    'docker ps, argocd app list',
    'time dawn|day|dusk|night|auto      move the sun',
    'weather clear|wind|rain            change the weather',
    'history, clear, exit',
    '...and a few commands that are not listed.',
  ],
  sudo: 'visitor is not in the sudoers file. This incident will be reported to the cat.',
  rmrf: ['rm: removing /campus ...', 'rm: this was a terrible idea'],
  tea: ['Pouring atay from a height of 40 cm...', 'Done. 0 drops spilled.'],
  vim: 'You are now in vim. Just kidding. Nobody should be trapped here.',
  notFound: 'command not found. Try "help".',
};

export const music = {
  title: 'Campus radio',
  tracks: [
    { title: 'Benguerir Sunset (built-in chiptune)', src: '' },
    /** TODO(younes): drop mp3/ogg files you have the rights to in public/music/ and list them here. */
    { title: 'TODO(younes): a song you like', src: '' },
    { title: 'TODO(younes): another song you like', src: '' },
  ],
};

export const credits = {
  line: 'Designed, drawn and synthesised in code. No engine, no image files, no borrowed assets.',
};
