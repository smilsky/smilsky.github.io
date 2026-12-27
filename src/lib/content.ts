import { getCollection } from 'astro:content';
import { archivePaths, canonical, groupId } from './site';

export async function publishedProjects() {
  const entries = await getCollection('projects');
  const slugs = new Set<string>();

  for (const { id, data, body } of entries) {
    if (slugs.has(data.slug))
      throw new Error(`Duplicate project slug: ${data.slug}`);
    slugs.add(data.slug);
    if (data.status === 'published' && !body?.trim()) {
      throw new Error(`Published project has no body: ${id}`);
    }
  }

  return entries
    .filter(({ data }) => data.status === 'published')
    .sort(
      (a, b) =>
        (b.data.publishedOn ?? '').localeCompare(a.data.publishedOn ?? '') ||
        a.data.slug.localeCompare(b.data.slug),
    );
}

export async function archiveArticles() {
  const entries = await getCollection('archive');
  const paths = new Set(entries.map(({ data }) => data.canonicalPath));
  if (
    entries.length !== paths.size ||
    archivePaths.some((path) => !paths.has(path))
  ) {
    throw new Error(
      'The archive must contain one entry for each legacy route.',
    );
  }
  for (const { data } of entries) {
    if (data.atomId !== canonical(data.canonicalPath.slice(0, -1))) {
      throw new Error(`Invalid legacy Atom ID for ${data.canonicalPath}`);
    }
  }
  return entries.sort((a, b) => b.data.date.localeCompare(a.data.date));
}

export function groupsByLabel<Entry>(
  entries: Entry[],
  selectLabels: (entry: Entry) => string[],
  preferredLabel: string,
) {
  const groups = new Map<
    string,
    { id: string; label: string; entries: Entry[] }
  >();
  groups.set(groupId(preferredLabel), {
    id: groupId(preferredLabel),
    label: preferredLabel,
    entries: [],
  });

  for (const entry of entries) {
    for (const label of selectLabels(entry)) {
      const id = groupId(label);
      if (!id) throw new Error(`Cannot generate a section ID for "${label}".`);
      const group = groups.get(id) ?? { id, label, entries: [] };
      if (group.label.toLowerCase() !== label.toLowerCase()) {
        throw new Error(
          `Colliding section labels: "${group.label}" and "${label}".`,
        );
      }
      group.entries.push(entry);
      groups.set(id, group);
    }
  }

  return [...groups.values()];
}
