import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  integrations: [
    tailwind(),
    // Sitemap for search engines and AI crawlers. The guide thank-you page is left out.
    sitemap({ filter: (page) => !page.includes('/guide/thanks') && !page.includes('/church-ai-policy-template/thanks') && !page.includes('/links'), lastmod: new Date() }),
  ],
  site: 'https://joshuaspence.co',
});
