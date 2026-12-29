# Contributing to the Drengskapr Viking Spirit site

This is the public website for Drengskapr Viking Spirit. The live site is [www.drengskaprvikingspirit.com](https://www.drengskaprvikingspirit.com). The author pen name is Sigulfr Silfrakkason.

`main` is production. Nobody pushes directly to `main`. Every change, including work done with AI tools, happens on a short-lived branch and goes through a pull request.

## How to make a change

1. Start from the latest `main`.
2. Create a short-lived branch. Use a clear name such as `feature/store-hours` or `fix/calendar-link`.
3. Make the change on that branch.
4. Open a pull request into `main`.
5. Wait for the automatic checks to finish. Fix anything that fails.
6. Review the Cloudflare preview link that Cloudflare posts on the pull request.
7. Merge the pull request only after the checks pass and the change looks right.

After a pull request is merged, GitHub Actions publishes the site to GitHub Pages. There is no separate upload step. Cloudflare is used only for pull request previews.

## What the checks do

Each pull request into `main` runs the **Site checks** workflow:

- **HTML validation** looks for markup errors on every page.
- **Internal link check** fails the run if a page points to a missing local file.
- **External link check** tries social and font links, retries if a site is slow, and reports problems as warnings so a flaky social site does not fail the build.
- **Accessibility check** scans the main pages with axe, including color contrast. Remaining notes are listed in [docs/a11y-baseline.md](docs/a11y-baseline.md). Accessibility problems fail the run.
- **Screenshots** captures desktop and mobile images of each page.

The public pages are plain HTML, CSS, and JavaScript. The Heathen Calendar PWA beta is committed as built files in `calendar-app/` and is served at `/calendar-app/`. Cloudflare preview builds copy those public files into `dist/` before upload. Repository notes, workflow files, and check config stay out of that folder.

## How to review a pull request

1. Open the pull request on GitHub.
2. Wait for **Site checks** to pass.
3. Open the Cloudflare preview link in the pull request comment from Cloudflare.
4. Click through the pages and compare them with the current live site.

If the Cloudflare comment is missing, or the preview URL does not load, use the screenshots as a fallback:

1. Open the **Checks** tab, or the **Site checks** run.
2. In the run summary, download the **page-screenshots** artifact.
3. Compare the desktop and mobile images with the current live pages.

## Cloudflare preview builds

Production hosting stays on GitHub Pages. The Cloudflare Worker named `drengskapr-site` is only for pull request previews. Do not attach the public custom domain to that Worker.

Workers Builds settings for that Worker:

- Root directory: `/` (repository root; leave the path empty if the dashboard treats blank as root)
- Build command: `npm run build`
- Deploy command for `main`: `npx wrangler deploy`
- Non-production branch deploy command: `npx wrangler versions upload`
- Production branch: `main`
- Builds for non-production branches must be enabled

The production `workers.dev` URL stays disabled. Review uses the version preview URL from `npx wrangler versions upload`. Keep Version URLs enabled so those preview links work.

Connect the repository from the Worker in the Cloudflare dashboard under **Settings**, then **Build**, then **Connect to Git**. After that connection is saved, each pull request should get a Cloudflare comment with the preview URL.

## Rules for people and AI tools

- Do not commit or push to `main`.
- Do not merge a pull request that has failing checks.
- Other AI tools must also work on a branch and open a pull request. They must not publish by writing straight to `main`.
- Keep the `CNAME` file. It must stay `www.drengskaprvikingspirit.com`.
- Do not put repository-only files on the public site. README, contributing notes, workflow files, and check config stay out of the published Pages artifact and out of the Cloudflare preview upload.

## After merge

When a pull request lands on `main`, the **Deploy to GitHub Pages** workflow publishes the public files. If a deploy fails, open the Actions tab and read the failed run. The first deploy after this workflow is added also needs the one-time GitHub Pages setting change described in the pull request that introduced this pipeline.
