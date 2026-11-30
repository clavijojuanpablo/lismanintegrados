// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://grupolismanintegrados.com',
  trailingSlash: 'always',
  // Keeps the URL that WordPress already redirects.
  redirects: { '/inicio/': '/' },
  integrations: [
    sitemap({
      // Archives, maintenance and paginated listings stay out of the sitemap.
      filter: (page) => !/\/(404|mantenimiento|inicio|category|author|\d{4}|publicaciones\/\d+)\//.test(page),
    }),
  ],
});
