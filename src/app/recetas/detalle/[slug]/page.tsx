import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Users } from "lucide-react";
import type { Metadata } from "next";
import LiteYouTube from "@/components/atoms/LiteYouTube";
import SanityImage from "@/components/atoms/SanityImage";
import MainLayout from "@/components/molecules/MainLayout";
import RecipesList from "@/components/molecules/RecipesList";
import { FlavorTile, productCatalog } from "@/components/molecules/ProductPage";
import {
  SITE_URL,
  ingredientLine,
  nuttiProducts,
  recipeImageUrl,
  recipeIntro,
  recipeMetaDescription,
  recipeSteps,
  youtubeId,
} from "@/utils/recipes";
import { ingredientSlugAliases } from "@/utils/constants";
import { getRecipe, getRecipeCards, getRecipeSlugs } from "@/sanity/recipes";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const recipes = await getRecipeSlugs();
  return recipes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await getRecipe(slug);
  if (!recipe) return {};
  const products = nuttiProducts(recipe);
  const title = products.length
    ? `${recipe.title}: receta con ${products[0].label} | Nutti`
    : `${recipe.title}: receta saludable | Nutti`;
  const description = recipeMetaDescription(recipe);
  const image = recipeImageUrl(recipe);
  const url = `${SITE_URL}/recetas/detalle/${slug}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      locale: "es_CO",
      siteName: "Nutti",
      images: image ? [{ url: image, alt: recipe.title }] : undefined,
    },
  };
}

const iso = (minutes: number) => `PT${minutes}M`;

export default async function RecipeDetail({ params }: PageProps) {
  const { slug } = await params;
  const recipe = await getRecipe(slug);
  if (!recipe) notFound();

  const products = nuttiProducts(recipe);
  const mainProduct = products[0];
  const catalogProduct = mainProduct && productCatalog.find((p) => p.slug === mainProduct.productSlug);
  const intro = recipeIntro(recipe);
  const steps = recipeSteps(recipe);
  const videoId = youtubeId(recipe.videoUrl);
  const image = recipeImageUrl(recipe);
  const url = `${SITE_URL}/recetas/detalle/${slug}`;
  const related = mainProduct ? await getRecipeCards({ ingredient: mainProduct.slug, excludeId: recipe._id, limit: 4 }) : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Recipe",
        name: recipe.title,
        url,
        image: image ? [image] : undefined,
        description: recipeMetaDescription(recipe),
        author: { "@type": "Organization", name: "Nutti", url: SITE_URL },
        datePublished: recipe._createdAt,
        dateModified: recipe._updatedAt,
        prepTime: recipe.prepTime ? iso(recipe.prepTime) : undefined,
        totalTime: recipe.prepTime ? iso(recipe.prepTime) : undefined,
        recipeYield: recipe.servings ? `${recipe.servings} porciones` : undefined,
        recipeCategory: "Receta saludable",
        recipeCuisine: "Colombiana",
        keywords: ["receta saludable", ...products.map((p) => p.label), "cremas de nueces"].join(", "),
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
                description: recipeMetaDescription(recipe),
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
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Recetas", item: `${SITE_URL}/recetas` },
          { "@type": "ListItem", position: 3, name: recipe.title, item: url },
        ],
      },
    ],
  };

  return (
    <MainLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="bg-b-back pb-24 pt-28 text-b-red-dark md:pt-36">
        <div className="container max-w-6xl px-5">
          <nav aria-label="Ruta de navegación" className="text-sm text-b-red-dark/70">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-b-red-dark">Inicio</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/recetas" className="hover:text-b-red-dark">Recetas</Link></li>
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
                        <Clock aria-hidden className="size-4" /> {recipe.prepTime} min
                      </li>
                    )}
                    {recipe.servings && (
                      <li className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 font-semibold">
                        <Users aria-hidden className="size-4" /> {recipe.servings} {recipe.servings === 1 ? "porción" : "porciones"}
                      </li>
                    )}
                  </ul>
                )}

                {catalogProduct && (
                  <div className="mt-8 flex items-center gap-5 rounded-3xl bg-white/70 p-4">
                    <div className="w-24 shrink-0">
                      <FlavorTile product={catalogProduct} seed={`recipe-${catalogProduct.slug}`} sizes="96px" hideName preferSachet muted compact />
                    </div>
                    <div>
                      <p className="text-sm text-b-red-dark/70">Hecha con</p>
                      <p className="text-lg font-bold">
                        {mainProduct.label.charAt(0).toUpperCase() + mainProduct.label.slice(1)} Nutti
                      </p>
                      <Link
                        href={`/productos/${catalogProduct.slug}`}
                        className="mt-1 inline-block font-semibold underline underline-offset-4 hover:text-b-red-dark/70"
                      >
                        Conoce la crema
                      </Link>
                    </div>
                  </div>
                )}

              <div className="mt-14 space-y-14">
                <section aria-labelledby="ingredientes">
                  <h2 id="ingredientes" className="font-display text-3xl md:text-4xl">Ingredientes</h2>
                  <ul className="mt-6 divide-y divide-b-red-dark/15 border-y border-b-red-dark/15">
                    {(recipe.ingredients ?? []).filter((i) => i.name).map((i) => {
                      const raw = i.ingredient?.slug?.current;
                      const product = raw && products.find((p) => p.slug === (ingredientSlugAliases[raw] ?? raw));
                      return (
                        <li key={i.name} className="flex items-baseline justify-between gap-4 py-3">
                          {product ? (
                            <Link href={`/productos/${product.productSlug}`} className="font-semibold underline underline-offset-4">
                              {i.name}
                            </Link>
                          ) : (
                            <span>{i.name}</span>
                          )}
                          {(i.number || i.unit) && (
                            <span className="shrink-0 text-b-red-dark/70">{[i.number, i.unit].filter(Boolean).join(" ")}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>

                <section aria-labelledby="preparacion">
                  <h2 id="preparacion" className="font-display text-3xl md:text-4xl">Preparación</h2>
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
                    <p className="mt-6 text-lg leading-relaxed">Mira el paso a paso en el video.</p>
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
                Más recetas con {mainProduct.name.toLowerCase()}
              </h2>
              <Link href={`/recetas/${mainProduct.slug}`} className="font-semibold underline underline-offset-4">
                Ver todas
              </Link>
            </div>
            <RecipesList recipes={related} className="mt-10" />
          </div>
        </section>
      )}
    </MainLayout>
  );
}
