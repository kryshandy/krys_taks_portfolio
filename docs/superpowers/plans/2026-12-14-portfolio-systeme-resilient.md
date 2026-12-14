# Portfolio « Système résilient » Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refaire kryshandy.com en « dossier d'ingénieur » qui fonctionne réellement hors-ligne,
aligné sur le nouveau CV, avec 6 dossiers phares et un panneau « Version recruteur · 30 s ».

**Architecture:** Astro 4 statique et collections de contenu existantes. Nouveaux composants
`.astro` avec des îlots TypeScript natifs (sans framework) pour le boot, ⌘K, le dialogue recruteur et le
statut hors-ligne. Un endpoint Astro génère `/sw.js`, qui pré-cache les pages et le CV, puis met en
cache à l'exécution les assets hachés.

**Tech Stack:** Astro 4, Tailwind 3, Zod, astro-icon (usage minimal), @fontsource (Instrument
Serif, Inter Tight variable, JetBrains Mono variable).

**Spec:** `docs/superpowers/specs/2026-12-14-portfolio-systeme-resilient-design.md`

## Global Constraints

- Palette : papier `#F2EFE8` / encre `#14130F` (clair, par défaut) ; nuit `#0E0E0C` / `#E8E4DA` ; signal unique `#FF4F1F`.
- Polices auto-hébergées uniquement ; aucun script ni CSS tiers à l'exécution.
- Interdits : dégradés cyan/violet, glassmorphism/`backdrop-blur`, halos, badges-pilules en série, emojis, compteurs animés.
- Tout mouvement est coupé sous `prefers-reduced-motion: reduce`.
- Le contenu factuel vient du CV `CV_Krys_Handy_Tchuente.pdf` ou des fichiers de contenu existants ; aucun chiffre inventé.
- Dossiers phares, dans l'ordre : Modulis, Migration Sage→Odoo, NAUMUR/Karaavel, Infra & réseaux, SanteCam, VoxIA.
- Aucune section actuelle n'est supprimée (Profil, Compétences, Parcours, Lab, Activité, GitHub, Témoignages, Contact).
- Commits sans aucune mention de Claude/Anthropic ; identité git existante.
- `npm run build`, `npm run lint` et `npm run typecheck` passent à la fin de chaque tâche.

## Review Focus

1. Le site est rechargé sans réseau après une première visite : l'accueil, une page projet et le CV s'ouvrent → vérifié en tâche 6 (DevTools offline).
2. JS désactivé ou erreur de script : tout le contenu reste lisible, et le boot ne masque jamais la page → l'overlay est ajouté par JS uniquement (tâche 3).
3. Navigation au clavier seule : ⌘K, le dialogue recruteur et la fermeture par Échap gardent le focus piégé puis le restituent (tâche 3, vérification navigateur).
4. Mobile 375 px : pas de défilement horizontal, titres serif sans débordement (tâche 4, `resize_window` mobile).
5. Un nouveau projet ajouté en Markdown sans `coverImage` ni `metrics` s'affiche correctement dans l'index et sur sa page → fixture couverte par `scripts/verify-build.mjs` (tâche 1).

---

### Task 1: Contenu aligné sur le nouveau CV + script de vérification

**Files:**

- Create: `public/CV_Krys_Handy_Tchuente.pdf` (copie depuis Téléchargements) ; delete `public/CV_TCHUENTE_KRYS_HANDY.pdf`
- Modify: `src/utils/constants.ts` (role, bioShort, cvPath, availability, SKILL_CATEGORIES → 8 familles du CV)
- Modify: `src/content/config.ts` (enum `skills.category` → `devops | systems | network | dev | api | data | erp | collab`)
- Create: `src/content/experience/{odoo-integrateur,naumur,modulis}.md`
- Create: `src/content/projects/{modulis,odoo-migration,infra-reseaux,salespro,fc-analytics}.md` (infra-reseaux = Windows Server 2022 + réseau hospitalier)
- Modify: `featured`/`order` des projets : 1 modulis, 2 odoo-migration, 3 karaavel, 4 infra-reseaux, 5 santecam, 6 voxia ; les autres `featured: false`
- Create: `src/content/activities/2026-xx-ebios.json` ; remplacer `src/content/skills/*.json` par les 8 familles du CV
- Create: `scripts/verify-build.mjs` ; ajouter `"verify": "node scripts/verify-build.mjs"` dans `package.json`

