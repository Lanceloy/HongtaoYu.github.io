import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lanceloy.github.io',
  base: '/HongtaoYu.github.io',
  integrations: [
    tailwind(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          de: 'de',
          zh: 'zh-CN',
        },
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
