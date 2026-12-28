/* The French resume (/fr/ and /resume.fr.txt). Same shape as en.ts: change a fact there,
   change it here too. The game itself stays in English. */
import { contact as contactEn, type Facts } from './en';
import { profile } from './profile';
import type { Item } from './types';

const iotLink = { label: 'Mes manifests Argo CD', href: profile.repos.inceptionOfThings };

export const factsFr: Facts = {
  lang: 'fr',
  meta: {
    name: profile.name,
    role: 'Développeur full-stack',
    headline: 'Développeur full-stack à Paris, surtout à l’aise en backend et en système.',
    focus: 'En recherche d’alternance.',
    location: 'Paris, France',
    siteUrl: profile.siteUrl,
  },
  about: {
    place: 'Dar Younes',
    title: 'À propos',
    paragraphs: [
      'Je suis Younes, développeur full-stack et étudiant à 42 Paris. Je suis arrivé du Maroc en décembre 2026, après des études à 1337, l’école du réseau 42 à Benguerir.',
      'Mes points forts sont le backend et le système : j’ai commencé par le C et le C++, et chez Brandscan j’ai développé une plateforme interne que j’ai exploitée en production. Je recherche maintenant une alternance.',
    ],
    facts: [
      'Basé à Paris',
      'Étudiant à 42 Paris, en préparation d’un titre RNCP de niveau 7',
      'Auparavant Software Engineer chez Brandscan',
      'En recherche d’alternance',
    ],
    languages: ['Arabe (darija) : langue maternelle', 'Français : professionnel (environ B2)', 'Anglais : professionnel'],
  },
  education: {
    title: 'Mon parcours',
    steps: [
      { name: 'Baccalauréat, 2022', text: 'Sciences physiques, au Maroc.' },
      { name: '1337 Coding School, 2023 – 2026', text: 'Benguerir, Maroc. Tronc commun et stage validés.' },
      { name: '42 Paris, depuis décembre 2026', text: 'Transfert depuis 1337. Préparation du titre RNCP de niveau 7.' },
    ],
  },
  paris: {
    place: '42 Paris',
    title: '42 Paris',
    subtitle: 'Étudiant depuis décembre 2026 · niveau 15',
    intro:
      'J’ai été transféré de 1337 à 42 Paris en décembre 2026. Je prépare le titre RNCP de niveau 7 « Expert en architecture informatique » (pas encore obtenu).',
    projects: [
      {
        id: 'cloud1',
        name: 'Cloud-1 (en cours)',
        text: 'Déploiement automatisé d’une stack WordPress conteneurisée (nginx, MariaDB, phpMyAdmin) sur un serveur cloud.',
        tags: ['Ansible', 'Docker Compose', 'Google Cloud'],
      },
    ] as Item[],
  },
  school: {
    place: '1337',
    title: '1337 Coding School',
    subtitle: 'Réseau 42 · UM6P · Benguerir, Maroc · 2023 – 2026',
    intro: 'Apprentissage par projets, évalué entre pairs. J’ai validé le tronc commun et le stage, puis j’ai été transféré à 42 Paris.',
    projects: [
      { id: 'minishell', name: 'Minishell', text: 'Un shell Unix : parsing, pipes, redirections et builtins.', tags: ['C'] },
      { id: 'philosophers', name: 'Philosophers', text: 'Le dîner des philosophes : programmation concurrente avec threads et mutex.', tags: ['C', 'threads', 'mutex'] },
      { id: 'ft_irc', name: 'ft_irc', text: 'Un serveur IRC qui gère plusieurs clients et canaux.', tags: ['C++98', 'sockets TCP'] },
      { id: 'cpp', name: 'CPP modules 00–09', text: 'C++ orienté objet, templates et STL.', tags: ['C++'] },
      { id: 'netpractice', name: 'NetPractice', text: 'Adressage IP, sous-réseaux et routage.', tags: ['Réseau'] },
      { id: 'inception', name: 'Inception', text: 'Une infrastructure web multi-conteneurs.', tags: ['Docker', 'nginx', 'MariaDB'] },
      {
        id: 'transcendence',
        name: 'ft_transcendence · « 42 Roommates »',
        text: 'Une plateforme de recherche de colocataires pour les étudiants de 42, en microservices.',
        tags: ['NestJS', 'PostgreSQL', 'Prisma', 'Docker Compose', 'FastAPI'],
      },
      {
        id: 'iot',
        name: 'Inception-of-Things',
        text: 'Des clusters Kubernetes légers, en équipe de 3. Ma partie : K3d et Argo CD.',
        tags: ['K3s', 'K3d', 'Argo CD', 'Vagrant'],
        link: iotLink,
      },
    ] as Item[],
  },
  work: {
    place: 'Brandscan',
    title: 'Software Engineer chez Brandscan',
    subtitle: 'Startup B2B de social listening, Maroc · 2026',
    intro:
      'J’y ai fait mon stage de fin d’études (PFE, du 1er avril au 31 juillet 2026), puis j’ai travaillé à temps plein et à distance comme Software Engineer de septembre à décembre 2026. J’ai développé la plateforme interne de l’entreprise, sous la supervision du CEO. Elle est en production depuis juillet 2026.',
    builtTitle: 'Ce que j’ai développé',
    built: [
      { id: 'mentions', name: 'Mentions', text: 'Gestion des mentions : saisie manuelle, import CSV en masse et export.', tags: ['CSV'] },
      { id: 'chat', name: 'Chat en temps réel', text: 'Un chat interne, en temps réel.', tags: ['Socket.io'] },
      { id: 'extension', name: 'Extension Chrome', text: 'Capture les mentions et remplit le formulaire grâce à l’IA.', tags: ['Extension Chrome', 'IA'] },
      { id: 'reports', name: 'Rapports clients', text: 'Rapports automatisés (quotidiens, hebdomadaires, mensuels), avec commentaires rédigés par IA et export PPTX. Ce travail se faisait auparavant sous Excel.', tags: ['Export PPTX', 'IA'] },
      { id: 'analytics', name: 'Analytics', text: 'Un module d’analyse avec graphiques.', tags: ['Analytics'] },
      { id: 'portal', name: 'Portail client', text: 'Un portail dédié aux clients de l’entreprise.', tags: ['Portail client'] },
    ] as Item[],
    opsTitle: 'Ce que j’ai géré en production',
    ops: [
      { id: 'containers', name: 'Déploiement', text: 'Déploiement conteneurisé avec Docker Compose.', tags: ['Docker', 'Docker Compose'] },
      { id: 'https', name: 'Point d’entrée', text: 'nginx, en HTTPS.', tags: ['nginx', 'HTTPS'] },
      { id: 'backups', name: 'Sauvegardes', text: 'Sauvegardes quotidiennes automatisées de la base de données, vérifiées par un test de restauration.', tags: ['PostgreSQL', 'test de restauration'] },
      { id: 'server', name: 'Accès au serveur', text: 'Serveur sécurisé : SSH par clé uniquement et pare-feu.', tags: ['clés SSH', 'pare-feu'] },
      { id: 'login', name: 'Routes de connexion', text: 'Limitation du nombre de requêtes sur les routes de connexion.', tags: ['rate limiting'] },
    ] as Item[],
    outro: 'Les analystes de Brandscan utilisent la plateforme tous les jours. Je les ai aussi formés à son utilisation.',
  },
  projects: {
    place: 'The Lab',
    title: 'Projets',
    intro: 'Ce que j’ai réalisé en entreprise, à l’école et en hackathon.',
    items: [
      {
        id: 'brandscan',
        name: 'Plateforme Brandscan',
        text: 'La plateforme interne de social listening de l’entreprise, en production depuis juillet 2026 : mentions, analytics, rapports automatisés, chat et portail client.',
        tags: ['NestJS', 'Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Socket.io', 'Docker', 'nginx'],
      },
      {
        id: 'iot',
        name: 'Inception-of-Things',
        text: 'Des clusters Kubernetes légers : K3s sur des VM Vagrant, puis K3d sur Docker. Équipe de 3 ; ma partie : K3d et Argo CD. Une nouvelle version poussée sur GitHub est déployée automatiquement sur le cluster (GitOps).',
        tags: ['Kubernetes (K3s, K3d)', 'Argo CD', 'Vagrant', 'Docker', 'Bash'],
        link: iotLink,
      },
      {
        id: 'roommates',
        name: '42 Roommates',
        text: 'ft_transcendence : une plateforme de recherche de colocataires pour les étudiants de 42, en microservices. Connexion OAuth2 (42, Google), JWT, et un service d’IA qui évalue la compatibilité entre colocataires.',
        tags: ['NestJS', 'PostgreSQL', 'Prisma', 'Docker Compose', 'FastAPI'],
      },
      {
        id: 'cloud1',
        name: 'Cloud-1 (en cours)',
        text: 'Déploiement automatisé d’une stack WordPress conteneurisée sur un serveur cloud, à 42 Paris.',
        tags: ['Ansible', 'Docker Compose', 'Google Cloud'],
      },
      { id: 'ft_irc', name: 'ft_irc', text: 'Un serveur IRC qui gère plusieurs clients et canaux.', tags: ['C++98', 'sockets TCP'] },
      {
        id: 'adly',
        name: 'Adly',
        text: 'FootTech Hackathon, Casablanca, 6–7 juin 2026, en équipe de 4. Une marketplace B2B de publicité programmatique sur les écrans de football dans la région MENA.',
        tags: ['Hackathon', 'Projet d’équipe'],
      },
    ] as Item[],
  },
  skills: {
    place: 'Hanout',
    title: 'Compétences',
    intro: '',
    groups: [
      { id: 'languages', name: 'Langages', items: ['TypeScript', 'JavaScript', 'C', 'C++', 'Python', 'SQL', 'Bash'] },
      { id: 'backend', name: 'Backend', items: ['NestJS', 'Node.js', 'FastAPI', 'API REST', 'PostgreSQL', 'Prisma', 'Socket.io', 'OAuth2', 'JWT'] },
      { id: 'frontend', name: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
      { id: 'devops', name: 'DevOps', items: ['Docker', 'Docker Compose', 'nginx', 'Linux', 'Kubernetes (K3s, K3d)', 'Argo CD', 'Vagrant', 'Git'] },
      { id: 'more', name: 'IA et apprentissage', items: ['Intégration de modèles d’IA dans des applications web', 'En cours d’apprentissage : Ansible', 'En cours d’apprentissage : Google Cloud'] },
    ],
  },
  contact: { ...contactEn, title: 'Contact', intro: 'Je recherche une alternance. Écrivez-moi :' },
  sectionNames: {
    about: { place: 'Dar Younes', label: 'À propos' },
    paris: { place: '42 Paris', label: 'École actuelle' },
    school: { place: '1337', label: 'École précédente' },
    work: { place: 'Brandscan', label: 'Expérience' },
    projects: { place: 'The Lab', label: 'Projets' },
    skills: { place: 'Hanout', label: 'Compétences' },
    contact: { place: 'Post office', label: 'Contact' },
  },
  labels: { languages: 'Langues', projects: 'Projets', nav: 'Sections du CV', start: 'Début', duration: 'Durée', rhythm: 'Rythme' },
};

/** Text around the resume on /fr/. */
export const pageFr = {
  title: `${profile.name} — ${factsFr.meta.role}`,
  banner: 'Ce CV est aussi un petit jeu, en anglais.',
  cta: 'Visiter le campus',
};
