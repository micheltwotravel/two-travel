import config from "@payload-config";
import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getPayload } from "payload";
import { pagePath, siteUrl } from "@/payload/preview";

/**
 * /sitemap.xml: every published page, except those hidden from search engines or whose canonical
 * points to another URL. Generated on each request (`connection()`), so the build never needs the
 * database and new pages appear as soon as they are published; only crawlers request it.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();

  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "pages",
    where: { _status: { equals: "published" } },
    select: { slug: true, updatedAt: true, meta: true },
    depth: 0,
    pagination: false,
  });

  return docs.flatMap((page) => {
    const url = `${siteUrl}${pagePath(page.slug)}`;
    const canonical = page.meta?.canonical;
    const canonicalElsewhere = canonical && canonical !== url && canonical !== pagePath(page.slug);
    if (page.meta?.noIndex || canonicalElsewhere) return [];
    return [{ url, lastModified: page.updatedAt }];
  });
}
