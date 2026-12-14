import type { Block } from "payload";
import { background } from "@/payload/fields/background";
import { link } from "@/payload/fields/link";

/** Photo on one half, text on the other (photo on top on mobile). */
export const SplitFeatureConfig: Block = {
  slug: "split-feature",
  interfaceName: "SplitFeatureModule",
  labels: { singular: "Split feature", plural: "Split features" },
  fields: [
    { name: "tagline", type: "text", admin: { description: "Up to 40 characters." } },
    { name: "title", type: "text", required: true, admin: { description: "Up to 80 characters." } },
    { name: "text", type: "textarea", admin: { description: "Up to 300 characters." } },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
      admin: { description: "Portrait or square, at least 1200px wide." },
    },
    {
      type: "row",
      fields: [
        {
          name: "imageSide",
          type: "select",
          defaultValue: "left",
          options: [
            { label: "Left", value: "left" },
            { label: "Right", value: "right" },
          ],
          admin: { description: "Desktop only; on mobile the photo is always on top." },
        },
        background("night"),
      ],
    },
    {
      name: "items",
      type: "array",
      maxRows: 6,
      admin: { description: "List with dividers, up to 60 characters each." },
      fields: [{ name: "text", type: "text", required: true }],
    },
    {
      name: "ctas",
      type: "array",
      maxRows: 2,
      fields: [link({ required: true })],
    },
  ],
};
