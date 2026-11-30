import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Clock, Users } from "lucide-react";
import type { Metadata } from "next";
import LiteYouTube from "@/components/atoms/LiteYouTube";
import SanityImage from "@/components/atoms/SanityImage";
import MainLayout from "@/components/molecules/MainLayout";
import RecipesList from "@/components/molecules/RecipesList";
import { hasLocale } from "next-intl";
import { FlavorTile } from "@/components/molecules/ProductPage";
import { catalogFor, getCatalogEntry, productHref } from "@/components/molecules/ProductPage/catalog";
import { publishedLocales, routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import {
  ingredientAmount,
  ingredientLine,
  nuttiProducts,
  recipeImageUrl,
  recipeIntro,
  recipeMetaDescription,
  recipeOgImage,
  recipeSeoTitle,
  recipeSteps,
  youtubeId,
} from "@/utils/recipes";
import { ingredientSlugAliases } from "@/utils/constants";
import { SITE_URL, localizedUrl, pageMetadata, type LocaleHrefs } from "@/utils/seo";
import { getRecipe, getRecipeCards, getRecipeSlugs } from "@/sanity/recipes";

type Params = PageProps<"/[locale]/recetas/detalle/[slug]">["params"];

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!hasLocale(routing.locales, params.locale)) return [];
  const recipes = await getRecipeSlugs(params.locale);
  return recipes.map(({ slug }) => ({ slug }));
}

async function resolve(params: Params) {
  const { slug } = await params;
  const locale = await getLocale();
  const recipe = await getRecipe(slug, locale);
  if (!recipe) return undefined;
  const other = publishedLocales.find((l) => l !== locale);
  const alternates: LocaleHrefs = { [locale]: { pathname: "/recetas/detalle/[slug]", params: { slug } } };
  if (other && recipe.alternateSlug) {
    alternates[other] = { pathname: "/recetas/detalle/[slug]", params: { slug: recipe.alternateSlug } };
  }
  return { slug, locale, recipe, alternates };
}

export async function generateMetadata({ params }: PageProps<"/[locale]/recetas/detalle/[slug]">): Promise<Metadata> {
  const page = await resolve(params);
  if (!page) return {};
  const { slug, locale, recipe, alternates } = page;
  const t = await getTranslations("Recipe");
  return pageMetadata({
    title: recipeSeoTitle(recipe, t, locale),
    description: recipeMetaDescription(recipe, t, locale),
    href: { pathname: "/recetas/detalle/[slug]", params: { slug } },
    alternates,
    image: recipeOgImage(recipe),
    type: "article",
  });
}

const iso = (minutes: number) => `PT${minutes}M`;

