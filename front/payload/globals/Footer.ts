import type { GlobalConfig } from "payload";
import { link } from "@/payload/fields/link";
import { revalidateGlobal } from "@/payload/revalidate";

/** Footer columns, contact data and social profiles. */
export const Footer: GlobalConfig = {
  slug: "footer",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateGlobal],
  },
  fields: [
    {
      name: "columns",
      type: "array",
      fields: [
        { name: "title", type: "text", required: true },
        {
          name: "links",
          type: "array",
          fields: [link({ required: true })],
        },
      ],
    },
    {
      name: "contact",
      type: "group",
      fields: [
        { name: "email", type: "email" },
        { name: "phone", type: "text" },
        { name: "address", type: "textarea" },
      ],
    },
    {
      name: "social",
      type: "array",
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "platform",
              type: "select",
              required: true,
              options: [
                { label: "Instagram", value: "instagram" },
                { label: "Facebook", value: "facebook" },
                { label: "TikTok", value: "tiktok" },
                { label: "YouTube", value: "youtube" },
                { label: "WhatsApp", value: "whatsapp" },
                { label: "LinkedIn", value: "linkedin" },
              ],
            },
            { name: "url", type: "text", required: true },
          ],
        },
      ],
    },
  ],
};
