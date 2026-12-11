import type { BlockBase } from "@/types/blocks";
import type { CatalogSection } from "@/types/catalog";
import type { CmsImage } from "@/types/cms";

/**
 * CMS field spec — `hero-search`
 *
 * Full-bleed photo with the page title and a search bar over it. Meant to be the first block.
 *
 * | Field                         | Type                       | Required | Limits / notes                                            |
 * |-------------------------------|----------------------------|----------|-----------------------------------------------------------|
 * | image                         | image (+ alt)              | yes      | Landscape, ≥ 2400px wide. Darkened by an overlay          |
 * | tagline                       | text                       | no       | ≤ 60 chars. "Since 2016 · Colombia & Mexico"              |
 * | title                         | text                       | yes      | ≤ 80 chars. Page <h1> when it is the first block          |
 * | subtitle                      | text                       | no       | ≤ 200 chars                                               |
 * | search                        | group                      | no       | Empty = no search bar                                     |
 * | search.tabs                   | list of { label, section } | yes      | 1–4. section: villas · boats · experiences · services    |
 * | search.labels.destination     | text                       | yes      | "Destination"                                             |
 * | search.labels.anyDestination  | text                       | yes      | "All destinations" (option for no destination)            |
 * | search.labels.checkIn         | text                       | yes      | "Check-in"                                                |
 * | search.labels.checkOut        | text                       | yes      | "Check-out"                                               |
 * | search.labels.datesPlaceholder| text                       | yes      | "Add dates"                                               |
 * | search.labels.guests          | text                       | yes      | "Guests"                                                  |
 * | search.labels.guestsPlaceholder| text                      | yes      | "How many?"                                               |
 * | search.labels.submit          | text                       | yes      | "Search"                                                  |
 * | search.labels.mobileTitle     | text                       | yes      | "Where to?" (compact card on mobile)                      |
 * | search.labels.mobileSubmit    | text                       | yes      | "Search stays"                                            |
 * | search.labels.close           | text                       | yes      | "Close" (screen readers, mobile search panel)             |
 * | rating                        | group { stars, text }      | no       | stars: 1–5 (default 5). text ≤ 60: "5.0 on Google · 619 reviews" |
 * | highlights                    | list of text               | no       | 0–4 items, ≤ 40 chars each                                |
 *
 * Destinations in the search come from the backend, not from the CMS.
 */
export interface HeroSearchBlock extends BlockBase {
  blockType: "hero-search";
  image: CmsImage;
  tagline?: string;
  title: string;
  subtitle?: string;
  search?: HeroSearch;
  rating?: { stars?: number; text: string };
  highlights?: string[];
}

export interface HeroSearch {
  tabs: { label: string; section: CatalogSection }[];
  labels: HeroSearchLabels;
}

export interface HeroSearchLabels {
  destination: string;
  anyDestination: string;
  checkIn: string;
  checkOut: string;
  datesPlaceholder: string;
  guests: string;
  guestsPlaceholder: string;
  submit: string;
  mobileTitle: string;
  mobileSubmit: string;
  close: string;
}
