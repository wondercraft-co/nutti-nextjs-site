import { MapPin, MessageCircle } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { whatsappUrl } from "@/utils/constants";
import { Link } from "@/i18n/navigation";
import { groupByCity } from "@/utils/cities";
import { getStoreSummaries } from "@/sanity/stores";
import Wave from "./Wave";

export default async function ProductStoresSection({ productName }: { productName?: string }) {
  if ((await getLocale()) !== "es") return <ComingSoonSection />;
  const t = await getTranslations("StoresSection");
  const stores = await getStoreSummaries();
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
              {t("count", { stores: stores.length, cities: cities.length })}
            </p>
            <h2 id="donde-encontrarla-titulo" className="mt-3 font-display text-5xl leading-[0.95] text-balance md:text-7xl">
              {t("title")}
            </h2>
            <p className="mt-6 max-w-md text-xl">
              {productName ? t("bodyProduct", { product: productName }) : t("body")}
            </p>
            <Link
              href="/distribuidores"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-b-red-dark px-7 py-4 font-semibold text-white transition-colors hover:bg-white hover:text-b-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
            >
              <MapPin aria-hidden className="size-5" />
              {t("cta")}
            </Link>
          </div>
          <ul className="flex flex-wrap content-start gap-2 md:self-center">
            {topCities.map((city) => (
              <li key={city.key}>
                <Link
                  href={{ pathname: "/distribuidores", hash: city.key }}
                  className="flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
                >
                  <MapPin aria-hidden className="size-4" />
                  <span className="font-semibold">{city.name}</span>
                  <span className="text-sm text-b-red-dark/70">
                    {t("storeCount", { count: city.count })}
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
                  {t("moreCities", { count: remaining })}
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

/** Markets without stores yet: same band, pointing to WhatsApp instead of a store list */
async function ComingSoonSection() {
  const t = await getTranslations("ComingSoon");
  return (
    <section id="donde-encontrarla" className="scroll-mt-4 text-b-teal" aria-labelledby="donde-encontrarla-titulo">
      <Wave />
      <div className="bg-b-teal px-5 py-16 text-b-red-dark md:py-24">
        <div className="container max-w-6xl">
          <p className="text-lg font-semibold">{t("eyebrow")}</p>
          <h2 id="donde-encontrarla-titulo" className="mt-3 max-w-3xl font-display text-5xl leading-[0.95] text-balance md:text-7xl">
            {t("title")}
          </h2>
          <p className="mt-6 max-w-xl text-xl">{t("body")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={whatsappUrl(t("whatsappText"))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-b-red-dark px-7 py-4 font-semibold text-white transition-colors hover:bg-white hover:text-b-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
            >
              <MessageCircle aria-hidden className="size-5" />
              {t("cta")}
            </a>
            <Link href="/distribuidores" className="font-semibold underline underline-offset-4 hover:text-b-red-dark/70">
              {t("more")}
            </Link>
          </div>
        </div>
      </div>
      <Wave flip />
    </section>
  );
}
