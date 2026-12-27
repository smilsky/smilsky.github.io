import type { APIRoute } from 'astro';
import { archiveArticles, publishedProjects } from '../lib/content';
import { canonical, navigation, projectPath } from '../lib/site';
import { escapeXml as xml, xmlResponse } from '../lib/xml';

export const GET: APIRoute = async () => {
  const [articles, projects] = await Promise.all([
    archiveArticles(),
    publishedProjects(),
  ]);
  const entries: { path: string; date?: string }[] = [
    ...navigation.map(({ href }) => ({ path: href })),
    { path: '/tags/' },
    ...projects.map(({ data }) => ({
      path: projectPath(data.slug),
      date: data.publishedOn,
    })),
    ...articles.map(({ data }) => ({
      path: data.canonicalPath,
      date: data.date,
    })),
  ];

  const seen = new Set<string>();
  const urls = entries.map(({ path, date }) => {
    const key = path.toLowerCase();
    if (seen.has(key))
      throw new Error(`Case-insensitive route collision for ${path}`);
    seen.add(key);
    return `  <url><loc>${xml(canonical(path))}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`;
  });

  return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`);
};
