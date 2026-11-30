<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Nutti rules

- **Flex first.** The flex (sachet, `sachetImage`) is the default product photo everywhere: tiles, heroes, share images, sitemap. Use `productImage()` from `src/components/molecules/ProductPage/catalog.ts`; it falls back to the jar only for flavors without a flex.
- **Metadata.** Every page builds metadata with `pageMetadata()` from `src/utils/seo.ts` (Next merges `openGraph` shallowly). Title ≤ 60 chars, description ≤ 160.
- **Share images** live in `public/og/`, built by `pnpm og:images` (`scripts/og-images.mts`). Keep each under 300KB or WhatsApp drops the preview.
