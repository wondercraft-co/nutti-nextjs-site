import type { Metadata } from "next";
import MainLayout from "@/components/molecules/MainLayout";
import RecipeListContainer from "@/components/molecules/RecipeListContainer";
import { SITE_URL } from "@/utils/recipes";

export const revalidate = 3600;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Recetas saludables con cremas de nueces | Nutti",
  description:
    "Recetas fáciles y saludables con cremas de almendra, maní, marañón, macadamia y pistacho Nutti: desayunos, snacks, postres y bebidas.",
  alternates: { canonical: `${SITE_URL}/recetas` },
  openGraph: {
    url: `${SITE_URL}/recetas`,
    images: `${SITE_URL}/api/og?title=Recetas%20Saludables`,
  },
};

export default function Recipes() {
  return (
    <MainLayout>
      <RecipeListContainer />
    </MainLayout>
  );
}
