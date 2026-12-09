# Manso Hamburguesería — v2 (2026-12-09)

Astro 7, statinė. Cloudflare Workers + Static Assets (`wrangler.jsonc`), deploy — Workers Builds iš GitHub.

- Hero: kadrų seka (burgeris susideda) — `src/components/ScrollSequence.astro`, kadrai `public/kino/burgeris/{d,m}`.
  Šaltiniai ir receptai: `astro-projektai/kino-studija` (saltiniai/manso, receptai/burgeris.md).
- Carta: `src/data/menu.ts` (kainos, ternera/buey, doble). Vaizdai `public/carta/*` — Nano Banana 3 pagal tikrą Manso burgerį.
- Tikros nuotraukos `public/fotos/*` — iš @manso_laduquesa reels.
- Pedido: krepšelis → WhatsApp žinutė (`src/components/Pedido.astro`).
- Kalbos: `/` ES, `/en/` EN (`src/data/site.ts`).
