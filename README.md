# Zubacx

The Zubacx marketing website — a fast, static site built with **Astro** and edited
through **Keystatic**, a lightweight git-based CMS.

## Tech stack

- **[Astro 5](https://astro.build)** — static site generator (zero JS by default)
- **[Keystatic](https://keystatic.com)** — git-based CMS, no database or server
- **[Tailwind CSS v4](https://tailwindcss.com)** — styling (via `@tailwindcss/postcss`)
- **Self-hosted fonts** — Space Grotesk + Inter (via Fontsource, no CDN)
- **TypeScript** throughout

The production build is 100% static and portable — deploy the `dist/` folder to
Netlify, Vercel, Cloudflare Pages, or any static host. There is no server runtime.

## Getting started

```bash
npm install
npm run dev        # http://localhost:4321
```

| Command           | Action                                             |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Start the dev server (and the CMS at `/keystatic`) |
| `npm run build`   | Build the static site to `dist/`                   |
| `npm run preview` | Preview the production build locally               |

## Editing content (the CMS)

Content is edited through Keystatic, which runs during local development:

1. Run `npm run dev`
2. Open **http://localhost:4321/keystatic**
3. Edit solutions, news, careers, industries, offices and site settings
4. Saving writes changes to files in `src/content/` — commit and push them

Because the CMS is git-based, every content change is a normal git commit. A push
to your host triggers a fresh static build. The `/keystatic` admin route is only
mounted in `dev` (see `astro.config.mjs`); the deployed site never exposes it.

## Content model

| Type       | Where                                    | Editable as        |
| ---------- | ---------------------------------------- | ------------------ |
| Solutions  | `src/content/solutions/*.mdx`            | Collection (MDX)   |
| News       | `src/content/news/*.mdx`                 | Collection (MDX)   |
| Careers    | `src/content/careers/*.mdx`              | Collection (MDX)   |
| Industries | `src/content/settings/industries.json`  | Singleton (list)   |
| Offices    | `src/content/settings/offices.json`     | Singleton (list)   |
| Site info  | `src/content/settings/site.json`        | Singleton          |
| Homepage   | `src/content/settings/home.json`        | Singleton          |
| About      | `src/content/settings/about.json`       | Singleton          |

The Keystatic schema lives in `keystatic.config.ts`; the Astro read/render schema
lives in `src/content.config.ts`.

## Project structure

```
src/
  components/   # Header, Footer, cards, Icon, SEO head, CTA band …
  content/      # CMS content (MDX + JSON)
  layouts/      # Base page layout
  lib/          # site.ts — shared data & helpers
  pages/        # Routes (home, about, solutions, news, careers, contact …)
  styles/       # global.css (Tailwind + design tokens)
public/         # favicon, OG image, robots.txt
```

## Deployment notes

- Set the canonical URL in `astro.config.mjs` (`site:`) before going live.
- The contact form opens the visitor's mail client (no backend). To capture
  submissions server-side, point the form at a service like Formspree or add a
  serverless function.
