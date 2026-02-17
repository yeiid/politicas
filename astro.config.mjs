// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://ecoraices-politicas.vercel.app',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
