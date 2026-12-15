import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import icon from 'astro-icon';
import { SITE_URL } from './site.config.mjs';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      filter: page => !/\/(rss\.xml|sw\.js|404\/?)$/.test(page),
      changefreq: 'monthly',
      lastmod: new Date(),
      serialize(item) {
        // Accueil et dossiers phares en tête de priorité.
        if (item.url === `${SITE_URL}/`) return { ...item, priority: 1.0, changefreq: 'weekly' };
        if (
          /\/projets\/(modulis|odoo-migration|karaavel|infra-reseaux|santecam|voxia)\/$/.test(
            item.url
          )
        )
          return { ...item, priority: 0.9 };
        return { ...item, priority: 0.7 };
      },
    }),
    tailwind({ applyBaseStyles: false }),
    icon({ include: { lucide: ['*'] } }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
