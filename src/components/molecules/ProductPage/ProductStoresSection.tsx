import Link from "next/link";
import { MapPin } from "lucide-react";
import { groupByCity } from "@/utils/cities";
import { sanityClient } from "@/utils/sanity";
import Wave from "./Wave";

type StoreSummary = { title: string | null; city: string | null };

export default async function ProductStoresSection({ productName }: { productName?: string }) {
  const stores = await sanityClient.fetch<StoreSummary[]>(
    `*[_type == "store" && defined(city)]{title, city}`,
    {},
    { next: { revalidate: 3600 } }
  );
  if (stores.length === 0) return null;
  const cities = groupByCity(stores)
    .map((c) => ({ key: c.key, name: c.name, count: c.items.length }))
    .sort((a, b) => b.count - a.count);
  const topCities = cities.slice(0, 12);
  const remaining = cities.length - topCities.length;

  return (
    <section id="donde-encontrarla" className="scroll-mt-4 text-b-teal" aria-labelledby="donde-encontrarla-titulo">
      <Wave />
      <div className="bg-b-teal px-5 py-16 text-b-red-dark md:py-24">
        <div className="container grid max-w-6xl gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <div>
            <p className="text-lg font-semibold">
              {stores.length} tiendas en {cities.length} ciudades de Colombia
            </p>
            <h2 id="donde-encontrarla-titulo" className="mt-3 font-display text-5xl leading-[0.95] text-balance md:text-7xl">
              Encuentra Nutti en tu ciudad
            </h2>
            <p className="mt-6 max-w-md text-xl">
              {productName
                ? `Busca tu ciudad y pregunta por la ${productName} en la tienda más cercana.`
                : "Busca tu ciudad y encuentra la tienda más cercana."}
            </p>
            <Link
              href="/distribuidores"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-b-red-dark px-7 py-4 font-semibold text-white transition-colors hover:bg-white hover:text-b-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
            >
              <MapPin aria-hidden className="size-5" />
              Buscar mi tienda
            </Link>
          </div>
          <ul className="flex flex-wrap content-start gap-2 md:self-center">
            {topCities.map((city) => (
              <li key={city.key}>
                <Link
                  href={`/distribuidores#${city.key}`}
                  className="flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
                >
                  <MapPin aria-hidden className="size-4" />
                  <span className="font-semibold">{city.name}</span>
                  <span className="text-sm text-b-red-dark/70">
                    {city.count} {city.count === 1 ? "tienda" : "tiendas"}
                  </span>
                </Link>
              </li>
            ))}
            {remaining > 0 && (
              <li>
                <Link
                  href="/distribuidores"
                  className="flex items-center px-4 py-2 font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
                >
                  y {remaining} ciudades más
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
      <Wave flip />
    </section>
  );
}
