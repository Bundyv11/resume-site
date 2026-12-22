import { getCollection } from 'astro:content';
import type { Lang } from './site';

/** Projects of one language, in breaker order. Entry ids look like "en/avr-timers". */
export async function projectsOf(lang: Lang) {
  const all = await getCollection('projects', (e) => e.id.startsWith(lang + '/'));
  return all
    .map((e) => ({ ...e, slug: e.id.slice(lang.length + 1) }))
    .sort((a, b) => a.data.order - b.data.order);
}