**Interfaces:**

- Produces: `getFlagships(): Promise<CollectionEntry<'projects'>[]>` et `getIndexProjects()` dans `src/utils/projects.ts` (featured triés par `order`, puis le reste par `year` décroissant).

- [ ] Step 1 : écrire `scripts/verify-build.mjs`. Il lit `dist/` et échoue (exit 1) si l'une de ces conditions n'est pas remplie : `dist/index.html` contient `CV_Krys_Handy_Tchuente.pdf` ; ne contient pas `3 certifications` ni `8 projets livrés` ; contient les 6 titres courts phares dans l'ordre ; `dist/projets/<slug>/index.html` existe pour chaque fichier de `src/content/projects` ; `dist/sw.js` existe et liste `/CV_Krys_Handy_Tchuente.pdf`.
- [ ] Step 2 : `npm run build && npm run verify` → FAIL (CV et pages projets absents).
- [ ] Step 3 : faire les modifications de contenu listées ci-dessus, en rédigeant strictement depuis le CV.
- [ ] Step 4 : `npm run typecheck` → 0 erreur (le nouvel enum compile).
- [ ] Step 5 : commit `feat(content): align portfolio content with new CV`.

### Task 2: Système visuel « dossier d'ingénieur »

**Files:**

- Modify: `package.json` (+ `@fontsource/instrument-serif`, `@fontsource-variable/inter-tight`, `@fontsource-variable/jetbrains-mono` ; − geist)
- Rewrite: `src/styles/global.css` (tokens `--paper --ink --signal --rule --muted`, `.dark`, composants `.rule`, `.section-mark`, `.fig`, `.spec-table`, `.btn`, `.btn-ghost`)
- Simplify: `tailwind.config.mjs` (couleurs mappées sur les tokens, `fontFamily.serif/sans/mono`, échelle typographique éditoriale ; retirer les animations inutilisées)
- Modify: `src/layouts/BaseLayout.astro` (thème clair par défaut, anti-FOUC avec `localStorage.theme`, `theme-color` papier/nuit, polices)

- [ ] Step 1 : installer les polices, `npm run build` → PASS.
- [ ] Step 2 : réécrire les tokens et la config ; `npm run build` → PASS (les anciennes classes absentes cassent visuellement, pas le build).
- [ ] Step 3 : commit `feat(design): engineering-dossier design system`.

### Task 3: Coque — en-tête, boot, statut hors-ligne, ⌘K, dialogue recruteur

**Files:**

