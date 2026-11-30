import { recipesIngredients } from "@/utils/constants";
import Link from "next/link";
import RecipesList from "../RecipesList";
import { Recipe, sanityClient } from "@/utils/sanity";
import { cn } from "@/utils";

interface IRecipeListContainerProps {
  tag?: string;
}

const RecipeListContainer = async ({ tag = "" }: IRecipeListContainerProps) => {
  const tagSearch = tag
    ? " && $keyword in ingredients[].ingredient->slug.current"
    : "";
  const recipes = await sanityClient.fetch<Recipe[]>(
    `*[_type == "recipe" ${tagSearch}] {
      ...,
      ingredients[]{
        ingredient->{_id, name, slug},
        "name": ingredient->name,
        number, unit
      },
      description[] {
        ...,
      },
      image {
        asset->{
            ...,
            metadata
          }
        }
      }`,
    {
      keyword: tag,
    },
    {
      next: { revalidate: 120 },
    }
  );
  const current = recipesIngredients.find((p) => p.slug === tag);
  return (
    <>
      {/* Hero header */}
      <div className="relative overflow-hidden bg-b-orange text-b-red-dark pb-10 pt-32 md:pt-40">
        {/* Decorative circles */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-b-yellow/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-10 bottom-0 h-48 w-48 rounded-full bg-b-pink/10 blur-2xl" />

        <div className="container relative z-10 px-5">
          <h1 className="font-display text-5xl md:text-7xl">
            {current ? `Recetas con ${current.label}` : "Recetas con cremas de nueces"}
          </h1>
          <p className="mt-3 max-w-lg text-lg text-b-red-dark/80">
            {current
              ? `Ideas fáciles y saludables para usar la ${current.label} Nutti en desayunos, snacks y postres.`
              : "Desayunos, snacks, postres y bebidas fáciles y saludables, hechos con nuestras cremas de nueces."}
          </p>

          {/* Product filters */}
          <div className="mt-8">
            <p className="mb-3 text-sm font-semibold text-b-red-dark/50">
              Filtrar por producto
            </p>
            <ul className="flex flex-wrap gap-2">
              <li>
                <Link
                  className={cn(
                    "recipe-filter-pill inline-block rounded-full border-2 px-4 py-2 text-sm font-semibold transition-all duration-200",
                    !tag
                      ? "border-b-red-dark bg-b-red-dark text-white"
                      : "border-b-red-dark/20 bg-white/60 text-b-red-dark hover:border-b-red-dark/40 hover:bg-white"
                  )}
                  href="/recetas"
                >
                  Todas
                </Link>
              </li>
              {recipesIngredients.map((product) => (
                <li key={product.slug}>
                  <Link
                    className={cn(
                      "recipe-filter-pill inline-block rounded-full border-2 px-4 py-2 text-sm font-semibold transition-all duration-200",
                      tag === product.slug
                        ? "border-b-red-dark bg-b-red-dark text-white"
                        : "border-b-red-dark/20 bg-white/60 text-b-red-dark hover:border-b-red-dark/40 hover:bg-white"
                    )}
                    href={
                      tag === product.slug
                        ? "/recetas"
                        : `/recetas/${product.slug}`
                    }
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Recipes grid */}
      <div className="container px-5 py-12 md:py-16">
        {recipes.length > 0 ? (
          <>
            <p className="mb-8 text-sm font-medium text-b-red-dark/70">
              {recipes.length} receta{recipes.length !== 1 ? "s" : ""}
              {tag ? ` con ${recipesIngredients.find(p => p.slug === tag)?.name || tag}` : ""}
            </p>
            <RecipesList recipes={recipes} />
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-lg text-gray-400">No hay recetas con este producto aún.</p>
            <Link href="/recetas" className="mt-4 rounded-full bg-b-orange px-6 py-2 font-semibold text-b-red-dark transition-colors hover:bg-b-yellow">
              Ver todas las recetas
            </Link>
          </div>
        )}
      </div>
    </>
  );
};
export default RecipeListContainer;

/*
*[_type == "recipe"] {
  title, ingredients, "xxx": ingredients[]{
    ingredient->{_id, name},
    "name": ingredient->name,
    number, unit

  }
}

*[_type == "recipe" ] {
  ...,  ingredients[]{
    "name": ingredient->name,
    number, unit
  }
}

*[_type == "recipe" && $keyword in ingredients[].ingredient->name ] {
  ...

}

*[_type == "recipe" && ("banana" in ingredients[].ingredient->name && "strawberry" in ingredients[].ingredient->name)] {
  ...,
  ingredients[]{
    "name": ingredient->name,
    number,
    unit
  }
}
*/
