import { sanityFetch } from "./fetch";
import type { Recipe, RecipeCard } from "./types";

// Recipes dereference ingredients, so an ingredient rename must refresh them too
const tags = ["recipe", "ingredient"] as const;

const imageProjection = `image{ asset->{ url, metadata{ lqip } } }`;

const cardProjection = `{
  _id, title, slug, videoUrl,
  ${imageProjection},
  ingredients[]{ ingredient->{ slug } }
}`;

const detailProjection = `{
  _id, _createdAt, _updatedAt, title, slug, videoUrl, intro, prepTime, servings, steps,
  "descriptionText": pt::text(description),
  ${imageProjection},
  ingredients[]{
    ingredient->{ _id, name, slug },
    "name": ingredient->name,
    number, unit
  }
}`;

export function getRecipe(slug: string) {
  return sanityFetch<Recipe | null>({
    query: `*[_type == "recipe" && slug.current == $slug][0] ${detailProjection}`,
    params: { slug },
    tags,
  });
}

export function getRecipeSlugs() {
  return sanityFetch<{ slug: string; updatedAt: string; image?: string }[]>({
    query: `*[_type == "recipe" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt, "image": image.asset->url }`,
    tags,
  });
}

/**
 * Recipe cards, newest first. `ingredient` filters to recipes using that ingredient slug;
 * `excludeId` drops one recipe (the one being viewed).
 */
export function getRecipeCards({
  ingredient,
  excludeId,
  limit,
}: { ingredient?: string; excludeId?: string; limit?: number } = {}) {
  const filters = [
    `_type == "recipe"`,
    ingredient && `$ingredient in ingredients[].ingredient->slug.current`,
    excludeId && `_id != $excludeId`,
  ].filter(Boolean);
  const slice = limit ? `[0...${Math.trunc(limit)}]` : "";
  return sanityFetch<RecipeCard[]>({
    query: `*[${filters.join(" && ")}] | order(_createdAt desc) ${slice} ${cardProjection}`,
    params: { ...(ingredient && { ingredient }), ...(excludeId && { excludeId }) },
    tags,
  });
}
