import type { CtaBannerBlock } from "@/types/CtaBannerBlock";
import type { DestinationCardsBlock } from "@/types/DestinationCardsBlock";
import type { FaqBlock } from "@/types/FaqBlock";
import type { HeroSearchBlock } from "@/types/HeroSearchBlock";
import type { JournalHighlightsBlock } from "@/types/JournalHighlightsBlock";
import type { ListingCardsBlock } from "@/types/ListingCardsBlock";
import type { SplitFeatureBlock } from "@/types/SplitFeatureBlock";
import type { StepsBlock } from "@/types/StepsBlock";

/** Fields every block has, whatever its type. */
export interface BlockBase {
  id: string;
  blockType: string;
}

/**
 * Union of every block the frontend can render: `| HeroBannerBlock | …`.
 * Each block's type (with its CMS field spec) lives in its own file in `types/`
 * and is added here when the block is created.
 */
export type Block =
  | HeroSearchBlock
  | DestinationCardsBlock
  | ListingCardsBlock
  | StepsBlock
  | SplitFeatureBlock
  | JournalHighlightsBlock
  | FaqBlock
  | CtaBannerBlock;

/** A block type the CMS sends that the frontend doesn't have yet. BlockRenderer skips it. */
export type UnknownBlock = BlockBase;

export type PageBlock = Block | UnknownBlock;

/** Props every block entry (`components/blocks/<Block>/Main.tsx`) receives. */
export interface BlockProps<B extends Block> {
  data: B;
  /** First block of the page: render the heading as <h1> and load the main image with `priority`. */
  isFirst: boolean;
}
