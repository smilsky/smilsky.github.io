---
published: false
---

# Portfolio project specification

## Objectives and audience

- Give hiring managers, recruiters, and collaborators a quick view of Anton Smilsky’s analytics work, technical expertise, and professional experience. Give technical reviewers enough evidence to evaluate the methodology and inspect the source.
- Launch with Maven Toys as the featured professional case study. Make room for future data engineering, Microsoft Fabric, and AI-driven analytics work as substantive projects become available.
- Keep earlier academic and personal work discoverable through an archive. Preserve existing inbound links and historical material through the migration.
- Keep site maintenance within one repository and a reproducible static build. Use the approved Concept A design and the owner-supplied Phase 5 professional copy for Home and About.

## Approved design · Concept A

Use Technical Minimalism as the visual reference. Its prototype is in `docs/design/a/index.html` on `portfolio-redesign` at `6041373`. Preserve the AS mark, graphite background (`#0c0f14`), cool white text (`#f3f6fb`), pale blue accents (`#92bbff`), DM Sans and IBM Plex Mono. The owner selected a decorative global data network to replace the prototype wave. Keep the introduction broad enough to cover data analysis, modeling and reporting. Maven Toys is one example of the work.

- Main navigation follows Home, Projects, About, Archives and the external LinkedIn profile. Keep expertise on the homepage. Projects opens the index. The featured case study links directly to Maven Toys.
- Home shows the global data network, name, project and GitHub actions, featured project and earlier work. The professional introduction covers data analytics, business intelligence and product analytics. Show six expertise areas in three columns at desktop widths and one column on smaller screens.
- About groups the name, professional title, three executive summary paragraphs, and LinkedIn and GitHub links in one column. The owner-supplied portrait is top-aligned beside it on wider screens and stacks below it on phones. Keep the existing portrait size, proportions and border. Omit the portrait and its column when the source JPEG is absent. Follow the hero with reverse-chronological experience, seven expertise categories, and education and certifications. Use dividing rules and aligned role details for experience.
- Use one wide card for a single project and a two-column grid for multiple projects, stacking on small screens. Cards support a cover, title, subtitle, summary, technologies and case study link. The grid demonstration, sample projects and review controls are archived with the prototypes.
- Give all four archive articles the shared site frame, dated title, technologies, cover, readable text column, optional contents, highlighted scrollable code with wrapping control, table headers, captioned figures with full-size links and archive navigation. Preserve the original analyses and canonical paths below. Prototype filenames and temporary section anchors are local to design review.
- Keep all three concepts as historical design references on `portfolio-redesign` at `6041373`. Phase 6 prepares the release branch. The owner authorizes and performs production cutover separately.

## Architecture and technology

