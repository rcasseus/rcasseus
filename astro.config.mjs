import { defineConfig, envField } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// GitHub's Pages action fills in SITE and BASE_PATH during a deploy, so the
// same code works at <user>.github.io/<repo> and at www.rcasseus.com.
export default defineConfig({
  site: (process.env.SITE || 'https://www.rcasseus.com').replace('http://', 'https://'),
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'never',
  build: { format: 'file' }, // keeps /about and /work/... exactly as on the old site
  integrations: [mdx(), sitemap()],
  env: {
    schema: {
      // Set in .env locally, and as a repository variable on GitHub.
      PUBLIC_CONTACT_EMAIL: envField.string({ context: 'client', access: 'public', includes: '@' }),
    },
  },
});
