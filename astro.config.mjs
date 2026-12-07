import { defineConfig } from 'astro/config';

// GitHub Pages serves this repo at https://sentidos-co.github.io/mineralshow/
// When a custom domain (e.g. mineralgardenshow.com) is pointed at it,
// set SITE_URL to that domain and SITE_BASE to "/" in .github/workflows/deploy.yml.
export default defineConfig({
  site: process.env.SITE_URL || 'https://sentidos-co.github.io',
  base: process.env.SITE_BASE || '/mineralshow',
  trailingSlash: 'ignore',
});
