This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

Requires Node >=22.12 and pnpm (version pinned in `packageManager`; `corepack enable` picks it up).

```bash
pnpm install
pnpm dev
```

Sanity Studio lives in `sanity/` as a separate pnpm project (own lockfile): `cd sanity && pnpm install && pnpm dev`.

## Sanity content & caching

- All site queries live in `src/sanity/` (`recipes.ts`, `stores.ts`). Fetch through `sanityFetch` with `tags` listing every document type the query reads, including dereferenced ones.
- Pages stay cached until content changes: a Sanity webhook hits `/api/revalidate`, which calls `revalidateTag(<_type>)`. A 1-day timer is the backstop.
- Webhook (sanity.io/manage → API → Webhooks): URL `https://www.nutti.co/api/revalidate`, POST, triggers create/update/delete, projection `{_type}`, secret = `SANITY_REVALIDATE_SECRET` (also set in Vercel env).
- Images from Sanity render with `SanityImage` (resized by Sanity's CDN).
- Local drafts: `SANITY_SHOW_DRAFTS=true` + `SANITY_READ_TOKEN` (Viewer) in `.env.local`.

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
