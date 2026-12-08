// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Troque pelo domínio final quando publicar (ex.: https://luanamendes.com.br)
  site: 'https://example.com',

  build: {
    // Nada de CSS embutido na página: permite uma Content-Security-Policy
    // sem 'unsafe-inline' (veja public/_headers e vercel.json).
    inlineStylesheets: 'never',
  },

  vite: {
    build: {
      // Mesmo motivo: scripts sempre em arquivo separado, nunca inline.
      assetsInlineLimit: 0,
    },
  },
});
