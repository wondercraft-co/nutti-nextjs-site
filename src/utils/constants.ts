import type { LinkHref } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const WHATSAPP_PHONE = "573158006083";

export const whatsappUrl = (text = "") =>
  `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(text)}`;

export const primaryNavItems = [
  { key: "products", href: { pathname: "/", hash: "sabores" } },
  { key: "recipes", href: "/recetas" },
  { key: "stockists", href: "/distribuidores" },
] as const satisfies readonly { key: string; href: LinkHref }[];

export type NavItem = (typeof primaryNavItems)[number];

/** `pathname` is next-intl's internal (Spanish folder) pathname */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (item.key === "products") return pathname.startsWith("/productos");
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

type TagText = { slug: string; name: string; label: string };

// Recipe filter tags: the Sanity ingredient slug, the product page it belongs to, and its URL slug and copy
const recipeTags: (TagText & { ingredient: string; productSlug: string; en?: TagText })[] = [
  { ingredient: "crema-mani", slug: "crema-mani", name: "Maní", productSlug: "mani", label: "crema de maní" },
  { ingredient: "crema-de-almendra-nutti", slug: "crema-de-almendra-nutti", name: "Almendra", productSlug: "almendra", label: "crema de almendra" },
  { ingredient: "crema-de-maranon-nutti", slug: "crema-de-maranon-nutti", name: "Marañón", productSlug: "maranon", label: "crema de marañón", en: { slug: "cashew-butter", name: "Cashew", label: "cashew butter" } },
  { ingredient: "crema-de-macadamia-nutti", slug: "crema-de-macadamia-nutti", name: "Macadamia", productSlug: "macadamia", label: "crema de macadamia" },
  { ingredient: "crema-maranon-cocoa-especias", slug: "crema-maranon-cocoa-especias", name: "Marañón Cocoa & Especias", productSlug: "maranon-cocoa-especias", label: "crema de marañón Cocoa & Especias", en: { slug: "cocoa-spice-cashew-butter", name: "Cocoa & Spice", label: "Cocoa & Spice cashew butter" } },
  { ingredient: "crema-de-maranon-canela-and-especias-nutti", slug: "crema-de-maranon-canela-and-especias-nutti", name: "Marañón Canela & Especias", productSlug: "maranon-canela-especias", label: "crema de marañón Canela & Especias", en: { slug: "cinnamon-spice-cashew-butter", name: "Cinnamon & Spice", label: "Cinnamon & Spice cashew butter" } },
  { ingredient: "crema-de-macadamia-pitaya-rosada", slug: "crema-de-macadamia-pitaya-rosada", name: "Macadamia Pitaya Rosada", productSlug: "macadamia-pink-fud", label: "crema de macadamia Pinkfud" },
  { ingredient: "crema-de-macadamia-curcuma-y-especias-nutti", slug: "crema-de-macadamia-curcuma-y-especias-nutti", name: "Macadamia Golden Mix", productSlug: "macadamia-golden-mix", label: "crema de macadamia Golden Mix" },
  { ingredient: "crema-de-macadamia-te-matcha-nutti", slug: "crema-de-macadamia-te-matcha-nutti", name: "Macadamia Matchacha", productSlug: "macadamia-matchacha", label: "crema de macadamia Matchacha" },
  { ingredient: "crema-de-pistacho-nutti", slug: "crema-de-pistacho-nutti", name: "Pistacho", productSlug: "pistacho", label: "crema de pistacho", en: { slug: "pistachio-butter", name: "Pistachio", label: "pistachio butter" } },
];

export type RecipeTag = TagText & { ingredient: string; productSlug: string };

/** Recipe tags with a page in a locale; `slug` is the URL slug in that locale */
export function recipeTagsFor(locale: Locale): RecipeTag[] {
  return recipeTags.flatMap(({ en, ...tag }) => {
    if (locale === "es") return [tag];
    return en ? [{ ...tag, ...en }] : [];
  });
}

/** URL slug of the same tag in another locale */
export function recipeTagSlug(ingredient: string, locale: Locale) {
  return recipeTagsFor(locale).find((t) => t.ingredient === ingredient)?.slug;
}

// Sanity has a second ingredient document for cocoa; it belongs to the same product
export const ingredientSlugAliases: Record<string, string> = {
  "crema-de-maranon-cocoa-and-especias-nutti": "crema-maranon-cocoa-especias",
};
