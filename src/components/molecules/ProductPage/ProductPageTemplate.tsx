import Image from "next/image";
import Link from "next/link";
import MainLayout from "@/components/molecules/MainLayout";
import ProductFAQSection from "./ProductFAQSection";
import ProductRecipesSection from "./ProductRecipesSection";
import type { ProductPageData } from "./types";

interface ProductPageTemplateProps {
  data: ProductPageData;
  jsonLd: Record<string, unknown>;
}

export default function ProductPageTemplate({
  data,
  jsonLd,
}: ProductPageTemplateProps) {
  return (
    <MainLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <div
          className={`absolute inset-0 bg-gradient-to-b from-${data.gradientFrom}/10 via-${data.gradientTo}/20 to-b-back`}
        />
        <div
          className={`absolute top-20 -left-32 w-96 h-96 rounded-full bg-${data.gradientFrom}/10 blur-3xl`}
        />
        <div
          className={`absolute top-40 -right-32 w-96 h-96 rounded-full bg-${data.gradientTo}/15 blur-3xl`}
        />

        <div className="container max-w-6xl px-5 relative z-10">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="relative flex justify-center">
              <div
                className={`absolute inset-0 m-auto w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-t from-${data.gradientFrom} to-${data.gradientTo} opacity-30 blur-2xl`}
              />
              <Image
                src={data.heroImage}
                alt={data.heroImageAlt}
                width={450}
                height={450}
                priority
                className="relative z-10 drop-shadow-2xl"
              />
            </div>

            <div className="text-b-red-dark space-y-6">
              <nav
                aria-label="Breadcrumb"
                className="text-sm text-b-red-dark/50"
              >
                <ol
                  className="flex items-center gap-2"
                  itemScope
                  itemType="https://schema.org/BreadcrumbList"
                >
                  <li
                    itemProp="itemListElement"
                    itemScope
                    itemType="https://schema.org/ListItem"
                  >
                    <Link
                      href="/"
                      itemProp="item"
                      className={`hover:text-${data.gradientFrom} transition-colors`}
                    >
                      <span itemProp="name">Inicio</span>
                    </Link>
                    <meta itemProp="position" content="1" />
                  </li>
                  <li>/</li>
                  <li
                    itemProp="itemListElement"
                    itemScope
                    itemType="https://schema.org/ListItem"
                  >
                    <Link
                      href="/"
                      itemProp="item"
                      className={`hover:text-${data.gradientFrom} transition-colors`}
                    >
                      <span itemProp="name">Productos</span>
                    </Link>
                    <meta itemProp="position" content="2" />
                  </li>
                  <li>/</li>
                  <li
                    itemProp="itemListElement"
                    itemScope
                    itemType="https://schema.org/ListItem"
                  >
                    <span itemProp="name" className="font-semibold">
                      {data.name}
                    </span>
                    <meta itemProp="position" content="3" />
                  </li>
                </ol>
              </nav>

              <h1 className="text-5xl md:text-6xl font-serif tracking-wide leading-tight">
                {data.fullName}
              </h1>
              <p className="text-xl md:text-2xl font-light leading-relaxed">
                {data.heroDescription}
              </p>
              <div className="flex flex-wrap gap-3">
                {data.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`bg-white/80 border border-${data.gradientFrom}/20 text-b-red-dark px-4 py-1.5 rounded-full text-sm font-medium`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/distribuidores"
                  className={`bg-gradient-to-r from-${data.gradientFrom} to-${data.gradientTo} text-white font-semibold px-8 py-4 rounded-full hover:opacity-90 transition-opacity shadow-lg`}
                >
                  Donde comprar
                </Link>
                <Link
                  href={`https://api.whatsapp.com/send?phone=573158006083&text=Hola!%20Quiero%20comprar%20la%20${data.whatsappProduct}`}
                  target="_blank"
                  className={`border-2 border-${data.gradientFrom} text-${data.gradientFrom} font-semibold px-8 py-4 rounded-full hover:bg-${data.gradientFrom} hover:text-white transition-colors`}
                >
                  Pedir por WhatsApp
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredient Strip */}
      <section className={`relative bg-gradient-to-r from-${data.gradientFrom}/30 via-${data.gradientTo}/30 to-${data.gradientFrom}/30 py-14 md:py-16 overflow-hidden`}>
        <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-${data.gradientFrom} via-${data.gradientTo} to-${data.gradientFrom}`} />
        <div className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-${data.gradientFrom} via-${data.gradientTo} to-${data.gradientFrom}`} />
        <div className="container max-w-4xl px-5">
          <p className="text-center text-b-red-dark/60 text-xs uppercase tracking-[0.25em] font-semibold mb-6">
            {data.ingredients.includes(",") ? "Ingredientes" : "Ingrediente unico"}
          </p>
          <p className="text-center">
            {data.ingredients
              .split(/,\s*|\s+y\s+/)
              .map((ingredient, i) => (
                <span key={i}>
                  {i > 0 && <span className="text-b-red-dark/25 mx-2 font-bold">·</span>}
                  <span className="font-serif text-xl md:text-2xl text-b-red-dark tracking-wide">
                    {ingredient.trim()}
                  </span>
                </span>
              ))}
          </p>
          {!data.ingredients.includes(",") && (
            <p className="mt-4 text-center text-b-red-dark/50 text-sm italic">Nada mas, nada menos</p>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-28">
        <div className="container max-w-6xl px-5">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="text-b-red-dark space-y-6">
              <h2 className="text-4xl md:text-5xl font-serif tracking-wide">
                {data.aboutTitle}
              </h2>
              {data.aboutParagraphs.map((p, i) => (
                <p key={i} className="text-lg leading-relaxed font-light">
                  {p}
                </p>
              ))}
            </div>
            {data.secondaryImage && (
              <div className="relative flex justify-center">
                <div
                  className={`absolute inset-0 m-auto w-64 h-64 rounded-full bg-${data.gradientTo}/40 blur-2xl`}
                />
                <Image
                  src={data.secondaryImage}
                  alt={data.secondaryImageAlt || data.name}
                  width={380}
                  height={380}
                  className="relative z-10 drop-shadow-xl"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-white/50 py-20 md:py-28">
        <div className="container max-w-6xl px-5">
          <h2 className="text-4xl md:text-5xl font-serif tracking-wide text-b-red-dark text-center mb-16">
            Beneficios
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="relative w-14 h-14 mb-5">
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${benefit.color} opacity-20 rounded-2xl`}
                  />
                  <div
                    className="relative w-full h-full flex items-center justify-center text-2xl"
                    style={{ textShadow: "-1px -1px 0 rgba(255,255,255,0.8), 1px -1px 0 rgba(255,255,255,0.8), -1px 1px 0 rgba(255,255,255,0.8), 1px 1px 0 rgba(255,255,255,0.8), 0 -2px 0 rgba(255,255,255,0.8), 0 2px 0 rgba(255,255,255,0.8), -2px 0 0 rgba(255,255,255,0.8), 2px 0 0 rgba(255,255,255,0.8)" }}
                  >
                    {benefit.emoji}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-b-red-dark mb-3">
                  {benefit.title}
                </h3>
                <p className="text-b-red-dark/70 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nutritional Info Section */}
      <section className="py-20 md:py-28" id="informacion-nutricional">
        <div className="container max-w-6xl px-5">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif tracking-wide text-b-red-dark">
                Informacion nutricional
              </h2>
              <p className="text-lg text-b-red-dark/70 font-light">
                Cada cucharada de {data.fullName.toLowerCase()} Nutti esta cargada
                de nutrientes esenciales. Perfil nutricional por porcion de{" "}
                {data.servingSize}:
              </p>

              <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
                <div
                  className={`bg-gradient-to-r from-${data.gradientFrom} to-${data.gradientTo} p-5`}
                >
                  <h3 className="text-white font-bold text-lg">
                    Informacion Nutricional
                  </h3>
                  <p className="text-white/80 text-sm">
                    Tamano de porcion: {data.servingSize} |{" "}
                    {data.servingsPerContainer} porciones por envase
                  </p>
                </div>
                <div className="divide-y divide-gray-100">
                  {data.nutritionRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex justify-between items-center px-6 py-3 hover:bg-b-back/50 transition-colors"
                    >
                      <span
                        className={`text-b-red-dark ${
                          row.indent ? "pl-4 text-sm" : "font-semibold"
                        }`}
                      >
                        {row.label}
                      </span>
                      <div className="flex gap-8 text-right">
                        <span className="text-b-red-dark/50 text-sm w-16">
                          {row.per100}
                        </span>
                        <span className="text-b-red-dark font-semibold w-16">
                          {row.perServing}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between px-6 py-3 bg-gray-50 text-xs text-b-red-dark/40">
                  <span></span>
                  <div className="flex gap-8 text-right">
                    <span className="w-16">por 100g</span>
                    <span className="w-16 font-semibold">por porcion</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-b-red-dark/50">
                * Los porcentajes de valores diarios estan basados en una dieta de
                2000 calorias.
              </p>
            </div>

            <div className="sticky top-32 space-y-6">
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src={data.labelImage}
                  alt={`Etiqueta nutricional ${data.fullName} Nutti`}
                  width={600}
                  height={800}
                  className="w-full"
                />
              </div>
              <p className="text-center text-sm text-b-red-dark/40">
                Etiqueta oficial - {data.fullName} Nutti {data.labelWeight}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section
        className={`bg-gradient-to-b from-${data.gradientTo}/20 to-b-back py-20 md:py-28`}
      >
        <div className="container max-w-6xl px-5">
          <h2 className="text-4xl md:text-5xl font-serif tracking-wide text-b-red-dark text-center mb-6">
            Como disfrutarla
          </h2>
          <p className="text-center text-lg text-b-red-dark/60 max-w-2xl mx-auto mb-16">
            La {data.fullName.toLowerCase()} Nutti es increiblemente versatil.
            Estas son algunas de nuestras formas favoritas de disfrutarla:
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.uses.map((use) => (
              <div
                key={use.title}
                className="bg-white rounded-3xl p-7 shadow-lg text-center hover:shadow-xl transition-shadow"
              >
                <div className="text-4xl mb-4" style={{ textShadow: "-1px -1px 0 rgba(255,255,255,0.8), 1px -1px 0 rgba(255,255,255,0.8), -1px 1px 0 rgba(255,255,255,0.8), 1px 1px 0 rgba(255,255,255,0.8), 0 -2px 0 rgba(255,255,255,0.8), 0 2px 0 rgba(255,255,255,0.8), -2px 0 0 rgba(255,255,255,0.8), 2px 0 0 rgba(255,255,255,0.8)" }}>{use.emoji}</div>
                <h3 className="text-lg font-bold text-b-red-dark mb-2">
                  {use.title}
                </h3>
                <p className="text-b-red-dark/60 text-sm leading-relaxed">
                  {use.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recipes Section */}
      {data.recipeSlug && (
        <ProductRecipesSection
          recipeSlug={data.recipeSlug}
          productName={data.name}
        />
      )}

      {/* Presentations Section */}
      <section className="py-20 md:py-28">
        <div className="container max-w-6xl px-5">
          <h2 className="text-4xl md:text-5xl font-serif tracking-wide text-b-red-dark text-center mb-16">
            Presentaciones
          </h2>
          <div
            className={`grid gap-10 max-w-4xl mx-auto ${
              data.presentations.length > 1 ? "md:grid-cols-2" : "md:grid-cols-1 max-w-lg"
            }`}
          >
            {data.presentations.map((pres) => (
              <div
                key={pres.type}
                className={`bg-gradient-to-t from-${data.gradientFrom} to-${data.gradientTo} rounded-3xl p-10 text-center shadow-xl relative overflow-hidden group`}
              >
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Image
                  src={pres.image}
                  alt={pres.alt}
                  width={300}
                  height={300}
                  className="mx-auto -mt-4 relative z-10 drop-shadow-lg group-hover:scale-105 transition-transform"
                />
                <div className="text-white relative z-10 mt-4 space-y-2">
                  <h3 className="text-2xl font-bold uppercase">
                    {pres.type === "vidrio" ? "Vidrio" : "Sachet"} {pres.weight}
                  </h3>
                  <p className="text-white/80">{pres.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {data.testimonials.length > 0 && (
        <section className="bg-white/50 py-20 md:py-28">
          <div className="container max-w-6xl px-5">
            <h2 className="text-4xl md:text-5xl font-serif tracking-wide text-b-red-dark text-center mb-16">
              Lo que dicen nuestros clientes
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.testimonials.map((testimonial, i) => {
                const gradients = [
                  `from-${data.gradientFrom} to-${data.gradientTo}`,
                  `from-${data.gradientTo} to-${data.gradientFrom}`,
                  `from-${data.gradientFrom} to-amber-300`,
                  `from-${data.gradientTo} to-rose-300`,
                  `from-teal-300 to-${data.gradientFrom}`,
                  `from-purple-300 to-${data.gradientTo}`,
                ];
                return (
                <div
                  key={testimonial.name}
                  className="bg-white p-6 rounded-2xl shadow-lg"
                >
                  <div className="flex items-center gap-3 mb-3">
                    {testimonial.img ? (
                      <Image
                        src={testimonial.img}
                        alt={testimonial.name}
                        width={40}
                        height={40}
                        className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                      />
                    ) : (
                      <div
                        className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradients[i % gradients.length]} flex-shrink-0`}
                      />
                    )}
                    <span className="font-bold text-b-red-dark text-sm">
                      @{testimonial.name}
                    </span>
                  </div>
                  <p className="text-b-red-dark/70 leading-relaxed">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                </div>
              );
              })}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <ProductFAQSection faqs={data.faqs} />

      {/* CTA Section */}
      <section className="bg-b-red-dark py-20 md:py-28">
        <div className="container max-w-4xl px-5 text-center text-white space-y-8">
          <h2 className="text-4xl md:text-5xl font-serif tracking-wide">
            Prueba la {data.fullName.toLowerCase()} Nutti
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Descubre por que miles de personas ya eligieron Nutti como su crema de
            nueces favorita. 100% natural, 100% deliciosa.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              href="/distribuidores"
              className="bg-white text-b-red-dark font-semibold px-8 py-4 rounded-full hover:bg-b-back transition-colors shadow-lg"
            >
              Encontrar distribuidores
            </Link>
            <Link
              href={`https://api.whatsapp.com/send?phone=573158006083&text=Hola!%20Quiero%20comprar%20la%20${data.whatsappProduct}`}
              target="_blank"
              className="border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-b-red-dark transition-colors"
            >
              Ordenar por WhatsApp
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
