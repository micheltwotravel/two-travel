import type { BlockBase } from "@/types/blocks";
import type { CmsImage, Cta } from "@/types/cms";

/**
 * CMS field spec — `cta-banner`
 *
 * Centered call to action over a darkened photo, with the brand logo.
 *
 * | Field    | Type          | Required | Limits / notes                                           |
 * |----------|---------------|----------|----------------------------------------------------------|
 * | title    | text          | yes      | ≤ 60 chars                                               |
 * | text     | text          | no       | ≤ 160 chars                                              |
 * | image    | image (+ alt) | no       | Landscape, ≥ 2400px wide. Empty = plain night background |
 * | showLogo | boolean       | no       | Shows the logo from global settings (default on)         |
 * | ctas     | list of links | no       | 0–2. First "primary", second "outlined"                  |
 */
export interface CtaBannerBlock extends BlockBase {
  blockType: "cta-banner";
  title: string;
  text?: string;
  image?: CmsImage;
  showLogo?: boolean;
  ctas?: Cta[];
}
