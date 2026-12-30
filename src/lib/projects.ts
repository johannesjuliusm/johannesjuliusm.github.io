import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export async function allProjects(): Promise<Project[]> {
  return (await getCollection('projects')).sort((a, b) =>
    (b.data.year ?? 0) - (a.data.year ?? 0) ||
    (a.data.featuredOrder ?? Infinity) -
      (b.data.featuredOrder ?? Infinity) ||
    a.data.title.localeCompare(b.data.title)
  );
}

export async function featuredProjects(): Promise<Project[]> {
  return (await allProjects())
    .filter(project => project.data.featured)
    .sort((a, b) =>
      (a.data.featuredOrder ?? Infinity) -
        (b.data.featuredOrder ?? Infinity) ||
      a.data.title.localeCompare(b.data.title)
    );
}
