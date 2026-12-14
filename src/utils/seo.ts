// Données structurées schema.org (JSON-LD) pour le référencement.
import { getCollection } from 'astro:content';
import { PERSONAL_INFO, SITE_URL } from './constants';
import { getFlagships, projectHref, projectName, type Project } from './projects';

const abs = (path: string) => new URL(path, SITE_URL).href;
export const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function personJsonLd(): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PERSONAL_INFO.displayName,
    alternateName: ['Krys Handy Tchuente', 'Krys Handy', 'Tchuente Krys', PERSONAL_INFO.fullName],
    givenName: PERSONAL_INFO.givenName,
    familyName: PERSONAL_INFO.familyName,
    jobTitle: 'Développeur full stack · Systèmes & réseaux · Intégrateur Odoo',
    description: PERSONAL_INFO.bioShort,
    url: abs('/'),
    image: abs('/images/profile.webp'),
    email: `mailto:${PERSONAL_INFO.email}`,
    telephone: PERSONAL_INFO.phone.replace(/\s/g, ''),
    address: {
      '@type': 'PostalAddress',
      addressLocality: PERSONAL_INFO.locality,
      addressCountry: PERSONAL_INFO.country,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Keyce Informatique',
      address: 'Yaoundé, Cameroun',
    },
    knowsLanguage: ['fr', 'en'],
    knowsAbout: [
      'Développement full stack',
      'Python',
      'Django',
      'React',
      'Next.js',
      'Flutter',
      'Kotlin',
      'API REST',
      'OpenAPI',
      'CI/CD',
      'GitHub Actions',
      'Docker',
      'Windows Server',
      'Linux',
      'Réseaux Cisco',
      'OSPF',
      'VLAN',
      'Cybersécurité',
      'EBIOS Risk Manager',
      'Odoo',
      'Migration Sage vers Odoo',
      'IA embarquée offline-first',
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Certification Club EBIOS 2026 — analyse de risques',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'OPSWAT Academy — Introduction au CIP',
      },
    ],
    award: [
      '1er prix — Hackathon EEUEZ (SanteCam)',
      'Finale régionale africaine — compétition GCD4F',
    ],
    worksFor: { '@type': 'Organization', name: 'Modulis', url: 'https://modulis.tech' },
    sameAs: [PERSONAL_INFO.github, PERSONAL_INFO.linkedin],
  };
}

function websiteJsonLd() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: abs('/'),
    name: `${PERSONAL_INFO.displayName} — Portfolio`,
    inLanguage: 'fr',
    publisher: { '@id': PERSON_ID },
  };
}

function creativeWork(p: Project) {
  return {
    '@type': 'CreativeWork',
    '@id': `${abs(projectHref(p))}#work`,
    name: projectName(p),
    headline: p.data.title,
    description: p.data.description,
    url: abs(projectHref(p)),
    dateCreated: p.data.startDate ?? String(p.data.year),
    creator: { '@id': PERSON_ID },
    keywords: p.data.stack.join(', '),
    inLanguage: 'fr',
    ...(p.data.repoUrl ? { codeRepository: p.data.repoUrl } : {}),
  };
}

export async function homeJsonLd(): Promise<Record<string, unknown>[]> {
  const flagships = await getFlagships();
  return [
    {
      '@context': 'https://schema.org',
      '@graph': [
        personJsonLd(),
        websiteJsonLd(),
        {
          '@type': 'ProfilePage',
          '@id': `${abs('/')}#profile`,
          url: abs('/'),
          name: `${PERSONAL_INFO.displayName} — Portfolio`,
          inLanguage: 'fr',
          isPartOf: { '@id': WEBSITE_ID },
          mainEntity: { '@id': PERSON_ID },
          dateModified: new Date().toISOString(),
        },
        {
          '@type': 'ItemList',
          name: 'Dossiers phares',
          itemListElement: flagships.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: abs(projectHref(p)),
            name: projectName(p),
          })),
        },
      ],
    },
  ];
}

export async function projectJsonLd(p: Project): Promise<Record<string, unknown>[]> {
  return [
    {
      '@context': 'https://schema.org',
      '@graph': [
        { ...creativeWork(p), isPartOf: { '@id': WEBSITE_ID } },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: abs('/') },
            { '@type': 'ListItem', position: 2, name: 'Dossiers', item: abs('/#dossiers') },
            { '@type': 'ListItem', position: 3, name: projectName(p), item: abs(projectHref(p)) },
          ],
        },
        { '@id': PERSON_ID, '@type': 'Person', name: PERSONAL_INFO.displayName, url: abs('/') },
      ],
    },
  ];
}

/** Toutes les URL publiques (utilisées par le service worker). */
export async function allPagePaths(): Promise<string[]> {
  const projects = await getCollection('projects');
  return ['/', ...projects.map(p => `/projets/${p.slug}/`)];
}
