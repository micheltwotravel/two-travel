import { revalidateTag } from "next/cache";
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";
import type { Page } from "@/payload-types";

/** Cache tags shared by `lib/payload.ts` (cacheTag) and the hooks below (revalidateTag). */
export const cacheTags = {
  page: (slug: string) => `page:${slug}`,
  global: (slug: string) => `global:${slug}`,
};

// Scripts that write through the Local API outside Next (seeds, migrations) pass `context.disableRevalidate`.

/** Revalidates the published page, and its old slug when the slug changed or the page was unpublished. */
export const revalidatePage: CollectionAfterChangeHook<Page> = ({ doc, previousDoc, req }) => {
  if (req.context.disableRevalidate) return doc;

  if (doc._status === "published" && doc.slug) revalidateTag(cacheTags.page(doc.slug), "max");
  if (previousDoc?._status === "published" && previousDoc.slug && previousDoc.slug !== doc.slug) {
    revalidateTag(cacheTags.page(previousDoc.slug), "max");
  }
  if (previousDoc?._status === "published" && doc._status !== "published" && doc.slug) {
    revalidateTag(cacheTags.page(doc.slug), "max");
  }
  return doc;
};

export const revalidatePageDelete: CollectionAfterDeleteHook<Page> = ({ doc, req }) => {
  if (!req.context.disableRevalidate && doc?.slug) revalidateTag(cacheTags.page(doc.slug), "max");
  return doc;
};

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc, global, req }) => {
  if (!req.context.disableRevalidate) revalidateTag(cacheTags.global(global.slug), "max");
  return doc;
};
