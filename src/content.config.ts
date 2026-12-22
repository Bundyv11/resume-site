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
    /** Drawings for the page. `circuit` first: the page runs the full circuit story instead. */
    figures: z.array(z.enum(['grid', 'errors', 'circuit', 'route', 'field', 'pins', 'sfc', 'tcc', 'bot', 'midi', 'wifi'])).default([]),
    /** Put drawing n beside the n-th section of the write-up, instead of above it. */
    inline: z.boolean().default(false),
    photos: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() }))
      .default([]),
  }),
});

export const collections = { projects };
