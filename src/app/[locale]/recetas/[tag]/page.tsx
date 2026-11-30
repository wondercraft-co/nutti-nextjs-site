import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import MainLayout from "@/components/molecules/MainLayout";
import RecipeListContainer from "@/components/molecules/RecipeListContainer";
import { publishedLocales, routing, type Locale } from "@/i18n/routing";
import { recipeTagSlug, recipeTagsFor, type RecipeTag } from "@/utils/constants";
import { pageMetadata, type LocaleHrefs } from "@/utils/seo";

export function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!hasLocale(routing.locales, params.locale)) return [];
  return recipeTagsFor(params.locale).map(({ slug }) => ({ tag: slug }));
}

async function resolve(params: PageProps<"/[locale]/recetas/[tag]">["params"]) {
  const { tag } = await params;
  const locale = await getLocale();
  const current = recipeTagsFor(locale).find((p) => p.slug === tag);
  return current && { current, alternates: tagAlternates(current) };
}

function tagAlternates(tag: RecipeTag): LocaleHrefs {
  return Object.fromEntries(
    publishedLocales.flatMap((l: Locale) => {
      const slug = recipeTagSlug(tag.ingredient, l);
      return slug ? [[l, { pathname: "/recetas/[tag]", params: { tag: slug } }]] : [];
    })
  );
}

export async function generateMetadata({ params }: PageProps<"/[locale]/recetas/[tag]">): Promise<Metadata> {
  const page = await resolve(params);
  if (!page) return {};
  const t = await getTranslations("Recipes");
  return pageMetadata({
    title: t("tagMetaTitle", { label: page.current.label }),
    description: t("tagMetaDescription", { label: page.current.label }),
    href: { pathname: "/recetas/[tag]", params: { tag: page.current.slug } },
    alternates: page.alternates,
  });
}

export default async function RecipesByProduct({ params }: PageProps<"/[locale]/recetas/[tag]">) {
  const page = await resolve(params);
  if (!page) notFound();
  return (
    <MainLayout alternates={page.alternates}>
      <RecipeListContainer tag={page.current} />
    </MainLayout>
  );
}
