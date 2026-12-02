import { getImage } from "astro:assets";
import type { ImageSets } from "@/components/ui/remote-image";

// Screenshots are 1760px wide; the Pulse image is a 2560px square shown at
// most 12rem wide on desktop and full width on phones.
const widths = [320, 640, 960, 1280, 1760];

/**
 * Downloads each remote image once during the build and writes resized WebP
 * copies into dist/_astro, so the page no longer needs an image service.
 */
export async function buildImageSets(urls: string[]): Promise<ImageSets> {
  const entries = await Promise.all(
    [...new Set(urls)].map(async (url) => {
      const image = await getImage({
        src: url,
        inferSize: true,
        widths,
        format: "webp",
      });

      return [
        url,
        {
          src: image.src,
          srcSet: image.srcSet.attribute,
          width: Number(image.attributes.width),
          height: Number(image.attributes.height),
        },
      ] as const;
    }),
  );

  return Object.fromEntries(entries);
}
