"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";

// Sanity's CDN resizes and picks the format, so Next's optimizer is skipped.
const sanityLoader: ImageLoader = ({ src, width, quality }) =>
  `${src}?w=${width}&q=${quality ?? 75}&fit=max&auto=format`;

/** next/image for a Sanity asset URL (`image.asset.url`, without query params) */
export default function SanityImage({ alt, ...props }: ImageProps) {
  return <Image loader={sanityLoader} alt={alt} {...props} />;
}
