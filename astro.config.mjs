import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lanceloy.github.io',
  base: '/HongtaoYu.github.io',
  trailingSlash: 'always',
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
      filter: (page) => page !== 'https://lanceloy.github.io/HongtaoYu.github.io/',
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
