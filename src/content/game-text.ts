/* Game flavour: banter, jokes, the pipeline mini-game, the terminal, the radio.
   Nothing in this file states a fact about Younes. Those live in en.ts, fr.ts and profile.ts. */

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

export const achievements = {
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
} satisfies Record<string, { name: string; text: string }>;
export type AchievementId = keyof typeof achievements;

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
