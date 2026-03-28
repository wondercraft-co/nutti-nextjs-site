"use client";
import { Recipe, sanityClient } from "@/utils/sanity";
import { useNextSanityImage } from "next-sanity-image";

import Image from "next/image";
import Link from "next/link";

interface IRecipeCardProps {
  recipe: Recipe;
  index?: number;
}

const RecipeCard = ({ recipe, index = 0 }: IRecipeCardProps) => {
  const imageProps = useNextSanityImage(sanityClient, recipe.image) as any;

  const nuttiIngredients = recipe.ingredients
    ?.filter((i) => i.name)
    ?.filter((i) => i.name.toLowerCase().includes("nutti"));

  return (
    <article
      className="recipe-card group relative flex flex-col"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <Link
        href={`/recetas/detalle/${recipe.slug.current}`}
        className="relative block overflow-hidden rounded-2xl"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={imageProps.src}
            loader={imageProps.loader}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            placeholder="blur"
            blurDataURL={recipe.image.asset.metadata.lqip}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            alt={recipe.title}
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

          {/* Title overlay on image */}
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h3 className="text-xl font-bold leading-tight text-white drop-shadow-lg md:text-2xl">
              {recipe.title}
            </h3>
          </div>
        </div>
      </Link>

      {/* Ingredient badges below image */}
      {nuttiIngredients && nuttiIngredients.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {nuttiIngredients.map((ingredient) => (
            <span
              key={ingredient.name}
              className="inline-block rounded-full bg-b-teal-light/70 px-3 py-1 text-xs font-semibold text-b-red-dark"
            >
              {ingredient.name
                .replace("Crema de ", "")
                .replace(/Nutti$/, "")
                .trim()}
            </span>
          ))}
        </div>
      )}
    </article>
  );
};
export default RecipeCard;
