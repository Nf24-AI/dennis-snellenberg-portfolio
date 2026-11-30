# Nawaf Alshehri · Portfolio V1

An original portfolio with six pages, a 404, work case studies, responsive layouts, and optional motion. Candidate professional copy is in `src/pages.mjs`. The staging Worker builds from this directory only. The inherited Next.js app and its third-party assets are outside that build.

## Build and test

With Node.js 24, run from this directory:

```sh
node --check src/site.js
node --check src/worker.mjs
node build.mjs
node --test
npx --yes wrangler@4.169.1 dev
```

`build.mjs` collects the pre-rendered HTML and the original stylesheet, script and icon into a Worker module. The Worker only serves these build outputs and sends a real 404 for unrecognized routes. It has no runtime package dependencies, outbound calls, bindings, or application secrets.

## Design system

- Use white, charcoal, gray, and blue for the main surfaces, text, and action emphasis. Tokens are in `src/site.css`.
- Use system sans type, a fluid gutter and font scale, and a single-column grid at 730px and below.
- Share navigation, footer, action styles and the project-list template. The selected navigation item uses `aria-current`.
- Keep native links and keyboard navigation available without JavaScript. Pointer movement only applies to fine mouse pointers and respects reduced motion. Browser-supported page transitions are progressive enhancement.
- Staging advertises `noindex, nofollow` by HTTP header and HTML metadata. The staging URL is accessible to anyone with the link.

## Deployment and recovery

Staging uses the `personal-portfolio-staging` Worker. The GitHub workflow targets pull requests into `staging` and pushes to `staging`. To enable automatic deployment, set the repository variable `PORTFOLIO_STAGING_AUTO_DEPLOY` to `true`, set `CLOUDFLARE_ACCOUNT_ID` and `PORTFOLIO_STAGING_URL`, and provision the scoped `PORTFOLIO_STAGING_API_TOKEN` GitHub secret. Keep the token outside the source tree.

To restore a prior staging deployment, select the previously verified Worker version in **Deployments**, roll back to it, and rerun the URL smoke checks. If it is the first deployment and no prior version exists, disable the staging Worker URL while diagnosing. Cloudflare's [rollback documentation](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) covers both the dashboard and CLI.

A future production release requires approved copy and contact links, its own Worker configuration, a domain decision, and release approval. Configure its canonical URLs and sitemap when the production host is known, then switch the indexing directives for that environment.

## Riyadh hero image

The photo is by Kolaiel, taken at the KAFD metro station in Riyadh. The project serves an optimized WebP derived from the [Wikimedia Commons original](https://commons.wikimedia.org/wiki/File:KAFD_1.jpg), which is available under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Project screen illustrations are original visual summaries.
