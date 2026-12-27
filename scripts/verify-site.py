"""Verify the production artifact against the local legacy sources and optional live captures."""

import argparse
from collections import Counter
import html
from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.parse import unquote, urljoin, urlsplit
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
ORIGIN = 'https://smilsky.github.io'
ARCHIVE = {
    '/crimes-LA/': '2018-10-06',
    '/crimes/': '2018-11-24',
    '/Dallas-vs-Austin/': '2019-03-08',
    '/sql-exercises/': '2019-06-12',
}
CASE_STUDY = '/projects/maven-toys-retail-intelligence/'
REQUIRED = {'/', '/projects/', '/about/', '/archives/', '/tags/', CASE_STUDY, *ARCHIVE}
ATOM = '{http://www.w3.org/2005/Atom}'
SITEMAP = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
REFERENCE_ATTRIBUTES = {'src', 'href', 'poster'}
PROSE = re.compile(r'<div class="prose">(.+?)</div>\s*</div>\s*<nav class="archive-call', re.S)


class Markup(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.tags = []
        self.ids = Counter()
        self.references = []
        self.feed(source)

    def handle_starttag(self, name, attributes):
        attributes = dict(attributes)
        self.tags.append((name, attributes))
        if 'id' in attributes:
            self.ids[attributes['id']] += 1
        self.references.extend(value for key, value in attributes.items() if key in REFERENCE_ATTRIBUTES and value)
        if attributes.get('srcset'):
            self.references.extend(part.strip().split()[0] for part in attributes['srcset'].split(','))
        if name == 'meta' and attributes.get('property') == 'og:image':
            self.references.append(attributes['content'])

    def attributes(self, name):
        return [attributes for tag, attributes in self.tags if tag == name]


def normalize_text(source):
    text = html.unescape(re.sub(r'<[^>]+>', ' ', source))
    punctuation = str.maketrans('‘’“”', "''\"\"")
    return ' '.join(text.translate(punctuation).split())


def article_text(source):
    source = re.sub(r'<!--.*?-->|<pre\b.*?</pre>|<figure\b.*?</figure>|<details\b.*?</details>',
                    ' ', source, flags=re.S)
    return normalize_text(source)


def code_blocks(source):
    return [html.unescape(re.sub(r'<[^>]+>', '', code)).rstrip('\n')
            for code in re.findall(r'<pre\b[^>]*>\s*<code[^>]*>(.*?)</code>', source, re.S)]


def local_name(path):
    if path.endswith('/'):
        return path.lstrip('/') + 'index.html'
    return path.lstrip('/')


def check_reference(reference, origin, files, pages):
    url = urlsplit(urljoin(origin, reference))
    if (url.scheme, url.netloc) != ('https', 'smilsky.github.io'):
        return
    path = unquote(url.path)
    name = local_name(path)
    assert name in files, f'{origin} links to missing or incorrectly cased {reference}'
    if url.fragment and name.endswith('.html'):
        assert unquote(url.fragment) in pages[path].ids, f'Missing fragment {reference} on {origin}'


def verify_link_targets(markup, origin):
    for anchor in markup.attributes('a'):
        if 'href' not in anchor:
            continue
        url = urlsplit(urljoin(origin, anchor['href']))
        if url.scheme in ('http', 'https') and url.netloc != urlsplit(ORIGIN).netloc:
            assert anchor.get('target') == '_blank', f"External link does not open a new tab: {anchor['href']}"
            assert {'noopener', 'noreferrer'} <= set(anchor.get('rel', '').lower().split()), anchor['href']
        else:
            assert anchor.get('target', '_self') == '_self', f"Unexpected target: {anchor['href']}"


def verify_archive(route, date, source, files, baseline):
    name = route.strip('/')
    legacy = (ROOT / '_posts' / f'{date}-{name}.md').read_text()
    _, _, body = legacy.split('---', 2)
    expected_code = [code.rstrip('\n') for code in re.findall(r'^```\w+\n(.*?)^```', body, re.M | re.S)]

    content = PROSE.search(source)[1]
    assert code_blocks(content) == expected_code, f'Code changed on {route}'
    expected_images = re.findall(r'<img src="([^"]+)"', body)
    expected_images = [src.replace('{{ site.url }}{{ site.baseurl }}', '', 1) for src in expected_images]
    if route == '/crimes-LA/':
        expected_images = [src.replace('/images/crimes_la/5.jpg', '/images/crimes_la/5..jpg') for src in expected_images]
    images = [href for href in re.findall(r'<figcaption>.*?href="([^"]+)"', content, re.S)]
    assert images == expected_images, f'Article figure sequence changed on {route}'
    for image in images:
        assert local_name(image) in files, f'Missing original {image} on {route}'

    cover = re.search(r'  image: "([^"]+)"', legacy)[1]
    assert f'href="{cover}"' in source, f'Cover changed on {route}'
    source_links = re.findall(r'\]\((https?://[^\s)]+)\)', re.sub(r'<!--.*?-->', '', body, flags=re.S))
    html_links = [a['href'] for a in Markup(content).attributes('a') if a.get('href', '').startswith(('http:', 'https:'))]
    assert html_links == source_links, f'External article links changed on {route}'
    assert f'datetime="{date}"' in source, f'Publication date changed on {route}'

    old_headings = re.findall(r'^### (.+)', re.sub(r'^```\w+\n.*?^```', '', body, flags=re.M | re.S), re.M)
    expected_ids = [re.sub(r'[^\w -]', '', heading.lower()).replace(' ', '-') for heading in old_headings]
    for fragment in expected_ids:
        assert fragment in Markup(content).ids, f'Missing historical #{fragment} on {route}'

    if baseline:
        published = (baseline / name).read_text()
        published = published.split('<section class="page__content" itemprop="text">', 1)[1].split('</section>', 1)[0]
        published = published.split('<footer class="page__meta">', 1)[0]
        assert article_text(content) == article_text(published), f'Visible prose changed on {route}'
        for heading in re.findall(r'<h[1-6] id="([^"]+)"', published):
            assert heading in Markup(content).ids, f'Missing live heading #{heading} on {route}'

    return len(expected_code), len(images)


def verify_xml(pages, files, baseline):
    feed = ET.parse(DIST / 'feed.xml').getroot()
    assert feed.tag == ATOM + 'feed'
    assert feed.findtext(ATOM + 'id') == ORIGIN + '/feed.xml'
    assert feed.find(f'{ATOM}link[@rel="self"]').get('href') == ORIGIN + '/feed.xml'
    entries = feed.findall(ATOM + 'entry')
    assert [entry.findtext(ATOM + 'published')[:10] for entry in entries] == sorted(ARCHIVE.values(), reverse=True)
    for entry in entries:
        url = entry.find(f'{ATOM}link[@rel="alternate"]').get('href')
        route = urlsplit(url).path
        assert url == ORIGIN + route and route in ARCHIVE
        assert entry.findtext(ATOM + 'id') == url.rstrip('/')
        assert entry.findtext(ATOM + 'published') == ARCHIVE[route] + 'T00:00:00+00:00'
        content = entry.find(ATOM + 'content')
        assert content.get('type') == 'html' and content.text
        archive_body = PROSE.search((DIST / local_name(route)).read_text())[1]
        assert code_blocks(content.text) == code_blocks(archive_body)
        assert article_text(content.text) == article_text(archive_body)
        feed_markup = Markup(content.text)
        verify_link_targets(feed_markup, url)
        for link in feed_markup.references:
            check_reference(link, url, files, pages)

    if baseline:
        live = ET.parse(baseline / 'feed.xml').getroot()
        for key in ('id', 'title', 'subtitle', 'updated'):
            assert live.findtext(ATOM + key) == feed.findtext(ATOM + key)
        for old, new in zip(live.findall(ATOM + 'entry'), entries, strict=True):
            for key in ('id', 'title', 'published', 'updated', 'summary'):
                assert old.findtext(ATOM + key) == new.findtext(ATOM + key), key

    sitemap = ET.parse(DIST / 'sitemap.xml').getroot()
    assert sitemap.tag == SITEMAP + 'urlset'
    locs = [url.findtext(SITEMAP + 'loc') for url in sitemap.findall(SITEMAP + 'url')]
    assert Counter(locs) == Counter(ORIGIN + path for path in pages), 'Sitemap differs from canonical HTML pages'
    if baseline:
        old_sitemap = ET.parse(baseline / 'sitemap.xml').getroot()
        assert {loc.text for loc in old_sitemap.iter(SITEMAP + 'loc')} <= set(locs)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--baseline', type=Path, help='Directory containing captured live articles, feed.xml and sitemap.xml')
    options = parser.parse_args()
    entries = list(DIST.rglob('*'))
    assert not any(entry.is_symlink() for entry in entries), 'Deployment artifact contains symlinks'
    file_paths = [entry for entry in entries if entry.is_file()]
    assert not any(file.stat().st_nlink > 1 for file in file_paths), 'Deployment artifact contains hard links'
    files = {file.relative_to(DIST).as_posix() for file in file_paths}
    assert len({name.casefold() for name in files}) == len(files), 'Artifact contains case-colliding paths'
    assert not any(name.startswith(('docs/', 'src/', 'scripts/', '_posts/', 'public/', '.prerender/')) for name in files)
    assert not any(name.endswith(('.md', '.mdx')) for name in files), 'Raw Markdown leaked into the artifact'

    pages = {}
    code_count = figure_count = 0
    for name in sorted(files):
        if not name.endswith('index.html'):
            continue
        path = '/' + name.removesuffix('index.html')
        assert path in REQUIRED or re.fullmatch(r'/projects/[a-z0-9-]+/', path), f'Unexpected HTML route {path}'
        source = (DIST / name).read_text()
        assert '{{ site.' not in source and 'Compare designs' not in source and 'Preview larger grids' not in source
        markup = Markup(source)
        verify_link_targets(markup, ORIGIN + path)
        assert all(count == 1 for count in markup.ids.values()), f'Duplicate IDs on {path}'
        assert len(markup.attributes('h1')) == 1 and len(markup.attributes('main')) == 1
        links = markup.attributes('link')
        assert [link.get('href') for link in links if link.get('rel') == 'canonical'] == [ORIGIN + path]
        assert any(link.get('type') == 'application/atom+xml' and link.get('href') == '/feed.xml' for link in links)
        assert not markup.attributes('script'), f'Client scripts emitted on {path}'
        for image in markup.attributes('img'):
            assert all(image.get(key) for key in ('alt', 'width', 'height')), f'Image metadata missing on {path}'
            if image.get('srcset'):
                assert image.get('sizes')
                assert len({part.strip().split()[0] for part in image['srcset'].split(',')}) > 1
        if path in ARCHIVE:
            codes, figures = verify_archive(path, ARCHIVE[path], source, files, options.baseline)
            code_count += codes
            figure_count += figures
        pages[path] = markup

    assert REQUIRED <= pages.keys()
    assert 'data-analytics' in pages['/projects/'].ids and 'data-analytics' in pages['/tags/'].ids
    assert {route for route in ARCHIVE if route in pages['/archives/'].references} == ARCHIVE.keys()
    reference_count = 0
    for path, page in pages.items():
        for reference in page.references:
            check_reference(reference, ORIGIN + path, files, pages)
            reference_count += 1

    for dirname in ('images', 'assets'):
        for original in (ROOT / dirname).rglob('*'):
            if not original.is_file() or original.name.startswith('.'):
                continue
            name = original.relative_to(ROOT).as_posix()
            assert name in files and original.read_bytes() == (DIST / name).read_bytes(), f'Missing or changed public asset {name}'
    for original in (ROOT / 'public/project-images').glob('*.png'):
        assert original.read_bytes() == (DIST / 'project-images' / original.name).read_bytes()
    assert {'assets/css/main.css', 'banner.js', 'images/crimes_la/5.jpg', 'images/crimes_la/5..jpg'} <= files
    assert (DIST / 'images/crimes_la/5.jpg').read_bytes() == (DIST / 'images/crimes_la/5..jpg').read_bytes()

    verify_xml(pages, files, options.baseline)
    print(f'Verified {len(pages)} pages, {reference_count} HTML references, {code_count} code blocks, '
          f'{figure_count} historical figures, original assets, Atom and sitemap.')
    if options.baseline:
        print('Live archive prose and heading IDs, Atom metadata, and prior sitemap routes match.')


if __name__ == '__main__':
    main()
