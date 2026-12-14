import type { Block } from "payload";
import { link } from "@/payload/fields/link";

/** Centered call to action over a darkened photo, with the brand logo. */
export const CtaBannerConfig: Block = {
  slug: "cta-banner",
  interfaceName: "CtaBannerModule",
  labels: { singular: "CTA banner", plural: "CTA banners" },
  fields: [
    { name: "title", type: "text", required: true, admin: { description: "Up to 60 characters." } },
    { name: "text", type: "textarea", admin: { description: "Up to 160 characters." } },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      admin: { description: "Landscape, at least 2400px wide. Empty = plain night background." },
    },
    {
      name: "showLogo",
      type: "checkbox",
      defaultValue: true,
      admin: { description: "Shows the logo of the Header global." },
    },
    {
      name: "ctas",
      type: "array",
      maxRows: 2,
      fields: [link({ required: true })],
    },
  ],
};
