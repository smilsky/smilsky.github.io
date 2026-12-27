---
published: false
---

# GitHub Pages release procedure

The repository owner runs these steps after approving release preparation. The starting Pages configuration is **Deploy from a branch → `master` → `/ (root)`**, serving `https://smilsky.github.io/`. Treat the deployed Jekyll commit and the current `master` tip as separate values until verified. Keep other updates to `master` paused throughout cutover.

## 1. Commit and validate the release branch

From the local `portfolio-release` checkout, inspect the staged diff and confirm the working tree has no unstaged changes. Review media changes by path and keep generated output and local files out of the commit. If a check fails, stop and resolve it before proceeding.

```sh
git branch --show-current
git status --short
git diff --cached --check 6041373
git diff --cached --stat
git diff --exit-code
```

The whitespace check uses the implementation checkpoint as its base so that historical article formatting and upstream license text can stay as imported.

The owner commits the reviewed index and pushes only the release branch. Record the full `release_sha` for promotion and dispatch. Run the Git snippets in the same shell or restore the recorded SHA variables before continuing.

```sh
test "$(git branch --show-current)" = portfolio-release &&
git commit -m "Prepare Astro portfolio release" &&
release_sha=$(git rev-parse HEAD) &&
git push -u origin HEAD:refs/heads/portfolio-release &&
printf '%s\n' "$release_sha"
```

On GitHub, open **Actions → Astro build and compatibility checks**. Open the `portfolio-release` push run and verify that its full commit SHA matches `release_sha` and that all Ubuntu steps pass. Review any remaining accessibility or browser findings before approving cutover. A push to `portfolio-release` runs validation only.

## 2. Identify and preserve the deployed Jekyll revision

