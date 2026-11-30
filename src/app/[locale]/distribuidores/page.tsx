import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import StoreList from "@/components/atoms/StoreList";
import MainLayout from "@/components/molecules/MainLayout";
import { HandUnderline } from "@/components/molecules/ProductPage";
import { groupByCity } from "@/utils/cities";
import { whatsappUrl } from "@/utils/constants";
import { everyLocale, pageMetadata } from "@/utils/seo";
import { getStores } from "@/sanity/stores";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Stockists");
  return pageMetadata({ title: t("metaTitle"), description: t("metaDescription"), href: "/distribuidores" });
}

export default async function Stockists() {
  if ((await getLocale()) !== "es") return <ComingSoon />;
  const t = await getTranslations("Stockists");
  const stores = await getStores();
  const cities = groupByCity(stores);
  const topCities = [...cities].sort((a, b) => b.items.length - a.items.length).slice(0, 6);

  return (
    <MainLayout alternates={everyLocale("/distribuidores")}>
      <div className="bg-b-back text-b-red-dark">
        {/* Hero */}
        <section className="bg-linear-to-b from-b-blue-light/70 to-b-back pb-8 pt-28 md:pb-10 md:pt-36">
          <div className="container max-w-6xl px-5">
            <h1 className="font-display text-5xl leading-[1.02] text-balance md:text-6xl">
              {t("titleStart")} <HandUnderline className="text-b-pink">{t("titleHighlight")}</HandUnderline>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
              {t("body", { stores: stores.length, cities: cities.length })}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={t("topCitiesLabel")}>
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

        <section aria-label={t("byCityLabel")} className="container max-w-6xl px-5 pb-24 pt-4">
          <StoreList stores={stores} />
        </section>

        <section className="container max-w-6xl px-5 pb-24">
          <div className="rounded-3xl bg-white p-8 md:flex md:items-center md:justify-between md:gap-10 md:p-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl">{t("noStoreTitle")}</h2>
              <p className="mt-2 max-w-xl text-lg text-b-red-dark/80">
                {t("noStoreBody")}
              </p>
            </div>
            <a
              href={whatsappUrl(t("noStoreWhatsappText"))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block shrink-0 rounded-full bg-b-red-dark px-7 py-4 font-semibold text-white transition-colors hover:bg-b-pink hover:text-b-red-dark md:mt-0"
            >
              {t("writeWhatsapp")}
            </a>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

/** Where-to-buy page for markets without stores yet */
async function ComingSoon() {
  const t = await getTranslations("ComingSoon");
  return (
    <MainLayout alternates={everyLocale("/distribuidores")}>
      <div className="bg-b-back text-b-red-dark">
        <section className="bg-linear-to-b from-b-blue-light/70 to-b-back pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="container max-w-6xl px-5">
            <p className="text-lg font-semibold">{t("pageEyebrow")}</p>
            <h1 className="mt-3 max-w-3xl font-display text-5xl leading-[1.02] text-balance md:text-6xl">
              {t("pageTitleStart")} <HandUnderline className="text-b-pink">{t("pageTitleHighlight")}</HandUnderline>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">{t("pageBody")}</p>
          </div>
        </section>

        <section className="container max-w-6xl px-5 pb-24">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 md:p-10">
              <h2 className="font-display text-3xl md:text-4xl">{t("shopperTitle")}</h2>
              <p className="mt-2 max-w-xl text-lg text-b-red-dark/80">{t("shopperBody")}</p>
              <a
                href={whatsappUrl(t("whatsappText"))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-b-red-dark px-7 py-4 font-semibold text-white transition-colors hover:bg-b-pink hover:text-b-red-dark"
              >
                <MessageCircle aria-hidden className="size-5" />
                {t("cta")}
              </a>
            </div>
            <div className="rounded-3xl bg-white p-8 md:p-10">
              <h2 className="font-display text-3xl md:text-4xl">{t("retailerTitle")}</h2>
              <p className="mt-2 max-w-xl text-lg text-b-red-dark/80">{t("retailerBody")}</p>
              <a
                href={whatsappUrl(t("retailerWhatsappText"))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-b-red-dark px-7 py-3.5 font-semibold transition-colors hover:bg-b-red-dark hover:text-white"
              >
                <MessageCircle aria-hidden className="size-5" />
                {t("retailerCta")}
              </a>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
