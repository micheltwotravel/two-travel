import type { BlockBase } from "@/types/blocks";
import type { CmsImage, SectionBackground } from "@/types/cms";

/**
 * CMS field spec — `destination-cards`
 *
 * Header and a row of tall destination cards (5 per row on desktop, horizontal scroll on mobile).
 *
 * | Field                   | Type          | Required | Limits / notes                                   |
 * |-------------------------|---------------|----------|--------------------------------------------------|
 * | tagline                 | text          | no       | ≤ 40 chars                                       |
 * | title                   | text          | yes      | ≤ 80 chars                                       |
 * | intro                   | text          | no       | ≤ 200 chars                                      |
 * | background              | select        | no       | ivory (default) · cream · soft-cream · night     |
 * | destinations            | list          | yes      | 1–10 items (5 fill one desktop row)              |
 * | destinations[].name     | text          | yes      | ≤ 30 chars                                       |
 * | destinations[].text     | text          | no       | ≤ 90 chars                                       |
 * | destinations[].image    | image (+ alt) | yes      | Portrait 4:5, ≥ 800px wide                       |
 * | destinations[].href     | link          | no       | Destination page. Empty = card is not a link     |
 */
export interface DestinationCardsBlock extends BlockBase {
  blockType: "destination-cards";
  tagline?: string;
  title: string;
  intro?: string;
  background?: SectionBackground;
  destinations: { name: string; text?: string; image: CmsImage; href?: string }[];
}
