import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** Libellé court d'un projet (repli sur le titre complet). */
export const projectName = (p: Project) => p.data.shortTitle ?? p.data.title;

/** URL canonique de la page dossier d'un projet. */
export const projectHref = (p: Project) => `/projets/${p.slug}/`;

const byOrder = (a: Project, b: Project) => a.data.order - b.data.order;

/** Projets triés : phares d'abord (par `order`), puis les autres (année décroissante, puis `order`). */
export async function getAllProjects(): Promise<Project[]> {
  const all = await getCollection('projects');
  const flagships = all.filter(p => p.data.featured).sort(byOrder);
  const rest = all
    .filter(p => !p.data.featured)
    .sort((a, b) => b.data.year - a.data.year || byOrder(a, b));
  return [...flagships, ...rest];
}

export async function getFlagships(): Promise<Project[]> {
  return (await getAllProjects()).filter(p => p.data.featured);
}

export async function getIndexProjects(): Promise<Project[]> {
  return (await getAllProjects()).filter(p => !p.data.featured);
}

export const STATUS_LABELS: Record<Project['data']['status'], string> = {
  production: 'En production',
  beta: 'Bêta',
  development: 'En développement',
  archived: 'Archivé',
  concept: 'Concept',
};

export const ROLE_LABELS: Record<Project['data']['role'], string> = {
  lead: 'Lead technique',
  senior: 'Développeur senior',
  founder: 'Cofondateur',
  consultant: 'Intégrateur indépendant',
  cto: 'CTO',
  contributor: 'Contributeur',
};
