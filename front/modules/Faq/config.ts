import type { Block } from "payload";
import { background } from "@/payload/fields/background";
import { textWithLink } from "@/payload/fields/textWithLink";

/**
 * Header on the left, questions as an accordion on the right (stacked on mobile). The first question starts open.
 * Also outputs FAQPage structured data for search engines.
 */
export const FaqConfig: Block = {
  slug: "faq",
  interfaceName: "FaqModule",
  labels: { singular: "FAQ", plural: "FAQs" },
  fields: [
    { name: "tagline", type: "text", admin: { description: "Up to 40 characters." } },
    { name: "title", type: "text", required: true, admin: { description: "Up to 60 characters." } },
    textWithLink("intro"),
    background("soft-cream"),
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      maxRows: 20,
      fields: [
        { name: "question", type: "text", required: true, admin: { description: "Up to 100 characters." } },
        { name: "answer", type: "textarea", required: true, admin: { description: "Up to 600 characters." } },
      ],
    },
  ],
};
