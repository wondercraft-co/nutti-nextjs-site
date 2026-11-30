import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import MainLayout from "@/components/molecules/MainLayout";
import { cn } from "@/utils";
import { productCatalog, themeStyle } from "./catalog";
import NutritionLabel from "./NutritionLabel";
import ProductFAQSection from "./ProductFAQSection";
import ProductHero from "./ProductHero";
import ProductRecipesSection from "./ProductRecipesSection";
import ProductStoresSection from "./ProductStoresSection";
import Botanical from "./Botanical";
import Carousel from "./Carousel";
import Wave from "./Wave";
import type { NutritionRow, ProductPageData } from "./types";

interface ProductPageTemplateProps {
  data: ProductPageData;
  jsonLd: Record<string, unknown>;
}

const splitIngredients = (ingredients: string) =>
  ingredients.split(/,\s*|\s+y\s+/).map((i) => i.trim()).filter(Boolean);

const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function pickStats(rows: NutritionRow[]) {
  const find = (prefix: string) => rows.find((r) => normalize(r.label).startsWith(prefix));
  const protein = find("proteina");
  const fiber = find("fibra");
  return [
    protein && { value: protein.per100, label: "de proteína por cada 100 g" },
    fiber && { value: fiber.per100, label: "de fibra por cada 100 g" },
  ].filter((s): s is { value: string; label: string } => Boolean(s));
}

