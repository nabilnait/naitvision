import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// /voorwaarden is only listed once `showTerms: true` in src/content/site.ts.
const showTerms = /showTerms:\s*true/.test(readFileSync(new URL('./src/content/site.ts', import.meta.url), 'utf8'));

// Set SITE_URL in Cloudflare Pages once the domain is known.
const site = process.env.SITE_URL || 'https://naitvision.be';

export default defineConfig({
  site,
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'never',
  build: { format: 'file' },
  i18n: {
    defaultLocale: 'nl',
    locales: ['nl'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') && (showTerms || !page.includes('/voorwaarden')) })],
});
