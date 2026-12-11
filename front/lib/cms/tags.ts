/** Cache tags, so a CMS publish webhook can revalidate exactly what changed (`revalidateTag`). */
export const cmsTags = {
  global: "global",
  page: (slug: string) => `page:${slug}`,
};
