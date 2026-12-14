import type { Block } from "payload";
import { background } from "@/payload/fields/background";

/** Header and a row of tall destination cards (5 per row on desktop, horizontal scroll on mobile). */
export const DestinationCardsConfig: Block = {
  slug: "destination-cards",
  interfaceName: "DestinationCardsModule",
  labels: { singular: "Destination cards", plural: "Destination cards" },
  fields: [
    { name: "tagline", type: "text", admin: { description: "Up to 40 characters." } },
    { name: "title", type: "text", required: true, admin: { description: "Up to 80 characters." } },
    { name: "intro", type: "textarea", admin: { description: "Up to 200 characters." } },
    background("ivory"),
    {
      name: "destinations",
      type: "array",
      required: true,
      minRows: 1,
      maxRows: 10,
      admin: { description: "5 fill one desktop row." },
      fields: [
        { name: "name", type: "text", required: true, admin: { description: "Up to 30 characters." } },
        { name: "text", type: "text", admin: { description: "Up to 90 characters." } },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: true,
          admin: { description: "Portrait 4:5, at least 800px wide." },
        },
        { name: "url", type: "text", admin: { description: "Destination page (/destinations/cartagena). Empty = not a link." } },
      ],
    },
  ],
};
