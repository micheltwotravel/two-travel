import type { MetadataRoute } from "next";
import { siteUrl } from "@/payload/preview";

/** /robots.txt: the whole site is crawlable except the CMS, its API and the draft previews. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: ["/admin", "/api", "/preview"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
