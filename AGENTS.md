---
published: false
---

# Portfolio project instructions

- Build a professional data analytics portfolio with a featured Maven Toys case study, a projects index, an About page, and an archive for historical work.
- Read [the project specification](docs/PROJECT_SPEC.md) and [the development log](docs/DEVELOPMENT_LOG.md) before making changes. Start by checking the branch, `HEAD`, and working-tree status. Preserve existing user changes and stay within the authorized phase.
- Use static Astro, TypeScript, Tailwind CSS and custom CSS, Astro Content Collections, and Markdown or MDX. Keep content and presentation separate. Prefer reusable Astro components, semantic HTML, and build-time rendering. Record proposed stack deviations in the specification and obtain approval before adopting them.
- Work on `portfolio-redesign` unless directed otherwise. Obtain explicit authorization before switching branches, committing, pushing, merging, deploying, or changing GitHub Pages settings. Record and verify the release and rollback references before cutover.
- Preserve `/crimes-LA/`, `/crimes/`, `/Dallas-vs-Austin/`, `/sql-exercises/`, `/about/`, `/projects/`, `/projects/#data-analytics`, `/feed.xml`, and `/sitemap.xml`. Preserve article text, charts, code, references, external links, and case-sensitive public asset paths. Follow the documented fixes for the LA chart, Liquid expressions, and `/tags/`.
- Source Maven Toys claims and screenshots from the actual project repository. Preserve the fictional dataset context and methodology limitations. Publish only substantive projects with verified claims.
- Check the type system, production build, case-sensitive routes and assets, links and fragments, and feed and sitemap when applicable. Test keyboard and screen-reader access, responsive layouts, and informative chart alternatives against WCAG 2.2 AA. For documentation-only phases, verify the scope in Git and record which site checks were outside the phase.
- Keep `AGENTS.md` and `docs/` outside Astro routes, collections, public assets, and the deployment artifact. Keep their unpublished front matter while the legacy Jekyll site is supported.
- After each completed phase, update [the development log](docs/DEVELOPMENT_LOG.md) with decisions, completed work, verification, remaining risks, and the next phase. Update the specification when a decision changes it.
