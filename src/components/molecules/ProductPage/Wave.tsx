import { cn } from "@/utils";

// Wavy edge between full-bleed color bands; fill follows the current text color
export default function Wave({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={cn("block h-8 w-full md:h-14", flip && "rotate-180", className)}
    >
      <path
        fill="currentColor"
        d="M0 60V30c120-20 240-30 360-20s240 40 360 40 240-30 360-40 240 0 360 20v30H0Z"
      />
    </svg>
  );
}
