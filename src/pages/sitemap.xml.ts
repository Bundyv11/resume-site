// sitemap.xml: every page in both languages, each pointing at its other-language twin.
import type { APIRoute } from 'astro';
import { SITE, swapLang } from '../site';
import { projectsOf } from '../lib';

export const GET: APIRoute = async () => {
  const paths = ['/', '/resume/', ...(await projectsOf('en')).map((p) => `/projects/${p.slug}/`)];
  const abs = (p: string) => new URL(p, SITE.url).href;
  const urls = paths.flatMap((p) => [p, swapLang(p, 'th')].map((loc) => `  <url>
    <loc>${abs(loc)}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(p)}"/>
    <xhtml:link rel="alternate" hreflang="th" href="${abs(swapLang(p, 'th'))}"/>
  </url>`));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
