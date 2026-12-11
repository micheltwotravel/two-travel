import type { PageBlock } from "@/types/blocks";

export interface Cta {
  label: string;
  href: string;
  style?: "primary" | "secondary" | "outlined" | "link";
  openInNewTab?: boolean;
}

/** Section backgrounds an editor can choose (see SectionLayout). */
export type SectionBackground = "ivory" | "cream" | "soft-cream" | "night";

export interface CmsImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

/** A sentence followed by an inline link: "Anything else? [Ask a concierge.]" */
export interface TextWithLink {
  text: string;
  link?: { label: string; href: string };
}

export interface Seo {
  title: string;
  description?: string;
  /** Open Graph image. */
  image?: CmsImage;
  noIndex?: boolean;
}

export interface Page {
  slug: string;
  seo: Seo;
  blocks: PageBlock[];
}

/** Site-wide settings. Navigation and footer fields are added when Navbar and Footer are built. */
export interface Global {
  siteName: string;
  /** Default SEO, used when a page doesn't set its own. */
  seo: Seo;
  /** Brand logo (light version, for dark backgrounds). */
  logo?: CmsImage;
  contact?: {
    phone?: string;
    email?: string;
  };
  /**
   * Price lines of catalog cards. `{price}` is replaced by the formatted amount:
   * "From {price} / night". `onRequest` is shown when the backend has no price.
   */
  priceLabels: {
    perNight: string;
    perPerson: string;
    perBoat: string;
    perGroup: string;
    onRequest: string;
  };
}
