import config from "@payload-config";
import { cacheTag } from "next/cache";
import { getPayload, type GlobalSlug } from "payload";
import { cacheTags } from "@/payload/revalidate";

/*
 * Payload queries for the site. Each result is cached and tagged; the afterChange hooks
 * in payload/ call revalidateTag with the same tags when editors publish.
 */

/** Published page by slug (`home`, `cartagena/villas`), or null. */
export async function getPage(slug: string) {
  "use cache";
  cacheTag(cacheTags.page(slug));

  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "pages",
    where: { slug: { equals: slug }, _status: { equals: "published" } },
    limit: 1,
    pagination: false,
  });
  return docs[0] ?? null;
}

export async function getGlobal<T extends GlobalSlug>(slug: T) {
  "use cache";
  cacheTag(cacheTags.global(slug));

  const payload = await getPayload({ config });
  return payload.findGlobal({ slug });
}
