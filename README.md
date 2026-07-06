# Zubacx

The Zubacx marketing website — a fast, static site built with **Astro** and edited
through **Keystatic**, a lightweight git-based CMS.

## Tech stack

- **[Astro 5](https://astro.build)** — site generator (zero JS by default)
- **[Keystatic](https://keystatic.com)** — git-based CMS with a hosted admin UI
- **[Tailwind CSS v4](https://tailwindcss.com)** — styling (via `@tailwindcss/postcss`)
- **[@astrojs/node](https://docs.astro.build/en/guides/integrations-guide/node/)** — serves the admin routes at runtime
- **Self-hosted fonts** — Space Grotesk + Inter (via Fontsource, no CDN)
- **TypeScript** throughout

Every public page is prerendered to static HTML (`dist/client/`). Only the
Keystatic admin (`/keystatic`) and its API (`/api/keystatic/*`) render on demand,
served by a small Node server (`dist/server/`). So the marketing site stays fast
and static while editors get a real hosted CMS.

## Getting started

```bash
npm install
npm run dev        # http://localhost:4321  ·  CMS at /keystatic
```

| Command           | Action                                                  |
| ----------------- | ------------------------------------------------------- |
| `npm run dev`     | Dev server + CMS at `/keystatic` (local file storage)   |
| `npm run build`   | Build to `dist/` (static `client/` + `server/` runtime) |
| `npm run preview` | Preview the production build locally                    |
| `npm run start`   | Run the built Node server (`dist/server/entry.mjs`)     |

## Editing content (the CMS)

The Keystatic admin lives at **`/keystatic`**. It behaves differently by
environment, on purpose:

- **Locally (`npm run dev`)** — uses **local file storage**. No login, no setup:
  edits write straight to `src/content/`, which you then commit like any change.
- **In production** — uses **GitHub storage**. Editors open
  `https://<your-site>/keystatic`, sign in with GitHub, and **Save** commits the
  change to the repo. That push triggers a rebuild, so the live site updates.

Either way, content is just files in git — every edit is a normal commit with full
history. See [Hosting the admin](#hosting-the-admin-github-login) to enable the
production experience.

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

## Hosting the admin (GitHub login)

To give non-technical editors the browser-based CMS in production, Keystatic uses
a **GitHub App** to authenticate them and commit their edits. Set this up once.

### 1. Put the repo on GitHub

```bash
git remote add origin git@github.com:<owner>/zubacx.git
git push -u origin main
```

### 2. Create the GitHub App with Keystatic's wizard

Keystatic can generate the app for you:

1. Run `npm run dev` and open **http://localhost:4321/keystatic/setup**.
   (Temporarily set `storage` to GitHub — or just follow the on-screen flow — and
   Keystatic walks you through creating the app.)
2. Approve the app on GitHub and install it on the `zubacx` repo.
3. Keystatic hands back four values. Put them in your host's environment (and in a
   local `.env` if you want to test GitHub mode locally). See [`.env.example`](.env.example):

   | Variable | What it is |
   | --- | --- |
   | `PUBLIC_KEYSTATIC_REPO` | `owner/name` of the repo (e.g. `seven-fifteen/zubacx`) |
   | `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | the GitHub App's slug |
   | `KEYSTATIC_GITHUB_CLIENT_ID` | GitHub App client ID |
   | `KEYSTATIC_GITHUB_CLIENT_SECRET` | GitHub App client secret |
   | `KEYSTATIC_SECRET` | random string — `openssl rand -hex 32` |

   > Storage is chosen automatically: **local** in `dev`, **GitHub** in production
   > (see `keystatic.config.ts`). You don't edit the config for normal use.

### 3. Deploy

The build produces a static site **and** a Node server for the admin:

```bash
npm run build       # → dist/client (static) + dist/server (admin runtime)
npm run start       # serves both;  HOST=0.0.0.0 PORT=8080 npm run start
```

Deploy anywhere Node runs — Render, Railway, Fly.io, a container/VPS — with the
five env vars above set. The public pages are served from `dist/client` as static
files; `/keystatic` and `/api/keystatic/*` run on the Node server.

**Prefer serverless?** Swap the adapter in `astro.config.mjs` from `@astrojs/node`
to `@astrojs/netlify` or `@astrojs/vercel` (`npm i @astrojs/vercel`) and deploy to
that platform — static pages go to the CDN, the admin routes become functions. No
other code changes are needed.

### How an edit flows

```
editor saves in /keystatic  →  commit to GitHub  →  host rebuild  →  live site
```

## Deployment notes

- Set the canonical URL in `astro.config.mjs` (`site:`) before going live.
- The contact form opens the visitor's mail client (no backend). To capture
  submissions server-side, point the form at a service like Formspree or add a
  serverless function.
- Keep `.env` out of git (already in `.gitignore`); set secrets in your host's
  dashboard instead.