- Rewrite: `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/ThemeToggle.astro`
- Create: `src/components/shell/BootSequence.astro` (overlay injecté par JS, `sessionStorage.booted`, < 900 ms, Échap/clic pour passer, absent sous reduced-motion)
- Create: `src/components/shell/OfflineStatus.astro` (lit `navigator.onLine` et l'état d'enregistrement du SW ; libellés « Disponible hors-ligne » / « Hors réseau — tout fonctionne »)
- Create: `src/components/shell/CommandPalette.astro` (`<dialog>`, Ctrl/⌘+K et `/`, filtrage, ↑↓ Entrée ; actions : sections, projets, télécharger le CV, copier l'e-mail, thème, version recruteur)
- Create: `src/components/shell/RecruiterPanel.astro` (`<dialog>` : résumé, recherche, 3 preuves, 6 phares avec liens, stack clé, CV, e-mail, téléphone, LinkedIn)
- Modify: `src/layouts/MainLayout.astro` (monte ces composants)

- [ ] Step 1 : implémenter ; vérifier au navigateur : Ctrl+K ouvre la palette, taper « cv » puis Entrée télécharge le PDF ; Échap rend le focus au déclencheur ; le bouton « Version recruteur · 30 s » ouvre le dialogue.
- [ ] Step 2 : désactiver JS (vérification) → la page est lisible, sans overlay.
- [ ] Step 3 : commit `feat(shell): boot, offline status, command palette, recruiter panel`.

### Task 4: Page d'accueil — sections

**Files:**

- Rewrite: `Hero.astro` (§ 01 Ouverture), `Profile.astro`, `Skills.astro` (fiche de spécifications à 8 familles), `Experience.astro` (journal daté), `Lab.astro` (restyle seulement, logique canvas conservée et couleurs lues depuis les tokens), `Activity.astro`, `GitHubStats.astro`, `Testimonials.astro`, `Contact.astro`
- Create: `src/components/dossiers/FlagshipChapter.astro` (props : `entry`, `index: number`), `src/components/dossiers/ArchitectureFigure.astro` (props : `slug` ; SVG au trait par phare, avec repli générique), `src/components/dossiers/WorkIndex.astro` (tableau dépliable avec `<details>`)
- Delete: `Projects.astro`, `ProjectCard.astro` (remplacés)
- Modify: `src/pages/index.astro` (ordre des sections du spec, numérotation § 01–§ 10)

- [ ] Step 1 : implémenter section par section ; `npm run build` → PASS.
- [ ] Step 2 : contrôle au navigateur, bureau et mobile 375 px : aucun défilement horizontal (`document.documentElement.scrollWidth <= innerWidth`).
- [ ] Step 3 : commit `feat(home): dossier-style sections and flagship chapters`.

### Task 5: Pages dossiers `/projets/[slug]/`

**Files:**

- Create: `src/pages/projets/[slug].astro` (`getStaticPaths` sur `projects` ; en-tête dossier, tableau de spécifications, figure, corps Markdown rendu avec prose restylée, précédent/suivant)
- Modify: `src/pages/rss.xml.js` si elle référence d'anciennes URL

- [ ] Step 1 : implémenter ; `npm run build && npm run verify` → les pages projets passent (le SW reste en échec jusqu'à la tâche 6).
- [ ] Step 2 : commit `feat(projects): full dossier page per project`.

### Task 6: Hors-ligne réel

**Files:**

- Create: `src/pages/sw.js.ts` (endpoint `GET` qui renvoie le SW ; précache `/`, `/projets/<slug>/` pour tous les projets, `/CV_Krys_Handy_Tchuente.pdf`, `/favicon.svg`, `/images/profile.webp` ; stratégie network-first pour la navigation avec repli cache, cache-first pour `/_astro/*` et les polices ; nom de cache versionné par un hash de la liste)
- Modify: `public/_headers` (`/sw.js` → `Cache-Control: no-cache`, `Service-Worker-Allowed: /`)
- Modify: `OfflineStatus.astro` (enregistre `/sw.js` en production seulement)
- Modify: `public/manifest.json` (couleurs papier/encre, nom)

- [ ] Step 1 : `npm run build && npm run verify` → PASS complet.
- [ ] Step 2 : `npm run preview`, visiter, puis DevTools Offline et recharger : l'accueil, `/projets/modulis/` et le CV s'ouvrent ; le témoin affiche « Hors réseau — tout fonctionne ».
- [ ] Step 3 : commit `feat(offline): service worker with real offline support`.

### Task 7: Vérification finale

- [ ] `npm run lint && npm run typecheck && npm run build && npm run verify` → tout passe.
- [ ] Passe visuelle clair/sombre, bureau/mobile ; grep anti-« look IA » : `rg "backdrop-blur|from-cyan|via-purple|animate-ping" src` → aucun résultat.
- [ ] Mettre à jour le `README.md` (concept, hors-ligne, ajout de projet) ; commit `docs: update README for the new portfolio`.
