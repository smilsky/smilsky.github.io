import { parse, parseFragment, serialize } from 'parse5';
import type { DefaultTreeAdapterTypes } from 'parse5';
import { siteUrl } from './site';

const siteHost = new URL(siteUrl).host;

export function setExternalLinks(html: string, pageUrl: URL, fragment = false) {
  const tree = fragment ? parseFragment(html) : parse(html);

  function visit(node: DefaultTreeAdapterTypes.Node) {
    if ('tagName' in node && node.tagName === 'a') {
      const href = node.attrs.find(({ name }) => name === 'href');
      const destination = href && URL.parse(href.value, pageUrl);
      if (destination && ['https:', 'http:'].includes(destination.protocol)
          && destination.host !== siteHost && destination.host !== pageUrl.host) {
        const target = node.attrs.find(({ name }) => name === 'target');
        const rel = node.attrs.find(({ name }) => name === 'rel');
        if (target) target.value = '_blank';
        else node.attrs.push({ name: 'target', value: '_blank' });

        const tokens = new Set((rel?.value ?? '').toLowerCase().split(/\s+/).filter(Boolean));
        tokens.delete('opener');
        tokens.add('noopener');
        tokens.add('noreferrer');
        const value = [...tokens].join(' ');
        if (rel) rel.value = value;
        else node.attrs.push({ name: 'rel', value });
      }
    }

    if ('childNodes' in node) node.childNodes.forEach(visit);
  }

  visit(tree);
  return serialize(tree);
}
