import type { BlockBase } from "@/types/blocks";
import type { CmsImage, Cta, SectionBackground } from "@/types/cms";

/**
 * CMS field spec — `journal-highlights`
 *
 * Header and a few journal articles: three cards on desktop, a list with thumbnails on mobile.
 *
 * | Field               | Type          | Required | Limits / notes                               |
 * |---------------------|---------------|----------|----------------------------------------------|
 * | tagline             | text          | no       | ≤ 40 chars                                   |
 * | title               | text          | yes      | ≤ 80 chars                                   |
 * | background          | select        | no       | ivory (default) · cream · soft-cream · night |
 * | cta                 | link          | no       | "Explore the journal". Style "link"          |
 * | articles            | list          | yes      | 1–6 (3 fill one desktop row)                 |
 * | articles[].title    | text          | yes      | ≤ 80 chars                                   |
 * | articles[].category | text          | no       | ≤ 40 chars: "Cartagena · Guide"              |
 * | articles[].image    | image (+ alt) | yes      | Landscape 10:7, ≥ 900px wide                 |
 * | articles[].href     | link          | yes      | Article URL                                  |
 */
export interface JournalHighlightsBlock extends BlockBase {
  blockType: "journal-highlights";
  tagline?: string;
  title: string;
  background?: SectionBackground;
  cta?: Cta;
  articles: { title: string; category?: string; image: CmsImage; href: string }[];
}
