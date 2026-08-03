import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const LANGS = ['en', 'ru', 'es', 'de', 'fr'] as const;

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    lang: z.enum(LANGS),
    translationKey: z.string(),
    tags: z.array(z.string()).default([]),
    // Root-relative path used as the hero and og:image.
    image: z.string().optional(),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    lang: z.enum(LANGS),
    tags: z.array(z.string()).default([]),
    // Before and after assets, root-relative paths in /public.
    png: z.string(),
    svg: z.string(),
    // Optional explicit og:image, defaults to the PNG.
    image: z.string().optional(),
  }),
});

export const collections = { blog, gallery };
