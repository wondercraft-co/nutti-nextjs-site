import { Recipe, sanityClient } from "@/utils/sanity";
import RecipeCard from "@/components/atoms/RecipeCard";
import Link from "next/link";

interface ProductRecipesSectionProps {
  recipeSlug: string;
  productName: string;
}

export default async function ProductRecipesSection({
  recipeSlug,
  productName,
}: ProductRecipesSectionProps) {
  const recipes = await sanityClient.fetch<Recipe[]>(
    `*[_type == "recipe" && $keyword in ingredients[].ingredient->slug.current][0...6] {
      ...,
      ingredients[]{
        ingredient->{_id, name, slug},
        "name": ingredient->name,
        number, unit
      },
      image {
        asset->{
          ...,
          metadata
        }
      }
    }`,
    { keyword: recipeSlug },
    { next: { revalidate: 120 } }
  );

  if (recipes.length === 0) return null;

  return (
    <section className="py-20 md:py-28 bg-b-back">
      <div className="container max-w-6xl px-5">
        <h2 className="text-4xl md:text-5xl font-serif tracking-wide text-b-red-dark text-center mb-4">
          Recetas con {productName}
        </h2>
        <p className="text-center text-lg text-b-red-dark/60 max-w-2xl mx-auto mb-12">
          Inspírate con estas recetas hechas con nuestra crema de {productName.toLowerCase()}.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe, index) => (
            <RecipeCard key={recipe._id} recipe={recipe} index={index} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href={`/recetas/${recipeSlug}`}
            className="inline-block bg-b-orange text-b-red-dark font-semibold px-8 py-4 rounded-full hover:bg-b-yellow transition-colors"
          >
            Ver todas las recetas con {productName.toLowerCase()}
          </Link>
        </div>
      </div>
    </section>
  );
}
