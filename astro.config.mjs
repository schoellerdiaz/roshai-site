import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Costanoa is static HTML under public/costanoa/, which the sitemap integration does not see.
const costanoa = fs.readdirSync('public/costanoa').filter((f) => f.endsWith('.html'))
  .map((f) => `https://roshai.co/costanoa/${f === 'index.html' ? '' : f}`);

export default defineConfig({
  site: 'https://roshai.co',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap({ customPages: costanoa })],
  build: { inlineStylesheets: 'auto' },
});
