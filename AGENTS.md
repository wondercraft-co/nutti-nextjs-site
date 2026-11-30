<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Nutti rules

- **Flex first.** The flex (sachet, `sachetImage`) is the default product photo everywhere: tiles, heroes, share images, sitemap. Use `productImage()` from `src/components/molecules/ProductPage/catalog.ts`; it falls back to the jar only for flavors without a flex.
- **Metadata.** Every page builds metadata with `pageMetadata()` from `src/utils/seo.ts` (Next merges `openGraph` shallowly). Title ≤ 60 chars, description ≤ 160.
- **Share images** live in `public/og/`, built by `pnpm og:images` (`scripts/og-images.mts`). Keep each under 300KB or WhatsApp drops the preview.
- **i18n (next-intl).** Spanish URLs are unprefixed and must not change; English lives under `/en` with English slugs. Routes and public paths: `src/i18n/routing.ts` (`publishedLocales` gates which locales are live). UI strings: `messages/<locale>.json` (same keys in every file). Product page copy: `src/content/products/<locale>/`; a product's English slug and name live in `i18n` in `catalog.ts`, recipe tags in `recipeTagsFor()` (`src/utils/constants.ts`). Use `Link`/`getPathname` from `src/i18n/navigation.ts` with internal (Spanish folder) hrefs, never `next/link` or hand-built paths. Pages pass their per-locale versions (`alternates`) to both `pageMetadata()` and `MainLayout` so hreflang and the language switch agree.
- **English is US-facing.** Only the 4 flex flavors with an `i18n.en` entry exist in English. No Colombian label, INVIMA number or COP prices, and no disease or health-outcome claims in English copy.
- **Sanity languages.** Recipes have `language` (`en`, or unset/`es` for Spanish) and English ones point to the Spanish original via `translationOf`. Ingredients carry `nameEn`. English recipes come from `sanity/data/recipes-en.json` via `sanity/scripts/import-en-recipes.ts` (re-runnable). `NEXT_PUBLIC_SANITY_DATASET` and `SANITY_STUDIO_DATASET` (in `sanity/.env.development.local`, dev only) switch between `staging` and `production`.
