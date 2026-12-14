import type { GlobalConfig } from "payload";
import { link } from "@/payload/fields/link";
import { revalidateGlobal } from "@/payload/revalidate";

/** Brand and site navigation (Navbar). */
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
      name: "siteName",
      type: "text",
      admin: { description: "Appended to every page title: “Villas in Cartagena | Two Travel”." },
    },
    {
      name: "logo",
      type: "upload",
      relationTo: "media",
      admin: { description: "Light version, for dark backgrounds (navbar over the hero, CTA banner)." },
    },
    {
      name: "navigation",
      type: "array",
      fields: [link({ required: true })],
    },
    link({ name: "cta" }),
  ],
};
