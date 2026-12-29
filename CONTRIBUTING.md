# Contributing to the Drengskapr Viking Spirit site

This is the public website for Drengskapr Viking Spirit. The live site is [www.drengskaprvikingspirit.com](https://www.drengskaprvikingspirit.com). The author pen name is Sigulfr Silfrakkason.

`main` is production. Nobody pushes directly to `main`. Every change, including work done with AI tools, happens on a short-lived branch and goes through a pull request.

## How to make a change

1. Start from the latest `main`.
2. Create a short-lived branch. Use a clear name such as `feature/store-hours` or `fix/calendar-link`.
3. Make the change on that branch.
4. Open a pull request into `main`.
5. Wait for the automatic checks to finish. Fix anything that fails.
6. Review the screenshots from the check run.
7. Merge the pull request only after the checks pass and the change looks right.

After a pull request is merged, GitHub Actions publishes the site to GitHub Pages. There is no separate upload step.

## What the checks do

Each pull request into `main` runs the **Site checks** workflow:

- **HTML validation** looks for markup errors on every page.
- **Internal link check** fails the run if a page points to a missing local file.
- **External link check** tries social and font links, retries if a site is slow, and reports problems as warnings so a flaky social site does not fail the build.
- **Accessibility check** scans the main pages with axe. Existing color contrast issues are listed in [docs/a11y-baseline.md](docs/a11y-baseline.md) and are deferred to the later design refresh. New accessibility problems of other kinds fail the run.
- **Screenshots** captures desktop and mobile images of each page.

The site is plain HTML, CSS, and JavaScript. There is no build step.

## How to see the screenshots

1. Open the pull request on GitHub.
2. Open the **Checks** tab, or the **Site checks** run.
3. In the run summary, download the **page-screenshots** artifact.
4. Compare the desktop and mobile images with the current live pages.

There is no separate preview host. The screenshots are the visual review.

## Rules for people and AI tools

- Do not commit or push to `main`.
- Do not merge a pull request that has failing checks.
- Other AI tools must also work on a branch and open a pull request. They must not publish by writing straight to `main`.
- Keep the `CNAME` file. It must stay `www.drengskaprvikingspirit.com`.
- Do not put repository-only files on the public site. README, contributing notes, workflow files, and check config stay out of the published Pages artifact.

## After merge

When a pull request lands on `main`, the **Deploy to GitHub Pages** workflow publishes the public files. If a deploy fails, open the Actions tab and read the failed run. The first deploy after this workflow is added also needs the one-time GitHub Pages setting change described in the pull request that introduced this pipeline.
