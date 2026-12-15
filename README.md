# CHRONOS — Explore the Past. Understand the Present.

Bilingual (EN default, ID) static digital historical encyclopedia. Astro (SSG) + Tailwind v4 + GSAP + Fuse.js + Leaflet + Lucide. No database, backend, auth or external API.

## Run
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```
Deploy: import the repo in Vercel (framework Astro, `vercel.json` included). Change `site` in `astro.config.mjs` and `SITE` in `src/lib/i18n.ts` if the domain differs from `chronos.vercel.app`.

## Structure
- `src/content/{civilizations,events,figures,periods,themes}/{en,id}.json` — article text per language (zod-validated in `src/content.config.ts`). The build fails if a translation is missing.
- `src/data/entries.json` — language-neutral metadata: slugs, period, themes, dates, coordinates, related ids.
- `src/data/{timeline,themes,navigation,gallery,atlas,on-this-day,references}.json` — supporting data.
- `src/pages/[lang]/…` — routes under `/en/` and `/id/`; `search-index.json` is generated per language.
- `src/lib/i18n.ts` — UI strings. `src/lib/motifs.ts` — original SVG motifs used for plates.
- `public/icons` — logo set (horizontal, symbol, mono, light, favicon, OG).

## Adding content
1. Add the item to `en.json` and `id.json` of its collection (same `id`).
2. Add its metadata to `src/data/entries.json` (slug per language, period, themes, date, coords, motif, related).
3. Optionally add a reading list in `references.json`. Run `npm run build`.

## Adding real images
Put licensed files in `public/images/…` and add an entry to `gallery.json` with creator, source, license and date. Only add images whose license is verified.

## Honest limitations of this edition
- Articles are condensed (about 400–600 words per language), shorter than a full encyclopedia entry.
- No photographs: the gallery and article plates are original CHRONOS illustrations, labeled as such. Paintings, archival photography and museum categories await verified open-license images.
- Atlas empire outlines are schematic approximations; the debated extents of Srivijaya and Majapahit are not drawn.
- Content is stored as structured JSON rather than MD/MDX, and there is no `relationships.json` (relations are in `entries.json`).
- References are well-known published books plus links to the home pages of Britannica, World History Encyclopedia, UNESCO and the Met; no deep links were invented. Content should be reviewed by a subject expert before being treated as authoritative.
