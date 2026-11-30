---
name: wrapup
description: End-of-task quality pass over the current change. Run as /wrapup when work is done, before committing.
disable-model-invocation: true
---

Never touch the git index. No commit, no push, no stash, no checkout/restore. Juan commits.

An agent that commits or opens a PR at Juan's request runs step 9's gates first. A red gate stops the commit and goes into the report.

1. **Scope.** `git status` + `git diff master` (working tree vs `master`; untracked files count). List changed files; review only those. Write one line naming the task from the conversation: the Spec for step 5. Files outside the task go in the report, untouched.
2. **Reuse.** For every new helper, hook, component, query, type: grep `src/utils/`, `src/sanity/`, `src/components/atoms/`, `src/components/molecules/` for an existing equivalent. No shadcn here: reuse atoms/molecules and Radix primitives (`@radix-ui/*`). Icons from `lucide-react`. Recipe cards render through `RecipesList`; Sanity images through `SanityImage`; product data from `src/components/molecules/ProductPage/catalog.ts`.
3. **Standards.** Walk the diff against `~/projects/AGENTS.md` (Juan's global rules) and `AGENTS.md` (Next 16: read `node_modules/next/dist/docs/` before Next APIs). Invariants a diff review misses:
   - sanity data: queries live in `src/sanity/` and go through `sanityFetch` with `tags` listing every `_type` read, dereferenced ones included (`ingredient->` ⇒ `ingredient`). New type ⇒ add it to `CACHE_TAGS`. Projections fetch only rendered fields, never `...`. User input reaches GROQ as `$params`, never string interpolation. Shapes in `src/sanity/types.ts` match the projection.
   - caching: no `export const revalidate`, `cache: "no-store"` or `dynamic` on pages; freshness comes from the webhook (`src/app/api/revalidate/route.ts`). Server Components by default; client components only for interactivity.
   - studio: `sanity/schemas/` change ⇒ projections and `src/sanity/types.ts` updated in the same change.
   - boundaries: no `as` casts, no `any`, external data narrowed with type guards.
   - SEO: canonical/OG URLs built from `SITE_URL`; new public route added to `src/app/sitemap.ts`; JSON-LD stays valid.
   - UI: Tailwind only, mobile-first, `motion-reduce:` on animations, Spanish copy with correct accents, external links `rel="noopener noreferrer"`. Radix exit animations need keyframes named differently from the enter ones.
   - perf: no scroll/resize handler that sets state every event (rAF + set on change, passive listener).
4. **Security.** Diff only; manifests changed ⇒ dependency graph too.
   - Dependencies: `pnpm audit --audit-level=moderate` when `package.json`/`pnpm-lock.yaml` (or `sanity/` equivalents) changed.
   - Secrets: grep added lines for tokens, keys, connection strings, `.env` content. `SANITY_READ_TOKEN`, `SANITY_REVALIDATE_SECRET` never get `NEXT_PUBLIC_`. New env vars documented by name in `README.md`.
   - Exposure: new route handler validates input and authenticates callers (webhooks verify signature via `@sanity/webhook`); no error detail or token in responses; `/api/og` input length-bounded; new image hosts added to `images.remotePatterns` in `next.config.js` only when needed.
   - Specialists, parallel, only when the diff touches the surface, changed files only, report `file:line` + severity + one-line fix, edit nothing: route handlers / webhooks → `security-review`; config, env, cache or auth design → `sharp-edges`. Docs/config-only diff: skip and say so.
5. **Review.** Invoke `code-review` with args: `fixed point: master. Review only these files: <files>. Include uncommitted and untracked changes. Spec: <task line>.` React/Next perf in the diff: also check against `vercel-react-best-practices`. Fixes wait for the closing question.
6. **Docs sync.** Changed behavior ⇒ edit its doc in place: `README.md` (setup, env vars, Sanity caching/webhook), `AGENTS.md` (new repo rule). Docs hold decisions, invariants, traps, external facts. Current truth only: no dated entries, no history. Every backticked path exists.
7. **Comments and prose, three passes** over comments added/changed and `.md` touched:
   1. Delete: comments the code explains, banners, restated signatures, history ("used to", "previously", "legacy", "after refactor"), what we don't do, task/PR refs. Test: makes sense in a brand-new repo?
   2. `humanizer` skill over survivors. No contrastive negation ("X, not Y").
   3. Compress: extremely concise, sacrifice grammar. Undo words humanizer added.
   Keep hidden constraints, subtle invariants, specific bug workarounds.
8. **Clean tree.** Delete only scratch files this session created (screenshots, one-off scripts, temp `.mjs` in `sanity/`). Pre-existing untracked files are Juan's: list them.
9. **Gates, last, after every edit.** No CI: these and the Vercel build are the only checks before merge.
   - `pnpm lint`
   - `pnpm exec tsc --noEmit -p .`
   - `cd sanity && pnpm lint` when `sanity/` changed
   - `pnpm build` when routes, layouts, `next.config.js`, data fetching or server/client boundaries changed. Check the route table: pages stay `○`/`●` with `1d` revalidate; an unexpected `ƒ` means something went dynamic.
   - `pnpm audit --audit-level=moderate` when manifests changed
   - UI change: `agent-browser --headed`, mobile (390px) and desktop (1280px). Never start the dev server; if it is not running, `pnpm build && pnpm exec next start -p 3999`, then kill it. Measure layout claims (gaps, alignment) with `eval`, and judge screenshots against what Juan asked for.
   - Grep added lines for `eslint-disable`, `@ts-ignore`, `@ts-expect-error`, `any`, `!` assertions, `as ` casts, `console.log`, `debugger`. Each suppression needs Juan's approval. Fix causes; never suppress to pass.
10. **Report.** Terse: findings ranked (review + security), standards auto-fixed vs needing a decision, gate result per command, docs touched, suppressions or "none", tree state, "nothing committed". Ask which findings to fix. Don't fix unasked.
