import { getRecipeCards } from "@/sanity/recipes";
import RecipesList from "@/components/molecules/RecipesList";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { recipeTagSlug } from "@/utils/constants";

interface ProductRecipesSectionProps {
  recipeSlug: string;
  productName: string;
}

export default async function ProductRecipesSection({
  recipeSlug,
  productName,
}: ProductRecipesSectionProps) {
  const t = await getTranslations("ProductRecipes");
  const locale = await getLocale();
  const tag = recipeTagSlug(recipeSlug, locale);
  const recipes = await getRecipeCards({ locale, ingredient: recipeSlug, limit: 8 });

  if (recipes.length === 0) return null;

  return (
    <section className="py-20 md:py-28 bg-b-back">
      <div className="container max-w-6xl px-5">
        <h2 className="text-4xl md:text-5xl font-display text-b-red-dark text-center mb-4">
          {t("title", { product: productName })}
        </h2>
        <p className="text-center text-lg text-b-red-dark/60 max-w-2xl mx-auto mb-12">
          {t("body", { product: productName.toLowerCase() })}
        </p>
        <RecipesList recipes={recipes} />
        <div className="text-center mt-10">
          <Link
            href={tag ? { pathname: "/recetas/[tag]", params: { tag } } : "/recetas"}
            className="inline-block bg-b-orange text-b-red-dark font-semibold px-8 py-4 rounded-full hover:bg-b-yellow transition-colors"
          >
            {t("cta", { product: productName.toLowerCase() })}
          </Link>
        </div>
      </div>
    </section>
  );
}
