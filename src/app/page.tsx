import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next/types";
import GoldBadge from "@/components/atoms/GoldBadge";
import InstagramFeed from "@/components/atoms/InstagramFeed";
import RecipeCard from "@/components/atoms/RecipeCard";
import MainLayout from "@/components/molecules/MainLayout";
import {
  Botanical,
  FlavorTile,
  HandUnderline,
  ProductStoresSection,
  TestimonialsSection,
  Wave,
  ingredientSummary,
  productCatalog,
  themeStyle,
  type ProductTestimonial,
} from "@/components/molecules/ProductPage";
import { Recipe, sanityClient } from "@/utils/sanity";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Nutti - Cremas de nueces 100% naturales",
  description:
    "Cremas de almendra, maní, marañón, macadamia y pistacho hechas solo con la nuez. Sin sal, sin azúcar, sin conservantes. Encuéntralas en más de 100 mercados saludables de Colombia.",
  alternates: { canonical: "https://www.nutti.co" },
};

const testimonials: ProductTestimonial[] = [
  { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
  { name: "silviadelgadop_", text: "Estoy obsesionada con la crema de marañón 🤩🤩", img: "/profiles/silviadelgadop_.jpg" },
  { name: "javierprieto.t", text: "Cuando me preguntan por buenas cremas de nueces siempre los recomiendo! Buenísimas!" },
  { name: "brenda.mazutier22", text: "Maní 🥜 deliciosa, suave y lo mejor sin azúcar", img: "/profiles/brendamazutier.jpg" },
  { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor 🤤" },
  { name: "tedeterricola", text: "Y de macadamia que es la más deliciosa del mundo! ❤️", img: "/profiles/tedeterricola.jpg" },
  { name: "ale.prietoo", text: "Amo la de almendras", img: "/profiles/aleprietoo.jpg" },
  { name: "pilimart", text: "Después de esa crema de Marañón no hay más 🤤🤤🤤", img: "/profiles/pilimart.jpg" },
];

const classics = productCatalog.filter((p) => p.group === "clasica");
const blends = productCatalog.filter((p) => p.group === "mezcla");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Nutti",
      url: "https://www.nutti.co",
      logo: "https://www.nutti.co/nutti-logo.svg",
      sameAs: ["https://www.instagram.com/nutti.co"],
    },
    {
      "@type": "ItemList",
      name: "Cremas de nueces Nutti",
      itemListElement: productCatalog.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: `https://www.nutti.co/productos/${p.slug}`,
      })),
    },
  ],
};

async function getLatestRecipes() {
  return sanityClient.fetch<Recipe[]>(
    `*[_type == "recipe"] | order(_createdAt desc) [0...4] {
      ...,
      ingredients[]{ ingredient->{_id, name, slug}, "name": ingredient->name, number, unit },
      image { asset->{ ..., metadata } }
    }`,
    {},
    { next: { revalidate: 3600 } }
  );
}

