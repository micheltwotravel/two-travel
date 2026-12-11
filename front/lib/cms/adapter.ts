import type { Global, Page } from "@/types/cms";

/** What every CMS adapter implements: fetch from its CMS and map the response to our types. */
export interface CmsAdapter {
  getPage(slug: string): Promise<Page | undefined>;
  getGlobal(): Promise<Global>;
}
