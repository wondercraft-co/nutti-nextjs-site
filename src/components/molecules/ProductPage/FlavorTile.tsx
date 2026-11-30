import Image from "next/image";
import Link from "next/link";
import { cn } from "@/utils";
import Botanical from "./Botanical";
import { themeStyle, type CatalogEntry } from "./catalog";

interface FlavorTileProps {
  product: CatalogEntry;
  seed: string;
  sizes: string;
  description?: string;
  hideName?: boolean;
  preferSachet?: boolean;
  muted?: boolean;
  current?: boolean;
  compact?: boolean;
}

export default function FlavorTile({
  product,
  seed,
  sizes,
  description,
  hideName = false,
  preferSachet = false,
  muted = false,
  current = false,
  compact = false,
}: FlavorTileProps) {
  const showSachet = preferSachet && product.sachetImage !== undefined;
  const radius = compact ? "rounded-2xl" : "rounded-3xl";
  return (
    <Link
      href={`/productos/${product.slug}`}
      aria-current={current ? "page" : undefined}
      style={themeStyle(product.accent, product.tint)}
      className={cn(
        "group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-b-red-dark",
        radius
      )}
    >
      <span
        className={cn(
          "relative block aspect-square overflow-hidden transition-shadow",
          radius,
          current && "ring-2 ring-b-red-dark ring-offset-2 ring-offset-b-back",
          compact && !current && "group-hover:ring-2 group-hover:ring-b-red-dark/30"
        )}
      >
        <span
          aria-hidden
          className={cn("absolute inset-0 bg-linear-to-t from-(--accent) to-(--tint)", muted && "opacity-60")}
        />
        <Botanical seed={seed} />
        <Image
          src={showSachet && product.sachetImage ? product.sachetImage : product.image}
          alt=""
          fill
          sizes={sizes}
          className={cn(
            "object-contain transition-transform duration-300 motion-reduce:transition-none",
            compact ? "p-1 drop-shadow-md" : "p-3 drop-shadow-lg",
            // product PNGs carry transparent padding; scale up so sachets and fallback jars read at similar size
            showSachet
              ? "scale-140 group-hover:scale-145"
              : preferSachet
                ? "scale-150 group-hover:scale-155"
                : "group-hover:scale-105"
          )}
        />
      </span>
      <span
        className={cn(
          hideName && "sr-only",
          !hideName && compact && "mt-1.5 block text-xs leading-tight text-b-red-dark",
          !hideName && !compact && "mt-3 block font-semibold text-b-red-dark",
          current && "font-semibold"
        )}
      >
        {product.name}
      </span>
      {description && <span className="block text-sm text-b-red-dark/70">{description}</span>}
    </Link>
  );
}
