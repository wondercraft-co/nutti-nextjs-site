import { Play } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { catalogFor, themeStyle } from "@/components/molecules/ProductPage/catalog";
import { Link } from "@/i18n/navigation";
import SanityImage from "@/components/atoms/SanityImage";
import type { RecipeCard as RecipeCardData } from "@/sanity/types";
import { nuttiProducts } from "@/utils/recipes";

interface IRecipeCardProps {
  recipe: RecipeCardData;
  index?: number;
}

const MAX_CHIPS = 2;
// Sanity ingredient used when a recipe works with any of the creams
const ANY_CREAM_SLUG = "crema-nutti-tu-favorita";

const RecipeCard = ({ recipe, index = 0 }: IRecipeCardProps) => {
  const t = useTranslations("RecipeCard");
  const locale = useLocale();
  const catalog = catalogFor(locale);
  const image = recipe.image?.asset.url;
  const lqip = recipe.image?.asset.metadata?.lqip;
  const products = nuttiProducts(recipe, locale);
  const anyCream = recipe.ingredients?.some((i) => i.ingredient?.slug?.current === ANY_CREAM_SLUG);
  const chips = products.slice(0, MAX_CHIPS);
  const hidden = products.length - chips.length;

  return (
    <article className="group">
      <Link
        href={{ pathname: "/recetas/detalle/[slug]", params: { slug: recipe.slug.current } }}
        className="block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-b-red-dark"
      >
        <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-b-orange">
          {image && (
            <SanityImage
              src={image}
              alt=""
              fill
              priority={index < 4}
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              placeholder={lqip ? "blur" : "empty"}
              blurDataURL={lqip}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
            />
          )}
          {recipe.videoUrl && (
            <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-b-red-dark backdrop-blur-sm">
              <Play aria-hidden className="size-3 fill-current" />
              {t("video")}
            </span>
          )}
        </div>
        <h3 className="mt-3 line-clamp-2 text-lg font-bold leading-tight text-b-red-dark decoration-2 underline-offset-4 group-hover:underline md:text-xl">
          {recipe.title}
        </h3>
      </Link>

      <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={t("creamsLabel")}>
        {chips.map((p) => {
          const product = catalog.find((c) => c.slug === p.productSlug);
          return (
            <li
              key={p.slug}
              style={product ? themeStyle(product.accent, product.tint) : undefined}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-b-red-dark"
            >
              <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-linear-to-br from-(--accent) to-(--tint)" />
              {product?.name ?? p.name}
            </li>
          );
        })}
        {hidden > 0 && (
          <li className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-b-red-dark/70">+{hidden}</li>
        )}
        {products.length === 0 && anyCream && (
          <li className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-b-red-dark">
            {/* Every flavor's color in one dot: works with any cream */}
            <span
              aria-hidden
              className="size-2.5 shrink-0 rounded-full bg-[conic-gradient(var(--color-b-pink),var(--color-b-yellow),var(--color-b-green-light),var(--color-b-teal),var(--color-b-blue),var(--color-b-purple),var(--color-b-pink))]"
            />
            {t("anyCream")}
          </li>
        )}
      </ul>
    </article>
  );
};
export default RecipeCard;
