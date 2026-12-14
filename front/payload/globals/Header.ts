import type { GlobalConfig } from "payload";
import { link } from "@/payload/fields/link";
import { revalidateGlobal } from "@/payload/revalidate";

/** Site navigation (Navbar). */
export const Header: GlobalConfig = {
  slug: "header",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateGlobal],
  },
  fields: [
    {
      name: "navigation",
      type: "array",
      fields: [link({ required: true })],
    },
    link({ name: "cta" }),
  ],
};
