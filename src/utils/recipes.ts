import { ingredientSlugAliases, recipesIngredients } from "@/utils/constants";
import type { Recipe, RecipeCardIngredient, RecipeIngredient, SanityImage } from "@/sanity/types";

export const SITE_URL = "https://www.nutti.co";

/** The Nutti products a recipe uses, resolved to their recipe tag and product page */
export function nuttiProducts(recipe: { ingredients: RecipeCardIngredient[] | null }) {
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

export function recipeIntro(recipe: Recipe) {
  return recipe.intro ?? captionParagraphs(recipe.descriptionText)[0] ?? "";
}

export function recipeSteps(recipe: Recipe) {
  if (recipe.steps?.length) return recipe.steps;
  const paragraphs = captionParagraphs(recipe.descriptionText);
  return recipe.intro ? paragraphs : paragraphs.slice(1);
}

export function recipeMetaDescription(recipe: Recipe) {
  const products = nuttiProducts(recipe).map((p) => p.label);
  const intro = plain(recipeIntro(recipe));
  const base = intro.length > 40 ? intro : `${recipe.title}, una receta saludable${products.length ? ` con ${products.join(" y ")} Nutti` : " con cremas de nueces Nutti"}.`;
  return base.length > 158 ? `${base.slice(0, 155).replace(/\s+\S*$/, "")}…` : base;
}

export function ingredientLine(i: RecipeIngredient) {
  return [i.number, i.unit, i.name].filter(Boolean).join(" ");
}

export function youtubeId(url?: string) {
  return url?.match(/(?:shorts\/|v=|youtu\.be\/|embed\/)([\w-]{11})/)?.[1];
}

/** Sized URL for places next/image can't serve: OG tags, JSON-LD, video posters */
export function recipeImageUrl(recipe: { image?: SanityImage }, width = 1200) {
  const url = recipe.image?.asset?.url;
  return url ? `${url}?w=${width}&auto=format` : undefined;
}
