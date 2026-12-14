import type { CollectionConfig } from "payload";
import { moduleConfigs } from "@/modules/configs";
import { revalidatePage, revalidatePageDelete } from "@/payload/revalidate";

const slugPattern = /^[a-z0-9-]+(\/[a-z0-9-]+)*$/;

/** Every page of the site: editors stack modules; `[[...slug]]` renders them. */
export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "updatedAt"],
  },
  access: {
    // Visitors only see published pages; logged-in editors see drafts too.
    read: ({ req: { user } }) => (user ? true : { _status: { equals: "published" } }),
  },
  versions: {
    drafts: true,
  },
  hooks: {
    afterChange: [revalidatePage],
    afterDelete: [revalidatePageDelete],
  },
  fields: [
    // First field is `tabs` so the SEO plugin adds its tab next to Content.
    {
      type: "tabs",
      tabs: [
        {
          label: "Content",
          fields: [
            { name: "title", type: "text", required: true },
            // Payload's admin crashes on a blocks field with no blocks, so the field appears with the first module.
            ...(moduleConfigs.length ? [{ name: "modules", type: "blocks" as const, blocks: moduleConfigs }] : []),
          ],
        },
      ],
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      validate: (value: string | null | undefined) =>
        (value && slugPattern.test(value)) || "Lowercase letters, numbers and dashes, sections separated by /.",
      admin: {
        position: "sidebar",
        description: "URL path without the leading slash: home (= /), cartagena, cartagena/villas.",
      },
    },
  ],
};
