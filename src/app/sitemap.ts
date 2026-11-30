import type { MetadataRoute } from "next";
import { productCatalog, productImage } from "@/components/molecules/ProductPage/catalog";
import { recipesIngredients } from "@/utils/constants";
import { getRecipeSlugs } from "@/sanity/recipes";
import { SITE_URL } from "@/utils/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const recipes = await getRecipeSlugs();
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...productCatalog.map((p) => ({
      url: `${SITE_URL}/productos/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: [`${SITE_URL}${productImage(p)}`],
    })),
    { url: `${SITE_URL}/recetas`, changeFrequency: "weekly", priority: 0.8 },
    ...recipesIngredients.map((t) => ({
      url: `${SITE_URL}/recetas/${t.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...recipes.map((r) => ({
      url: `${SITE_URL}/recetas/detalle/${r.slug}`,
      lastModified: r.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: r.image ? [r.image] : undefined,
    })),
    { url: `${SITE_URL}/distribuidores`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
