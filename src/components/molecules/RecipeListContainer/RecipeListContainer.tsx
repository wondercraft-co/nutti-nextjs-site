import { recipesIngredients } from "@/utils/constants";
import Link from "next/link";
import RecipesList from "../RecipesList";
import { Recipe, sanityClient } from "@/utils/sanity";
import { cn } from "@/utils";
import { HandUnderline } from "@/components/molecules/ProductPage";
import { productCatalog, themeStyle } from "@/components/molecules/ProductPage/catalog";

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
      {/* Hero */}
      <section className="bg-linear-to-b from-b-orange to-b-back pb-8 pt-28 text-b-red-dark md:pb-10 md:pt-36">
        <div className="container max-w-6xl px-5">
          <h1 className="font-display text-5xl leading-[1.02] text-balance md:text-6xl">
            {current ? (
              <>
                Recetas con <HandUnderline className="text-b-pink">{current.label}</HandUnderline>
              </>
            ) : (
              <>
                Recetas con <HandUnderline className="text-b-pink">cremas de nueces</HandUnderline>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
            {current
              ? `Ideas fáciles y saludables para usar la ${current.label} Nutti en desayunos, snacks y postres.`
              : "Desayunos, snacks, postres y bebidas fáciles y saludables."}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Filtrar por crema">
            <li>
              <Link
                href="/recetas"
                aria-current={!tag ? "page" : undefined}
                className={cn("flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark", !tag ? "bg-b-red-dark text-white" : "bg-white/80 hover:bg-white")}
              >
                Todas
              </Link>
            </li>
            {recipesIngredients.map((product) => {
              const entry = productCatalog.find((c) => c.slug === product.productSlug);
              const active = tag === product.slug;
              return (
                <li key={product.slug}>
                  <Link
                    href={active ? "/recetas" : `/recetas/${product.slug}`}
                    aria-current={active ? "page" : undefined}
                    style={entry ? themeStyle(entry.accent, entry.tint) : undefined}
                    className={cn("flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark", active ? "bg-b-red-dark text-white" : "bg-white/80 hover:bg-white")}
                  >
                    <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-linear-to-br from-(--accent) to-(--tint)" />
                    {entry?.name ?? product.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Recipes grid */}
      <div className="container max-w-6xl px-5 pb-16 pt-4 md:pb-24">
        {recipes.length > 0 ? (
          <>
            <p className="mb-8 text-sm font-medium text-b-red-dark/70">
              {recipes.length} receta{recipes.length !== 1 ? "s" : ""}
              {current ? ` con ${current.label}` : ""}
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
