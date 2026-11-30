import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import { catalogFor, productCatalog, productHref, productSlug } from "@/components/molecules/ProductPage/catalog";
import { getProductContent } from "@/content/products";
import { hasLocale } from "next-intl";
import { publishedLocales, routing } from "@/i18n/routing";
import { pageMetadata, type LocaleHrefs } from "@/utils/seo";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const { locale } = params;
  if (!hasLocale(routing.locales, locale)) return [];
  return catalogFor(locale).flatMap((p) => {
    const slug = productSlug(p, locale);
    return slug && getProductContent(locale, p.slug) ? [{ slug }] : [];
  });
}

async function resolve(params: PageProps<"/[locale]/productos/[slug]">["params"]) {
  const { slug } = await params;
  const locale = await getLocale();
  const entry = productCatalog.find((p) => productSlug(p, locale) === slug);
  const content = entry && getProductContent(locale, entry.slug);
  if (!entry || !content) return undefined;
  const alternates: LocaleHrefs = Object.fromEntries(
    publishedLocales.flatMap((l) =>
      productSlug(entry, l) && getProductContent(l, entry.slug) ? [[l, productHref(entry, l)]] : []
    )
  );
  return { entry, content, locale, alternates };
}

export async function generateMetadata({ params }: PageProps<"/[locale]/productos/[slug]">): Promise<Metadata> {
  const product = await resolve(params);
  if (!product) return {};
  return pageMetadata({
    ...product.content.seo,
    href: productHref(product.entry, product.locale),
    alternates: product.alternates,
  });
}

export default async function ProductPage({ params }: PageProps<"/[locale]/productos/[slug]">) {
  const product = await resolve(params);
  if (!product) notFound();
  return (
    <ProductPageTemplate data={product.content.data} jsonLd={product.content.jsonLd} alternates={product.alternates} />
  );
}
