import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Wave from "./Wave";
import type { ProductTestimonial } from "./types";

const tilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

// Placeholder avatars for people without a profile photo
const avatarGradients = [
  "from-b-pink to-b-yellow-light",
  "from-b-teal to-b-purple-light",
  "from-b-purple to-b-pink-light",
  "from-b-yellow to-b-green-light",
  "from-b-blue to-b-pink-light",
  "from-b-green to-b-teal-light",
];

// Expects --tint to be set by an ancestor (see themeStyle).
// joinsBandAbove: the section above is a colored band whose bottom wave already
// flows into --tint, so this section must not draw its own top wave.
export default function TestimonialsSection({
  testimonials,
  joinsBandAbove = false,
}: {
  testimonials: ProductTestimonial[];
  joinsBandAbove?: boolean;
}) {
  const t = useTranslations("Testimonials");
  if (testimonials.length === 0) return null;
  return (
    <section aria-labelledby="testimonios" className="text-(--tint)">
      {!joinsBandAbove && <Wave />}
      <div className="bg-(--tint) py-16 text-b-red-dark md:py-24">
        <div className="container max-w-6xl px-5">
          <h2 id="testimonios" className="font-display text-4xl md:text-5xl">
            {t("title")}
          </h2>
          {t("note") && <p className="mt-2 text-sm text-b-red-dark/70">{t("note")}</p>}
        </div>
        <ul className="mx-auto mt-12 flex max-w-6xl snap-x gap-6 overflow-x-auto px-5 pb-6 pt-2 [scrollbar-width:none] md:flex-wrap md:justify-center md:overflow-visible">
          {testimonials.map((t, i) => (
            <li
              key={t.name}
              className={cn("w-64 shrink-0 snap-center self-start rounded-2xl bg-white p-5 shadow-lg", tilts[i % tilts.length])}
            >
              <figure>
                <figcaption className="flex items-center gap-3">
                  {t.img ? (
                    <Image src={t.img} alt="" width={40} height={40} className="size-10 shrink-0 rounded-full object-cover" />
                  ) : (
                    <span
                      aria-hidden
                      className={cn("size-10 shrink-0 rounded-full bg-linear-to-br", avatarGradients[i % avatarGradients.length])}
                    />
                  )}
                  <span className="text-sm font-bold">@{t.name}</span>
                </figcaption>
                <blockquote className="mt-3 text-lg font-semibold leading-snug">“{t.text}”</blockquote>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <Wave flip />
    </section>
  );
}
