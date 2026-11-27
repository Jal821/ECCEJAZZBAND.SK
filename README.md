# eccejazzband.sk

Website of Ecce Jazz Band: a Vite + React + Tailwind single-page site in Slovak (`/`), English (`/en/`) and German (`/de/`).

## Local development

```sh
npm install
npm run dev            # http://localhost:8080
```

## Build

`npm run build` runs `vite build` and then `scripts/postbuild.mjs`, which writes
`dist/en/index.html`, `dist/de/index.html` (each with its own language, title,
description and canonical URL) and `dist/404.html`. GitHub Pages has no
single-page-app fallback, so these files make `/en/` and `/de/` load directly.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and
publishes `dist/` to the `gh-pages` branch served at https://eccejazzband.sk.

## Content

- Concerts: `src/data/events.ts` (edit on GitHub, the site redeploys automatically)
- Page text in all three languages: `src/lib/i18n.tsx`
- Members, single and streaming links, contact details: `src/pages/Index.tsx`
- Sitemap: `public/sitemap.xml`
