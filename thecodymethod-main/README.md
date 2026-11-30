# The Cody Method

The site is an Astro static build. Page content is rendered as HTML at build time. React hydrates the navigation, home service carousel, conditions grid, and contact form.

## Local development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

`npm run build` writes the production site to `dist/`. Run `npm run preview` to serve that build locally.

## Production

Set the project root to this directory, run `npm run build`, and publish `dist/`. Serve directory indexes and the generated `404.html` with HTTP 404 for unknown routes. Remove any SPA fallback that rewrites missing URLs to the homepage. The parent `www/` directory is a prebuilt copy of the same Astro site for hosts that serve the repository’s existing publish directory. To regenerate it after a site change, run `node build.cjs --outDir ../www` from the repository root.

The canonical origin is set in `astro.config.mjs`. The build publishes `/robots.txt` and `/sitemap-index.xml` at that origin. Check both endpoints after deploying, along with the raw HTML of a core page, a service page, and a town page. Verify that Cloudflare's crawler settings permit the AI search and retrieval crawlers you want to reach.
