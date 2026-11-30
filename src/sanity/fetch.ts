import type { QueryParams } from "@sanity/client";
import { sanityClient } from "./client";

/**
 * Cache tags are Sanity document types. The revalidate webhook sends the changed document's
 * `_type`, so a query must list every type it reads, including dereferenced ones (`ingredient->`).
 */
export const CACHE_TAGS = ["recipe", "ingredient", "store"] as const;
export type CacheTag = (typeof CACHE_TAGS)[number];

export const isCacheTag = (value: unknown): value is CacheTag =>
  CACHE_TAGS.some((tag) => tag === value);

// Backstop in case a webhook call is missed; publishes normally refresh via revalidateTag.
const FALLBACK_REVALIDATE_SECONDS = 86400;

export function sanityFetch<T>({
  query,
  params = {},
  tags,
}: {
  query: string;
  params?: QueryParams;
  tags: readonly CacheTag[];
}) {
  return sanityClient.fetch<T>(query, params, {
    next: { tags: [...tags], revalidate: FALLBACK_REVALIDATE_SECONDS },
  });
}
