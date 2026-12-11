import type { CmsAdapter } from "@/lib/cms/adapter";
import { global } from "@/lib/cms/mock/global";
import { pages } from "@/lib/cms/mock/pages";

/** Local data shaped like our types, used until the real CMS is connected. */
export const mockAdapter: CmsAdapter = {
  async getPage(slug) {
    return pages.find((page) => page.slug === slug);
  },
  async getGlobal() {
    return global;
  },
};
