import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Configurable production URL & base path for GitHub Pages or custom domain.
// Default assumes project site on GitHub Pages; override via SITE_URL and BASE_PATH env vars.
const site = process.env.SITE_URL || 'https://adrianmogielnicki.github.io';
const path = (process.env.BASE_PATH || '/').replace(/^\/+|\/+$/g, '');
const base = path ? `/${path}/` : '/';
if (new URL(site).pathname !== '/' || /[?#]/.test(site)) {
  throw new Error('Use an origin for SITE_URL and put the deployment path in BASE_PATH.');
}

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          pl: 'pl',
        },
      },
      filter: (page) => !page.endsWith('/404/'),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: true,
    },
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
