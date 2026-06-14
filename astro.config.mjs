// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // URL de production — sert aux URLs canoniques, à l'Open Graph et au sitemap.
  // À adapter au domaine final si différent.
  site: 'https://porters.fr',
  trailingSlash: 'ignore',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});
