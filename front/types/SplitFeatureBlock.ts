import type { BlockBase } from "@/types/blocks";
import type { CmsImage, Cta, SectionBackground } from "@/types/cms";

/**
 * CMS field spec — `split-feature`
 *
 * Photo on one half, text on the other (photo on top on mobile).
 *
 * | Field      | Type          | Required | Limits / notes                                |
 * |------------|---------------|----------|-----------------------------------------------|
 * | tagline    | text          | no       | ≤ 40 chars                                    |
 * | title      | text          | yes      | ≤ 80 chars                                    |
 * | text       | text          | no       | ≤ 300 chars                                   |
 * | image      | image (+ alt) | yes      | Portrait or square, ≥ 1200px wide             |
 * | imageSide  | select        | no       | left (default) · right (desktop only)         |
 * | background | select        | no       | night (default) · ivory · cream · soft-cream  |
 * | items      | list of text  | no       | 0–6 items, ≤ 60 chars each, with dividers     |
 * | ctas       | list of links | no       | 0–2. First "primary", second "outlined"       |
 */
export interface SplitFeatureBlock extends BlockBase {
  blockType: "split-feature";
  tagline?: string;
  title: string;
  text?: string;
  image: CmsImage;
  imageSide?: "left" | "right";
  background?: SectionBackground;
  items?: string[];
  ctas?: Cta[];
}
