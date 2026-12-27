import type { APIRoute } from 'astro';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { render } from 'astro:content';
import mdxRenderer from '@astrojs/mdx/server.js';
import { archiveArticles } from '../lib/content';
import { setExternalLinks } from '../lib/external-links';
import { canonical, owner } from '../lib/site';
import { escapeXml as xml, xmlResponse } from '../lib/xml';

const feedId = canonical('/feed.xml');

export const GET: APIRoute = async () => {
  const articles = await archiveArticles();
  const container = await AstroContainer.create();
  container.addServerRenderer({ name: 'astro:jsx', renderer: mdxRenderer });
  const entries: string[] = [];
  for (const article of articles) {
    const { data } = article;
    const url = canonical(data.canonicalPath);
    const dateTime = `${data.date}T00:00:00+00:00`;
    const { Content } = await render(article);
    const content = await container.renderToString(Content, {
      request: new Request(url),
      locals: { archiveFeed: true },
    });

    entries.push(`  <entry>
    <title type="html">${xml(data.title)}</title>
    <link rel="alternate" type="text/html" href="${xml(url)}" title="${xml(data.title)}" />
    <published>${dateTime}</published>
    <updated>${dateTime}</updated>
    <id>${xml(data.atomId)}</id>
    <author><name>${xml(owner)}</name></author>
    ${data.tags.map((tag) => `<category term="${xml(tag)}" />`).join('\n    ')}
    <summary type="html">${xml(data.excerpt)}</summary>
    <content type="html" xml:base="${xml(url)}">${xml(setExternalLinks(content, new URL(url), true))}</content>
  </entry>`);
  }

  return xmlResponse(
    `
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
  <link href="${feedId}" rel="self" type="application/atom+xml" />
  <link href="${canonical('/')}" rel="alternate" type="text/html" />
  <updated>2019-09-04T19:13:49+00:00</updated>
  <id>${feedId}</id>
  <title>Anton Smilsky Portfolio</title>
  <subtitle>This is my portfolio, where I am sharing some of the projects in data science and analytics that I have done.</subtitle>
  <author><name>${xml(owner)}</name></author>
${entries.join('\n')}
</feed>`,
    'application/atom+xml',
  );
};
