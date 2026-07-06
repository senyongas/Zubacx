import site from '../content/settings/site.json';
import home from '../content/settings/home.json';
import about from '../content/settings/about.json';
import industries from '../content/settings/industries.json';
import offices from '../content/settings/offices.json';
import partners from '../content/settings/partners.json';

// The real production hostname. The site is only marked indexable when served
// from here; every other host (the temporary review domain, Netlify preview
// URLs, localhost) is served `noindex` so it stays out of search results until
// launch. See BaseHead.astro and src/pages/robots.txt.ts.
export const PRODUCTION_HOSTNAME = 'zubacx.com';

export const siteSettings = site;
export const homepage = home;
export const aboutContent = about;
export const industryList = industries.items;
export const officeList = offices.items;
export const partnersContent = partners;
export const partnerList = partners.items;

// Keystatic's image field stores a bare filename; hand-authored entries may use
// a full public path. Normalise either form to a usable URL.
export function partnerLogoSrc(logo: string): string {
  return logo.startsWith('/') || logo.startsWith('http')
    ? logo
    : `/brand/partners/${logo}`;
}

export type CategoryKey = 'banking' | 'infrastructure' | 'security';

export const categories: Record<
  CategoryKey,
  { label: string; short: string; blurb: string; icon: string }
> = {
  banking: {
    label: 'Banking & Financial Solutions',
    short: 'Banking & Fintech',
    blurb:
      'Digital banking, payments, compliance and cash intelligence built for African financial institutions.',
    icon: 'landmark',
  },
  infrastructure: {
    label: 'Infrastructure & Power Solutions',
    short: 'Infrastructure & Power',
    blurb:
      'Resilient connectivity, smart metering and clean power that keep critical operations running.',
    icon: 'zap',
  },
  security: {
    label: 'Security & Facility Management',
    short: 'Security & Facilities',
    blurb:
      'Integrated security, network and facility systems for airports, enterprises and public infrastructure.',
    icon: 'shield-check',
  },
};

export const categoryOrder: CategoryKey[] = ['banking', 'infrastructure', 'security'];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Industries', href: '/industries' },
  { label: 'About', href: '/about' },
  { label: 'News', href: '/news' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
];

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
