import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiVersion = "2025-02-19";

/**
 * Local dev can render unpublished drafts: set SANITY_SHOW_DRAFTS=true plus a Viewer token in
 * SANITY_READ_TOKEN. Opt-in so local pages match production by default.
 * SANITY_READ_TOKEN has no NEXT_PUBLIC_ prefix, so it never reaches the browser bundle.
 */
const draftToken =
  process.env.NODE_ENV === "development" &&
  process.env.SANITY_SHOW_DRAFTS === "true" &&
  typeof window === "undefined"
    ? process.env.SANITY_READ_TOKEN
    : undefined;

if (draftToken) console.warn("[sanity] SANITY_SHOW_DRAFTS is on: rendering unpublished drafts");

// useCdn is off: Next's data cache absorbs traffic, and the live API reflects a publish
// immediately, so a webhook-triggered revalidation never re-caches stale CDN data.
export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  ...(draftToken ? { token: draftToken, perspective: "drafts" as const } : {}),
});
