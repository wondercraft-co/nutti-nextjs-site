import Image from "next/image";
import Link from "next/link";
import Botanical from "./Botanical";
import { themeStyle, type CatalogEntry } from "./catalog";

interface FlavorTileProps {
  product: CatalogEntry;
  seed: string;
  sizes: string;
  description?: string;
  hideName?: boolean;
}

export default function FlavorTile({ product, seed, sizes, description, hideName = false }: FlavorTileProps) {
  return (
    <Link
      href={`/productos/${product.slug}`}
      style={themeStyle(product.accent, product.tint)}
      className="group block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-b-red-dark"
    >
      <span className="relative block aspect-square overflow-hidden rounded-3xl bg-linear-to-t from-(--accent) to-(--tint)">
        <Botanical seed={seed} />
        <Image
          src={product.image}
          alt=""
          fill
          sizes={sizes}
          className="object-contain p-3 drop-shadow-lg transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
        />
      </span>
      <span className={hideName ? "sr-only" : "mt-3 block font-semibold text-b-red-dark"}>{product.name}</span>
      {description && <span className="block text-sm text-b-red-dark/70">{description}</span>}
    </Link>
  );
}
