import { ingredientSlugAliases, recipesIngredients } from "@/utils/constants";
import { Recipe, sanityClient } from "@/utils/sanity";

export const SITE_URL = "https://www.nutti.co";

const recipeProjection = `{
  ...,
  "descriptionText": pt::text(description),
  ingredients[]{
    ingredient->{_id, name, slug},
    "name": ingredient->name,
    number, unit
  },
  image { asset->{ ..., metadata } }
}`;

export type RecipeWithText = Recipe & { descriptionText?: string };

export async function getRecipe(slug: string) {
  return sanityClient.fetch<RecipeWithText | null>(
    `*[_type == "recipe" && slug.current == $slug][0] ${recipeProjection}`,
    { slug },
    { next: { revalidate: 3600 } }
  );
}

export async function getRecipeSlugs() {
  return sanityClient.fetch<{ slug: string; updatedAt: string; image?: string }[]>(
    `*[_type == "recipe" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt, "image": image.asset->url }`,
    {},
    { next: { revalidate: 3600 } }
  );
}

export async function getRecipesWithIngredient(ingredientSlug: string, excludeId: string, limit = 3) {
  return sanityClient.fetch<RecipeWithText[]>(
    `*[_type == "recipe" && _id != $excludeId && $slug in ingredients[].ingredient->slug.current] | order(_createdAt desc) [0...$limit] ${recipeProjection}`,
    { slug: ingredientSlug, excludeId, limit },
    { next: { revalidate: 3600 } }
  );
}

/** The Nutti products a recipe uses, resolved to their recipe tag and product page */
export function nuttiProducts(recipe: Recipe) {
  const seen = new Set<string>();
  return (recipe.ingredients ?? []).flatMap((i) => {
    const raw = i.ingredient?.slug?.current;
    if (!raw) return [];
    const slug = ingredientSlugAliases[raw] ?? raw;
    const tag = recipesIngredients.find((t) => t.slug === slug);
    if (!tag || seen.has(tag.slug)) return [];
    seen.add(tag.slug);
    return [tag];
  });
}

const stripHashtags = (s: string) => s.replace(/#[\p{L}\p{N}_]+/gu, " ").replace(/\s{2,}/g, " ").trim();

/**
 * Captions were pasted from Instagram: paragraphs separated by blank lines, hashtags at the end.
 * Returns clean paragraphs; the first one reads as an intro, the rest as preparation.
 */
export function captionParagraphs(text = "") {
  return text
    .split(/\n+/)
    .map(stripHashtags)
    .filter((p) => p.length > 1);
}

const plain = (s: string) =>
  s.replace(/[\p{Extended_Pictographic}️‍]/gu, "").replace(/\s{2,}/g, " ").trim();

export function recipeIntro(recipe: RecipeWithText) {
  return recipe.intro ?? captionParagraphs(recipe.descriptionText)[0] ?? "";
}

export function recipeSteps(recipe: RecipeWithText) {
  if (recipe.steps?.length) return recipe.steps;
  const paragraphs = captionParagraphs(recipe.descriptionText);
  return recipe.intro ? paragraphs : paragraphs.slice(1);
}

export function recipeMetaDescription(recipe: RecipeWithText) {
  const products = nuttiProducts(recipe).map((p) => p.label);
  const intro = plain(recipeIntro(recipe));
  const base = intro.length > 40 ? intro : `${recipe.title}, una receta saludable${products.length ? ` con ${products.join(" y ")} Nutti` : " con cremas de nueces Nutti"}.`;
  return base.length > 158 ? `${base.slice(0, 155).replace(/\s+\S*$/, "")}…` : base;
}

export function ingredientLine(i: Recipe["ingredients"][number]) {
  return [i.number, i.unit, i.name].filter(Boolean).join(" ");
}

export function youtubeId(url?: string) {
  return url?.match(/(?:shorts\/|v=|youtu\.be\/|embed\/)([\w-]{11})/)?.[1];
}

export function recipeImageUrl(recipe: Recipe, width = 1200) {
  const url = recipe.image?.asset?.url;
  return url ? `${url}?w=${width}&auto=format` : undefined;
}
