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
    /** Role, place and dates, one line each. */
    context: z.union([z.string(), z.array(z.string())]).transform((c) => (Array.isArray(c) ? c : [c])),
    summary: z.string(),
    order: z.number(),
    /** Scroll story at the top of the page, and the same drawing pinned beside the write-up. Without it the page shows `figures`. */
    story: z.enum(['circuit', 'event', 'plc', 'avr', 'ac']).optional(),
    /** Drawings for pages without a story. */
    figures: z.array(z.enum(['grid', 'errors', 'circuit', 'route', 'field', 'pins', 'sfc', 'tcc', 'bot', 'midi', 'wifi'])).default([]),
    /** Put drawing n beside the n-th section of the write-up, instead of above it. */
    inline: z.boolean().default(false),
    photos: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() }))
      .default([]),
  }),
});

export const collections = { projects };
