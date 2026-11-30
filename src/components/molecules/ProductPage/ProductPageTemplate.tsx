import { Check, ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import MainLayout from "@/components/molecules/MainLayout";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils";
import { whatsappUrl } from "@/utils/constants";
import type { LocaleHrefs } from "@/utils/seo";
import { catalogFor, formatIngredients, getCatalogEntry, ingredientList, themeStyle } from "./catalog";
import NutritionLabel from "./NutritionLabel";
import ProductFAQSection from "./ProductFAQSection";
import ProductHero from "./ProductHero";
import ProductRecipesSection from "./ProductRecipesSection";
import ProductStoresSection from "./ProductStoresSection";
import TestimonialsSection from "./TestimonialsSection";
import Botanical from "./Botanical";
import Carousel from "./Carousel";
import FlavorTile from "./FlavorTile";
import HandUnderline from "./HandUnderline";
import Wave from "./Wave";
import type { NutritionRow, ProductPageData } from "./types";

interface ProductPageTemplateProps {
  data: ProductPageData;
  jsonLd: Record<string, unknown>;
  alternates: LocaleHrefs;
}

type Translate = ReturnType<typeof useTranslations<"Product">>;

const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function pickStats(rows: NutritionRow[], t: Translate) {
  const find = (prefix: string) => rows.find((r) => normalize(r.label).startsWith(prefix));
  const protein = find(t("proteinPrefix"));
  const fiber = find(t("fiberPrefix"));
  return [
    protein && { value: protein.per100, label: t("proteinStat") },
    fiber && { value: fiber.per100, label: t("fiberStat") },
  ].filter((s): s is { value: string; label: string } => Boolean(s));
}

export default function ProductPageTemplate({ data, jsonLd, alternates }: ProductPageTemplateProps) {
  const t = useTranslations("Product");
  const locale = useLocale();
  const catalogEntry = getCatalogEntry(data.slug, locale);
  const ingredients = ingredientList(catalogEntry.ingredients);
  const otherFlavors = catalogFor(locale).filter((p) => p.slug !== data.slug);
  const whatsappHref = whatsappUrl(t("whatsappText", { product: decodeURIComponent(data.whatsappProduct) }));

  return (
    <MainLayout alternates={alternates}>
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
              stats={pickStats(data.nutritionRows, t)}
              labelImage={data.labelImage}
              labelAlt={t("labelAlt", { product: data.fullName, weight: data.labelWeight })}
              intro={
                <>
                  <Breadcrumb name={data.name} />
                  <h1 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">
                    {data.fullName}
                  </h1>
                  <p className="mt-3 text-xl font-semibold">{data.tagline}</p>
                  <p className="mt-4 max-w-prose text-lg leading-relaxed">{data.heroDescription}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={t("features")}>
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
                <InfoDetails title={t("ingredients")} open>
                  <p>{formatIngredients(catalogEntry.ingredients, locale)}.</p>
                </InfoDetails>
                <InfoDetails title={t("howToEnjoy")}>
                  <ul className="space-y-3">
                    {data.uses.map((use) => (
                      <li key={use.title}>
                        <span className="font-semibold">{use.title}.</span>{" "}
                        <span className="text-b-red-dark/80">{use.description}</span>
                      </li>
                    ))}
                  </ul>
                </InfoDetails>
                <InfoDetails title={t("nutritionInfo")}>
                  <p>
                    {t.rich("nutritionSummary", {
                      servingSize: data.servingSize,
                      firstRow: data.nutritionRows
                        .slice(0, 1)
                        .map((r) => `${r.perServing} ${r.label.toLowerCase()}`)
                        .join(""),
                      link: (chunks) => (
                        <a href="#informacion-nutricional" className="font-semibold underline underline-offset-4">
                          {chunks}
                        </a>
                      ),
                    })}
                  </p>
                </InfoDetails>
                <InfoDetails title={t("sanitaryRegistration")}>
                  {locale === "es" && <p>INVIMA RSA-006374-2018</p>}
                  <p>{t("origin")}</p>
                </InfoDetails>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="#donde-encontrarla"
                  className="rounded-full bg-b-red-dark px-7 py-4 font-semibold text-white transition-colors hover:bg-(--accent) hover:text-b-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
                >
                  {t("whereToFind")}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4 hover:text-b-red-dark/70"
                >
                  {t("askWhatsapp")}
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
                {ingredients.length === 1 ? t("insideOne") : t("insideMany")}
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
                {ingredients.length === 1 && (
                  <span className="block text-b-red-dark/60">
                    <HandUnderline className="text-white">{t("naturalClaim")}</HandUnderline>
                  </span>
                )}
              </p>
              <p className="mt-14 max-w-2xl text-xl md:mt-20 md:text-2xl">{data.tags.join(", ")}.</p>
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

              <h3 className="mt-14 text-2xl font-bold">{t("benefitsTitle")}</h3>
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

        <TestimonialsSection testimonials={data.testimonials} />

        <ProductStoresSection productName={data.fullName} />

        <ProductFAQSection faqs={data.faqs} />

        {/* More flavors */}
        <div className="pb-24 pt-4">
          <Carousel title={t("moreFlavors")} titleId="mas-sabores">
            {otherFlavors.map((p) => (
              <li key={p.slug} className="w-44 shrink-0 snap-start md:w-52">
                <FlavorTile product={p} seed={`more-${p.slug}`} sizes="208px" />
              </li>
            ))}
          </Carousel>
        </div>
      </div>
    </MainLayout>
  );
}

function Breadcrumb({ name }: { name: string }) {
  const t = useTranslations("Product");
  return (
    <nav aria-label={t("breadcrumbLabel")} className="text-sm text-b-red-dark/70">
      <ol className="flex items-center gap-2" itemScope itemType="https://schema.org/BreadcrumbList">
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <Link href="/" itemProp="item" className="hover:text-b-red-dark">
            <span itemProp="name">{t("home")}</span>
          </Link>
          <meta itemProp="position" content="1" />
        </li>
        <li aria-hidden>/</li>
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <Link href="/" itemProp="item" className="hover:text-b-red-dark">
            <span itemProp="name">{t("products")}</span>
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
  const t = useTranslations("Product");
  const flavors = catalogFor(useLocale());
  const current = flavors.find((p) => p.slug === currentSlug);
  return (
    <nav aria-label={t("flavorsLabel")} className="mt-8">
      <p className="mb-3 font-semibold">
        {t("flavor")} <span className="font-normal">{current?.name}</span>
      </p>
      <ul className="grid grid-cols-5 gap-x-2 gap-y-4">
        {flavors.map((p) => (
          <li key={p.slug}>
            <FlavorTile
              product={p}
              seed={p.slug}
              sizes="96px"
              current={p.slug === currentSlug}
              muted
              compact
            />
          </li>
        ))}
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
