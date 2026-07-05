# Zubacx.com Redesign — Design Spec

**Date:** 2026-07-05
**Status:** Approved

## Goal
Rebuild the Zubacx marketing website as a faster, more credible, better-structured
site using the **same content** as the current https://zubacx.com/. Built with
**Astro** (static output) and **Keystatic** (git-based CMS) so a non-technical
editor can manage services, news, careers, and offices.

## Decisions (locked)
- **Framework:** Astro 5, static (`output: 'static'`), zero-JS by default.
- **CMS:** Keystatic — local git-based, UI at `/keystatic`, content stored as
  MDX/JSON/YAML in the repo. No database, no external service.
- **Styling:** Tailwind CSS v4 with a design-token layer.
- **Hosting:** Portable static build, no host-specific lock-in (deployable to
  Netlify / Vercel / Cloudflare Pages / any static host).
- **Design language:** Modern enterprise-tech — deep navy base, electric-blue/cyan
  accent, warm neutrals, one CTA signal color. Self-hosted fonts (no CDN lock-in).

## Company facts (source content)
- **Name:** Zubacx. **Taglines:** "We Enable Possibilities", "Build. Secure. Optimize."
- **Positioning:** Pan-African B2B technology company, 17 years of experience.
- **Certifications:** PCI-DSS, Microsoft Solutions, ISO 9001:2015.
- **Head office:** Unit B2, 2nd Floor, Ridgeview Place, Ridgeways Road, Nairobi, Kenya.
- **Email:** info@zubacx.com  **Phone:** +254 723 128 888
- **Socials:** LinkedIn, Facebook, X (Twitter).

### Solution categories & solutions
- **Banking & Financial Solutions:** Digital Banking, Payment Solutions,
  AML & KYC Compliance, Queue Management, Cash Optimization.
- **Infrastructure & Power Solutions:** Power Solutions, Advanced Metering, Clean Power.
- **Security & Facility Management:** Airport Management, Network Infrastructure,
  Security Management.

### Core values / differentiators
Innovation, Expertise, Scalability, Reliability, Integrity.
Partnership pillars: Innovation, Trust, Growth, Impact.

### Industries served
Finance & Banking, Telecommunication, Government & Public Sector,
Manufacturing & Supply Chain, Healthcare, Retail & E-commerce, Power Solutions,
Airport Management.

### Regional offices (8)
Kenya (Nairobi, +254 723 128 888), Uganda (Kampala, +256 752 998 277),
Rwanda (Kigali, +250 796 177 359), Burundi (Bujumbura, +250 788 300 480/1),
Tanzania (Dar es Salaam, +255 689 654 690), Ghana (Accra, +233 267 874 747),
Ethiopia (Addis Ababa, +251 989 904 446), DR Congo (Kinshasa).

## Pages
1. **Home** — hero, 17-years strip, 3 solution pillars, why-choose-us (5 values),
   industries, certifications, pan-African presence, latest news, CTA band.
2. **About** — story, mission, vision, values, partnership pillars.
3. **Solutions** — index of 3 categories → per-solution detail pages.
4. **Industries** — 8 industries.
5. **News** — blog index → per-article pages.
6. **Careers** — intro + job listings + how to apply.
7. **Contact** — form, head office + 8 regional offices, socials.

## Content model (Keystatic)
Collections:
- `solutions`: name, slug, category, order, icon, summary, hero, body (MDX).
- `industries`: name, slug, order, icon, summary.
- `news`: title, slug, date, author, cover, excerpt, body (MDX).
- `careers`: title, slug, location, type, status, order, body (MDX).
- `offices`: country, slug, city, address, phone, order.

Singletons:
- `siteSettings`: email, phone, socials (linkedin/facebook/x), certifications.
- `homepage`: hero eyebrow/heading/subtext, section intros, stats, CTA copy.
- `about`: story, mission, vision, values[], pillars[].

## Components
Header (with solutions mega-menu), Footer, Hero, StatStrip, SolutionCard,
IndustryCard, NewsCard, OfficeCard, ValueCard, CTABand, SectionHeading,
BaseHead (SEO/OG), ContactForm.

## Cross-cutting
- SEO: per-page title/description, Open Graph, `@astrojs/sitemap`, robots.txt,
  JSON-LD Organization schema.
- Accessibility: semantic landmarks, visible focus, `prefers-reduced-motion`,
  color contrast AA, alt text.
- Performance: static HTML, self-hosted fonts, responsive images via Astro
  `<Image>`, minimal JS islands (mobile nav, mega-menu).

## Out of scope (YAGNI)
No auth/login, no e-commerce, no i18n, no external database, no server runtime.

## Success criteria
- `npm run build` produces a static site with all 7 page types.
- All source content present and editable through Keystatic at `/keystatic`.
- Responsive, accessible, and visibly more premium than the current site.
- No host-specific coupling in the build.
