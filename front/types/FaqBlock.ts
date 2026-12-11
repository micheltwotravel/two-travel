import type { BlockBase } from "@/types/blocks";
import type { SectionBackground, TextWithLink } from "@/types/cms";

/**
 * CMS field spec — `faq`
 *
 * Header on the left, questions as an accordion on the right (stacked on mobile).
 * Also outputs FAQPage structured data for search engines.
 *
 * | Field            | Type        | Required | Limits / notes                                   |
 * |------------------|-------------|----------|--------------------------------------------------|
 * | tagline          | text        | no       | ≤ 40 chars                                       |
 * | title            | text        | yes      | ≤ 60 chars                                       |
 * | intro            | text + link | no       | "Anything else?" + link "Ask a concierge."       |
 * | background       | select      | no       | soft-cream (default) · ivory · cream · night     |
 * | items            | list        | yes      | 1–20                                             |
 * | items[].question | text        | yes      | ≤ 100 chars                                      |
 * | items[].answer   | text        | yes      | ≤ 600 chars                                      |
 *
 * The first question starts open.
 */
export interface FaqBlock extends BlockBase {
  blockType: "faq";
  tagline?: string;
  title: string;
  intro?: TextWithLink;
  background?: SectionBackground;
  items: { question: string; answer: string }[];
}
