import { ctaBannerMocks } from "@/components/blocks/CtaBanner/mock";
import { destinationCardsMocks } from "@/components/blocks/DestinationCards/mock";
import { faqMocks } from "@/components/blocks/Faq/mock";
import { heroSearchMocks } from "@/components/blocks/HeroSearch/mock";
import { journalHighlightsMocks } from "@/components/blocks/JournalHighlights/mock";
import { listingCardsMocks } from "@/components/blocks/ListingCards/mock";
import { splitFeatureMocks } from "@/components/blocks/SplitFeature/mock";
import { stepsMocks } from "@/components/blocks/Steps/mock";
import type { Block } from "@/types/blocks";

/** One example of a block for /dev/blocks: a variant or an edge case. */
export interface BlockMock<B extends Block = Block> {
  label: string;
  data: B;
}

/**
 * Every block's mocks, rendered by /dev/blocks (development only).
 * Each block exports its entries from `components/blocks/<Block>/mock.ts` and is added here:
 * `{ name: "HeroBanner", mocks: heroBannerMocks }`.
 */
export const blockMocks: { name: string; mocks: BlockMock[] }[] = [
  { name: "HeroSearch", mocks: heroSearchMocks },
  { name: "DestinationCards", mocks: destinationCardsMocks },
  { name: "ListingCards", mocks: listingCardsMocks },
  { name: "Steps", mocks: stepsMocks },
  { name: "SplitFeature", mocks: splitFeatureMocks },
  { name: "JournalHighlights", mocks: journalHighlightsMocks },
  { name: "Faq", mocks: faqMocks },
  { name: "CtaBanner", mocks: ctaBannerMocks },
];
