# deals

Black Friday & Cyber Monday 2026 deals for bloggers: **blackfriday.onlinedecoded.com**.
137 deals in 8 categories, each with its own page, plus category pages, a searchable homepage, `sitemap.xml` and `llms.txt`.

Built the same way as [tools.onlinedecoded.com](https://github.com/blogword/tools): no frameworks and no npm
dependencies. One Node script generates every page as static HTML into `dist/`, which a Cloudflare Worker serves.

## Project layout

```
build.mjs                 Static site generator: writes dist/
src/registry.mjs          Site settings and dates, categories, the homepage Top 20, and every deal
                          (slug, name, category, discount, deal price, regular price, affiliate link, summary)
src/content/*.mjs         Long-form copy for each deal page, one file per category
src/assets/app.css        Styles for category and deal pages
src/assets/home.css       Homepage styles
src/assets/home.js        Homepage search, newsletter popup, redirects for old #/category/slug/ links
src/assets/404.css        404 page styles
src/static/_headers       Security headers (CSP) and caching
src/static/og-image.png   Social sharing image
src/static/img/logos/      Product logos, one per deal: <deal slug without -black-friday>.<png|svg|ico|webp|avif>.
                          Deals without a file show a coloured letter mark. Shown on the homepage, search and category pages.
src/worker.js             Worker entry point: hands every request to the static assets
wrangler.jsonc            Cloudflare Worker config (name "blackfriday", assets from dist/)
scripts/check.mjs         Verifies every deal has complete copy and every internal link resolves
```

Generated pages: `/` (homepage), `/<category>/` (8 category pages), `/<category>/<slug>/` (one page per deal),
`/about/`, `/contact/`, `/editorial-policy/`, `/404.html`, `/sitemap.xml`, `/robots.txt` and `/llms.txt`. Category pages, "similar deals" links, counts,
structured data and the sitemap all come from `src/registry.mjs`, so a change there updates every page that shows it.

Deals listed in `ON_MAIN` (`src/registry.mjs`) are already covered by a full post on onlinedecoded.com. They stay in
the homepage and category listings, but their links point to that post, no page is built for them, they are left out of
the sitemap, and the build writes `dist/_redirects` with a 301 from each old `/<category>/<slug>/` URL to the post.

## Deploy on Cloudflare (Worker with static assets)

The site runs as the Cloudflare Worker **`blackfriday`**, configured by `wrangler.jsonc`: the files in `dist/`
are served directly, and unknown URLs get `dist/404.html` with a 404 status.

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** → `blogword/deals`.
2. Build settings: build command `npm run check && npm run build` (the Wrangler configuration also validates and builds before deploy), deploy command `npx wrangler deploy`.
3. Worker → **Settings** → **Domains & Routes** → add custom domain `blackfriday.onlinedecoded.com`
   (remove it from the old Cloudflare Pages project first).

The `name` in `wrangler.jsonc` must match the Worker's name in the dashboard (`blackfriday`), or the build fails.
In Worker **Settings → Builds**, select repository `blogword/deals`, production branch `worker-stack` (not `main`), root directory `/`, and enable automatic production builds. A push to `worker-stack` triggers a production build only if this Git integration is configured and active. Review the Builds and Deployments tabs for the latest commit and errors; retry a failed build rather than deleting the Worker.

**Alternatively, Cloudflare Pages** also works: build command `node build.mjs`, output directory `dist`.

## Local development

```bash
node scripts/check.mjs    # verify the registry and page copy agree
node build.mjs            # build into dist/
npx wrangler dev          # serve dist/ locally (Worker runtime)
```

## Editing deals

- **Change a discount, price or affiliate link:** edit the corresponding override in `src/offers.mjs`; edit the product summary in `src/registry.mjs`. The deal page,
  its category page, the homepage, "similar deals" and "alternatives" links, `llms.txt` and structured data all update.
- **Edit a deal page's copy:** edit its entry in `src/content/<category>.mjs`: `about`, `steps`, `features`,
  `pros`, `cons`, `alternatives` (`[slug, reason]`), `details`, `fit`, optional `check` and `refund`, `faqs`
  (`[question, answer]`) and `checked` (the "Details checked on…" note). Optional `title` and `meta` override the
  default page title and meta description.
- **Add a deal:** add it to `DEALS` in `src/registry.mjs` (the position sets its order on the homepage and category
  page), then write its copy in `src/content/<category>.mjs`.
- **Links inside copy:** `[aff|text]` links to the deal's affiliate URL, `[deal:slug|text]` to another deal page and
  `[cat:id|text]` to a category page. The build fails on unknown slugs.
- **Dates:** `SITE.checked` and `SITE.updated` in `src/registry.mjs` set the "Updated" dates and the sitemap's `lastmod`.

Run `node scripts/check.mjs && node build.mjs` before pushing.
