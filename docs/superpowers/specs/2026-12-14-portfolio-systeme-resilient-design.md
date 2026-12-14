# Portfolio « Système résilient » — design

Date : 2026-12-14 · Statut : en attente de validation

## Intention

Refonte complète de kryshandy.com. **Cible prioritaire : les recruteurs** (stage / première
mission). En moins de 10 secondes, un recruteur doit savoir qui est Krys, ce qu'il a construit
(projets phares) et où récupérer le CV. Le site doit avoir un **vrai concept** et une
**identité visuelle singulière, qui ne ressemble pas à un site généré par IA**. Rien du contenu
actuel n'est supprimé.

## Concept

Le site **est** la preuve de la spécialité de Krys, à savoir l'offline-first et la résilience :

- il **fonctionne réellement hors-ligne** (service worker) : pages, polices, images et CV PDF en cache ;
- un témoin d'état discret, « ● Disponible hors-ligne », passe en « Hors réseau — tout fonctionne » en cas de coupure ;
- une **séquence de démarrage** de moins d'1 s (journal système en mono) s'affiche une seule fois par session ; on peut la passer, et elle est désactivée si `prefers-reduced-motion` est actif ;
- une **palette de commandes** ⌘K / Ctrl+K permet d'aller à une section, d'ouvrir un projet, de télécharger le CV, de copier l'e-mail ou de changer de thème ;
- un bouton toujours visible, **« Version recruteur · 30 s »**, ouvre un panneau (`<dialog>` natif) avec le résumé, ce qui est recherché, les 3 preuves clés, les 4 projets phares, la stack principale, le CV et le contact.

Lisibilité de l'approche A : sous ce concept, les projets sont présentés comme des **dossiers
d'ingénierie éditoriaux**.

## Direction visuelle (anti « look IA »)

**À bannir** : fond bleu nuit + dégradés cyan/violet, glassmorphism, halos flous, badges-pilules
partout, une icône Lucide devant chaque mot, cartes arrondies identiques en grille, emojis, Geist
partout, « ✨ », compteurs animés.

**Direction retenue : fiche technique / dossier d'ingénieur imprimé.**

- **Papier et encre.** Thème clair par défaut : papier chaud `#F2EFE8`, encre `#14130F`. Thème
  sombre « opérations de nuit » : `#0E0E0C` avec texte `#E8E4DA`. Pas de bleu marine.
- **Une seule couleur de signal**, orange sécurité/signalisation `#FF4F1F`. Elle sert pour l'état
  actif, les chiffres clés et le témoin hors-ligne, et nulle part ailleurs.
- **Typographie.** Titres en serif éditoriale à fort contraste (**Instrument Serif**) ; texte en
  grotesque sobre (**Inter Tight** ou **Schibsted Grotesk**) ; métadonnées, légendes et journal en
  mono (**JetBrains Mono**). Polices auto-hébergées via @fontsource (indispensable pour le hors-ligne).
- **Grammaire de document technique.** Grille à 12 colonnes avec des filets fins visibles, sections
  numérotées (`§ 02`), figures légendées (`Fig. 03 — Architecture VoxIA`), tableaux de
  spécifications, notes en marge, coins à repères de coupe sur les visuels.
- **Mouvement retenu et rare.** Révélations ligne par ligne, soulignements qui se tracent, aucun
  effet parallaxe gratuit. Tout respecte `prefers-reduced-motion`.
- **Schémas d'architecture.** Chaque projet phare a un schéma SVG d'architecture dessiné au trait,
  dans le style du site, à la place d'illustrations génériques.

## Structure de la page d'accueil

0. **Boot** (overlay, une fois par session).
1. **En-tête** : monogramme KH, navigation courte, témoin hors-ligne, ⌘K, « Version recruteur · 30 s », thème.
2. **§ 01 Ouverture** : nom en très grand corps serif, positionnement en une phrase, 3 preuves
   (1er Prix Hackathon EEUEZ — SanteCam, finaliste africain GCD4F, OPSWAT CIP), puis
   [Télécharger le CV] [Me contacter], localisation et disponibilité.
3. **§ 02 Dossiers** : les 4 projets phares **VoxIA, Guardians AI, SanteCam, KitchenPulse**, chacun
   en chapitre pleine largeur : n° de dossier, statut, rôle, problème → solution → impact,
   chiffres, stack, schéma, liens, puis « Lire le dossier complet ».
