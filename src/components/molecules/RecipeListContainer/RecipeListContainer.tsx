import { getLocale, getTranslations } from "next-intl/server";
import { recipeTagsFor, type RecipeTag } from "@/utils/constants";
import { Link } from "@/i18n/navigation";
import RecipesList from "../RecipesList";
import { getRecipeCards } from "@/sanity/recipes";
import { cn } from "@/utils";
import { HandUnderline } from "@/components/molecules/ProductPage";
import { catalogFor, themeStyle } from "@/components/molecules/ProductPage/catalog";

interface IRecipeListContainerProps {
  /** Selected filter; all recipes when omitted */
  tag?: RecipeTag;
}

const RecipeListContainer = async ({ tag: current }: IRecipeListContainerProps) => {
  const t = await getTranslations("Recipes");
  const locale = await getLocale();
  const recipes = await getRecipeCards({ locale, ingredient: current?.ingredient });
  const catalog = catalogFor(locale);
  return (
    <>
      {/* Hero */}
      <section className="bg-linear-to-b from-b-orange to-b-back pb-8 pt-28 text-b-red-dark md:pb-10 md:pt-36">
        <div className="container max-w-6xl px-5">
          <h1 className="font-display text-5xl leading-[1.02] text-balance md:text-6xl">
            {current ? (
              <>
                {t("titlePrefix")} <HandUnderline className="text-b-pink">{current.label}</HandUnderline>
              </>
            ) : (
              <>
                {t("titlePrefix")} <HandUnderline className="text-b-pink">{t("titleAll")}</HandUnderline>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
            {current ? t("bodyTag", { label: current.label }) : t("bodyAll")}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label={t("filterLabel")}>
            <li>
              <Link
                href="/recetas"
                aria-current={!current ? "page" : undefined}
                className={cn("flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark", !current ? "bg-b-red-dark text-white" : "bg-white/80 hover:bg-white")}
              >
                {t("all")}
              </Link>
            </li>
            {recipeTagsFor(locale).map((product) => {
              const entry = catalog.find((c) => c.slug === product.productSlug);
              const active = current?.slug === product.slug;
              return (
                <li key={product.slug}>
                  <Link
                    href={active ? "/recetas" : { pathname: "/recetas/[tag]", params: { tag: product.slug } }}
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
              {current
                ? t("countTag", { count: recipes.length, label: current.label })
                : t("count", { count: recipes.length })}
            </p>
            <RecipesList recipes={recipes} />
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-lg text-gray-400">{t("empty")}</p>
            <Link href="/recetas" className="mt-4 rounded-full bg-b-orange px-6 py-2 font-semibold text-b-red-dark transition-colors hover:bg-b-yellow">
              {t("seeAll")}
            </Link>
          </div>
        )}
      </div>
    </>
  );
};
export default RecipeListContainer;
