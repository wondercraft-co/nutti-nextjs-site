import Link from "next/link";
import { MapPin } from "lucide-react";
import { sanityClient } from "@/utils/sanity";

type StoreSummary = { title: string; city: string };

const stripAccents = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "");

// Sanity has the same city spelled with and without accents ("Bogota" / "Bogotá")
function groupByCity(stores: StoreSummary[]) {
  const groups = new Map<string, { names: Map<string, number>; count: number }>();
  for (const { city } of stores) {
    const name = city.trim();
    if (!name) continue;
    const key = stripAccents(name).toLowerCase();
    const group = groups.get(key) ?? { names: new Map(), count: 0 };
    group.count += 1;
    group.names.set(name, (group.names.get(name) ?? 0) + 1);
    groups.set(key, group);
  }
  return [...groups.values()]
    .map(({ names, count }) => {
      const spellings = [...names.keys()];
      const name = spellings.find((s) => s !== stripAccents(s)) ?? spellings[0];
      return { name, count };
    })
    .sort((a, b) => b.count - a.count);
}

export default async function ProductStoresSection({
  productName,
  title = "Dónde encontrarla",
}: {
  productName?: string;
  title?: string;
}) {
  const stores = await sanityClient.fetch<StoreSummary[]>(
    `*[_type == "store"]{title, city}`,
    {},
    { next: { revalidate: 3600 } }
  );
  if (stores.length === 0) return null;
  const cities = groupByCity(stores);
  const topCities = cities.slice(0, 12);
  const remaining = cities.length - topCities.length;

  return (
    <section className="py-20 md:py-28" aria-labelledby="donde-encontrarla">
      <div className="container max-w-6xl px-5 text-b-red-dark">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <div>
            <h2 id="donde-encontrarla" className="font-display text-4xl md:text-5xl">
              {title}
            </h2>
            <p className="mt-4 max-w-md text-lg">
              Las cremas Nutti están en {stores.length} mercados saludables de{" "}
              {cities.length} ciudades de Colombia.
              {productName && ` Pregunta por la de ${productName.toLowerCase()} en tu tienda más cercana.`}
            </p>
            <Link
              href="/distribuidores"
              className="mt-8 inline-block rounded-full bg-b-red-dark px-7 py-4 font-semibold text-white transition-colors hover:bg-(--accent) hover:text-b-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
            >
              Ver todas las tiendas
            </Link>
          </div>
          <ul className="flex flex-wrap content-start gap-2">
            {topCities.map((city) => (
              <li
                key={city.name}
                className="flex items-center gap-2 rounded-full bg-(--tint)/50 px-4 py-2"
              >
                <MapPin aria-hidden className="size-4" />
                <span className="font-semibold">{city.name}</span>
                <span className="text-sm text-b-red-dark/70">
                  {city.count} {city.count === 1 ? "tienda" : "tiendas"}
                </span>
              </li>
            ))}
            {remaining > 0 && (
              <li className="flex items-center px-4 py-2 text-b-red-dark/70">
                y {remaining} ciudades más
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
