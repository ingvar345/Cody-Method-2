import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://thecodymethod.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [react(), sitemap()],
});
