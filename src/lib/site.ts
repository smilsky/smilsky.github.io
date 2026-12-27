export const siteUrl = 'https://smilsky.github.io';
export const owner = 'Anton Smilsky';
export const profiles = {
  github: 'https://github.com/smilsky',
  linkedin: 'https://www.linkedin.com/in/smilsky/',
};

export const archivePaths = [
  '/crimes-LA/',
  '/crimes/',
  '/Dallas-vs-Austin/',
  '/sql-exercises/',
] as const;

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/projects/', label: 'Projects' },
  { href: '/about/', label: 'About' },
  { href: '/archives/', label: 'Archives' },
] as const;

export function canonical(path: string) {
  return new URL(path, siteUrl).href;
}

export const projectPath = (slug: string) => `/projects/${slug}/`;

export function groupId(tag: string) {
  return tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function displayDate(
  isoDate: string,
  dateStyle: 'medium' | 'long' = 'medium',
) {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle,
    timeZone: 'UTC',
  }).format(new Date(isoDate));
}
