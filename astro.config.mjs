import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Passe site/base an, falls eine eigene Domain verwendet wird.
export default defineConfig({
  site: 'https://rainerskater.github.io',
  base: '/iscs-website',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } },
    }),
  ],
});
