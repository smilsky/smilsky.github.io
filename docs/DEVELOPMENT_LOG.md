---
published: false
---

# Portfolio development log

## Phase 1 — Repository assessment

Status is complete. These findings are recorded from the supplied assessment and the Phase 2 checks against the baseline and live references.

- The site uses Jekyll and vendored Minimal Mistakes layouts, Sass, includes, and theme JavaScript. The four historical articles live in `_posts/`, and `_pages/` holds About and Projects. Projects groups posts by tag through Liquid.
- The legacy stack includes a Minimal Mistakes `4.16.6` package manifest, a `Gemfile` that delegates to a gemspec absent from the checkout, and a Travis Ruby 2.4 configuration that targets `docs/`. Jekyll config lists plugins for the existing Atom feed and sitemap. The baseline contains no repository GitHub Actions workflow.
- The LA article requests `/images/crimes_la/5.jpg`, but the tracked chart is `/images/crimes_la/5..jpg`. The Vancouver article has nine Liquid image expressions. Existing asset paths also use mixed case and spaces.
- The live `/projects/` page has one `data-analytics` target. The legacy configuration references `/tags/`, and the live tag route returned a GitHub Pages 404. The live sitemap lists the four historical article routes with their canonical case and trailing slashes. The live feed is Atom, with the historical entry IDs omitting the slash. [Live projects index](https://smilsky.github.io/projects/) · [Live tags URL](https://smilsky.github.io/tags/) · [Live sitemap](https://smilsky.github.io/sitemap.xml) · [Live feed](https://smilsky.github.io/feed.xml)
- The `images/` tree occupies approximately 42 MiB locally. Large images include the LA cover at about 20 MiB and the Dallas–Austin cover at about 8.6 MiB. Nine pairs under `assets/images/` and `images/crimes_vancouver/` have identical bytes. Some similarly named files differ, including `crimes.jpg`.
- The baseline for redesign work is `550e284`. Local `master` and the local `origin/master` reference resolve to the same commit at the time of the check. The production Pages source and last deployed revision still need owner or maintainer verification.

## Phase 2 — Architecture and project documentation

Status is complete. Work began on `portfolio-redesign` at `550e284` with a clean index and working tree.

### Decisions

- Plan a static Astro site using TypeScript, Tailwind CSS and custom CSS, Astro Content Collections, Markdown or MDX, GitHub Pages, and GitHub Actions. Keep the public site usable with zero site-authored browser JavaScript by default. The plan stays within the preferred stack.
- Give current projects their own collection and index. Feature Maven Toys on the homepage and provide an archive index while keeping the four historical articles at their original URLs. Preserve full URL casing, the projects fragment, and the XML filenames. Plan a static tag index and address both LA chart spellings.
- Build the case study from the project README, technical documentation, and the repository’s original dashboard and model screenshots. The inventory documentation confirms a single snapshot, an assumed date, and estimated exposure. [Maven Toys repository](https://github.com/smilsky/maven-toys-retail-intelligence) · [Inventory methodology](https://github.com/smilsky/maven-toys-retail-intelligence/blob/main/docs/inventory_methodology.md) · [Source screenshots](https://github.com/smilsky/maven-toys-retail-intelligence/tree/main/screenshots)
- Keep internal docs outside published content inputs and the Pages artifact. Mark each guide unpublished for the normal legacy Jekyll build. Leave design decisions for Phase 3 and require release authorization before any Pages changes.

### Completed and verified

- Created `AGENTS.md`, `docs/PROJECT_SPEC.md`, and `docs/DEVELOPMENT_LOG.md`.
- Checked branch, commit, tracked status, and untracked status before editing. Compared legacy source files with the live project fragment, tag route, feed, and sitemap. Verified source screenshot filenames and the executive screenshot listing in the Maven Toys repository.
- Checked Git after editing to confirm that the three new documentation files were the only working-tree additions and that tracked and staged files stayed clean. The phase included documentation checks only. Scaffolding, dependency installation, production build testing, and deployment belong to later phases.

### Known issues and risks

| Issue | Planned follow-through |
| --- | --- |
| LA chart typo and Vancouver Liquid references | Use the correct LA asset and a compatibility copy. Replace Liquid image expressions and verify rendered paths on Linux. |
| Case-sensitive asset names and historical fragments | Inventory and check exact paths, encoded spaces, and heading IDs against the baseline. |
| Missing tag destination | Generate `/tags/` with the legacy group and keep the original projects fragment. |
| Oversized and repeated assets | Serve responsive derivatives and preserve working public URLs and legible originals. |
| Legacy tooling and unknown Pages source | Confirm the live publishing source and last successful revision. Preserve a verified rollback release before retiring the legacy build from the production path. |
| XML or documentation exposure during cutover | Compare feed IDs and sitemap paths with the live versions. Check both raw and rendered documentation exclusions before publishing a branch or artifact containing these files. |

### Pending decisions

- Approve the Phase 3 visual direction and the final public About and featured-project content.
- Decide whether current professional projects should join the Atom feed after compatibility is established.
- Confirm the production branch, release owner, deployment trigger, cutover timing, live Pages settings, and rollback reference.

## Phase 3 — Visual design exploration

The local exploration is complete and ready for owner review. No concept, copy, portrait or selection of findings has been approved for publication.

The design paths in Phases 3 and 3.1 refer to the archive on `portfolio-redesign` at `6041373`. To locate the original comparison, run `git ls-tree -r --name-only 6041373 -- docs/design` and open `docs/design/index.html` from that revision.

### Options and decisions

- The comparison page switches between desktop and mobile previews or opens each working homepage, Maven Toys case study and archive. Each page links back to the comparison. The four archive entries open the original public articles.
- A · Technical Minimalism pairs DM Sans and IBM Plex Mono with dark graphite, cool white and pale blue. Wide figures lead the case study. The bright report surfaces stand out strongly against the dark background.
- B · Editorial Portfolio uses Newsreader and DM Sans on warm paper with dark ink and red-brown accents. The existing portrait introduces Anton, and a finding leads the case study. The technical work comes later in the reading order.
- C · Analytics Studio uses Public Sans, white, deep green and teal. Its project brief links straight to three report sections. This is the recommendation for review because it makes scope and tools visible together and shortens the path to the evidence. It leaves less room for a personal introduction.
- Built only isolated HTML, CSS and local assets. No dependency installation, scaffolding, architecture change, public route, publishing change or Git history change was needed.

### Evidence and verification

- Imported the three original 1600 × 900 PNGs from Maven Toys revision `8285054fc0b59f6b06bb9525dc7dd71f9bbd8d3f`. The archived source notes record exact names, hashes, documentation, portrait origin, artwork and font licenses. Checked claims against the source documentation and dashboard images. The prototypes distinguish full-period sales from comparable growth and explain the fictional setting, catalog prices, assumed snapshot, demand proxy and limitations of exposure and replenishment estimates.
- Inspected all nine concept pages in headless Chrome and saved 18 full-page captures under `docs/design/review/` at 1440 and 390 CSS pixels wide. Checked reflow at eleven widths between 320 and 1440 pixels. Adjusted the mobile artwork in A to clear the controls. Checked the comparison page and its native preview switch on desktop and mobile.
- Checked keyboard access to skip links, project and archive navigation, preview switching and screenshot disclosures. Inspected Chrome’s accessibility tree for landmarks, named links and image alternatives. Sampled default HTML text against solid backgrounds, with a minimum contrast of about 5.04 to 1. Each report has a caption, alternative text, a full-size link and a written explanation in the case study.
- Verified 190 local references across ten HTML pages, stylesheets and source notes, including path spelling and fragment targets. All four live archive article URLs returned HTTP 200. Checked image hashes, the portrait copy and the existing Jekyll exclusion for `/docs`.
- Started on `portfolio-redesign` at `550e28463b18709d225cdca736a28047a31839d0` with untracked `AGENTS.md`, `docs/PROJECT_SPEC.md` and this log. Existing tracked and staged files stayed clean. The only phase changes are this log and new files under `docs/design/`.

### Remaining risks and next step

- Fine dashboard labels need enlargement on phones. Preserve the full-size option and adjacent explanations. Review additional text or table equivalents for any detailed charts selected for publication. Test the chosen design with a screen reader, enlarged text, other browsers and real mobile devices. The browser accessibility tree check is only a preliminary check.
- Owner review of the visual direction and content comes next. Phase 4 requires authorization. Keep the prototypes out of public inputs and replace duplicated prototype markup with shared Astro templates and responsive image sizes during implementation.
- Type checking, Jekyll and Astro builds, production route and legacy content parity, feed, sitemap, deployment artifact inspection and release checks were outside this design-only phase.

## Phase 3.1 — Concept A refinement

The owner selected Technical Minimalism as the preferred direction. The refined design, professional copy and publication choices still await approval. B and C remain available as originally reviewed.

### Completed

- Preserved the palette, typography, mark and wave. Broadened the homepage introduction, kept the featured case study link and aligned navigation with the Projects index, About, Archives and LinkedIn. About uses the existing education details and provisional positioning.
- Added a review-only grid at `docs/design/a/grid.html` with two, three and four project states. Only Maven Toys appears on the actual index. Recorded the card subtitle and design guidance in the specification.
- Rendered the four historical Markdown articles as local HTML using shared styles, dated headers, original covers, expandable contents, syntax highlighting, optional code wrapping and linked figures. Added text versions of the last three SQL result tables. Resolved Vancouver Liquid paths and the LA chart filename locally. Preserved original public path metadata and kept all Jekyll files unchanged.
- Updated the comparison, captures and asset notes. The 20 Concept A captures cover desktop and mobile, with opening excerpts for long articles.

### Verification and remaining work

- Checked all ten A pages in Chrome at eight widths from 320 to 1440 pixels, including all three grid counts, image decoding, horizontal overflow, code wrapping and keyboard access to article sections. Inspected browser accessibility snapshots. Checked 407 local references across the comparison and prototypes, including exact path case and fragments.
- Compared original visible prose, links, all 36 code blocks and all 31 image files against the local sources. The archive copies add about 39 MiB. Plan responsive derivatives for production while retaining originals. External article references were preserved without retesting their availability.
- Verified branch `portfolio-redesign` and HEAD `550e284`. The untracked documentation and previous previews were present at entry. Changes are confined to Concept A, its screenshots, comparison and source notes, the specification and this log. No staged or tracked changes.
- Before implementation, review final presentation, copy, chart descriptions and mobile reading experience. Verify legacy heading targets, screen-reader use, real devices and production accessibility in subsequent phases. Type checks, builds, public routes, XML, deployment artifact and release checks remained outside this prototype phase. Phase 4 awaits authorization.

## Phase 4.1 — Astro implementation

The owner approved refined Concept A for implementation. Work started on `portfolio-redesign` at `028c18ba055434083d257408ce5045833a8bbbec` with a clean index and working tree. Implementation is ready for local owner review. Git history and production publishing settings were left in place.

### Completed

- Implemented ten static HTML routes with shared Astro layouts, collection-driven project and archive listings, accessible site navigation, canonical metadata, and the original AS mark and wave. Reused the licensed DM Sans and IBM Plex Mono fonts and the provisional prototype copy. Added no professional claims beyond the approved layout material.
- Built the Maven Toys case study with all three source dashboards from revision `8285054fc0b59f6b06bb9525dc7dd71f9bbd8d3f`. The case study identifies the fictional retailer, the matched sales periods, fixed catalog prices, the assumed inventory date, estimated exposure and modeled replenishment. Linked method, validation, the Power BI v1.0.0 download and the pinned project ZIP. [Asset sources](ASSET_SOURCES.md)
- Migrated the four articles into MDX and retained the Jekyll source. Preserved canonical casing, live heading IDs, 36 code blocks, 27 figures and four covers. Added the three SQL result table transcriptions and chart descriptions. Corrected nine Vancouver Liquid references and added the LA chart alias, the legacy tag index and the Projects fragment.
- Implemented Atom and sitemap endpoints. The feed carries its existing identity, timestamps, categories, canonical entry links, historical excerpts and full article bodies. Kept the case-sensitive legacy asset URLs, including their encoded spaces. Preserved the previously served Jekyll theme CSS for legacy asset links.
- Used Node.js 24.24.0 with npm 11.21.3, Astro 7.5.3, TypeScript 6.0.3, Tailwind CSS 4.3.5, MDX 8.2.1, Astro Check 0.9.12, Vite 8.4.6 and Sharp 0.35.6. Configured build-only CI for Ubuntu with the same Node pin. The app-bundled Node rejects native npm modules under macOS library validation. The verified official Node distribution worked with the project lockfile.
- Preserved the source image bytes and used Astro’s build-time responsive assets with lossless WebP encoding. Above-the-fold case study and archive media get priority. Lower images load lazily. Original-sized chart links and dashboard images stay available.

### Verification

- A clean `npm ci`, `npm run check`, `npm run build` and `npm run verify` passed on macOS. The type check reported zero errors, warnings or hints. The artifact smoke test checked 10 pages, 403 HTML references, case-sensitive paths and fragments, exact legacy asset bytes, XML and production exclusions. Compared the live articles, feed and sitemap against the new output. Confirmed matched visible article prose, legacy heading IDs, feed timestamps, original entry IDs, publication dates and summary metadata.
- Both development and production previews returned HTTP 200 on the ten page routes, both XML files, the chart alias, a space-containing mixed-case asset and the legacy stylesheet. An isolated project fixture exercised date sorting, a four-card index and draft exclusion. The production artifact contains the single approved Maven Toys entry.
- Compared the nine implemented prototype layouts at 1440 and 390 CSS pixels in Chrome 159. Tested reflow on all ten pages at seven widths from 320 to 1440 pixels. All expected images decoded. Keyboard and accessibility-tree checks covered skip links, article contents, wrapping controls, figure links and the SQL tables. Adjusted archive caption layout to match the prototype and changed the code theme to correct low-contrast syntax tokens. The final axe checks reported no violations on the tested pages at both representative widths.

### Remaining work and next phase

- Finalize provisional professional copy and manually optimize the large originals. The largest files are `images/crimes_la/crimes-la.jpg` (20.23 MiB), `images/dallas-austin/dallas-austin.jpg` (8.64 MiB), `images/crimes_vancouver/crimes.jpg` (5.83 MiB), `assets/images/crimes.jpg` (4.03 MiB), `images/SQL/SQL.jpg` (2.22 MiB) and `images/about.jpg` (1.39 MiB).
- The original LA catalog link returned 404 during this phase. Its historical destination is retained. The Kaggle and clock-method links resolved. [Original LA catalog link](https://catalog.data.gov/dataset/crime-data-from-2010-to-present)
- Phase 5 includes real-device, screen-reader and cross-browser evaluation, comprehensive WCAG 2.2 AA review, performance budgets and a CI run on Linux. Verify the served XML content types during release review. Astro development serves the feed as Atom XML and the static local preview labels it text/xml. Before cutover, verify the live Pages source and last successful revision, the required release approvals and the rollback reference.

## Phase 5 — Final content refinements and quality assurance

The local release candidate is ready for owner review. Work began on `portfolio-redesign` at `028c18ba055434083d257408ce5045833a8bbbec` with the Phase 4.1 changes and the supplied portrait already in the working tree. Phase 5 edited the Home and About templates, the shared stylesheet and internal docs.

### Content and maintenance

- Applied the supplied Home introduction and six expertise areas. Kept the Concept A wave, typography and existing links, with three expertise columns on desktop and a stack on smaller screens.
- Rebuilt About with the supplied portrait and professional copy, social links, executive summary, reverse-chronological role rows, responsive skills grid, and education and certifications. The portrait uses its original aspect ratio and collapses out of the layout if absent.
- Kept copy in the two page templates. The [maintenance guide](MAINTENANCE.md) covers editing the copy, replacing the portrait, creating and updating projects, and running and rebuilding the site.

### Image inventory and delivery

The four tracked covers had the same bytes as the entry commit. Hash checks confirmed all 58 source media files and 101 prototype assets matched the start of this phase. The portrait is a 144 KiB JPEG at 1200 × 1500 with intrinsic dimensions. The source covers, historical charts, and Maven Toys screenshots were preserved, as were the case-sensitive URLs. The build verifier accepted the current assets with its existing integrity checks.

| Original over 1 MiB | Original size | In-page transfer at 390 CSS px, DPR 2 |
| --- | ---: | --- |
| `images/crimes_la/crimes-la.jpg` | 20.23 MiB | 316 KiB WebP. The original opens via the cover link. |
| `images/dallas-austin/dallas-austin.jpg` | 8.64 MiB | 129 KiB WebP. The original opens via the cover link. |
| `images/crimes_vancouver/crimes.jpg` | 5.83 MiB | 220 KiB WebP. The original opens via the cover link. |
| `images/SQL/SQL.jpg` | 2.22 MiB | 250 KiB WebP. The original opens via the cover link. |
| `assets/images/crimes.jpg` | 4.03 MiB | Compatibility URL only. |
| `images/about.jpg` | 1.39 MiB | Compatibility URL only. |

The homepage and case study executive screenshots each used a 104 KiB derivative at the same emulated device size. The full artifact totals 61.34 MiB, including original downloads and compatibility files. Repeat the cover and layout checks when the owner’s replacements are available.

### Verification

- Installed from the lockfile with `npm ci --offline` using Node.js 24.24.0 and npm 11.21.3 on macOS. `npm run check` returned zero errors, warnings or hints. The static build and verifier passed for ten HTML pages, 404 references, 36 code blocks and 27 historical figures. Verified the retained live capture for historical prose and headings, the Atom identity and metadata, and prior sitemap routes. Confirmed no drafts, prototypes, review assets or internal docs in the production artifact.
- All ten public pages, both XML files, both LA chart spellings, the mixed-case Dallas asset with an encoded space, and the legacy stylesheet returned HTTP 200 on the development and production previews. The development feed responds as `application/atom+xml` and the sitemap as `application/xml`. The static preview uses `text/xml` for both. Checked page titles, descriptions, canonicals, Open Graph metadata and local destinations. The five pinned Maven Toys documentation links and both download destinations responded successfully. [Maven Toys repository](https://github.com/smilsky/maven-toys-retail-intelligence) · [Power BI release](https://github.com/smilsky/maven-toys-retail-intelligence/releases/tag/v1.0.0)
- Checked all ten pages in Chrome 159 at eight widths from 320 to 1440 CSS pixels. Verified image decoding at 390 and 1440 pixels, cover loading at mobile DPR 2, and an observed load layout-shift sum of at most 0.030 across the representative loopback samples. Captured full Home and About pages at both representative widths. The screenshots are local review files outside the repository.
- Axe reported zero violations for its WCAG 2.2 AA rules and inherited A/AA rules on the ten pages at both representative widths. Sampled rendered text on the wave and other backgrounds that require contrast review, with a minimum measured ratio of 9.22 to 1 in those samples. Checked the visible keyboard focus, skip links, primary project navigation, named profile links, archive contents, wrap toggle, figure links and SQL table disclosure. Inspected Chrome’s accessibility tree for headings, navigation, alternatives and code regions.
- An isolated fixture generated 13 pages with three dated published projects ahead of undated Maven Toys, excluded a newer draft from routes and XML, and left Maven Toys as the only featured project. The same fixture built About successfully with the portrait removed. The real artifact contains only the approved project.

### Release preparation and remaining work

- The existing workflow builds and verifies the site on Ubuntu with read-only repository access. The [specification](PROJECT_SPEC.md#build-testing-and-deployment) records the release-branch cleanup candidates, manual deployment workflow, production smoke checks and separate rollback procedures for branch-based and workflow-based Pages sources.
- Before release, complete owner review of Home, About and Maven Toys. The Linux CI run, real-device and cross-browser checks, and hands-on screen-reader evaluation remain pending. The historic LA catalog link was previously reported unavailable and its original destination is retained. Verify the XML response types on production at cutover.
- Confirm the actual Pages source and last successful deployment SHA. The local baseline is a rollback candidate. Record and rehearse a verified rollback reference and record the approved release SHA before changing the Pages source. The build-only workflow, Git references, local design checkpoint and Pages settings remain as they were at entry.

### Final link behavior

- Applied one link rule to rendered Astro pages and Atom article HTML. It adds a new-tab target and `noopener noreferrer` to external HTTP and HTTPS anchors from components, Markdown, and MDX. Same-site routes, fragments, and download URLs and attributes are preserved.
- Extended the artifact verifier to check link targets and relationship tokens across HTML pages and Atom entry bodies. The type check passed with zero diagnostics, the production build passed, and the verifier passed for ten pages, 404 references, and the captured historical content and XML baseline. The existing cover replacements stayed in the working tree and passed source-to-build byte checks.

## Phase 6 — Release preparation

### Completed and decisions

- Verified the original local checkout on `portfolio-release` at `550e28463b18709d225cdca736a28047a31839d0`. The incoming index matched `portfolio-redesign` at `60413739fc077433ddbab2739b00b7cad1bb467f`, which includes design checkpoint `028c18b`.
- Removed 101 prototype files totaling 48.88 MiB from `docs/design/`, including concept and grid previews, 32 review captures, duplicate project and historical images, a prototype portrait, and prototype font and license copies. The complete archive remains on `portfolio-redesign`. Retained [production asset provenance](ASSET_SOURCES.md), font licenses, the implementation specification, and the [maintenance guide](MAINTENANCE.md). The design, approved copy, link behavior, optimized covers, portrait, and compatibility assets use the implementation checkpoint’s exact source bytes.
- Extended the read-only Ubuntu validation workflow to release and production pushes. Added a separate serialized Pages workflow with manual dispatch, `master` and approved SHA checks, and verified `dist/` as the sole upload. The artifact verifier now rejects directory symlinks, dangling symlinks and hard links as well as symlinked files. The [release procedure](RELEASE.md) covers the owner’s commit, CI, source switch, promotion, deploy, smoke and Jekyll recovery steps.

### Verification

- With the prototype tree absent, removed the generated build and cache and ran a clean lockfile install from the local npm cache on macOS with Node.js 24.24.0 and npm 11.21.3. Type checking reported zero errors, warnings or hints. The static build emitted 10 HTML pages and 198 files totaling 25.20 MiB. The artifact verifier passed for 404 HTML references, 36 historical code blocks, 27 historical figures, original assets, Atom and sitemap. It also matched the retained pre-migration capture for historical prose, heading IDs, Atom metadata and previous sitemap routes.
- Checked exact-case tracked symlink targets, locked Linux native packages, artifact exclusions, optimized cover derivatives, the portrait and link behavior. Targeted rejection checks passed for dangling symlinks and hard links. Parsed both workflows and checked triggers, permissions, build-step order, artifact path and deployment gate. Checked local documentation links and unpublished front matter. The managed shell blocked a preview listener and headless Chrome launch, so this phase used artifact checks and retained Phase 5’s browser findings.

### Remaining work and next step

- The owner confirmed the starting Pages settings as branch deployment from `master` at `/ (root)`. The release commit, Linux CI run, actual last successful Jekyll deployment SHA, and recovery branch still need to be recorded. The owner will rehearse rollback and confirm the remaining real-device, cross-browser and screen-reader review before cutover. The historical LA catalog link was previously reported unavailable and retains its original destination.
- Next, the owner reviews and commits the staged candidate and pushes only `portfolio-release` for Linux CI. Promote after verifying the rollback branch and switching Pages to GitHub Actions. Production dispatch and smoke checks follow the runbook.

## Wave rendering fix

Work started on `fix-wave-flickering` at `1e35fe9fddb048d84eb47944b5b9f48e17cba9b9` with a clean index and working tree. The global data network supersedes this experiment.

- The supplied camera recording shows banding in the densely spaced blue strokes during scrolling. The source uses 0.95-unit strokes in a 760-unit viewBox, with the tightest spacing near the crossings. The shared CSS scales the SVG to fractional widths and scrolls it with the page. Direct Chrome captures also show fine aliasing near the crossings. The recording includes motion ghosting on other page elements, so it cannot isolate the contribution of the physical display and camera.
- Replaced the shared background with four transparent, prefiltered WebPs, preserving the curve count, gradients, placement, opacity and existing mobile visibility. Compared PNG and WebP at equivalent resolutions. WebP reduced transfer size and the chosen filter softened the high-frequency detail near the crossings while retaining the broader linework. Each visible wave loaded one 25–189 KiB asset. The SVG is byte-identical to the entry revision.
- Scrolled the production preview in Chrome with wheel input and an emulated phone touch gesture across five widths from 390 to 1440 CSS pixels and DPRs 1, 1.25, 2 and 3. Compared screenshots at successive wheel offsets after aligning them to the scroll displacement. The raster lowered peak frame-to-frame pixel variation in five of seven configurations. Both versions measured zero on the 1440 px, DPR 1 sample, and both were near zero on the 768 px, DPR 1.25 sample. Verified one selected asset per visible wave across Home, Projects, Archives, Tags and Maven Toys, and verified that hidden mobile intro waves made no image request.
- The lockfile install, Astro check, production build and artifact verifier with the archived live baseline passed. The verifier checked ten pages, 404 references, original asset paths, Atom and sitemap. Axe, keyboard skip navigation and Chrome accessibility-tree checks passed on the five affected pages at 390 and 1440 CSS pixels.
- Real-device, cross-browser and hands-on screen-reader checks remained pending at the end of the experiment.

## Global data network artwork

The first local candidate used the owner's written art direction. Work continued on `fix-wave-flickering` at `1e35fe9fddb048d84eb47944b5b9f48e17cba9b9`.

- Built one decorative SVG with simplified Equal Earth coastlines, navy land, pale blue arcs and soft endpoint glows. Land comes from Natural Earth. All endpoints are outside Russia. The artwork represents no measured data or actual connections. [Artwork provenance](ASSET_SOURCES.md#portfolio-images-and-artwork)
- Replaced the wave background in the shared styles used by Home, Projects, Archives, Tags and Maven Toys. The map fits alongside text at desktop widths and below the Home actions on narrow screens. The existing narrower-screen visibility of the other introductions was preserved. The editable wave SVG remains in source. Removed the four experimental wave WebPs from the working tree and verified that the production artifact contains only the new artwork.
- Compared the static SVG with an antialiased WebP prototype during Chrome wheel and emulated touch scrolling. The chosen SVG showed zero pixel variation at sampled wheel offsets after alignment, across eight width and DPR combinations. It transfers as one 29 KB file with no runtime image filters, animations or scripts.
- Checked the five affected routes at widths from 320 to 1920 CSS pixels and DPRs from 1 to 3. Verified the previous text bounds, no artwork on text, no horizontal overflow, one request per visible map and no request for hidden artwork. Targeted axe, keyboard skip-navigation and Chrome accessibility-tree checks passed. The About template and portrait match the entry revision.
- Type checking, the production build and the artifact verifier passed. The verifier checked ten pages, 404 HTML references, legacy assets, Atom and sitemap against the archived baseline.

### Refinement against the owner's mockup

- Recreated the standalone map with the mockup's six nodes, eight arcs, dark navy land and illuminated coastlines. Cropped the equirectangular view to match the mockup's extent. Every endpoint lies outside Russia. The artwork contains no labels, internal boundaries or annotations.
- Compared vector rendering with raster proofs and selected pre-rendered AVIF lighting. Chrome selected one transparent image per visible map at about 49 or 125 KiB. The editable SVG also serves as a fallback. Kept the shared artwork positions, text and responsive behavior from the previous pass. [Regeneration recipe](ASSET_SOURCES.md#regenerate-the-map-images)
- Rechecked Chrome wheel and touch scrolling, artwork clearance, horizontal overflow, text positions and asset requests across the same 320–1920 CSS pixel range and DPRs from 1 to 3. Targeted axe, keyboard skip-navigation and accessibility-tree checks passed. Type checking, the production build and the verifier against the archived baseline passed again.
- The [Maven Toys preview](http://127.0.0.1:4323/projects/maven-toys-retail-intelligence/) is ready for comparison and scrolling review on the owner's physical display. Deployment requires separate owner approval.

## Hero alignment and About refinement

Started on the clean local `fix-hero-alignment` branch at `a978ffab2fe91bf55fa9616bb5505b61abeafa62`.

- Anchored the desktop map in the shared introduction grid. The map reserves space in short intros, while taller intros follow their copy. Used the shared Home inset for the desktop eyebrow and title starts, including the historical article mastheads. The Home text and artwork size retain their measured desktop positions, with less than 1 CSS pixel of artwork movement at 1440 and 1920 pixels. At intermediate desktop widths the map now keeps the shared inset as text wraps. Tablet and phone artwork positioning still follows the prior responsive behavior.
- Top-aligned the About portrait and heading, moved the three original summary paragraphs between the professional title and profile links, and retained the `#summary` destination. Professional experience now starts the content after the hero. The profile copy, portrait dimensions and styling, and link destinations and behavior were verified.
- Checked Chrome layouts at fourteen widths from 320 to 1920 CSS pixels. At 1440 pixels the desktop eyebrow starts at (110, 174.27), the title starts at (110, 216.05), and each visible map box is 634.39 × 330.41 pixels at (744.41, 198.27). Checked heading coordinates on all ten pages and map clearance on desktop, with no horizontal scrolling in the responsive checks. Captured the five desktop comparisons at 1440 × 980 and the complete revised About hero at a 390-pixel mobile width. Targeted axe and keyboard skip-navigation checks passed.
- Type checking, the production build and the artifact verifier against the archived baseline passed. The verifier covered all ten pages, 404 HTML references, legacy assets, Atom and sitemap. The local preview is ready for owner review.