4. **§ 03 Index des autres travaux** : Karaavel, ERP Namur, Cisco & Cyber Lab, Cuniculture
   TechFarm, sous forme de tableau-index (année, type, statut, rôle) qui s'ouvre en ligne.
5. **§ 04 Profil** (contenu actuel de Profile).
6. **§ 05 Compétences** : fiche de spécifications par catégorie (6 catégories existantes).
7. **§ 06 Parcours** : expériences et formation sous forme de journal daté.
8. **§ 07 Lab résilience** : la simulation réseau mesh existante, restylée.
9. **§ 08 Journal d'activité** et **stats GitHub**.
10. **§ 09 Témoignages**.
11. **§ 10 Contact** et pied de page.

**Nouvelles pages** `/projets/<slug>/` : un dossier complet par projet, généré depuis le corps
Markdown existant (déjà rédigé mais pas encore publié), avec navigation précédent/suivant.

## Contraintes

- Rester sur **Astro 4 + Tailwind + collections de contenu existantes** ; ajouter un projet
  continue de se faire par un simple fichier Markdown/JSON.
- Déploiement Cloudflare inchangé (`wrangler.toml`, `public/_headers`) ; le service worker doit
  être servi avec les bons en-têtes (`Cache-Control: no-cache` sur `/sw.js`).
- JS minimal et sans framework : îlots en TypeScript natif pour le boot, ⌘K, le panneau recruteur,
  le hors-ligne et le Lab.
- Accessibilité AA : contraste, focus visibles, navigation clavier complète, dialogues natifs.
- Performance : Lighthouse ≥ 95 sur les quatre axes, aucun script tiers.
- `npm run build`, `npm run lint` et `npm run typecheck` passent.

## Cohérence avec le CV (recruteurs)

**CV de référence : `CV_Krys_Handy_Tchuente.pdf`** (nouvelle version, 1 page). Il remplace l'ancien
PDF dans `public/`, et `cvPath` pointe dessus. Le site s'aligne sur lui :

- **Titre** : « Systèmes & réseaux · Développement full stack · CI/CD · Odoo » ; profil : Bachelor 2
  Informatique (Keyce), orienté systèmes, réseaux et sécurité.
- **Nouvelles expériences** (collection `experience`) : Prestataire et intégrateur Odoo
  (indépendant, depuis oct. 2026, migration Sage→Odoo d'environ 2 000 articles) ; Data Analyst &
  Développeur Full Stack chez NAUMUR (juin–sept. 2026 : Karaavel, MyTechMonster, callapp PADESCE) ;
  Développeur Full Stack & cofondateur de Modulis (modulis.tech : profils OTP/SEO, API de paiement,
  NFC).
- **Nouveaux projets** : Infrastructure Windows Server 2022 (AD, DNS, DHCP, IIS HTTPS, messagerie),
  Réseau hospitalier Packet Tracer (OSPF multi-zones, VLAN, VLSM, ACL), SalesPro, FC Analytics.
  Ils sont rédigés **strictement à partir du CV**, sans chiffres inventés.
- **Distinctions** : Certification Club EBIOS 2026, 1er prix Hackathon EEUEZ, finale africaine GCD4F.
- **Compétences** : réalignées sur les 8 familles du CV (DevOps & CI/CD, Systèmes, Réseaux &
  sécurité, Développement, API & intégration, Analyse de données, Données & ERP, Collaboration &
  design).
- Les affirmations non vérifiables (« 3 certifications », « 8 projets livrés ») sont retirées.

## Approches envisagées

- **A. Dossiers d'ingénierie** : style éditorial, très lisible, mais concept moins distinctif.
- **B. Système résilient** : hors-ligne réel, boot, ⌘K ; mémorable, mais risque de gadget.
- **C. CV vivant** : efficace, mais peu marquant.
- **Choix : B + A.** Le concept B donne l'identité et la preuve, la mise en page A garde la
  lecture rapide, et le panneau « Version recruteur » couvre le cas pressé.

## Non-objectifs

Pas de blog, pas de CMS, pas de version anglaise pour l'instant, pas d'analytics tiers, pas de
WebGL/3D.

## Laissé au constructeur

Le détail des grilles, le choix final entre Inter Tight et Schibsted Grotesk, le contenu des
schémas SVG (à partir des sections « Architecture » des fiches projets) et la liste exacte des
fichiers mis en cache.
