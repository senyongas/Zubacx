import { config, fields, collection, singleton } from '@keystatic/core';
import { createElement } from 'react';

const categoryOptions = [
  { label: 'Banking & Financial Solutions', value: 'banking' },
  { label: 'Infrastructure & Power Solutions', value: 'infrastructure' },
  { label: 'Security & Facility Management', value: 'security' },
];

// Storage: edit locally against the filesystem in dev (no auth, instant), and
// commit through the GitHub App in production so the hosted admin writes back to
// the repo. Set PUBLIC_KEYSTATIC_REPO to "owner/name" in your deploy environment.
const repo = (import.meta.env.PUBLIC_KEYSTATIC_REPO ?? 'senyongas/Zubacx') as `${string}/${string}`;

const storage = import.meta.env.DEV
  ? ({ kind: 'local' } as const)
  : ({ kind: 'github', repo } as const);

export default config({
  storage,
  ui: {
    brand: {
      name: 'Zubacx CMS',
      mark: () =>
        createElement('img', {
          src: '/brand/zubacx-logo.png',
          alt: 'Zubacx',
          height: 22,
          style: { height: 22, width: 'auto' },
        }),
    },
    navigation: {
      Content: ['solutions', 'news', 'careers'],
      Company: ['industries', 'offices', 'partners'],
      Settings: ['siteSettings', 'homepage', 'about'],
    },
  },
  collections: {
    solutions: collection({
      label: 'Solutions',
      slugField: 'title',
      path: 'src/content/solutions/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Name' } }),
        category: fields.select({
          label: 'Category',
          options: categoryOptions,
          defaultValue: 'banking',
        }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
        icon: fields.text({ label: 'Icon key', description: 'lucide-style icon key used by the UI' }),
        summary: fields.text({ label: 'Summary', multiline: true }),
        featured: fields.checkbox({ label: 'Feature on homepage', defaultValue: false }),
        heroImage: fields.image({
          label: 'Hero image',
          directory: 'public/images/solutions',
          publicPath: '/images/solutions/',
        }),
        body: fields.mdx({ label: 'Body' }),
      },
    }),
    news: collection({
      label: 'News',
      slugField: 'title',
      path: 'src/content/news/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Date', defaultValue: { kind: 'today' } }),
        author: fields.text({ label: 'Author', defaultValue: 'Zubacx' }),
        excerpt: fields.text({ label: 'Excerpt', multiline: true }),
        cover: fields.image({
          label: 'Cover image',
          directory: 'public/images/news',
          publicPath: '/images/news/',
        }),
        body: fields.mdx({ label: 'Body' }),
      },
    }),
    careers: collection({
      label: 'Careers',
      slugField: 'title',
      path: 'src/content/careers/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Role title' } }),
        location: fields.text({ label: 'Location', defaultValue: 'Nairobi, Kenya' }),
        type: fields.select({
          label: 'Employment type',
          options: [
            { label: 'Full-time', value: 'full-time' },
            { label: 'Part-time', value: 'part-time' },
            { label: 'Contract', value: 'contract' },
            { label: 'Internship', value: 'internship' },
          ],
          defaultValue: 'full-time',
        }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Open', value: 'open' },
            { label: 'Closed', value: 'closed' },
          ],
          defaultValue: 'open',
        }),
        order: fields.integer({ label: 'Order', defaultValue: 0 }),
        body: fields.mdx({ label: 'Description' }),
      },
    }),
  },
  singletons: {
    siteSettings: singleton({
      label: 'Site Settings',
      path: 'src/content/settings/site',
      format: { data: 'json' },
      schema: {
        email: fields.text({ label: 'Email', defaultValue: 'info@zubacx.com' }),
        phone: fields.text({ label: 'Phone', defaultValue: '+254 723 128 888' }),
        headOffice: fields.text({ label: 'Head office address', multiline: true }),
        linkedin: fields.url({ label: 'LinkedIn URL' }),
        facebook: fields.url({ label: 'Facebook URL' }),
        x: fields.url({ label: 'X (Twitter) URL' }),
        certifications: fields.array(
          fields.object({
            name: fields.text({ label: 'Certification' }),
          }),
          { label: 'Certifications', itemLabel: (p) => p.fields.name.value },
        ),
      },
    }),
    homepage: singleton({
      label: 'Homepage',
      path: 'src/content/settings/home',
      format: { data: 'json' },
      schema: {
        heroEyebrow: fields.text({ label: 'Hero eyebrow' }),
        heroHeading: fields.text({ label: 'Hero heading', multiline: true }),
        heroSubtext: fields.text({ label: 'Hero subtext', multiline: true }),
        heroPrimaryCta: fields.text({ label: 'Primary CTA label' }),
        heroSecondaryCta: fields.text({ label: 'Secondary CTA label' }),
        statYears: fields.text({ label: 'Stat: years' }),
        statCountries: fields.text({ label: 'Stat: countries' }),
        statIndustries: fields.text({ label: 'Stat: industries' }),
        solutionsIntro: fields.text({ label: 'Solutions section intro', multiline: true }),
        whyIntro: fields.text({ label: 'Why-choose-us intro', multiline: true }),
        ctaHeading: fields.text({ label: 'Closing CTA heading', multiline: true }),
        ctaSubtext: fields.text({ label: 'Closing CTA subtext', multiline: true }),
      },
    }),
    about: singleton({
      label: 'About Page',
      path: 'src/content/settings/about',
      format: { data: 'json' },
      schema: {
        intro: fields.text({ label: 'Intro', multiline: true }),
        story: fields.text({ label: 'Story', multiline: true }),
        mission: fields.text({ label: 'Mission', multiline: true }),
        vision: fields.text({ label: 'Vision', multiline: true }),
        values: fields.array(
          fields.object({
            title: fields.text({ label: 'Title' }),
            description: fields.text({ label: 'Description', multiline: true }),
          }),
          { label: 'Core values', itemLabel: (p) => p.fields.title.value },
        ),
        pillars: fields.array(
          fields.object({
            title: fields.text({ label: 'Title' }),
            description: fields.text({ label: 'Description', multiline: true }),
          }),
          { label: 'Partnership pillars', itemLabel: (p) => p.fields.title.value },
        ),
      },
    }),
    industries: singleton({
      label: 'Industries',
      path: 'src/content/settings/industries',
      format: { data: 'json' },
      schema: {
        items: fields.array(
          fields.object({
            name: fields.text({ label: 'Name' }),
            icon: fields.text({ label: 'Icon key' }),
            summary: fields.text({ label: 'Summary', multiline: true }),
          }),
          { label: 'Industries', itemLabel: (p) => p.fields.name.value },
        ),
      },
    }),
    offices: singleton({
      label: 'Offices',
      path: 'src/content/settings/offices',
      format: { data: 'json' },
      schema: {
        items: fields.array(
          fields.object({
            country: fields.text({ label: 'Country' }),
            city: fields.text({ label: 'City' }),
            address: fields.text({ label: 'Address', multiline: true }),
            phone: fields.text({ label: 'Phone' }),
            headOffice: fields.checkbox({ label: 'Head office', defaultValue: false }),
          }),
          { label: 'Offices', itemLabel: (p) => p.fields.country.value },
        ),
      },
    }),
    partners: singleton({
      label: 'Partners',
      path: 'src/content/settings/partners',
      format: { data: 'json' },
      schema: {
        heading: fields.text({ label: 'Section heading', defaultValue: 'Trusted technology partners' }),
        intro: fields.text({
          label: 'Section intro',
          multiline: true,
          defaultValue:
            'We deliver alongside the world-class technology brands our clients already trust.',
        }),
        items: fields.array(
          fields.object({
            name: fields.text({ label: 'Partner name' }),
            logo: fields.image({
              label: 'Logo',
              directory: 'public/brand/partners',
              publicPath: '/brand/partners/',
            }),
            url: fields.url({ label: 'Website (optional)' }),
          }),
          { label: 'Partners', itemLabel: (p) => p.fields.name.value },
        ),
      },
    }),
  },
});
