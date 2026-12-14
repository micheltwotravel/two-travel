import type { CollectionConfig } from "payload";
import { moduleConfigs } from "@/modules/configs";
import { previewUrl, reservedSlugs, slugPattern } from "@/payload/preview";
import { rememberPublishedPage, revalidatePage, revalidatePageDelete } from "@/payload/revalidate";

/** Every page of the site: editors stack modules; `[[...slug]]` renders them. */
export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "updatedAt"],
    // Both open the preview URL of the page (/preview/<slug>, drafts, editors only); the button opens it in a new tab.
    livePreview: {
      url: ({ data }) => previewUrl(data.slug),
      breakpoints: [
        { label: "Mobile", name: "mobile", width: 390, height: 844 },
        { label: "Tablet", name: "tablet", width: 768, height: 1024 },
        { label: "Desktop", name: "desktop", width: 1440, height: 900 },
      ],
    },
    preview: (doc) => previewUrl(doc.slug),
  },
  access: {
    // Visitors only see published pages; logged-in editors see drafts too.
    read: ({ req: { user } }) => (user ? true : { _status: { equals: "published" } }),
  },
  versions: {
    // Short interval so the Live Preview iframe follows the editor almost as they type.
    drafts: { autosave: { interval: 375 } },
  },
  hooks: {
    beforeChange: [rememberPublishedPage],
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
      validate: (value: string | null | undefined) => {
        if (!value || !slugPattern.test(value)) return "Lowercase letters, numbers and dashes, sections separated by /.";
        if (reservedSlugs.includes(value)) return `“${value}” is used by the site itself; choose another slug.`;
        return true;
      },
      admin: {
        position: "sidebar",
        description: "URL path without the leading slash: home (= /), cartagena, cartagena/villas.",
      },
    },
  ],
};
