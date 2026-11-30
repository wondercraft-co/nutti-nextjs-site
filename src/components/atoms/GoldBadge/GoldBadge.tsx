"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/utils";

interface GoldBadgeProps {
  children: React.ReactNode;
  className?: string;
}

type Sparkle = { x: number; y: number; r: number; phase: number; speed: number };

/**
 * Glitter layer for an existing surface (pass its background via className).
 * Sparkles are drawn on a canvas blended with color-dodge so they brighten whatever is
 * underneath, plus a faint soft-light sheen. Animation stops off-screen and under
 * prefers-reduced-motion.
 */
export default function GoldBadge({ children, className }: GoldBadgeProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let sparkles: Sparkle[] = [];
    const resize = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sparkles = Array.from({ length: Math.round((w * h) / 380) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 2.2,
      }));
    };
    resize();

    let raf = 0;
    let visible = true;
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of sparkles) {
        const a = Math.max(0, Math.sin(s.phase + (t / 1000) * s.speed)) ** 6;
        if (a < 0.02) continue;
        const r = s.r * (0.6 + a);
        ctx.globalAlpha = a;
        // Four-point star: a soft core plus a thin cross
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 2.5);
        g.addColorStop(0, "rgba(255,255,240,1)");
        g.addColorStop(1, "rgba(255,240,180,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, r * 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,245,0.9)";
        ctx.fillRect(s.x - r * 3, s.y - 0.4, r * 6, 0.8);
        ctx.fillRect(s.x - 0.4, s.y - r * 3, 0.8, r * 6);
      }
      ctx.globalAlpha = 1;
      if (visible) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(el);

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div ref={root} className={cn("relative isolate overflow-hidden", className)}>
      {/* Faint metallic warmth over the brand gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,236,170,0.9)_0%,rgba(200,140,40,0.5)_45%,rgba(255,244,200,0.9)_70%,rgba(190,130,30,0.5)_100%)] mix-blend-soft-light"
      />
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full mix-blend-color-dodge" />
      <div className="relative">{children}</div>
    </div>
  );
}
