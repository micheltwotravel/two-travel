import Image, { type ImageProps } from "next/image";
import type { Media as MediaDoc } from "@/payload-types";

type MediaProps = Omit<ImageProps, "src" | "alt" | "width" | "height"> & {
  /** An `upload` field from Payload: the populated document, or just its id when not populated. */
  media?: number | MediaDoc | null;
};

/**
 * `next/image` for a Payload upload: alt text from the media document, its real dimensions
 * (or `fill` + `sizes`), and its focal point as the crop center. Renders nothing when empty.
 */
export function Media({ media, fill, style, ...props }: MediaProps) {
  if (!media || typeof media !== "object" || !media.url) return null;

  const { url, alt, width, height, focalX, focalY } = media;
  const objectPosition = fill && focalX != null && focalY != null ? `${focalX}% ${focalY}%` : undefined;

  return (
    <Image
      src={url}
      alt={alt}
      {...(fill ? { fill } : { width: width ?? undefined, height: height ?? undefined })}
      style={objectPosition ? { objectPosition, ...style } : style}
      {...props}
    />
  );
}
