// @ts-check
import { defineConfig } from 'astro/config';

// 2026-12-09: Manso Hamburguesería v2 — kino-studija scroll animacija (burgeris susideda) + nauja carta.
// Statinė svetainė, Cloudflare Workers + Static Assets (wrangler.jsonc), kaip balticlinic.
export default defineConfig({
  site: 'https://manso-astro.pgrantas.workers.dev',
  build: { inlineStylesheets: 'always' },
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
});