export default async function RecipeDetail({ params }: PageProps<"/[locale]/recetas/detalle/[slug]">) {
  const page = await resolve(params);
  if (!page) notFound();
  const { slug, locale, recipe, alternates } = page;
  const t = await getTranslations("Recipe");

  const products = nuttiProducts(recipe, locale);
  const mainProduct = products[0];
  const catalogProduct = mainProduct && catalogFor(locale).find((p) => p.slug === mainProduct.productSlug);
  const intro = recipeIntro(recipe);
  const steps = recipeSteps(recipe);
  const videoId = youtubeId(recipe.videoUrl);
  const image = recipeImageUrl(recipe);
  const url = await localizedUrl({ pathname: "/recetas/detalle/[slug]", params: { slug } });
  const metaDescription = recipeMetaDescription(recipe, t, locale);
  const related = mainProduct
    ? await getRecipeCards({ locale, ingredient: mainProduct.ingredient, excludeId: recipe._id, limit: 4 })
    : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Recipe",
        name: recipe.title,
        url,
        image: image ? [image] : undefined,
        description: metaDescription,
        author: { "@type": "Organization", name: "Nutti", url: SITE_URL },
        datePublished: recipe._createdAt,
        dateModified: recipe._updatedAt,
        prepTime: recipe.prepTime ? iso(recipe.prepTime) : undefined,
        totalTime: recipe.prepTime ? iso(recipe.prepTime) : undefined,
        recipeYield: recipe.servings ? t("ldYield", { count: recipe.servings }) : undefined,
        recipeCategory: t("ldCategory"),
        recipeCuisine: t("ldCuisine"),
        keywords: [t("ldKeywordRecipe"), ...products.map((p) => p.label), t("ldKeywordCreams")].join(", "),
        recipeIngredient: (recipe.ingredients ?? []).filter((i) => i.name).map(ingredientLine),
        recipeInstructions: steps.map((text, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          text,
        })),
        video:
          videoId && image
            ? {
                "@type": "VideoObject",
                name: recipe.title,
                description: metaDescription,
                thumbnailUrl: [`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`, image],
                contentUrl: recipe.videoUrl,
                embedUrl: `https://www.youtube.com/embed/${videoId}`,
                uploadDate: recipe._createdAt,
              }
            : undefined,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t("home"), item: await localizedUrl("/") },
          { "@type": "ListItem", position: 2, name: t("recipes"), item: await localizedUrl("/recetas") },
          { "@type": "ListItem", position: 3, name: recipe.title, item: url },
        ],
      },
    ],
  };

  return (
    <MainLayout alternates={alternates}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="bg-b-back pb-24 pt-28 text-b-red-dark md:pt-36">
        <div className="container max-w-6xl px-5">
          <nav aria-label={t("breadcrumbLabel")} className="text-sm text-b-red-dark/70">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-b-red-dark">{t("home")}</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/recetas" className="hover:text-b-red-dark">{t("recipes")}</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-semibold text-b-red-dark">{recipe.title}</li>
            </ol>
          </nav>

          {/* Mobile: title, video, recipe. Desktop: video pinned left, title + recipe right. */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-14 md:gap-y-0 lg:gap-x-20">
            <h1 className="font-display text-5xl leading-[1.02] text-balance md:col-start-2 md:row-start-1 md:text-6xl">{recipe.title}</h1>

            {/* Video: the protagonist. Sized to fit the viewport height and pinned while the recipe scrolls. */}
            <div className="mx-auto w-full max-w-sm md:sticky md:top-28 md:col-start-1 md:row-span-2 md:row-start-1 md:mx-0 md:w-[min(24rem,calc((100svh-9rem)*9/16))] md:self-start">
              {videoId && image ? (
                <LiteYouTube id={videoId} title={recipe.title} poster={image} />
              ) : (
                recipe.image && (
                  <div className="relative aspect-9/16 overflow-hidden rounded-3xl">
                    <SanityImage
                      src={recipe.image.asset.url}
                      alt={recipe.title}
                      fill
                      priority
                      sizes="(min-width: 768px) 24rem, 100vw"
                      className="object-cover"
                    />
                  </div>
                )
              )}
            </div>

            <div className="mt-4 min-w-0 md:col-start-2 md:row-start-2 md:mt-0">
                {intro && <p className="max-w-prose text-xl leading-relaxed md:mt-5">{intro}</p>}

                {(recipe.prepTime || recipe.servings) && (
                  <ul className="mt-6 flex flex-wrap gap-3">
                    {recipe.prepTime && (
                      <li className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 font-semibold">
                        <Clock aria-hidden className="size-4" /> {t("minutes", { count: recipe.prepTime })}
                      </li>
                    )}
                    {recipe.servings && (
                      <li className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 font-semibold">
                        <Users aria-hidden className="size-4" /> {t("servings", { count: recipe.servings })}
                      </li>
                    )}
                  </ul>
                )}

                {catalogProduct && (
                  <div className="mt-8 flex items-center gap-5 rounded-3xl bg-white/70 p-4">
                    <div className="w-24 shrink-0">
                      <FlavorTile product={catalogProduct} seed={`recipe-${catalogProduct.slug}`} sizes="96px" hideName muted compact />
                    </div>
                    <div>
                      <p className="text-sm text-b-red-dark/70">{t("madeWith")}</p>
                      <p className="text-lg font-bold">
                        {t("madeWithProduct", { product: mainProduct.label.charAt(0).toUpperCase() + mainProduct.label.slice(1) })}
                      </p>
                      <Link
                        href={productHref(catalogProduct, locale)}
                        className="mt-1 inline-block font-semibold underline underline-offset-4 hover:text-b-red-dark/70"
                      >
                        {t("meetCream")}
                      </Link>
                    </div>
                  </div>
                )}

              <div className="mt-14 space-y-14">
                <section aria-labelledby="ingredientes">
                  <h2 id="ingredientes" className="font-display text-3xl md:text-4xl">{t("ingredients")}</h2>
                  <ul className="mt-6 divide-y divide-b-red-dark/15 border-y border-b-red-dark/15">
                    {(recipe.ingredients ?? []).filter((i) => i.name).map((i) => {
                      const raw = i.ingredient?.slug?.current;
                      const product = raw && products.find((p) => p.ingredient === (ingredientSlugAliases[raw] ?? raw));
                      return (
                        <li key={i.name} className="flex items-baseline justify-between gap-4 py-3">
                          {product ? (
                            <Link href={productHref(getCatalogEntry(product.productSlug), locale)} className="font-semibold underline underline-offset-4">
                              {i.name}
                            </Link>
                          ) : (
                            <span>{i.name}</span>
                          )}
                          {(i.number || i.unit) && (
                            <span className="shrink-0 text-b-red-dark/70">{ingredientAmount(i)}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>

                <section aria-labelledby="preparacion">
                  <h2 id="preparacion" className="font-display text-3xl md:text-4xl">{t("preparation")}</h2>
                  {steps.length > 0 ? (
                    <ol className="mt-6 space-y-6">
                      {steps.map((step, i) => (
                        <li key={i} className="flex gap-4">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-b-red-dark font-bold text-white">
                            {i + 1}
                          </span>
                          <p className="pt-1 text-lg leading-relaxed">{step}</p>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="mt-6 text-lg leading-relaxed">{t("watchVideo")}</p>
                  )}
                </section>
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && mainProduct && (
        <section aria-labelledby="mas-recetas" className="bg-b-back pb-24 text-b-red-dark">
          <div className="container max-w-6xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="mas-recetas" className="font-display text-4xl md:text-5xl">
                {t("moreWith", { product: mainProduct.name.toLowerCase() })}
              </h2>
              <Link href={{ pathname: "/recetas/[tag]", params: { tag: mainProduct.slug } }} className="font-semibold underline underline-offset-4">
                {t("seeAll")}
              </Link>
            </div>
            <RecipesList recipes={related} className="mt-10" />
          </div>
        </section>
      )}
    </MainLayout>
  );
}
