import type { Metadata } from "next";
import type { Seo } from "@/types/cms";

/** Page metadata from its CMS SEO fields. `path` is the canonical path, resolved against `metadataBase`. */
export function buildMetadata(seo: Seo, path: string): Metadata {
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: path },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: path,
      images: seo.image ? [seo.image] : undefined,
    },
    robots: seo.noIndex ? { index: false, follow: false } : undefined,
  };
}
