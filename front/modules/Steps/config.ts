import type { Block } from "payload";
import { background } from "@/payload/fields/background";
import { textWithLink } from "@/payload/fields/textWithLink";

/** Numbered steps ("How it works"): three columns on desktop, rows on mobile. Numbers are automatic. */
export const StepsConfig: Block = {
  slug: "steps",
  interfaceName: "StepsModule",
  labels: { singular: "Steps", plural: "Steps" },
  fields: [
    { name: "tagline", type: "text", admin: { description: "Up to 40 characters." } },
    { name: "title", type: "text", required: true, admin: { description: "Up to 80 characters." } },
    background("night"),
    {
      name: "steps",
      type: "array",
      required: true,
      minRows: 2,
      maxRows: 6,
      admin: { description: "3 fill one desktop row." },
      fields: [
        { name: "title", type: "text", required: true, admin: { description: "Up to 40 characters." } },
        { name: "text", type: "text", admin: { description: "Up to 120 characters." } },
      ],
    },
    textWithLink("note"),
  ],
};
