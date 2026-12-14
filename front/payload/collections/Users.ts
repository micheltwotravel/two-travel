import type { CollectionConfig } from "payload";

/** CMS editors (admin login). */
export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
  },
  auth: true,
  fields: [],
};
