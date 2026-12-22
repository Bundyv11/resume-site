// @ts-check
import { defineConfig } from 'astro/config';

// The site lives on its own subdomain so chaiwatgo.com stays as it is.
// Change SITE_URL here and in public/CNAME if the subdomain changes.
const SITE_URL = 'https://resume.chaiwatgo.com';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
