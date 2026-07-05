import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const solutions = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/solutions' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['banking', 'infrastructure', 'security']),
    order: z.number().default(0),
    icon: z.string().default('sparkles'),
    summary: z.string().default(''),
    featured: z.boolean().default(false),
    heroImage: z.string().nullable().optional(),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    author: z.string().default('Zubacx'),
    excerpt: z.string().default(''),
    cover: z.string().nullable().optional(),
  }),
});

const careers = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/careers' }),
  schema: z.object({
    title: z.string(),
    location: z.string().default('Nairobi, Kenya'),
    type: z.enum(['full-time', 'part-time', 'contract', 'internship']).default('full-time'),
    status: z.enum(['open', 'closed']).default('open'),
    order: z.number().default(0),
  }),
});

export const collections = { solutions, news, careers };