Use Astro with static output, `site` set to `https://smilsky.github.io`, root base, and directory-format HTML with trailing-slash page routes. TypeScript covers data and build logic. Astro Content Collections validate file-based content at build time. Use Markdown for prose and legacy articles, with MDX when a case study needs an explicit component such as a figure. Render content and components at build time. Use Tailwind CSS through its Astro-compatible Vite integration, with custom CSS for shared and article styles. GitHub Actions builds and verifies the site, and GitHub Pages serves the generated files. [Astro collections](https://docs.astro.build/en/guides/content-collections/) · [Astro styling](https://docs.astro.build/en/guides/styling/#tailwind) · [Astro on GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)

The recommended stack covers the requirements. Default to zero site-authored browser JavaScript, with semantic HTML and CSS for interactions. A frontend framework, runtime backend, database, or live Power BI embed would require a separately approved need. Use two small build-time Astro endpoints for the legacy XML filenames and Atom compatibility.

Phase 4.1 uses Node.js 24.24.0 and npm 11.21.3, Astro 7.5.3, TypeScript 6.0.3, Tailwind CSS and its Vite plugin 4.3.5, Astro MDX 8.2.1, Astro Check 0.9.12, Vite 8.4.6 and Sharp 0.35.6. Markdown and MDX use Astro’s unified processor for the Kramdown heading compatibility rule. The site emits no client scripts. The Markdown processor, remaining transitive dependencies and native platform packages are locked in `package-lock.json`. [Astro Markdown processors](https://docs.astro.build/en/guides/markdown-content/#markdown-processors)

## Implemented directory structure

```text
AGENTS.md
docs/                           # Unpublished specification, log, maintenance, release and asset notes
.github/workflows/astro-check.yml
.github/workflows/pages-deploy.yml
.nvmrc
astro.config.mjs
package.json
package-lock.json
tsconfig.json
scripts/verify-site.py          # Case-sensitive artifact and compatibility checks
src/
  content.config.ts             # Collection loaders and schemas
  content/projects/             # Maven Toys case study and future professional projects
  content/archive/              # Four migrated historical articles
  assets/                       # Hero artwork, fonts, licenses, portrait and project screenshot originals
  components/                   # Navigation, introductions, cards, figures and article controls
  layouts/                      # Site frame, case study and historical article
  lib/                          # Collection queries, historical heading rule, canonical URLs and XML
  styles/site.css               # Tailwind and shared Concept A styles
  pages/                        # Static page routes and the two XML endpoints
public/
  images/                       # Symlink to the legacy images directory
  assets/                       # Legacy assets and compiled stylesheet compatibility
  font-licenses/                # SIL Open Font License texts
  project-images/               # Explicit links to three approved screenshot originals
  banner.js                     # Legacy public URL
dist/                           # Generated deployment artifact
```

Astro loads content from two explicit collection directories. Vite follows the public symlinks and writes regular files to `dist/`. The legacy sources remain recoverable in the repository. The Jekyll configuration excludes Astro inputs, generated output, scripts and internal docs. `AGENTS.md` and the guides retain unpublished front matter. Publish only the verified `dist/` artifact at cutover. Production font licenses and screenshot provenance are recorded in the [asset notes](ASSET_SOURCES.md). [Jekyll page reader](https://github.com/jekyll/jekyll/blob/v3.10.0/lib/jekyll/readers/page_reader.rb) · [Jekyll publisher](https://github.com/jekyll/jekyll/blob/v3.10.0/lib/jekyll/publisher.rb)

## Information architecture and routing

| Route | Responsibility |
| --- | --- |
| `/` | Professional introduction, featured project selection, and links to projects and About. |
| `/projects/` | Published professional projects. Preserve a visible, useful `id="data-analytics"` section for existing fragment links and link onward to the archive. |
| `/projects/maven-toys-retail-intelligence/` | Featured Maven Toys case study with source links, methodology, evidence, and limitations. |
| `/about/` | Owner-supplied professional profile, portrait, experience, technical expertise, education and certifications. |
| `/archives/` | Index of historical academic and personal projects with links to their canonical URLs. |
| `/crimes-LA/` | Historical Los Angeles crime analysis. |
| `/crimes/` | Historical Vancouver crime analysis. |
| `/Dallas-vs-Austin/` | Historical Dallas and Austin comparison. |
| `/sql-exercises/` | Historical SQL exercises. |
| `/tags/` | Static legacy tag index built from archive tags. Give the `data analytics` group a `data-analytics` fragment and link to the canonical articles. |
| `/feed.xml` | Existing Atom subscription URL. Keep feed and entry IDs, archive publication dates, and canonical entry links stable. |
| `/sitemap.xml` | Single XML sitemap of canonical indexable HTML pages, including the original archive addresses. |

Use explicit case-preserving archive route metadata to generate the four archive pages directly. Project slugs use lowercase kebab case and remain stable once published. Verify uniqueness across generated and reserved routes on a case-sensitive filesystem. Use the root-level archive routes in cards, canonicals, the feed, and the sitemap. [Live projects index](https://smilsky.github.io/projects/) · [Live Atom feed](https://smilsky.github.io/feed.xml) · [Live sitemap](https://smilsky.github.io/sitemap.xml)

## Content collections

| `projects` field | Validation and use |
| --- | --- |
| `slug` | Required unique lowercase kebab-case string. Determines `/projects/<slug>/`. |
| `title`, `summary` | Required nonempty strings. Use the summary for cards and as the default meta description. |
| `subtitle` | Optional short project descriptor for the project card. |
| `topics`, `technologies` | Required nonempty arrays of unique nonempty strings. Reuse existing values where appropriate. Future topics can include data engineering, Microsoft Fabric, and AI-driven analytics without a schema change. |
| `status` | Required `draft` or `published`. Only published entries generate routes, cards, and sitemap entries. |
| `featured` | Boolean, default `false`. Selects published entries for the homepage. |
| `publishedOn` | Optional ISO calendar date for website publication. Sort by date descending with a stable slug tie-break and put undated entries last. |
| `cover` | Optional local image path with required alt text when present and an optional caption. Add an explicit public link when a project image is approved for publication. |
| `links` | Optional list of descriptive labels paired with valid HTTPS URLs, including repository or methodology links when available. |
| Body | Required substantive Markdown or MDX for publishing. Use headings for the context, approach, evidence, limitations, and source material as applicable. |

The `archive` collection keeps the original title, date, and tags, plus a short description and an explicit `canonicalPath` drawn from the four preserved routes. Retain a legacy Atom entry ID for each article. Keep article bodies and original heading fragments, adding explicit IDs where Astro’s Markdown output differs from Jekyll’s. Check collection validity and route collisions at build time. Draft work stays out of all public listings, routes, XML, and public asset copies. [Astro collections](https://docs.astro.build/en/guides/content-collections/)

## Reusable components and templates

- A base layout owns document metadata, site navigation, a skip link, main content, and the footer. Centralize canonical URL generation and feed discovery.
- Apply external link attributes to rendered HTML in Astro middleware and reuse the same rule for Atom article HTML. External HTTP and HTTPS anchors use `target="_blank"` and `rel="noopener noreferrer"`. Same-site navigation stays in the current tab. Preserve download URLs and attributes.
- Use a shared project card for the homepage and projects index. Use a list or card component for the archive that links to original article URLs.
- A case study layout provides an overview and source links around the collection body. An archive article layout provides the historical title and date, article navigation where needed, and shared prose, code, table, and figure styles.
- A figure component supports responsive sources, dimensions, alt text, captions, and a link to a legible original when useful. Include the key chart findings in article text or image alternatives, with table equivalents where appropriate. The SQL article includes three readable tables transcribed during prototype review.
- Keep the homepage introduction and expertise in `src/pages/index.astro`. Keep the professional profile and its search description in `src/pages/about/index.astro`. Shared presentation lives in the site layout, components and stylesheet. See the [maintenance guide](MAINTENANCE.md) for copy, portrait, project and build edits.
- Align desktop eyebrow and title starts with Home. Place the map in the same position and at the same size across desktop introductions at a given viewport width. Size each hero to fit its content and artwork, and retain the established flow and artwork placement on smaller screens.

## Archive migration

1. Use `550e284` and the live site to inventory published routes, article content, heading IDs, external links, and public asset paths. Capture the old Atom IDs, publication dates, and links. Compare migrated output against that inventory.
2. Migrate copies of the four `_posts/` articles into `src/content/archive/` as MDX, preserving their dates, content, diagrams, code fences, references, and external link destinations. Review HTML or Markdown conversions for differences in headings, tables, code, whitespace, and charts. Record pre-existing outbound link failures and keep the original targets unless a correction is approved.
3. The LA figure links to `/images/crimes_la/5..jpg`. A relative symlink gives `/images/crimes_la/5.jpg` the same bytes in production.
4. Convert Vancouver’s `{{ site.url }}{{ site.baseurl }}` expressions to literal root-relative image URLs. Inventory all other Liquid constructs and replace the old project tag loop with build-time collection queries. Preserve path capitalization, extensions, and encoded spaces such as `/images/dallas-austin/austin%20mc.JPG`.
5. Keep original archive image files at their existing URLs. Astro generates resized WebP derivatives with lossless encoding. The in-page images include dimensions, appropriate size candidates and lazy loading below the fold. Figure and cover links open the full-size originals. The compiled Jekyll stylesheet is retained at `/assets/css/main.css` for direct links.
6. Deliver the static `/tags/` destination and preserve `/projects/#data-analytics`. Check other existing fragments and same-site links referenced by migrated articles.

## Maven Toys integration

- Use the source README and the project’s data model, DAX, validation, inventory methodology, and business insights documentation. Describe the documented MySQL and SQL preparation and validation, dimensional model, and Power BI and DAX reporting. Treat findings as analyses of a fictional retailer. Preserve metric periods and assumptions when citing figures. Describe a single inventory snapshot with an assumed date, estimated exposure, and modeled replenishment scenarios using the source methodology. [Source README](https://github.com/smilsky/maven-toys-retail-intelligence#readme) · [Technical documentation](https://github.com/smilsky/maven-toys-retail-intelligence#technical-documentation) · [Inventory methodology](https://github.com/smilsky/maven-toys-retail-intelligence/blob/main/docs/inventory_methodology.md)
- Use the repository’s `executive_overview.png`, `commercial_performance.png`, and `inventory_intelligence.png` for the three report pages. Use `semantic_model.PNG`, `inventory_methodology.PNG`, and `product_tooltip.PNG` only where they clarify the narrative. Record the upstream revision and exact filenames when importing. Store the selected originals locally and derive display sizes from those files. Supply captions, alt text, and a readable full-size option or adjacent summary for essential details. [Source screenshots](https://github.com/smilsky/maven-toys-retail-intelligence/tree/main/screenshots)
- Link to the repository and technical evidence for readers who want the SQL, Power BI artifacts, validation, or replication instructions. Verify all numbers and implementation claims against those sources and the selected screenshots. Use professional achievements only when supported by the owner’s approved material.

## SEO, accessibility, and performance

- Emit descriptive page titles and summaries, absolute self-canonicals, and relevant Open Graph metadata. Keep navigation and XML URLs aligned with the canonical spelling and trailing slashes. Emit Atom XML at `/feed.xml` with `application/atom+xml` discovery metadata in the HTML. Include the four full historical article bodies, original feed identity and per-entry metadata. Preserve the observed historical entry IDs, which omit the trailing slash, and keep the trailing slash in entry links. Generate a valid URL set directly at `/sitemap.xml`.
- Target WCAG 2.2 AA. Use semantic landmarks and headings, keyboard-operable controls, visible focus, sufficient contrast, and responsive reflow. Verify chart descriptions, accessible tables, and usable code blocks. Check navigation with keyboard and a screen reader and supplement manual checks with automated checks. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Serve appropriately sized responsive images with intrinsic dimensions. Load below-the-fold imagery lazily and prioritize above-the-fold media only when it improves measured performance. The supplied 1200 × 1500 portrait is served as its original 144 KiB JPEG with dimensions reserved.
- Render the conceptual global data network as one static decorative background in the shared hero and introductions. Follow the owner's mockup for the six nodes, eight arcs, and blue edge illumination. Serve the pre-rendered lighting in two AVIF densities with the editable SVG as a fallback. Keep Russia geographically present with all connection endpoints outside its territory. Keep the retired editable wave SVG as a reference. [Artwork source](ASSET_SOURCES.md#portfolio-images-and-artwork)
- The four historical covers use owner-optimized source images, display responsive derivatives and link to the originals at their existing URLs. Retain the large compatibility copies at `assets/images/crimes.jpg` and `images/about.jpg`. The [development log](DEVELOPMENT_LOG.md) records the pre-optimization measurements and release checks.

## Build, testing, and deployment

1. Use the exact Node version in `.nvmrc` and the bundled npm version recorded in `package.json`. Run `npm ci`, `npm run check`, `npm run build`, and `npm run verify`. Use `npm run preview` to serve the built artifact. The verifier checks case-sensitive routes and assets, links and fragments, article content, XML, and production exclusions. The release tree retains historical Jekyll and theme inputs while rollback is being established.
2. [`astro-check.yml`](../.github/workflows/astro-check.yml) validates pull requests and pushes to `portfolio-redesign`, `portfolio-release`, and `master` on Ubuntu with repository contents read access. Require a green validation run for the release and the commit selected for production.
3. [`pages-deploy.yml`](../.github/workflows/pages-deploy.yml) accepts manual dispatches for `master` with the full approved SHA. It verifies the selected commit, builds from the lockfile, uploads only verified `dist/`, and serializes production deployment through the `github-pages` environment. It becomes dispatchable once the file is on the default branch. The owner follows the [release procedure](RELEASE.md) to identify and preserve the last successful Jekyll revision, switch the source before promoting Astro to `master`, deploy, and smoke-test or recover production.
4. The release tree excludes `docs/design/`. The development branch retains the concepts and captures. Any later Jekyll tooling cleanup belongs in a separate reviewed change after rollback is proven. Preserve the sources that the Astro build and verifier use, including `_posts/`, `images/` and `assets/`.

## Acceptance criteria

- A clean install, type check, and Linux production build pass with the selected Node version. GitHub Pages serves the root site from the approved static artifact.
- All five primary public pages and four historical articles resolve directly. Historical pages use the exact case and slash shown in the routing table. `/tags/` works, and `/projects/#data-analytics` lands on the named section.
- The four articles retain text, code, charts, references, external links, public assets, and inbound fragments. Both LA chart paths resolve. Case-sensitive Vancouver and Dallas asset paths render, and no Liquid expressions leak into HTML.
- `/feed.xml` remains valid Atom with stable historical IDs and canonical links. `/sitemap.xml` is valid and includes each indexable canonical HTML page once. Drafts, empty projects, and internal documentation are absent from listings and from the deployed artifact, including raw files.
- The case study uses sourced text and actual screenshots. It explains the fictional dataset and relevant analytical limitations. Visuals are legible, with meaningful alternatives for charts and dashboards.
- Key pages pass responsive and WCAG 2.2 AA checks, with any findings resolved or explicitly reviewed before launch. The production rollback procedure is verified before changing the Pages source.

## Open decisions requiring owner approval

- Cutover window, remaining manual accessibility and browser checks, and the verified production and rollback SHAs.
- Whether to expand the feed to current professional projects. The initial plan preserves the existing archive entries and their identity.
- Whether to change the manual deployment trigger after the initial release. The owner deploys from `master`.
