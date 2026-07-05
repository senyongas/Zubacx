import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

// Keystatic injects on-demand routes for its admin UI, which would force the
// build to require a server adapter. We only need the admin locally, so we
// include the integration in `dev` only. The public site builds 100% static
// and is portable to any host. Editors run `npm run dev` and edit at /keystatic.
const isDev = process.argv.includes('dev');

export default defineConfig({
  site: 'https://zubacx.com',
  integrations: [
    react(),
    mdx(),
    sitemap(),
    ...(isDev ? [keystatic()] : []),
  ],
});
