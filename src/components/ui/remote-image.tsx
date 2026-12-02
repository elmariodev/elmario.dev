import type { ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Resized copies of one remote image, made at build time by getImage(). */
export type ImageSet = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
};

/** Keyed by the original assets.elmario.dev URL. */
export type ImageSets = Record<string, ImageSet>;

type RemoteImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "width" | "height"
> & {
  images: ImageSets;
  src: string;
  alt: string;
  sizes: string;
};

/**
 * Fills its positioned parent, like next/image "fill". Falls back to the
 * original URL when the build did not prepare a set for it.
 */
export function RemoteImage({
  images,
  src,
  className,
  loading = "lazy",
  ...props
}: RemoteImageProps) {
  const set = images[src];

  return (
    <img
      src={set?.src ?? src}
      srcSet={set?.srcSet}
      width={set?.width}
      height={set?.height}
      loading={loading}
      decoding="async"
      className={cn("absolute inset-0 size-full", className)}
      {...props}
    />
  );
}
