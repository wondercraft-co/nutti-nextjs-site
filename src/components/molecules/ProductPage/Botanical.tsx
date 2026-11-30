/* eslint-disable @next/next/no-img-element -- decorative SVGs, nothing for next/image to optimize */
import { cn } from "@/utils";

// Leaves: public domain (CC0) silhouettes from freesvg.org, recolored white.
// dots.svg: the hand-drawn dot cluster from the home page product tiles.
const leaves = [
  { src: "/botanicals/monstera-1.svg", scale: [45, 60] },
  { src: "/botanicals/monstera-2.svg", scale: [45, 60] },
  { src: "/botanicals/monstera-3.svg", scale: [45, 60] },
  { src: "/botanicals/fern-1.svg", scale: [70, 90] },
  { src: "/botanicals/fern-2.svg", scale: [75, 95] },
  { src: "/botanicals/fern-3.svg", scale: [55, 70] },
  { src: "/botanicals/eucalyptus.svg", scale: [40, 55] },
];

// Seeded so server and client render the same arrangement for a given seed
function rng(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Corners keep the product in the middle readable; values are % of the tile
const corners = [
  { x: -18, y: -14 },
  { x: 62, y: -18 },
  { x: -20, y: 58 },
  { x: 60, y: 60 },
];

export default function Botanical({ seed, className }: { seed: string; className?: string }) {
  const r = rng(seed);
  const between = (min: number, max: number) => min + r() * (max - min);

  const pool = [...leaves];
  const spots = [...corners];
  const placed = Array.from({ length: 2 + Math.round(r()) }, () => {
    const leaf = pool.splice(Math.floor(r() * pool.length), 1)[0];
    const spot = spots.splice(Math.floor(r() * spots.length), 1)[0];
    return {
      src: leaf.src,
      left: spot.x + between(-6, 6),
      top: spot.y + between(-6, 6),
      width: between(leaf.scale[0], leaf.scale[1]),
      rotate: between(0, 360),
      opacity: 0.3,
    };
  });

  const dotSpot = spots[0] ?? { x: 62, y: -18 };
  const dots = {
    left: Math.min(70, Math.max(5, dotSpot.x + 18 + between(-5, 5))),
    top: Math.min(70, Math.max(5, dotSpot.y + 22 + between(-5, 5))),
    width: between(22, 30),
    rotate: between(0, 360),
  };

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {placed.map((p) => (
        <img
          key={p.src}
          src={p.src}
          alt=""
          className="absolute max-w-none"
          style={{
            left: `${p.left.toFixed(1)}%`,
            top: `${p.top.toFixed(1)}%`,
            width: `${p.width.toFixed(1)}%`,
            opacity: p.opacity,
            transform: `rotate(${p.rotate.toFixed(1)}deg)`,
          }}
        />
      ))}
      <img
        src="/botanicals/dots.svg"
        alt=""
        className="absolute max-w-none"
        style={{
          left: `${dots.left.toFixed(1)}%`,
          top: `${dots.top.toFixed(1)}%`,
          width: `${dots.width.toFixed(1)}%`,
          opacity: 0.3,
          transform: `rotate(${dots.rotate.toFixed(1)}deg)`,
        }}
      />
    </div>
  );
}
