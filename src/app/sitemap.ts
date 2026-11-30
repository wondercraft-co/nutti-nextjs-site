import type { MetadataRoute } from "next";
import { productCatalog, productImage, productSlug } from "@/components/molecules/ProductPage/catalog";
import { getProductContent } from "@/content/products";
import { publishedLocales } from "@/i18n/routing";
import { getRecipeSlugs } from "@/sanity/recipes";
import { recipeTagSlug, recipeTagsFor } from "@/utils/constants";
import { HREFLANG, SITE_URL, absoluteUrl, everyLocale, localePaths, type LocaleHrefs } from "@/utils/seo";

type Entry = MetadataRoute.Sitemap[number];
type Options = Omit<Entry, "url" | "alternates">;

/** One entry per locale version of a page; each lists every version as an hreflang alternate */
function page(hrefs: LocaleHrefs, options: Options): Entry[] {
  const paths = localePaths(hrefs);
  const locales = publishedLocales.filter((l) => paths[l]);
  const languages =
    locales.length > 1
      ? Object.fromEntries(locales.map((l) => [HREFLANG[l], absoluteUrl(paths[l] ?? "/")]))
      : undefined;
  return locales.map((l) => ({
    url: absoluteUrl(paths[l] ?? "/"),
    ...options,
    ...(languages && { alternates: { languages } }),
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const recipesByLocale = await Promise.all(publishedLocales.map(async (l) => [l, await getRecipeSlugs(l)] as const));
  const esRecipes = recipesByLocale.find(([l]) => l === "es")?.[1] ?? [];
  const otherRecipes = recipesByLocale.filter(([l]) => l !== "es");

  return [
    ...page(everyLocale("/"), { changeFrequency: "weekly", priority: 1 }),
    ...productCatalog.flatMap((p) =>
      page(
        Object.fromEntries(
          publishedLocales.flatMap((l) => {
            const slug = productSlug(p, l);
            return slug && getProductContent(l, p.slug) ? [[l, { pathname: "/productos/[slug]", params: { slug } }]] : [];
          })
        ),
        { changeFrequency: "monthly", priority: 0.9, images: [`${SITE_URL}${productImage(p)}`] }
      )
    ),
    ...page(everyLocale("/recetas"), { changeFrequency: "weekly", priority: 0.8 }),
    ...recipeTagsFor("es").flatMap((tag) =>
      page(
        Object.fromEntries(
          publishedLocales.flatMap((l) => {
            const slug = recipeTagSlug(tag.ingredient, l);
            return slug ? [[l, { pathname: "/recetas/[tag]", params: { tag: slug } }]] : [];
          })
        ),
        { changeFrequency: "weekly", priority: 0.6 }
      )
    ),
    // Spanish recipes with their translations, then translations whose original isn't listed
    ...esRecipes.flatMap((r) => {
      const hrefs: LocaleHrefs = { es: { pathname: "/recetas/detalle/[slug]", params: { slug: r.slug } } };
      for (const [l, recipes] of otherRecipes) {
        const translation = recipes.find((t) => t.alternateSlug === r.slug);
        if (translation) hrefs[l] = { pathname: "/recetas/detalle/[slug]", params: { slug: translation.slug } };
      }
      return page(hrefs, {
        lastModified: r.updatedAt,
        changeFrequency: "monthly",
        priority: 0.7,
        images: r.image ? [r.image] : undefined,
      });
    }),
    ...otherRecipes.flatMap(([l, recipes]) =>
      recipes
        .filter((r) => !esRecipes.some((es) => es.slug === r.alternateSlug))
        .flatMap((r) =>
          page(
            { [l]: { pathname: "/recetas/detalle/[slug]", params: { slug: r.slug } } },
            { lastModified: r.updatedAt, changeFrequency: "monthly", priority: 0.7, images: r.image ? [r.image] : undefined }
          )
        )
    ),
    ...page(everyLocale("/distribuidores"), { changeFrequency: "monthly", priority: 0.6 }),
  ];
}
