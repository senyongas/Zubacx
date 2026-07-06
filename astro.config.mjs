import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import node from '@astrojs/node';

// The public site is fully prerendered (static). Only Keystatic's admin UI
// (`/keystatic`) and its API (`/api/keystatic/*`) render on demand, so we ship a
// Node adapter to serve those two routes at runtime. Every content page still
// builds to static HTML — see the `prerender` defaults in Astro's static output.
//
// Swap the adapter for @astrojs/netlify or @astrojs/vercel to deploy the admin
// as serverless functions on those platforms instead; nothing else changes.
export default defineConfig({
  site: 'https://zubacx.com',
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  integrations: [react(), mdx(), sitemap(), keystatic()],
});
