import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import MainLayout from "@/components/molecules/MainLayout";
import RecipeListContainer from "@/components/molecules/RecipeListContainer";
import { everyLocale, pageMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Recipes");
  return pageMetadata({ title: t("metaTitle"), description: t("metaDescription"), href: "/recetas" });
}

export default function Recipes() {
  return (
    <MainLayout alternates={everyLocale("/recetas")}>
      <RecipeListContainer />
    </MainLayout>
  );
}
