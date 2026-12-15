# Portfolio — Tchuente Takodjou Krys Handy

Portfolio de **Tchuente Takodjou Krys Handy** : systèmes & réseaux · développement full stack · CI/CD · Odoo.
En ligne sur [krys-taks-portfolio.tchuentekryshandy-7da.workers.dev](https://krys-taks-portfolio.tchuentekryshandy-7da.workers.dev). L'adresse du site se règle dans `site.config.mjs`.

## Le concept : un « système résilient »

Le site est conçu comme un **dossier d'ingénieur imprimé** qui **fonctionne réellement hors-ligne** :

- **Hors-ligne réel.** Un service worker généré au build (`src/pages/sw.js.ts`) met en cache toutes les pages, les CSS/JS, les polices, les images et le CV. Après une première visite, tout reste consultable sans réseau. Un témoin dans l'en-tête affiche l'état.
- **Version recruteur · 30 s.** Un panneau toujours accessible regroupe le résumé, les preuves, les 6 dossiers phares, la stack, le CV et le contact (également ouvrable via `/#recruteur`).
- **Palette de commandes.** `Ctrl+K` / `⌘K` ou `/` pour aller à une section, ouvrir un projet, télécharger le CV ou copier l'e-mail.
- **Dossiers.** Chaque projet a sa page `/projets/<slug>/` avec une fiche technique, un schéma d'architecture au trait et son récit.

Direction visuelle : papier `#F2EFE8` et encre `#14130F`, une seule couleur de signal (`#FF4F1F`), Instrument Serif, Inter Tight et JetBrains Mono, auto-hébergées. Thème « nuit » inclus.

## Lancer le site

```bash
npm install          # une seule fois
npm run dev          # développement → http://localhost:4321
npm run build        # build de production dans dist/
npm run preview      # sert dist/ (seul mode où le hors-ligne est actif)
npm run verify       # contrôle du build : CV, dossiers phares, pages, hors-ligne, SEO
```

Autres scripts : `npm run lint`, `npm run typecheck`, `npm run og` (régénère les images de partage).

## Mettre à jour le contenu

Tout le contenu se trouve dans `src/content/` :

| Dossier         | Contenu                                              | Format   |
| --------------- | ---------------------------------------------------- | -------- |
| `projects/`     | Projets ; `featured: true` + `order` = dossier phare | Markdown |
| `experience/`   | Parcours professionnel et formation                  | Markdown |
| `skills/`       | Compétences par famille                              | JSON     |
| `activities/`   | Journal : jalons, certifications                     | JSON     |
| `testimonials/` | Témoignages                                          | Markdown |

Les informations personnelles (nom, rôle, contact, preuves, chemin du CV) sont dans `src/utils/constants.ts`.

- **Ajouter un projet** : créer `src/content/projects/mon-projet.md`, puis lancer `npm run og` pour son image de partage. Sa page, son entrée dans le sitemap et sa mise en cache hors-ligne sont automatiques.
- **Ajouter un schéma d'architecture** : ajouter une entrée dans `DIAGRAMS` de `src/components/dossiers/ArchitectureFigure.astro`.
- **Remplacer le CV** : déposer le PDF dans `public/` et mettre à jour `cvPath` / `cvFileName` dans `constants.ts`.

## SEO

- Le nom complet **Tchuente Takodjou Krys Handy** figure dans le titre, le `<h1>`, la meta description et les données structurées.
- JSON-LD : `Person`, `WebSite`, `ProfilePage`, `ItemList` des dossiers phares ; `CreativeWork` et `BreadcrumbList` sur chaque projet.
- Balises canonical, hreflang, Open Graph et Twitter sur chaque page, avec une image de partage générée par page (`public/og/`).
- Sitemap avec priorités (`@astrojs/sitemap`), `robots.txt`, page 404 en `noindex`.

## Structure

```
src/
├── components/
│   ├── shell/        # Boot, palette ⌘K, panneau recruteur, statut hors-ligne
│   ├── dossiers/     # Chapitres phares, schémas d'architecture, index
│   └── *.astro       # Sections de l'accueil (§ 01 à § 10)
├── content/          # Collections typées (Zod)
├── layouts/          # BaseLayout (SEO, thème) et MainLayout (coque)
├── pages/            # Accueil, /projets/[slug], 404, rss.xml, sw.js
├── scripts/shell.ts  # Comportements client (sans framework)
└── utils/            # constants, projects, seo
scripts/
├── verify-build.mjs  # Garde-fous du build
└── generate-og.mjs   # Images Open Graph et icônes
```

## Déploiement

Cloudflare Workers (assets statiques), voir `wrangler.toml`. Les en-têtes (cache, CSP, service worker) sont définis dans `public/_headers`.
