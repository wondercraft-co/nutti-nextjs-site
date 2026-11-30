/** Shapes returned by the GROQ projections in this folder, not the full Sanity documents. */

export interface Slug {
  current: string;
}

export interface SanityImage {
  asset: {
    url: string;
    metadata?: { lqip?: string };
  };
}

export interface IngredientRef {
  _id: string;
  name: string;
  slug?: Slug;
}

export interface RecipeCardIngredient {
  ingredient: Pick<IngredientRef, "slug"> | null;
}

export interface RecipeIngredient {
  ingredient: IngredientRef | null;
  name: string | null;
  number?: string;
  unit?: string;
  /** English recipes: grams or ml shown in parentheses */
  metric?: string;
}

/** Fields a recipe card renders */
export interface RecipeCard {
  _id: string;
  title: string;
  slug: Slug;
  videoUrl?: string;
  image?: SanityImage;
  ingredients: RecipeCardIngredient[] | null;
}

export interface Recipe extends Omit<RecipeCard, "ingredients"> {
  _createdAt: string;
  _updatedAt: string;
  ingredients: RecipeIngredient[] | null;
  /** Plain text of the portable-text `description` (Instagram caption) */
  descriptionText?: string | null;
  intro?: string;
  prepTime?: number;
  servings?: number;
  steps?: string[];
  /** Slug of the same recipe in the other language */
  alternateSlug: string | null;
}

export interface Store {
  _id: string;
  title: string | null;
  address?: string;
  phone?: string;
  url?: string;
  city: string | null;
  location?: { lat: number; lng: number };
}

export type StoreSummary = Pick<Store, "title" | "city">;
