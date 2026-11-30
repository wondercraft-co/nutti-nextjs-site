"use client";

import { ChevronDown, ExternalLink, MapPin, Navigation, Phone, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { groupByCity } from "@/utils/cities";
import type { Store } from "@/sanity/types";

interface IStoreListProps {
  stores: Store[];
}

const stripAccents = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const mapsUrl = (store: Store) =>
  store.location?.lat
    ? `https://www.google.com/maps/search/?api=1&query=${store.location.lat},${store.location.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store.title ?? ""} ${store.address ?? ""} ${store.city ?? ""}`)}`;

const StoreList = ({ stores }: IStoreListProps) => {
  const t = useTranslations("StoreList");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Set<string>>(new Set());

  const cities = useMemo(() => groupByCity(stores), [stores]);
  const q = stripAccents(query.trim());
  const visible = useMemo(() => {
    if (!q) return cities;
    return cities
      .map((c) => ({
        ...c,
        items: stripAccents(c.name).includes(q)
          ? c.items
          : c.items.filter((s) => stripAccents(`${s.title ?? ""} ${s.address ?? ""}`).includes(q)),
      }))
      .filter((c) => c.items.length > 0);
  }, [cities, q]);

  // City links elsewhere point at /distribuidores#<cityKey>: open that city and bring it into view
  useEffect(() => {
    const openFromHash = () => {
      const key = decodeURIComponent(window.location.hash.slice(1));
      if (!cities.some((c) => c.key === key)) return;
      setOpen((prev) => new Set(prev).add(key));
      requestAnimationFrame(() => document.getElementById(key)?.scrollIntoView({ block: "start" }));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [cities]);

  const toggle = (key: string, isOpen: boolean) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (isOpen) next.add(key);
      else next.delete(key);
      return next;
    });

  const storeCount = visible.reduce((n, c) => n + c.items.length, 0);

  return (
    <div>
      <label className="relative block">
        <span className="sr-only">{t("search")}</span>
        <Search aria-hidden className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-b-red-dark/60" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("search")}
          className="w-full rounded-full border-2 border-b-red-dark/15 bg-white py-4 pl-14 pr-14 text-lg text-b-red-dark placeholder:text-b-red-dark/50 focus:border-b-red-dark focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label={t("clear")}
            className="absolute right-4 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-b-red-dark hover:bg-b-red-dark/10 focus-visible:outline-2 focus-visible:outline-b-red-dark"
          >
            <X aria-hidden className="size-5" />
          </button>
        )}
      </label>
      <p className="mt-4 text-sm text-b-red-dark/70" aria-live="polite">
        {q
          ? storeCount
            ? t("results", { stores: storeCount, cities: visible.length })
            : t("noResults")
          : t("allCities", { count: cities.length })}
      </p>

      <div className="mt-6 divide-y divide-b-red-dark/15 border-y border-b-red-dark/15">
        {visible.map(({ key, name, items }) => (
          <details
            key={key}
            id={key}
            open={Boolean(q) || open.has(key)}
            onToggle={(e) => {
              if (!q) toggle(key, e.currentTarget.open);
            }}
            className="group scroll-mt-28"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark [&::-webkit-details-marker]:hidden">
              <h2 className="font-display text-xl md:text-2xl">
                {name}
                <span className="ml-3 align-middle font-sans text-base font-semibold text-b-red-dark/60">
                  {t("storeCount", { count: items.length })}
                </span>
              </h2>
              <ChevronDown aria-hidden className="size-6 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
            </summary>
            <ul className="grid grid-cols-1 gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((store) => (
                <li key={store._id} className="flex flex-col rounded-3xl bg-white p-5">
                  <h3 className="text-lg font-bold leading-tight">{store.title}</h3>
                  {store.address && (
                    <p className="mt-2 flex gap-2 text-b-red-dark/80">
                      <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" />
                      {store.address}
                    </p>
                  )}
                  {store.phone && (
                    <a href={`tel:${store.phone}`} className="mt-1 flex items-center gap-2 text-b-red-dark/80 hover:text-b-red-dark">
                      <Phone aria-hidden className="size-4 shrink-0" />
                      {store.phone}
                    </a>
                  )}
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4 text-sm font-semibold">
                    <a href={mapsUrl(store)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 underline underline-offset-4">
                      <Navigation aria-hidden className="size-4" />
                      {t("directions")}
                    </a>
                    {store.url && (
                      <a href={store.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 underline underline-offset-4">
                        <ExternalLink aria-hidden className="size-4" />
                        {store.url.includes("instagram") ? "Instagram" : t("website")}
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
};
export default StoreList;
