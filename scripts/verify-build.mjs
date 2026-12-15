// Vérifie que le site construit (dist/) respecte les engagements du portfolio :
// cohérence avec le CV, dossiers phares, pages projets, hors-ligne et SEO.
// Usage : npm run build && npm run verify
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { SITE_URL } from '../site.config.mjs';

const DIST = 'dist';
const CV = '/CV_Krys_Handy_Tchuente.pdf';
const FLAGSHIPS = [
  'Modulis',
  'Migration Sage → Odoo',
  'Karaavel',
  'Infra & Réseaux',
  'SanteCam',
  'VoxIA',
];
const FORBIDDEN = ['3 certifications', '8 projets livrés', 'Projets livrés'];

const failures = [];
const check = (ok, msg) => {
  if (!ok) failures.push(msg);
};
const read = p => (existsSync(p) ? readFileSync(p, 'utf8') : '');

const home = read(join(DIST, 'index.html'));
check(home, 'dist/index.html manquant');
check(home.includes(CV), `L'accueil ne pointe pas vers ${CV}`);
check(existsSync(join('public', CV.slice(1))), `public${CV} manquant`);
for (const f of FORBIDDEN)
  check(!home.includes(f), `Affirmation retirée encore présente : « ${f} »`);

// Les 6 dossiers phares, dans l'ordre (repérés par data-flagship).
const decode = t =>
  t.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&amp;/g, '&');
const flagshipOrder = [...home.matchAll(/data-flagship="([^"]+)"/g)].map(m => decode(m[1]));
check(
  JSON.stringify(flagshipOrder) === JSON.stringify(FLAGSHIPS),
  `Ordre des dossiers phares : attendu ${FLAGSHIPS.join(' / ')}, obtenu ${flagshipOrder.join(' / ') || '(aucun)'}`
);

// Une page par projet.
const slugs = readdirSync('src/content/projects')
  .filter(f => f.endsWith('.md'))
  .map(f => f.replace(/\.md$/, ''));
for (const slug of slugs) {
  const page = read(join(DIST, 'projets', slug, 'index.html'));
  check(page, `Page projet manquante : /projets/${slug}/`);
  if (page) {
    check(
      page.includes(`rel="canonical" href="${SITE_URL}/projets/${slug}/"`),
      `Canonical absent : ${slug}`
    );
    check(page.includes('application/ld+json'), `JSON-LD absent : ${slug}`);
  }
}

// Hors-ligne.
const sw = read(join(DIST, 'sw.js'));
check(sw, 'dist/sw.js manquant');
check(sw.includes(CV), 'Le service worker ne pré-cache pas le CV');
check(
  slugs.every(s => sw.includes(`/projets/${s}/`)),
  'Le service worker ne pré-cache pas toutes les pages projets'
);

// SEO de l'accueil.
check(/<title>[^<]{20,70}<\/title>/.test(home), 'Titre de page absent ou hors 20–70 caractères');
check(
  /<meta name="description" content="[^"]{70,170}"/.test(home),
  'Meta description absente ou hors 70–170 caractères'
);
check(home.includes('"@type":"Person"'), 'JSON-LD Person absent');
const FULL_NAME = 'Tchuente Takodjou Krys Handy';
check(
  /<title>Tchuente Takodjou Krys Handy/.test(home),
  "Le titre de l'accueil ne commence pas par le nom complet"
);
check(home.includes(`"name":"${FULL_NAME}"`), 'JSON-LD : name ≠ nom complet');
check(
  /<h1[^>]*>[\s\S]*Tchuente Takodjou[\s\S]*Krys Handy[\s\S]*<\/h1>/.test(home),
  'Le <h1> ne contient pas le nom complet'
);
check(
  home.includes(`content="${FULL_NAME},`),
  'La meta description ne commence pas par le nom complet'
);
check(
  home.includes('og:image') && existsSync(join(DIST, 'og', 'default.png')),
  'Image Open Graph absente'
);
check((home.match(/<h1[\s>]/g) || []).length === 1, "L'accueil doit avoir exactement un <h1>");
check(existsSync(join(DIST, '404.html')), 'Page 404 absente');
check(existsSync(join(DIST, 'sitemap-index.xml')), 'Sitemap absent');
check(
  read(join(DIST, 'robots.txt')).includes(`Sitemap: ${SITE_URL}/sitemap-index.xml`),
  'robots.txt sans Sitemap'
);

if (failures.length) {
  console.error(`✗ verify : ${failures.length} échec(s)\n  - ${failures.join('\n  - ')}`);
  process.exit(1);
}
console.log(
  `✓ verify : ${slugs.length} pages projets, 6 dossiers phares, hors-ligne et SEO conformes`
);
