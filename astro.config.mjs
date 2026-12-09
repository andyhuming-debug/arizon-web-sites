import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const siteUrl =
  process.env.SITE_ID === 'chinahrd'
    ? 'https://chinahrd.club'
    : 'https://training-manager.com';

export default defineConfig({
  site: siteUrl,
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
