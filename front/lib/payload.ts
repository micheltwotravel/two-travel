import config from "@payload-config";
import { cacheTag } from "next/cache";
import { headers } from "next/headers";
import { getPayload, type GlobalSlug } from "payload";
import { cache } from "react";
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

/**
 * Latest draft of a page for the preview URLs, never cached. `user` is null without a Payload session
 * (then there is no page either). Wrapped in React `cache` so metadata and page share one lookup per request.
 */
export const getDraftPage = cache(async (slug: string) => {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) return { user: null, page: null };

  const { docs } = await payload.find({
    collection: "pages",
    where: { slug: { equals: slug } },
    draft: true,
    overrideAccess: false,
    user,
    limit: 1,
    pagination: false,
  });
  return { user, page: docs[0] ?? null };
});

export async function getGlobal<T extends GlobalSlug>(slug: T) {
  "use cache";
  cacheTag(cacheTags.global(slug));

  const payload = await getPayload({ config });
  return payload.findGlobal({ slug });
}
