import type { Href } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export type CatalogEntry = {
  /** Spanish URL slug; also the product's id across the codebase */
  slug: string;
  name: string;
  image: string;
  sachetImage?: string;
  accent: string;
  tint: string;
  group: "clasica" | "mezcla";
  // Exactly as printed on the product label, in label order
  ingredients: string[];
  /** Per non-default locale. A product without an entry has no page in that locale. */
  i18n?: Partial<Record<Exclude<Locale, "es">, { slug: string; name: string; ingredients: string[] }>>;
};

export const productCatalog: CatalogEntry[] = [
  { slug: "almendra", name: "Almendra", image: "/products/vidrio-almendras.png", sachetImage: "/products/sachet-almendra.png", accent: "b-pink", tint: "b-green-light", group: "clasica", ingredients: ["almendra"] },
  { slug: "mani", name: "Maní", image: "/products/vidrio-mani.png", sachetImage: "/products/sachet-mani.png", accent: "b-yellow", tint: "b-yellow-light", group: "clasica", ingredients: ["maní"] },
  { slug: "maranon", name: "Marañón", image: "/products/vidrio-maranon.png", sachetImage: "/products/sachet-maranon.png", accent: "b-pink", tint: "b-blue-light", group: "clasica", ingredients: ["marañón"], i18n: { en: { slug: "cashew-butter", name: "Cashew", ingredients: ["cashews"] } } },
  { slug: "macadamia", name: "Macadamia", image: "/products/vidrio-macadamia.png", sachetImage: "/products/sachet-macadamia.png", accent: "b-blue", tint: "b-purple-light", group: "clasica", ingredients: ["macadamia"] },
  { slug: "pistacho", name: "Pistacho", image: "/products/sachet-pistacho.png", sachetImage: "/products/sachet-pistacho.png", accent: "b-purple", tint: "b-yellow-light", group: "clasica", ingredients: ["pistacho"], i18n: { en: { slug: "pistachio-butter", name: "Pistachio", ingredients: ["pistachios"] } } },
  { slug: "maranon-canela-especias", name: "Canela & Especias", image: "/products/vidrio-canela.png", sachetImage: "/products/sachet-canela.png", accent: "b-yellow", tint: "b-teal-light", group: "mezcla", ingredients: ["marañón", "canela Ceylán", "vainilla", "nuez moscada"], i18n: { en: { slug: "cinnamon-spice-cashew-butter", name: "Cinnamon & Spice", ingredients: ["cashews", "Ceylon cinnamon", "vanilla", "nutmeg"] } } },
  { slug: "maranon-cocoa-especias", name: "Cocoa & Especias", image: "/products/vidrio-cocoa.png", sachetImage: "/products/sachet-cocoa.png", accent: "b-green", tint: "b-teal-light", group: "mezcla", ingredients: ["marañón", "cocoa", "canela Ceylán", "vainilla", "jengibre", "pimienta de Jamaica"], i18n: { en: { slug: "cocoa-spice-cashew-butter", name: "Cocoa & Spice", ingredients: ["cashews", "cocoa", "Ceylon cinnamon", "vanilla", "ginger", "allspice"] } } },
  { slug: "macadamia-pink-fud", name: "Pinkfud", image: "/products/sachet-pink.png", sachetImage: "/products/sachet-pink.png", accent: "b-teal", tint: "b-teal-light", group: "mezcla", ingredients: ["macadamia", "pitaya rosada en polvo"] },
  { slug: "macadamia-matchacha", name: "Matchacha", image: "/products/vidrio-matcha.png", accent: "b-purple", tint: "b-teal-light", group: "mezcla", ingredients: ["macadamia", "té matcha", "stevia"] },
  { slug: "macadamia-golden-mix", name: "Golden Mix", image: "/products/vidrio-golden.png", accent: "b-yellow", tint: "b-teal-light", group: "mezcla", ingredients: ["macadamia", "aceite de coco", "cúrcuma", "jengibre", "maca", "cardamomo", "betaglucanos de Ganoderma", "canela", "pimienta negra"] },
];

/** URL slug of a product in a locale, or undefined when it has no page there */
export function productSlug(p: Pick<CatalogEntry, "slug" | "i18n">, locale: Locale): string | undefined {
  return locale === "es" ? p.slug : p.i18n?.[locale]?.slug;
}

function localize(p: CatalogEntry, locale: Locale): CatalogEntry {
  const t = locale === "es" ? undefined : p.i18n?.[locale];
  return t ? { ...p, name: t.name, ingredients: t.ingredients } : p;
}

/** Products with a page in a locale, in catalog order, with names and ingredients in that locale */
export const catalogFor = (locale: Locale) =>
  productCatalog.filter((p) => productSlug(p, locale) !== undefined).map((p) => localize(p, locale));

export function productHref(p: Pick<CatalogEntry, "slug" | "i18n">, locale: Locale = "es"): Href {
  return { pathname: "/productos/[slug]", params: { slug: productSlug(p, locale) ?? p.slug } };
}

/** Default product photo: the flex (sachet); the jar only for flavors without one */
export const productImage = (p: Pick<CatalogEntry, "image" | "sachetImage">) => p.sachetImage ?? p.image;

export function getCatalogEntry(slug: string, locale: Locale = "es"): CatalogEntry {
  const entry = productCatalog.find((p) => p.slug === slug);
  if (!entry) throw new Error(`Unknown product slug: ${slug}`);
  return localize(entry, locale);
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// "Marañón, cocoa, vainilla y jengibre"
export function formatIngredients(ingredients: string[], locale: Locale = "es"): string {
  return capitalize(new Intl.ListFormat(locale, { type: "conjunction" }).format(ingredients));
}

// First item capitalized, for display as a standalone list
export function ingredientList(ingredients: string[]): string[] {
  return ingredients.map((i, k) => (k === 0 ? capitalize(i) : i));
}

export function ingredientSummary(entry: CatalogEntry, locale: Locale = "es"): string {
  return entry.ingredients.length === 1 ? `100% ${entry.ingredients[0]}` : formatIngredients(entry.ingredients, locale);
}

export const themeStyle = (accent: string, tint: string) => {
  const style: React.CSSProperties & Record<`--${string}`, string> = {
    "--accent": `var(--color-${accent})`,
    "--tint": `var(--color-${tint})`,
  };
  return style;
};