export default function ProductPageTemplate({ data, jsonLd }: ProductPageTemplateProps) {
  const ingredients = splitIngredients(data.ingredients);
  const otherFlavors = productCatalog.filter((p) => p.slug !== data.slug);
  const whatsappHref = `https://api.whatsapp.com/send?phone=573158006083&text=Hola!%20Tengo%20una%20pregunta%20sobre%20la%20${data.whatsappProduct}`;

  return (
    <MainLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={themeStyle(data.gradientFrom, data.gradientTo)} className="bg-b-back">
        {/* Hero */}
        <section className="bg-linear-to-b from-(--tint)/40 to-b-back pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="container max-w-6xl px-5">
            <ProductHero
              seed={data.slug}
              presentations={data.presentations}
              ingredients={ingredients}
              claims={data.tags.slice(0, 3)}
              stats={pickStats(data.nutritionRows)}
              labelImage={data.labelImage}
              labelAlt={`Etiqueta nutricional ${data.fullName} Nutti ${data.labelWeight}`}
              intro={
                <>
                  <Breadcrumb name={data.name} />
                  <h1 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">
                    {data.fullName}
                  </h1>
                  <p className="mt-3 text-xl font-semibold">{data.tagline}</p>
                  <p className="mt-4 max-w-prose text-lg leading-relaxed">{data.heroDescription}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Características">
                    {data.tags.map((tag) => (
                      <li
                        key={tag}
                        className="flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-sm font-semibold"
                      >
                        <Check aria-hidden className="size-4 text-(--accent)" strokeWidth={3} />
                        {tag}
                      </li>
                    ))}
                  </ul>
                </>
              }
            >
              <FlavorSwitcher currentSlug={data.slug} />

              <div className="mt-8 divide-y divide-b-red-dark/15 border-y border-b-red-dark/15">
                <InfoDetails title="Ingredientes" open>
                  <p>{data.ingredients}.</p>
                </InfoDetails>
                <InfoDetails title="Cómo disfrutarla">
                  <ul className="space-y-3">
                    {data.uses.map((use) => (
                      <li key={use.title}>
                        <span className="font-semibold">{use.title}.</span>{" "}
                        <span className="text-b-red-dark/80">{use.description}</span>
                      </li>
                    ))}
                  </ul>
                </InfoDetails>
                <InfoDetails title="Información nutricional">
                  <p>
                    Una porción de {data.servingSize} aporta{" "}
                    {data.nutritionRows
                      .slice(0, 1)
                      .map((r) => `${r.perServing} ${r.label.toLowerCase()}`)
                      .join("")}
                    . Mira la tabla completa{" "}
                    <a href="#informacion-nutricional" className="font-semibold underline underline-offset-4">
                      más abajo
                    </a>
                    .
                  </p>
                </InfoDetails>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="#donde-encontrarla"
                  className="rounded-full bg-b-red-dark px-7 py-4 font-semibold text-white transition-colors hover:bg-(--accent) hover:text-b-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
                >
                  Dónde encontrarla
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4 hover:text-b-red-dark/70"
                >
                  Pregúntanos por WhatsApp
                </a>
              </div>
            </ProductHero>
          </div>
        </section>

        {/* Ingredient statement */}
        <section aria-label="Ingredientes" className="text-(--accent)">
          <Wave />
          <div className="bg-(--accent) px-5 py-16 text-b-red-dark md:py-24">
            <div className="container max-w-6xl">
              <p className="text-xl font-semibold">
                {ingredients.length === 1 ? "Lo que lleva adentro" : "Lo que lleva adentro, nada más"}
              </p>
              <p
                className={cn(
                  "mt-4 font-display leading-[0.95] text-balance",
                  ingredients.length === 1
                    ? "text-7xl sm:text-8xl md:text-[10rem]"
                    : "text-5xl md:text-7xl"
                )}
              >
                {ingredients.join(", ")}.
                {ingredients.length === 1 && <span className="block text-b-red-dark/60">Nada más.</span>}
              </p>
              <p className="mt-8 max-w-xl text-lg">{data.tags.join(", ")}.</p>
            </div>
          </div>
          <Wave flip />
        </section>

        {/* About, benefits, nutrition */}
        <section id="informacion-nutricional" className="scroll-mt-24 py-20 md:py-28">
          <div className="container grid max-w-6xl grid-cols-1 gap-14 px-5 text-b-red-dark md:grid-cols-[1.4fr_1fr] md:gap-20">
            <div>
              <h2 className="font-display text-4xl md:text-5xl">{data.aboutTitle}</h2>
              <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed">
                {data.aboutParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <h3 className="mt-14 text-2xl font-bold">Lo que aporta</h3>
              <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {data.benefits.map((b) => (
                  <div key={b.title} className="border-t-2 border-(--accent) pt-3">
                    <dt className="font-bold">{b.title}</dt>
                    <dd className="mt-1 leading-relaxed text-b-red-dark/80">{b.description}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="md:sticky md:top-28 md:self-start">
              <NutritionLabel
                rows={data.nutritionRows}
                servingSize={data.servingSize}
                servingsPerContainer={data.servingsPerContainer}
                productName={`${data.fullName} Nutti ${data.labelWeight}`}
              />
            </div>
          </div>
        </section>

        {data.recipeSlug && (
          <ProductRecipesSection recipeSlug={data.recipeSlug} productName={data.name} />
        )}

        {/* Testimonials */}
        {data.testimonials.length > 0 && (
          <section aria-labelledby="testimonios" className="text-(--tint)">
            <Wave />
            <div className="bg-(--tint) py-16 text-b-red-dark md:py-24">
              <div className="container max-w-6xl px-5">
                <h2 id="testimonios" className="font-display text-4xl md:text-5xl">
                  Lo que dicen en Instagram
                </h2>
              </div>
              <ul className="mx-auto mt-12 flex max-w-6xl snap-x gap-6 overflow-x-auto px-5 pb-6 pt-2 md:flex-wrap md:justify-center md:overflow-visible">
                {data.testimonials.map((t, i) => (
                  <li
                    key={t.name}
                    className={cn(
                      "w-64 shrink-0 snap-center self-start bg-white p-4 pb-5 shadow-lg",
                      ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"][i % 4]
                    )}
                  >
                    <figure>
                      {t.img && (
                        <div className="relative mb-4 aspect-square overflow-hidden">
                          <Image src={t.img} alt="" fill sizes="256px" className="object-cover" />
                        </div>
                      )}
                      <blockquote className="text-xl font-semibold leading-snug">“{t.text}”</blockquote>
                      <figcaption className="mt-3 text-sm font-semibold text-b-red-dark/70">@{t.name}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
            <Wave flip />
          </section>
        )}

        <ProductStoresSection productName={data.name} />

        <ProductFAQSection faqs={data.faqs} />

        {/* More flavors */}
        <div className="pb-24 pt-4">
          <Carousel title="Más sabores" titleId="mas-sabores">
            {otherFlavors.map((p) => (
              <li key={p.slug} className="w-44 shrink-0 snap-start md:w-52" style={themeStyle(p.accent, p.tint)}>
                <Link
                  href={`/productos/${p.slug}`}
                  className="group block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-b-red-dark"
                >
                  <span className="relative block aspect-square overflow-hidden rounded-3xl bg-linear-to-t from-(--accent) to-(--tint)">
                    <Botanical seed={`more-${p.slug}`} />
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="176px"
                      className="object-contain p-3 drop-shadow-lg transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </span>
                  <span className="mt-3 block font-semibold text-b-red-dark">{p.name}</span>
                </Link>
              </li>
            ))}
          </Carousel>
        </div>
      </div>
    </MainLayout>
  );
}

function Breadcrumb({ name }: { name: string }) {
  return (
    <nav aria-label="Ruta de navegación" className="text-sm text-b-red-dark/70">
      <ol className="flex items-center gap-2" itemScope itemType="https://schema.org/BreadcrumbList">
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <Link href="/" itemProp="item" className="hover:text-b-red-dark">
            <span itemProp="name">Inicio</span>
          </Link>
          <meta itemProp="position" content="1" />
        </li>
        <li aria-hidden>/</li>
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <Link href="/" itemProp="item" className="hover:text-b-red-dark">
            <span itemProp="name">Productos</span>
          </Link>
          <meta itemProp="position" content="2" />
        </li>
        <li aria-hidden>/</li>
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem" aria-current="page">
          <span itemProp="name" className="font-semibold text-b-red-dark">
            {name}
          </span>
          <meta itemProp="position" content="3" />
        </li>
      </ol>
    </nav>
  );
}

function FlavorSwitcher({ currentSlug }: { currentSlug: string }) {
  const current = productCatalog.find((p) => p.slug === currentSlug);
  return (
    <nav aria-label="Sabores" className="mt-8">
      <p className="mb-3 font-semibold">
        Sabor: <span className="font-normal">{current?.name}</span>
      </p>
      <ul className="grid grid-cols-5 gap-2">
        {productCatalog.map((p) => {
          const isCurrent = p.slug === currentSlug;
          return (
            <li key={p.slug} style={themeStyle(p.accent, p.tint)}>
              <Link
                href={`/productos/${p.slug}`}
                aria-current={isCurrent ? "page" : undefined}
                title={p.name}
                className={cn(
                  "relative block aspect-square overflow-hidden rounded-2xl bg-linear-to-t from-(--accent) to-(--tint) transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark",
                  isCurrent ? "ring-2 ring-b-red-dark ring-offset-2 ring-offset-b-back" : "hover:ring-2 hover:ring-b-red-dark/30"
                )}
              >
                <Botanical seed={p.slug} />
                <Image src={p.image} alt={p.name} fill sizes="80px" className="object-contain p-1 drop-shadow-md" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function InfoDetails({
  title,
  open,
  children,
}: {
  title: string;
  open?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details className="group" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown aria-hidden className="size-5 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div className="pb-5 leading-relaxed">{children}</div>
    </details>
  );
}
