import type { APIRoute } from 'astro';
import { PRODUCTION_HOSTNAME } from '../lib/site';

export const prerender = true;

// On the production domain, allow crawling and advertise the sitemap.
// On any review/preview host, disallow everything so the unapproved site
// stays out of search results until launch.
export const GET: APIRoute = ({ site }) => {
  const indexable = site?.hostname === PRODUCTION_HOSTNAME;

  const body = indexable
    ? `User-agent: *
Allow: /

Sitemap: ${new URL('sitemap-index.xml', site).toString()}
`
    : `# Review build — not for indexing until the site is approved and live.
User-agent: *
Disallow: /
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
