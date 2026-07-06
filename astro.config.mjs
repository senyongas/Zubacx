import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import netlify from '@astrojs/netlify';

// The public site is fully prerendered (static, served from Netlify's CDN).
// Only Keystatic's admin UI (`/keystatic`) and its API (`/api/keystatic/*`)
// render on demand — the Netlify adapter turns those into serverless functions.
//
// To run the admin on a plain Node host instead, swap this adapter for
// @astrojs/node ({ mode: 'standalone' }); no other code changes are needed.
// Temporary review domain until the client approves the site. Switch this to
// `https://zubacx.com` at launch — canonical URLs, sitemap, Open Graph tags and
// search-engine indexing all key off this value (see PRODUCTION_HOSTNAME in
// src/lib/site.ts: the site stays `noindex` on any non-production domain).
export default defineConfig({
  site: 'https://zubacx.cloudandpillar.tech',
  output: 'static',
  adapter: netlify(),
  integrations: [react(), mdx(), sitemap(), keystatic()],
});
