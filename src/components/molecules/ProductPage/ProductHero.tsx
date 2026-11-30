"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/utils";
import Botanical from "./Botanical";
import type { ProductPresentation } from "./types";

type GalleryItem =
  | { kind: "image"; src: string; alt: string; fit: "contain" | "cover"; sachet?: boolean }
  | { kind: "ingredients"; ingredients: string[]; claims: string[] }
  | { kind: "stat"; value: string; label: string };

interface ProductHeroProps {
  seed: string;
  presentations: ProductPresentation[];
  ingredients: string[];
  claims: string[];
  stats: { value: string; label: string }[];
  labelImage?: string;
  labelAlt: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}

export default function ProductHero({
  seed,
  presentations: unorderedPresentations,
  ingredients,
  claims,
  stats,
  labelImage,
  labelAlt,
  intro,
  children,
}: ProductHeroProps) {
  // Gallery and "Presentaciones" share an index; sachet leads both
  const presentations = [...unorderedPresentations].sort(
    (x, y) => Number(y.type === "sachet") - Number(x.type === "sachet")
  );
  const items: GalleryItem[] = [
    ...presentations.map((p): GalleryItem => ({ kind: "image", src: p.image, alt: p.alt, fit: "contain", sachet: p.type === "sachet" })),
    { kind: "ingredients", ingredients, claims },
    ...stats.map((s): GalleryItem => ({ kind: "stat", ...s })),
    ...(labelImage ? [{ kind: "image", src: labelImage, alt: labelAlt, fit: "contain" } satisfies GalleryItem] : []),
  ];
  const [active, setActive] = useState(0);
  const current = items[active];
  const t = useTranslations("Gallery");

  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-14 lg:gap-20">
      {/* Gallery */}
      <div className="md:sticky md:top-28 md:self-start">
        <div className="relative aspect-square overflow-hidden rounded-[2rem]">
          <span aria-hidden className="absolute inset-0 bg-linear-to-t from-(--accent) to-(--tint) opacity-60" />
          <Botanical seed={seed} />
          <GallerySlide item={current} priority={active === 0} t={t} />
        </div>
        <div
          className="mt-3 -mx-1 flex gap-3 overflow-x-auto p-1 pb-2 [scrollbar-width:none]"
          role="tablist"
          aria-label={t("imagesLabel")}
        >
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={thumbLabel(item, t)}
              onClick={() => setActive(i)}
              className={cn(
                "relative size-18 shrink-0 overflow-hidden rounded-2xl bg-linear-to-t from-(--accent)/60 to-(--tint)/60 outline-offset-2 transition-shadow focus-visible:outline-2 focus-visible:outline-b-red-dark",
                active === i ? "ring-2 ring-b-red-dark" : "opacity-70 hover:opacity-100"
              )}
            >
              <GalleryThumb item={item} t={t} />
            </button>
          ))}
        </div>
      </div>

      {/* Info column */}
      <div className="text-b-red-dark">
        {intro}

        {presentations.length > 0 && (
          <fieldset className="mt-8">
            <legend className="mb-3 font-semibold">{t("presentations")}</legend>
            <div className="grid grid-cols-2 gap-3">
              {presentations.map((p, i) => (
                <button
                  key={p.type}
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border-2 bg-white/70 p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark",
                    active === i ? "border-b-red-dark" : "border-transparent hover:border-b-red-dark/20"
                  )}
                >
                  <Image src={p.image} alt="" width={56} height={56} className="size-14 shrink-0" />
                  <span>
                    <span className="block font-semibold">
                      {p.type === "vidrio" ? t("jar") : t("sachet")} {p.weight}
                    </span>
                    <span className="block text-sm text-b-red-dark/70">{t("servings", { count: p.servings })}</span>
                  </span>
                </button>
              ))}
            </div>
            {presentations[active] && (
              <p className="mt-3 text-sm text-b-red-dark/70">{presentations[active].description}</p>
            )}
          </fieldset>
        )}

        {children}
      </div>
    </div>
  );
}

type Translate = ReturnType<typeof useTranslations<"Gallery">>;

function thumbLabel(item: GalleryItem, t: Translate) {
  if (item.kind === "image") return item.alt;
  if (item.kind === "ingredients") return t("ingredients");
  return `${item.value} ${item.label}`;
}

function GallerySlide({ item, priority, t }: { item: GalleryItem; priority: boolean; t: Translate }) {
  if (item.kind === "image") {
    return (
      <Image
        key={item.src}
        src={item.src}
        alt={item.alt}
        fill
        priority={priority}
        sizes="(min-width: 768px) 55vw, 100vw"
        className={cn(
          "animate-[fade_300ms_ease-out] motion-reduce:animate-none",
          item.fit === "contain" ? "object-contain p-6 drop-shadow-2xl" : "object-cover",
          // sachet PNGs carry more transparent padding than jars
          item.sachet && "scale-130"
        )}
      />
    );
  }
  if (item.kind === "ingredients") {
    return (
      <div className="relative flex h-full flex-col justify-center bg-[color-mix(in_oklab,var(--accent)_60%,var(--color-b-back))] p-8 text-b-red-dark md:p-12">
        <p className="text-lg font-semibold">
          {item.ingredients.length === 1 ? t("singleIngredient") : t("ingredientCount", { count: item.ingredients.length })}
        </p>
        <p className="mt-2 font-display text-5xl leading-[1.05] md:text-6xl">
          {item.ingredients.join(", ")}.
        </p>
        <p className="mt-6 text-lg">{item.claims.join(", ")}.</p>
      </div>
    );
  }
  return (
    <div className="relative flex h-full flex-col items-center justify-center bg-[color-mix(in_oklab,var(--accent)_60%,var(--color-b-back))] p-8 text-center text-b-red-dark">
      <p className="font-display text-8xl md:text-9xl">{item.value}</p>
      <p className="mt-2 max-w-60 text-xl">{item.label}</p>
    </div>
  );
}

function GalleryThumb({ item, t }: { item: GalleryItem; t: Translate }) {
  if (item.kind === "image") {
    return (
      <Image
        src={item.src}
        alt=""
        fill
        sizes="72px"
        className={cn(item.fit === "contain" ? "object-contain p-1" : "object-cover", item.sachet && "scale-130")}
      />
    );
  }
  return (
    <span className="flex h-full items-center justify-center bg-[color-mix(in_oklab,var(--accent)_60%,var(--color-b-back))] p-1 text-center font-display text-sm leading-none text-b-red-dark">
      {item.kind === "stat" ? item.value : t("ingredientsThumb")}
    </span>
  );
}