export default async function Home() {
  const recipes = await getLatestRecipes();

  return (
    <MainLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div style={themeStyle("b-pink", "b-teal-light")} className="bg-b-back text-b-red-dark">
        {/* Hero */}
        <section className="bg-linear-to-b from-b-orange/60 to-b-back pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="container grid max-w-6xl grid-cols-1 items-center gap-12 px-5 md:grid-cols-[1.1fr_1fr] md:gap-16">
            <div>
              <h1 className="font-display text-4xl leading-[0.95] sm:text-6xl md:text-4xl lg:text-6xl xl:text-7xl">
                <span className="block animate-[rise_600ms_cubic-bezier(0.2,0.7,0.2,1)_both] [animation-delay:0ms] motion-reduce:animate-none">Cremas de nueces.</span>
                <span className="block text-[0.85em] text-b-red-dark/75 animate-[rise_600ms_cubic-bezier(0.2,0.7,0.2,1)_both] [animation-delay:150ms] motion-reduce:animate-none">
                  <HandUnderline className="text-b-pink">100% naturales.</HandUnderline>
                </span>
              </h1>
              <p className="mt-9 max-w-lg text-xl leading-relaxed animate-[rise_600ms_cubic-bezier(0.2,0.7,0.2,1)_both] [animation-delay:350ms] motion-reduce:animate-none">
                Libres de sal, azúcar, endulzantes artificiales, conservantes, aceites añadidos y
                aditivos.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 animate-[rise_600ms_cubic-bezier(0.2,0.7,0.2,1)_both] [animation-delay:450ms] motion-reduce:animate-none">
                <a
                  href="#sabores"
                  className="rounded-full bg-b-red-dark px-7 py-4 font-semibold text-white transition-colors hover:bg-b-pink hover:text-b-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
                >
                  Ver sabores
                </a>
                <a href="#donde-encontrarla" className="font-semibold underline underline-offset-4 hover:text-b-red-dark/70">
                  Dónde encontrarlas
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl animate-[lift_900ms_cubic-bezier(0.2,0.7,0.2,1)_both] [animation-delay:100ms] motion-reduce:animate-none">
                <Image
                  src="/Post-2.jpg"
                  alt="Frascos y sachets de cremas de nueces Nutti de todos los sabores"
                  fill
                  priority
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 hidden size-28 animate-[pop_500ms_cubic-bezier(0.2,0.7,0.2,1)_both] [animation-delay:700ms] motion-reduce:animate-none md:block">
                <GoldBadge className="size-full rounded-2xl bg-linear-to-t from-b-yellow to-b-yellow-light shadow-xl">
                  <Botanical seed="home-hero" />
                  <p className="relative flex size-28 flex-col items-center justify-center text-center font-display text-5xl leading-none">
                    10
                    <span className="mt-1 font-sans text-base font-bold">sabores</span>
                  </p>
                </GoldBadge>
              </div>
            </div>
          </div>
        </section>

        {/* Flavors */}
        <section id="sabores" aria-labelledby="sabores-title" className="scroll-mt-24 py-16 md:py-24">
          <div className="container max-w-6xl px-5">
            <h2 id="sabores-title" className="font-display text-4xl md:text-5xl">
              Nuestros sabores
            </h2>

            <h3 className="mt-12 text-2xl font-bold">Clásicas</h3>
            <p className="mt-1 text-b-red-dark/70">Un solo ingrediente.</p>
            <ul className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
              {classics.map((p) => (
                <li key={p.slug}>
                  <FlavorTile product={p} seed={`home-${p.slug}`} sizes="(min-width: 1024px) 220px, 45vw" description={ingredientSummary(p)} preferSachet muted />
                </li>
              ))}
            </ul>

            <h3 className="mt-14 text-2xl font-bold">Mezclas</h3>
            <p className="mt-1 text-b-red-dark/70">Base de marañón o macadamia con especias y superalimentos.</p>
            <ul className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
              {blends.map((p) => (
                <li key={p.slug}>
                  <FlavorTile product={p} seed={`home-${p.slug}`} sizes="(min-width: 1024px) 220px, 45vw" description={ingredientSummary(p)} preferSachet muted />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Promise */}
        <section aria-label="Ingredientes" className="text-b-pink">
          <Wave />
          <div className="bg-b-pink px-5 py-16 md:py-24">
            <div className="container max-w-6xl text-b-red-dark">
              <p className="text-xl font-semibold">Lo que llevan adentro las clásicas</p>
              <p className="mt-4 font-display text-6xl leading-[0.95] text-balance md:text-8xl">
                {classics.map((p) => p.name).join(". ")}.
                <span className="block text-white">
                  <HandUnderline className="text-b-yellow-light">100% naturales.</HandUnderline>
                </span>
              </p>
            </div>
          </div>
          <Wave flip className="bg-(--tint)" />
        </section>

        <TestimonialsSection testimonials={testimonials} joinsBandAbove />

        {/* Recipes */}
        {recipes.length > 0 && (
          <section aria-labelledby="recetas-title" className="py-20 md:py-28">
            <div className="container max-w-6xl px-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 id="recetas-title" className="font-display text-4xl md:text-5xl">
                  Recetas con Nutti
                </h2>
                <Link href="/recetas" className="font-semibold underline underline-offset-4 hover:text-b-red-dark/70">
                  Ver todas las recetas
                </Link>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
                {recipes.map((recipe, index) => (
                  <RecipeCard key={recipe._id} recipe={recipe} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}

        <ProductStoresSection />

        <InstagramFeed />
        <div className="h-20" />
      </div>
    </MainLayout>
  );
}
