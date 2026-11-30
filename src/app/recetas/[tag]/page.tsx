import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MainLayout from "@/components/molecules/MainLayout";
import RecipeListContainer from "@/components/molecules/RecipeListContainer";
import { recipesIngredients } from "@/utils/constants";
import { pageMetadata } from "@/utils/seo";

interface PageProps {
  params: Promise<{ tag: string }>;
}

export function generateStaticParams() {
  return recipesIngredients.map(({ slug }) => ({ tag: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  const product = recipesIngredients.find((p) => p.slug === tag);
  if (!product) return {};
  return pageMetadata({
    title: `Recetas con ${product.label} | Nutti`,
    description: `Recetas saludables y fáciles con ${product.label} Nutti: desayunos, snacks y postres sin azúcar añadida.`,
    path: `/recetas/${tag}`,
  });
}

export default async function RecipesByProduct({ params }: PageProps) {
  const { tag } = await params;
  if (!recipesIngredients.some((p) => p.slug === tag)) notFound();
  return (
    <MainLayout>
      <RecipeListContainer tag={tag} />
    </MainLayout>
  );
}
