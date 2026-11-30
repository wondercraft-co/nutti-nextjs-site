"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

interface LiteYouTubeProps {
  id: string;
  title: string;
  poster: string;
}

// Shows the poster until clicked, so YouTube's scripts only load for people who press play
export default function LiteYouTube({ id, title, poster }: LiteYouTubeProps) {
  const t = useTranslations("Video");
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-9/16 w-full overflow-hidden rounded-3xl bg-b-red-dark">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
        >
          <Image src={poster} alt="" fill priority sizes="(min-width: 768px) 24rem, 100vw" className="object-cover opacity-90" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-20 items-center justify-center rounded-full bg-white text-b-red-dark shadow-xl transition-transform group-hover:scale-110 motion-reduce:transition-none">
              <Play aria-hidden className="ml-1 size-8 fill-current" />
            </span>
          </span>
          <span className="sr-only">{t("play", { title })}</span>
        </button>
      )}
    </div>
  );
}
