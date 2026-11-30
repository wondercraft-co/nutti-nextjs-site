import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Users } from "lucide-react";
import type { Metadata } from "next";
import LiteYouTube from "@/components/atoms/LiteYouTube";
import RecipeCard from "@/components/atoms/RecipeCard";
import MainLayout from "@/components/molecules/MainLayout";
import { FlavorTile, productCatalog } from "@/components/molecules/ProductPage";
import {
  SITE_URL,
  getRecipe,
  getRecipeSlugs,
  getRecipesWithIngredient,
  ingredientLine,
  nuttiProducts,
  recipeImageUrl,
  recipeIntro,
  recipeMetaDescription,
  recipeSteps,
  youtubeId,
} from "@/utils/recipes";
import { ingredientSlugAliases } from "@/utils/constants";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 3600;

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
  const related = mainProduct ? await getRecipesWithIngredient(mainProduct.slug, recipe._id) : [];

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

          {/* Header */}
          <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-[1fr_1fr] md:gap-14">
            <div>
              <h1 className="font-display text-5xl leading-[1.02] text-balance md:text-6xl">{recipe.title}</h1>
              {intro && <p className="mt-5 max-w-prose text-xl leading-relaxed">{intro}</p>}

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
                    <FlavorTile product={catalogProduct} seed={`recipe-${catalogProduct.slug}`} sizes="96px" hideName />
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
            </div>

            {image && (
              <div className="relative aspect-4/5 overflow-hidden rounded-[2rem] shadow-xl md:order-first">
                <Image
                  src={image}
                  alt={recipe.title}
                  fill
                  priority
                  sizes="(min-width: 768px) 45vw, 100vw"
                  placeholder={recipe.image.asset.metadata?.lqip ? "blur" : "empty"}
                  blurDataURL={recipe.image.asset.metadata?.lqip}
                  className="object-cover"
                />
              </div>
            )}
          </div>

          {/* Body */}
          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.3fr_0.9fr] md:gap-12">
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

            {videoId && image && (
              <section aria-label="Video de la receta">
                <LiteYouTube id={videoId} title={recipe.title} poster={image} />
              </section>
            )}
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
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <RecipeCard key={r._id} recipe={r} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </MainLayout>
  );
}
