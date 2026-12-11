import type { PageBlock } from "@/types/blocks";

export interface Cta {
  label: string;
  href: string;
  style?: "primary" | "secondary" | "outlined" | "link";
  openInNewTab?: boolean;
}

export interface CmsImage {
  url: string;
  alt: string;
  width: number;
  height: number;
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
  contact?: {
    phone?: string;
    email?: string;
  };
}
