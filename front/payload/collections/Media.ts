import type { CollectionConfig } from "payload";

/** Images uploaded by editors. Local disk (`media/`) in development; object storage in production. */
export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      admin: { description: "Describes the image for screen readers and SEO." },
    },
  ],
  upload: {
    mimeTypes: ["image/*"],
    focalPoint: true,
    adminThumbnail: "thumbnail",
    imageSizes: [
      { name: "thumbnail", width: 400 },
      { name: "card", width: 768 },
      { name: "tablet", width: 1280 },
      { name: "desktop", width: 1920 },
    ],
  },
};
