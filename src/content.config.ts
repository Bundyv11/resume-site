import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project per language: src/content/projects/<lang>/<slug>.md
// Adding a file adds a project page and a breaker on the single-line diagram.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    breaker: z.string(),
    tag: z.string(),
    context: z.string(),
    summary: z.string(),
    order: z.number(),
    /** Drawing for the page: the charge-lamp page runs the full circuit story instead. */
    figure: z.enum(['grid', 'errors', 'circuit', 'route', 'field', 'pins', 'sfc', 'tcc']).optional(),
    photos: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() }))
      .default([]),
  }),
});

export const collections = { projects };
