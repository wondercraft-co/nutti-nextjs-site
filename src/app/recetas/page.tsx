import type { Metadata } from "next";
import MainLayout from "@/components/molecules/MainLayout";
import RecipeListContainer from "@/components/molecules/RecipeListContainer";
import { pageMetadata } from "@/utils/seo";

export const metadata: Metadata = pageMetadata({
  title: "Recetas saludables con cremas de nueces | Nutti",
  description:
    "Recetas fáciles y saludables con cremas de almendra, maní, marañón, macadamia y pistacho Nutti: desayunos, snacks, postres y bebidas.",
  path: "/recetas",
});

export default function Recipes() {
  return (
    <MainLayout>
      <RecipeListContainer />
    </MainLayout>
  );
}
