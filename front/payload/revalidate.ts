import { revalidateTag } from "next/cache";
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionBeforeChangeHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from "payload";
import type { Page } from "@/payload-types";

/** Cache tags shared by `lib/payload.ts` (cacheTag) and the hooks below (revalidateTag). */
export const cacheTags = {
  page: (slug: string) => `page:${slug}`,
  global: (slug: string) => `global:${slug}`,
};

// Scripts that write through the Local API outside Next (seeds, migrations) pass `context.disableRevalidate`.

/*
 * What visitors see is the main `pages` row. Saving a draft (or an autosave) only writes a version and leaves
 * that row untouched; publishing and unpublishing update it, including its `updatedAt`. The hooks can't tell
 * these apart from `doc`/`previousDoc` (previousDoc is the latest version, often a draft), so they compare
 * the main row before and after the change.
 */
type PublishedRow = Pick<Page, "slug" | "_status" | "updatedAt">;

const readPublishedRow = (req: PayloadRequest, id: number) =>
  req.payload.db.findOne<Page>({
    collection: "pages",
    where: { id: { equals: id } },
    select: { slug: true, _status: true, updatedAt: true },
    req,
  });

export const rememberPublishedPage: CollectionBeforeChangeHook<Page> = async ({ data, operation, originalDoc, req }) => {
  if (operation === "update" && originalDoc?.id && !req.context.disableRevalidate) {
    req.context.publishedBefore = await readPublishedRow(req, originalDoc.id);
  }
  return data;
};

/** Revalidates on publish, unpublish and slug changes of a published page (old and new slug); never on drafts. */
export const revalidatePage: CollectionAfterChangeHook<Page> = async ({ doc, operation, req }) => {
  if (req.context.disableRevalidate) return doc;

  const before = operation === "update" ? (req.context.publishedBefore as PublishedRow | null | undefined) : null;
  const after = await readPublishedRow(req, doc.id);
  if (before && after && before.updatedAt === after.updatedAt) return doc;

  const slugs = new Set<string>();
  for (const row of [before, after]) if (row?._status === "published" && row.slug) slugs.add(row.slug);
  for (const slug of slugs) revalidateTag(cacheTags.page(slug), "max");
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
