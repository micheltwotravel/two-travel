import { ctaBannerMocks } from "@/components/blocks/CtaBanner/mock";
import { destinationCardsMocks } from "@/components/blocks/DestinationCards/mock";
import { faqMocks } from "@/components/blocks/Faq/mock";
import { heroSearchMocks } from "@/components/blocks/HeroSearch/mock";
import { journalHighlightsMocks } from "@/components/blocks/JournalHighlights/mock";
import { boatsListing, experiencesListing, villasListing } from "@/components/blocks/ListingCards/mock";
import { splitFeatureMocks } from "@/components/blocks/SplitFeature/mock";
import { stepsMocks } from "@/components/blocks/Steps/mock";
import type { Page } from "@/types/cms";

export const pages: Page[] = [
  {
    slug: "home",
    seo: {
      title: "Two Travel Concierge",
      description: "Luxury travel concierge: villas, boats, experiences and weddings.",
    },
    // Same order as the Home design.
    blocks: [
      heroSearchMocks[0].data,
      destinationCardsMocks[0].data,
      villasListing,
      stepsMocks[0].data,
      boatsListing,
      experiencesListing,
      splitFeatureMocks[0].data,
      journalHighlightsMocks[0].data,
      faqMocks[0].data,
      ctaBannerMocks[0].data,
    ],
  },
];
