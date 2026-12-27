import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { archivePaths } from './lib/site';

const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const labels = z
  .array(text)
  .min(1)
  .refine(
    (values) =>
      new Set(values.map((value) => value.toLowerCase())).size ===
      values.length,
    'Labels must be unique.',
  );
const https = z.url({ protocol: /^https$/ });
const publicImage = z.object({
  src: z
    .string()
    .regex(/^\/(?:images|project-images)\/[\w%/.-]+\.(?:png|jpe?g|webp)$/i),
  alt: text,
  caption: text.optional(),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    slug,
    title: text,
    summary: text,
    introduction: text.optional(),
    featuredSummary: text.optional(),
    subtitle: text.optional(),
    topics: labels,
    technologies: labels,
    status: z.enum(['draft', 'published']),
    featured: z.boolean().default(false),
    publishedOn: z.iso.date().optional(),
    cover: publicImage.optional(),
    repository: https.optional(),
    links: z.array(z.object({ label: text, href: https })).optional(),
  }),
});

const archive = defineCollection({
  loader: glob({ base: './src/content/archive', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: text,
    date: z.iso.date(),
    description: text,
    excerpt: text,
    tags: labels,
    technologies: labels,
    canonicalPath: z.enum(archivePaths),
    atomId: https,
    cover: publicImage,
  }),
});

export const collections = { projects, archive };
