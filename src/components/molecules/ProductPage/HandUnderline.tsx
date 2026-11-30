import { cn } from "@/utils";

// Two loose marker strokes under the text; draws itself in as it scrolls into view
export default function HandUnderline({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const stroke =
    "[stroke-dasharray:1] [stroke-dashoffset:1] animate-[draw_700ms_ease-out_forwards] supports-[animation-timeline:view()]:[animation-timeline:view()] supports-[animation-timeline:view()]:[animation-range:entry_60%_cover_45%] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]";
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden
        viewBox="0 0 300 34"
        preserveAspectRatio="none"
        fill="none"
        strokeLinecap="round"
        className={cn("pointer-events-none absolute -bottom-[0.28em] left-[-2%] h-[0.38em] w-[104%] overflow-visible", className)}
      >
        <path
          pathLength={1}
          d="M5 20C48 12 104 8 160 9.5c48 1.3 92 4.6 134 9.5"
          stroke="currentColor"
          strokeWidth={10}
          className={stroke}
        />
        <path
          pathLength={1}
          d="M38 28c52-6.5 118-8.5 176-6 24 1 46 2.6 66 4.6"
          stroke="currentColor"
          strokeWidth={7}
          className={cn(stroke, "[animation-delay:250ms]")}
        />
      </svg>
    </span>
  );
}
