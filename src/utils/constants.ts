/** Origine publique du site, définie dans site.config.mjs (via `site` d'Astro). */
export const SITE_URL = import.meta.env.SITE.replace(/\/+$/, '');

export const PERSONAL_INFO = {
  fullName: 'TCHUENTE TAKODJOU KRYS HANDY',
  displayName: 'Tchuente Takodjou Krys Handy',
  shortName: 'Krys Handy',
  givenName: 'Krys Handy',
  familyName: 'Tchuente Takodjou',
  monogram: 'KH',
  role: 'Systèmes et réseaux, développement full stack, CI/CD et Odoo',
  headline: 'Je construis des systèmes qui tiennent debout, même quand le réseau tombe.',
  tagline:
    'Je développe, intègre et automatise : applications web et mobiles, API REST et contrats OpenAPI, workflows CI/CD avec GitHub Actions, intégration Odoo.',
  bioShort:
    'Étudiant en Bachelor 2 Informatique à Keyce (Yaoundé), orienté systèmes, réseaux et sécurité. Intégrateur Odoo indépendant, cofondateur de Modulis, 1er prix du Hackathon EEUEZ.',
  seoDescription:
    'Tchuente Takodjou Krys Handy, développeur full stack et intégrateur Odoo à Yaoundé : systèmes, réseaux, CI/CD, API REST. Projets, CV et contact.',
  location: 'Yaoundé, Cameroun',
  locality: 'Yaoundé',
  country: 'CM',
  email: 'tchuentekryshandy@gmail.com',
  phone: '+237 655 08 09 13',
  phoneHref: 'tel:+237655080913',
  phoneSecondary: '+237 659 46 66 76',
  availability: 'Ouvert aux stages, alternances et missions',
  seeking:
    'Un stage ou une mission en développement full stack, systèmes & réseaux ou intégration ERP, où livrer du concret dès la première semaine.',
  university: 'Keyce Informatique',
  degree: 'Bachelor Informatique — 2e année (2025 – aujourd’hui)',
  languages: ['Français : courant', 'Anglais : professionnel'],
  github: 'https://github.com/kryshandy',
  githubUser: 'kryshandy',
  linkedin: 'https://linkedin.com/in/tchuentekryshandy',
  cvPath: '/CV_Krys_Handy_Tchuente.pdf',
  cvFileName: 'CV_Krys_Handy_Tchuente.pdf',
} as const;

/** Faits vérifiables, alignés sur le CV — utilisés par l'ouverture et la version recruteur. */
export const PROOFS = [
  { value: 'Lauréat', label: 'Hackathon EEUEZ', detail: '1er prix avec SanteCam' },
  { value: 'Finale', label: 'Compétition GCD4F', detail: 'régionale africaine' },
  { value: '≈ 2 000', label: 'articles migrés', detail: 'Sage → Odoo, client réel' },
  { value: 'EBIOS', label: 'Certification 2026', detail: 'analyse de risques' },
] as const;

export const NAV_ITEMS = [
  { label: 'Dossiers', href: '/#dossiers' },
  { label: 'Profil', href: '/#profil' },
  { label: 'Compétences', href: '/#competences' },
  { label: 'Parcours', href: '/#parcours' },
  { label: 'Lab', href: '/#lab' },
  { label: 'Contact', href: '/#contact' },
] as const;

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/kryshandy',
    icon: 'lucide:github',
    label: 'Découvrir mes projets sur GitHub',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/tchuentekryshandy',
    icon: 'lucide:linkedin',
    label: 'Me contacter sur LinkedIn',
  },
  {
    name: 'Email',
    href: 'mailto:tchuentekryshandy@gmail.com',
    icon: 'lucide:mail',
    label: "M'écrire un email direct",
  },
  {
    name: 'Téléphone',
    href: 'tel:+237655080913',
    icon: 'lucide:phone',
    label: '+237 655 08 09 13',
  },
] as const;

export const SKILL_CATEGORIES = [
  { key: 'devops', label: 'DevOps & CI/CD' },
  { key: 'systems', label: 'Systèmes' },
  { key: 'network', label: 'Réseaux & sécurité' },
  { key: 'dev', label: 'Développement' },
  { key: 'api', label: 'API & intégration' },
  { key: 'data', label: 'Analyse de données' },
  { key: 'erp', label: 'Données & ERP' },
  { key: 'collab', label: 'Collaboration & design' },
  { key: 'architecture', label: 'Architecture logicielle' },
  { key: 'ai', label: 'IA appliquée & offline-first' },
  { key: 'leadership', label: 'Leadership & compétitions' },
] as const;

export const PROJECT_TYPES = [
  { key: 'ai', label: 'Intelligence Artificielle', icon: 'lucide:brain' },
  { key: 'mobile', label: 'Mobile & Embarqué', icon: 'lucide:smartphone' },
  { key: 'web', label: 'Web & SaaS', icon: 'lucide:globe' },
  { key: 'architecture', label: 'Architecture & Réseaux', icon: 'lucide:layers' },
  { key: 'cloud', label: 'Systèmes & DevOps', icon: 'lucide:server' },
  { key: 'consulting', label: 'ERP & intégration', icon: 'lucide:briefcase' },
] as const;

export const EXPERIENCE_TYPES = [
  { key: 'full-time', label: 'Temps plein' },
  { key: 'freelance', label: 'Projets Indépendants' },
  { key: 'founder', label: 'Initiative / Lead Tech' },
  { key: 'consulting', label: 'Consulting' },
  { key: 'internship', label: 'Cursus & Formation' },
] as const;

export const TESTIMONIAL_SOURCES = [
  { key: 'client', label: 'Client' },
  { key: 'colleague', label: 'Collaborateur' },
  { key: 'manager', label: 'Mentor / Jury' },
  { key: 'partner', label: 'Partenaire' },
] as const;
