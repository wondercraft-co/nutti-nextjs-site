import { sanityFetch } from "./fetch";
import type { Store, StoreSummary } from "./types";

const tags = ["store"] as const;

export function getStores() {
  return sanityFetch<Store[]>({
    query: `*[_type == "store" && defined(city)] | order(city asc) [0...500]{
      _id, title, address, phone, url, city, location{ lat, lng }
    }`,
    tags,
  });
}

export function getStoreSummaries() {
  return sanityFetch<StoreSummary[]>({
    query: `*[_type == "store" && defined(city)]{ title, city }`,
    tags,
  });
}
