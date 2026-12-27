// Kramdown stripped the dots in these two IDs from the original SQL article.
const ids = new Map([
  [
    'bigquery-public-data.hacker_news.comments',
    'bigquery-public-datahacker_newscomments',
  ],
  [
    'bigquery-public-data.noaa_gsod.stations and bigquery-public-data.noaa_gsod.gsod2015',
    'bigquery-public-datanoaa_gsodstations-and-bigquery-public-datanoaa_gsodgsod2015',
  ],
]);

export default function legacyHeadings() {
  return (tree, file) => {
    if (!file.path?.endsWith('/archive/sql-exercises.mdx')) return;
    for (const node of tree.children) {
      if (node.type !== 'heading') continue;
      const id = ids.get(node.children[0]?.value);
      if (id)
        node.data = {
          ...node.data,
          hProperties: { ...node.data?.hProperties, id },
        };
    }
  };
}