1. Reconfirm **Settings → Pages → Build and deployment** still shows **Deploy from a branch**, `master`, and `/ (root)`. Open the repository’s **Deployments → github-pages** history or the successful **Actions → pages build and deployment** run linked to production. Record the latest successful production deployment, its run URL and timestamp, and the full source commit SHA for its successful Pages deploy job. The Jekyll build record provides a cross-check. If the owner uses authenticated GitHub CLI, list successful build records with the command below and match the build to the deployment. `550e284` is the redesign baseline. Use it for rollback only if the deployment record confirms it. [GitHub Pages builds API](https://docs.github.com/en/rest/pages/pages#list-github-pages-builds)

   ```sh
   gh api --paginate repos/smilsky/smilsky.github.io/pages/builds \
     --jq '.[] | select(.status == "built") | [.commit, .updated_at, .url] | @tsv'
   ```

2. Record the pre-cutover production smoke results, including the Home and About content, archive routes, feed, sitemap and any known legacy failures. Save the successful Jekyll artifact if it remains downloadable. Use the exact source SHA to rehearse rebuilding Jekyll with its GitHub Pages dependencies in an isolated directory and compare the result with production. Resolve any issue that would prevent restoring the site before changing the Pages source.
3. Fetch `master`, verify GitHub’s default branch is `master`, and record its current remote tip as `master_before`. The release commit must fast-forward that tip. If `master` moved or the required update is blocked by a branch rule, stop and agree on a promotion path. Any integration commit needs its own green CI result and approved SHA before dispatch. [Default branch and manual dispatch](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)

   ```sh
   git ls-remote --symref origin HEAD
   git fetch origin master
   master_before=$(git rev-parse FETCH_HEAD)
   git merge-base --is-ancestor "$master_before" "$release_sha"
   printf '%s\n' "$master_before"
   ```

4. Set `jekyll_sha` to the verified full deployment SHA. Inspect that commit’s tree and confirm it is the Jekyll source for the root site and suitable for branch-based Pages. The owner creates and pushes the recovery branch at that exact SHA. If the branch already exists, confirm its SHA and reuse it only when it matches. Keep the saved SHA and remote branch available for recovery.

   ```sh
   jekyll_sha='REPLACE_WITH_VERIFIED_JEKYLL_SHA'
   test "$(git rev-parse --verify "$jekyll_sha^{commit}")" = "$jekyll_sha" &&
   git branch rollback/jekyll-pre-astro "$jekyll_sha" &&
   git push origin refs/heads/rollback/jekyll-pre-astro:refs/heads/rollback/jekyll-pre-astro
   git ls-remote origin refs/heads/rollback/jekyll-pre-astro
   ```

## 3. Switch the source, then promote

1. Confirm the green release run, recoverable Jekyll SHA and branch, and the cutover window. The owner goes to **Settings → Pages → Build and deployment → Source**, selects **GitHub Actions**, and confirms the saved setting. The prepared release already includes the deployment workflow, so skip the offered starter templates. The owner then opens **Settings → Environments → github-pages**, creating the environment if needed, and configures **Deployment branches and tags → Selected branches and tags** with a **Branch** rule for `master`. Review existing protections and retain any required reviewers. [Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Deployment environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
2. Only after confirming the source is **GitHub Actions**, the owner promotes the tested SHA. The commands below advance remote `master` directly to the release commit without switching the local checkout. If the push is rejected, pause and follow the repository’s approved branch rules.

   ```sh
   remote_master=$(git ls-remote origin refs/heads/master | cut -f1)
   test -n "$master_before" && test "$remote_master" = "$master_before" &&
   git merge-base --is-ancestor "$master_before" "$release_sha" &&
   git push origin "$release_sha:refs/heads/master"
   git ls-remote origin refs/heads/master
   ```

3. Verify that remote `master` shows `release_sha`. Wait for the **Astro build and compatibility checks** run on `master` to pass. The deployment workflow must now be present on the default branch for manual dispatch. The source change and promotion are ordered so that branch-based Jekyll publishing never sees the Astro release on `master`.

## 4. Deploy and smoke-test production

1. The owner opens **Actions → Deploy portfolio to GitHub Pages → Run workflow**, selects **Branch: `master`**, enters the full approved SHA in `release_sha`, and clicks **Run workflow**. Complete any environment approval. The workflow compares the input against the selected commit before building, verifies `dist/`, then deploys it to the `github-pages` environment. Confirm both jobs passed for the expected SHA and record the deployment URL and run. [Manual workflow dispatch](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow) · [Pages artifact deployment](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
2. Open `https://smilsky.github.io/` in a fresh browser session. Check Home, About with portrait, Projects and `/projects/#data-analytics`, the Maven Toys case study with full-size report links, Archives, and `/tags/#data-analytics`. Check keyboard focus, one narrow layout, and external links opening in a new tab while same-site navigation stays in the current tab.
3. Confirm `/crimes-LA/`, `/crimes/`, `/Dallas-vs-Austin/`, and `/sql-exercises/` load with exact case. Spot-check a historical heading link, both LA chart paths (`/images/crimes_la/5.jpg` and `/images/crimes_la/5..jpg`), `/images/dallas-austin/austin%20mc.JPG`, and `/assets/css/main.css`. Verify that `/feed.xml` and `/sitemap.xml` return parseable XML with XML response types, stable historical Atom IDs, and the expected canonical URLs. Check that internal paths `/AGENTS.md`, `/docs/RELEASE.md` and `/docs/design/` return 404. Record the results against the deployment run.

## 5. Restore the original website if cutover fails

1. The owner stops any pending or in-progress Astro deployment runs and records the failed run. Check the live site and use the preserved Jekyll branch if recovery is needed. Verify the recovery branch still points to `jekyll_sha` and that no Astro deployment can finish during rollback.
2. If the `github-pages` environment restricts deployment to `master`, allow the exact recovery branch before switching the source. In **Settings → Pages → Build and deployment**, select **Deploy from a branch**, choose `rollback/jekyll-pre-astro` and `/ (root)`, then **Save**. Check **Actions → pages build and deployment**. If GitHub does not start a build after the settings change, the owner can request one with `gh api --method POST repos/smilsky/smilsky.github.io/pages/builds` using Pages write access. Verify that the successful deployment corresponds to the preserved Jekyll SHA. Keep the source on the recovery branch while investigating. [Request a GitHub Pages build](https://docs.github.com/en/rest/pages/pages#request-a-github-pages-build)
3. Repeat the pre-cutover Jekyll smoke checks and compare them with the saved results. The legacy branch and its exact SHA provide recovery without rewriting `master`. For a renewed Astro cutover, revalidate the corrected commit, restore the `master` environment rule and switch the source to **GitHub Actions** before promoting or dispatching it.
