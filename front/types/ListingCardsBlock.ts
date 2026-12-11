import type { BlockBase } from "@/types/blocks";
import type { CatalogSection } from "@/types/catalog";
import type { Cta, SectionBackground } from "@/types/cms";

/**
 * CMS field spec — `listing-cards`
 *
 * Header and cards of villas, boats, experiences or services. The cards come from the backend
 * (catalog), not from the CMS: the editor only chooses which sections to show and how.
 *
 * | Field               | Type                          | Required | Limits / notes                                                  |
 * |---------------------|-------------------------------|----------|-----------------------------------------------------------------|
 * | tagline             | text                          | no       | ≤ 40 chars                                                      |
 * | title               | text                          | yes      | ≤ 80 chars                                                      |
 * | intro               | text                          | no       | ≤ 200 chars                                                     |
 * | background          | select                        | no       | ivory (default) · cream · soft-cream · night                    |
 * | sources             | list of { label, section }    | yes      | 1–4. section: villas · boats · experiences · services. 2+ = tabs |
 * | filterByDestination | boolean                       | no       | Shows destination pills above the cards (default off)           |
 * | allLabel            | text                          | no       | Label of the "no filter" pill. Required when filtering ("All")   |
 * | limit               | select                        | no       | 3 (default) or 6 cards                                          |
 * | cta                 | link                          | no       | "View all villas". Style "link" recommended                     |
 * | note                | text                          | no       | ≤ 120 chars, shown under the cards                              |
 *
 * The whole block is hidden when the backend returns no items.
 */
export interface ListingCardsBlock extends BlockBase {
  blockType: "listing-cards";
  tagline?: string;
  title: string;
  intro?: string;
  background?: SectionBackground;
  sources: { label: string; section: CatalogSection }[];
  filterByDestination?: boolean;
  allLabel?: string;
  limit?: 3 | 6;
  cta?: Cta;
  note?: string;
}
