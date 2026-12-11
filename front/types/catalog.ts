/** Catalog data owned by the backend (`back/`), not the CMS. */

export interface Destination {
  slug: string;
  name: string;
  country: string;
}

/** Sections of the catalog, each with its own listing page (`/villas`, `/boats`…). */
export type CatalogSection = "villas" | "boats" | "experiences" | "services";

/** A villa, boat, experience or service as shown on a card. */
export interface ListingItem {
  slug: string;
  href: string;
  name: string;
  /** "Cartagena · Old Town" */
  eyebrow: string;
  destination: string;
  /** Short line under the name ("Full day · Lunch included"). */
  summary?: string;
  /** Missing = price on request. */
  price?: { amountUsd: number; unit: "night" | "person" | "boat" | "group" };
  image?: { url: string; alt: string };
}
