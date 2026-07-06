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
export default defineConfig({
  site: 'https://zubacx.com',
  output: 'static',
  adapter: netlify(),
  integrations: [react(), mdx(), sitemap(), keystatic()],
});
