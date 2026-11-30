import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MainLayout from "@/components/molecules/MainLayout";
import RecipeListContainer from "@/components/molecules/RecipeListContainer";
import { recipesIngredients } from "@/utils/constants";
import { SITE_URL } from "@/utils/recipes";

interface PageProps {
  params: Promise<{ tag: string }>;
}

export const revalidate = 3600;

export function generateStaticParams() {
  return recipesIngredients.map(({ slug }) => ({ tag: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  const product = recipesIngredients.find((p) => p.slug === tag);
  if (!product) return {};
  const title = `Recetas con ${product.label} | Nutti`;
  const description = `Recetas saludables y fáciles con ${product.label} Nutti: desayunos, snacks y postres sin azúcar añadida.`;
  const url = `${SITE_URL}/recetas/${tag}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title,
      description,
      images: `${SITE_URL}/api/og?title=${encodeURIComponent(`Recetas con ${product.label}`)}`,
    },
  };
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
