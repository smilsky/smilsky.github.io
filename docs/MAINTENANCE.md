---
published: false
---

# Portfolio maintenance

## Run the site

Use the Node.js version in [`.nvmrc`](../.nvmrc) and the bundled npm version recorded in `package.json` from the repository root. Install dependencies once per checkout or whenever `package-lock.json` changes.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro. Save source edits and refresh the browser if needed. You can edit the `.astro` pages in any source editor. They use HTML tags below the closing `---` and TypeScript above it.

## Edit Home and About

- In [`src/pages/index.astro`](../src/pages/index.astro), change `introduction` near the top to update both the homepage introduction and its search description. Edit the `Intro` kicker and the six blocks under `id="expertise"` in the markup.
- In [`src/pages/about/index.astro`](../src/pages/about/index.astro), change the professional title in `profile-title`. The `description` at the top supplies the first executive summary paragraph and the search description. Edit each `profile-role` article to update professional experience and keep the newest role first. Update the displayed dates and the corresponding `datetime="YYYY-MM"` values together. The skills and education sections are in the same file.
- Replace [`src/assets/portrait.jpg`](../src/assets/portrait.jpg) with the approved JPEG using the same lowercase name. Use an upright photo with the orientation applied to the pixels. Astro reads the dimensions and the layout preserves the aspect ratio. If the file is absent, the page omits the image and the portrait column.

## Add or revise a project

- Add a `.md` or `.mdx` file under [`src/content/projects/`](../src/content/projects/). Start with `status: draft`. Add a unique lowercase kebab-case `slug`, `title`, `summary`, `topics` and `technologies`. The first topic determines the section on Projects. Write the case study below the front matter and include evidence, limitations and source links.
- For an approved cover, place the source under `src/assets/projects/` and add a same-name relative link under `public/project-images/`. From the repository root, use `ln -s ../../src/assets/projects/cover.png public/project-images/cover.png`, substituting the actual filename in both places. Add the front matter below and replace the example alternative text with a description of the image. Keep draft-only images outside `public/` until those assets are approved.

  ```yaml
  cover:
    src: /project-images/cover.png
    alt: Monthly revenue by store and product category.
  ```

- Set `status: published` after review to include the case study in Projects and the sitemap. Optionally add `publishedOn` as a quoted `"YYYY-MM-DD"` date and `featured: true` to feature it on Home. Keep an existing published slug to preserve its URL.
- To update an existing project, open its file in the same directory. Change `summary` for the Projects card and search metadata, `featuredSummary` for an optional homepage-specific description, `introduction` for the case study opening, and the Markdown or MDX body for the rest. [Maven Toys case study source](../src/content/projects/maven-toys.mdx)
- Record the upstream revision, filenames, and license details for new public assets. Keep public symlinks relative, with case-exact targets tracked by Git. [Asset source notes](ASSET_SOURCES.md)

## Rebuild and preview

```sh
npm run check
npm run build
npm run verify
npm run preview
```

The build writes the static website to `dist/`. Make edits in the source files and rebuild. The local preview serves the generated files.

## Publish updates after cutover

1. Use a short-lived branch from `master`. Review the changes locally with the locked toolchain. Leave dependencies, build output, caches, secrets, and scratch files out of Git. For toolchain updates, review `.nvmrc`, `package.json` and `package-lock.json` together.
2. Open a pull request to `master` and wait for **Astro build and compatibility checks** to pass. After owner approval and merge, wait for the same check on `master` and record that full commit SHA.
3. Leave the Pages source on **GitHub Actions**. The owner manually dispatches **Deploy portfolio to GitHub Pages** on `master` with the approved SHA and performs the production smoke checks. Keep the last successful run URL and SHA with the release record. If an Astro update must be reversed, use a reviewed revert on `master` and verify that it restores the prior known-good content, then validate, dispatch and smoke-test the new SHA. Keep the preserved Jekyll recovery reference for the initial migration. [Release and recovery instructions](RELEASE.md)
