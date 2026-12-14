import type { Block } from "payload";
import { background } from "@/payload/fields/background";
import { link } from "@/payload/fields/link";

/** Header and a few journal articles: three cards on desktop, a list with thumbnails on mobile. */
export const JournalHighlightsConfig: Block = {
  slug: "journal-highlights",
  interfaceName: "JournalHighlightsModule",
  labels: { singular: "Journal highlights", plural: "Journal highlights" },
  fields: [
    { name: "tagline", type: "text", admin: { description: "Up to 40 characters." } },
    { name: "title", type: "text", required: true, admin: { description: "Up to 80 characters." } },
    background("ivory"),
    link({ name: "cta" }),
    {
      name: "articles",
      type: "array",
      required: true,
      minRows: 1,
      maxRows: 6,
      admin: { description: "3 fill one desktop row." },
      fields: [
        { name: "title", type: "text", required: true, admin: { description: "Up to 80 characters." } },
        { name: "category", type: "text", admin: { description: "Up to 40 characters: “Cartagena · Guide”." } },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: true,
          admin: { description: "Landscape 10:7, at least 900px wide." },
        },
        { name: "url", type: "text", required: true, admin: { description: "Article URL (/journal/…)." } },
      ],
    },
  ],
};
