import { ingredientSlugAliases, recipesIngredients } from "@/utils/constants";
import type { Recipe, RecipeCardIngredient, RecipeIngredient, SanityImage } from "@/sanity/types";
import type { OgImage } from "@/utils/seo";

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
  if (base.length < 90) return `${base} Ingredientes y preparación paso a paso.`;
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

/** Longest title that fits Google's ~60 char snippet; falls back to the bare recipe name */
export function recipeSeoTitle(recipe: Recipe) {
  const product = nuttiProducts(recipe)[0];
  const candidates = [
    product && `${recipe.title}: receta con ${product.label} | Nutti`,
    `${recipe.title}: receta saludable | Nutti`,
    `${recipe.title} | Nutti`,
  ];
  return candidates.find((t): t is string => Boolean(t) && t.length <= 60) ?? recipe.title;
}

/** 1200x630 JPG crop from Sanity's CDN; small enough for WhatsApp previews */
export function recipeOgImage(recipe: Recipe): OgImage | undefined {
  const url = recipe.image?.asset?.url;
  return url
    ? { url: `${url}?w=1200&h=630&fit=crop&crop=entropy&fm=jpg&q=80`, width: 1200, height: 630, alt: recipe.title }
    : undefined;
}
