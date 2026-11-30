import type { Locale } from "@/i18n/routing";
import { sanityFetch } from "./fetch";
import type { Recipe, RecipeCard } from "./types";

// Recipes dereference ingredients, so an ingredient rename must refresh them too
const tags = ["recipe", "ingredient"] as const;

// Recipes without `language` predate translations and are Spanish
const inLocale = `select($locale == "en" => language == "en", language != "en")`;

/** Slug of the same recipe in the other language, when a translation exists */
const alternateSlug = `coalesce(
  translationOf->slug.current,
  *[_type == "recipe" && language == "en" && translationOf._ref == ^._id][0].slug.current
)`;

const imageProjection = `image{ asset->{ url, metadata{ lqip } } }`;

const cardProjection = `{
  _id, title, slug, videoUrl,
  ${imageProjection},
  ingredients[]{ ingredient->{ slug } }
}`;

const detailProjection = `{
  _id, _createdAt, _updatedAt, title, slug, videoUrl, intro, prepTime, servings, steps,
  "descriptionText": pt::text(description),
  "alternateSlug": ${alternateSlug},
  ${imageProjection},
  ingredients[]{
    ingredient->{ _id, name, slug },
    "name": select($locale == "en" => coalesce(ingredient->nameEn, ingredient->name), ingredient->name),
    number, unit, metric
  }
}`;

export function getRecipe(slug: string, locale: Locale) {
  return sanityFetch<Recipe | null>({
    query: `*[_type == "recipe" && slug.current == $slug && ${inLocale}][0] ${detailProjection}`,
    params: { slug, locale },
    tags,
  });
}

export function getRecipeSlugs(locale: Locale) {
  return sanityFetch<{ slug: string; updatedAt: string; image?: string; alternateSlug: string | null }[]>({
    query: `*[_type == "recipe" && defined(slug.current) && ${inLocale}]{
      "slug": slug.current, "updatedAt": _updatedAt, "image": image.asset->url, "alternateSlug": ${alternateSlug}
    }`,
    params: { locale },
    tags,
  });
}

/**
 * Recipe cards in a locale, newest first. `ingredient` filters to recipes using that ingredient slug;
 * `excludeId` drops one recipe (the one being viewed).
 */
export function getRecipeCards({
  locale,
  ingredient,
  excludeId,
  limit,
}: { locale: Locale; ingredient?: string; excludeId?: string; limit?: number }) {
  const filters = [
    `_type == "recipe"`,
    inLocale,
    ingredient && `$ingredient in ingredients[].ingredient->slug.current`,
    excludeId && `_id != $excludeId`,
  ].filter(Boolean);
  const slice = limit ? `[0...${Math.trunc(limit)}]` : "";
  return sanityFetch<RecipeCard[]>({
    query: `*[${filters.join(" && ")}] | order(_createdAt desc) ${slice} ${cardProjection}`,
    params: { locale, ...(ingredient && { ingredient }), ...(excludeId && { excludeId }) },
    tags,
  });
}
