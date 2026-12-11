import type { BlockBase } from "@/types/blocks";
import type { SectionBackground, TextWithLink } from "@/types/cms";

/**
 * CMS field spec — `steps`
 *
 * Numbered steps ("How it works"): three columns on desktop, rows on mobile. Numbers are automatic.
 *
 * | Field          | Type            | Required | Limits / notes                                          |
 * |----------------|-----------------|----------|---------------------------------------------------------|
 * | tagline        | text            | no       | ≤ 40 chars                                              |
 * | title          | text            | yes      | ≤ 80 chars                                              |
 * | background     | select          | no       | night (default) · ivory · cream · soft-cream            |
 * | steps          | list            | yes      | 2–6 items (3 fill one desktop row)                      |
 * | steps[].title  | text            | yes      | ≤ 40 chars                                              |
 * | steps[].text   | text            | no       | ≤ 120 chars                                             |
 * | note           | text + link     | no       | "Last-minute? … " + link "Talk to a concierge →"         |
 */
export interface StepsBlock extends BlockBase {
  blockType: "steps";
  tagline?: string;
  title: string;
  background?: SectionBackground;
  steps: { title: string; text?: string }[];
  note?: TextWithLink;
}
