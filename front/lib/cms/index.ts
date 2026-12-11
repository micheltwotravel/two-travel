import { cacheTag } from "next/cache";
import { mockAdapter } from "@/lib/cms/mock";
import { cmsTags } from "@/lib/cms/tags";

/*
 * Public CMS API: pages and components import only from here.
 * Switching CMS = a new adapter in lib/cms/ + this line.
 * Draft/preview mode will be a `draft` argument passed into these cached functions.
 */
const adapter = mockAdapter;

export async function getPage(slug: string) {
  "use cache";
  cacheTag(cmsTags.page(slug));
  return adapter.getPage(slug);
}

export async function getGlobal() {
  "use cache";
  cacheTag(cmsTags.global);
  return adapter.getGlobal();
}
