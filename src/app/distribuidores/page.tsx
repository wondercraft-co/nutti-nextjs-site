import type { Metadata } from "next";
import StoreList from "@/components/atoms/StoreList";
import MainLayout from "@/components/molecules/MainLayout";
import { HandUnderline } from "@/components/molecules/ProductPage";
import { groupByCity } from "@/utils/cities";
import { SITE_URL } from "@/utils/recipes";
import { Store, sanityClient } from "@/utils/sanity";

export const revalidate = 3600;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Dónde comprar cremas de nueces Nutti | Distribuidores en Colombia",
  description:
    "Encuentra las cremas de nueces Nutti en mercados saludables de Bogotá, Medellín, Cali, Bucaramanga y más ciudades de Colombia.",
  alternates: { canonical: `${SITE_URL}/distribuidores` },
  openGraph: {
    url: `${SITE_URL}/distribuidores`,
    images: `${SITE_URL}/api/og?title=Distribuidores`,
  },
};

export default async function Stockists() {
  const stores = await sanityClient.fetch<Store[]>(
    `*[_type == "store" && defined(city)] | order(city asc) [0...500]`,
    {},
    { next: { revalidate: 3600 } }
  );
  const cities = groupByCity(stores);
  const topCities = [...cities].sort((a, b) => b.items.length - a.items.length).slice(0, 6);

  return (
    <MainLayout>
      <div className="bg-b-back text-b-red-dark">
        {/* Hero */}
        <section className="bg-linear-to-b from-b-blue-light/70 to-b-back pb-8 pt-28 md:pb-10 md:pt-36">
          <div className="container max-w-6xl px-5">
            <h1 className="font-display text-5xl leading-[1.02] text-balance md:text-6xl">
              Encuentra Nutti <HandUnderline className="text-b-pink">cerca de ti</HandUnderline>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
              Estamos en {stores.length} mercados saludables de {cities.length} ciudades de Colombia.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Ciudades con más tiendas">
              {topCities.map((c) => (
                <li key={c.key}>
                  <a
                    href={`#${c.key}`}
                    className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 font-semibold transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
                  >
                    {c.name}
                    <span className="text-sm font-normal text-b-red-dark/70">{c.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-label="Tiendas por ciudad" className="container max-w-6xl px-5 pb-24 pt-4">
          <StoreList stores={stores} />
        </section>

        <section className="container max-w-6xl px-5 pb-24">
          <div className="rounded-3xl bg-white p-8 md:flex md:items-center md:justify-between md:gap-10 md:p-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl">¿No hay una tienda en tu ciudad?</h2>
              <p className="mt-2 max-w-xl text-lg text-b-red-dark/80">
                Escríbenos y te contamos cómo conseguir tus cremas Nutti.
              </p>
            </div>
            <a
              href="https://api.whatsapp.com/send?phone=573158006083&text=Hola!%20Quiero%20saber%20d%C3%B3nde%20comprar%20Nutti%20en%20mi%20ciudad"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block shrink-0 rounded-full bg-b-red-dark px-7 py-4 font-semibold text-white transition-colors hover:bg-b-pink hover:text-b-red-dark md:mt-0"
            >
              Escríbenos por WhatsApp
            </a>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
