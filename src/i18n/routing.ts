import { defineRouting } from "next-intl/routing";

/**
 * Spanish stays unprefixed at its original URLs (existing SEO); English lives under /en.
 * Keys are the internal (folder) paths; values are the public path per locale.
 * Locale comes only from the URL: no Accept-Language redirects, so crawlers see every version.
 */
export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  localePrefix: "as-needed",
  localeDetection: false,
  localeCookie: false,
  // hreflang is set per page in metadata: not every page exists in every locale
  alternateLinks: false,
  pathnames: {
    "/": "/",
    "/productos/[slug]": { es: "/productos/[slug]", en: "/products/[slug]" },
    "/recetas": { es: "/recetas", en: "/recipes" },
    "/recetas/[tag]": { es: "/recetas/[tag]", en: "/recipes/with/[tag]" },
    "/recetas/detalle/[slug]": { es: "/recetas/detalle/[slug]", en: "/recipes/[slug]" },
    "/distribuidores": { es: "/distribuidores", en: "/where-to-buy" },
  },
});

export type Locale = (typeof routing.locales)[number];

/** Locales with a public site. A locale outside this list 404s everywhere. */
export const publishedLocales: readonly Locale[] = ["es", "en"];
