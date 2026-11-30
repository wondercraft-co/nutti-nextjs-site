"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/utils";

interface CarouselProps {
  title: React.ReactNode;
  titleId: string;
  children: React.ReactNode;
}

export default function Carousel({ title, titleId, children }: CarouselProps) {
  const t = useTranslations("Carousel");
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdges({
        start: el.scrollLeft <= 4,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  const button =
    "flex size-12 items-center justify-center rounded-full border-2 border-b-red-dark text-b-red-dark transition-colors hover:bg-b-red-dark hover:text-white disabled:pointer-events-none disabled:opacity-25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark";

  return (
    <section aria-labelledby={titleId}>
      <div className="container flex max-w-6xl items-end justify-between gap-6 px-5 text-b-red-dark">
        <h2 id={titleId} className="font-display text-4xl md:text-5xl">
          {title}
        </h2>
        <div className="flex gap-2">
          <button type="button" className={button} onClick={() => scroll(-1)} disabled={edges.start} aria-label={t("previous")}>
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          <button type="button" className={button} onClick={() => scroll(1)} disabled={edges.end} aria-label={t("next")}>
            <ChevronRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
      <ul
        ref={track}
        className={cn(
          "mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        )}
      >
        {children}
      </ul>
    </section>
  );
}
