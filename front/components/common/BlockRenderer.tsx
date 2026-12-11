import type { ComponentType } from "react";
import { CtaBanner } from "@/components/blocks/CtaBanner/Main";
import { DestinationCards } from "@/components/blocks/DestinationCards/Main";
import { Faq } from "@/components/blocks/Faq/Main";
import { HeroSearch } from "@/components/blocks/HeroSearch/Main";
import { JournalHighlights } from "@/components/blocks/JournalHighlights/Main";
import { ListingCards } from "@/components/blocks/ListingCards/Main";
import { SplitFeature } from "@/components/blocks/SplitFeature/Main";
import { Steps } from "@/components/blocks/Steps/Main";
import type { Block, BlockProps, PageBlock } from "@/types/blocks";

/** CMS block identifier → block component. Add one entry per block. */
const blockComponents: {
  [B in Block as B["blockType"]]: ComponentType<BlockProps<B>>;
} = {
  "hero-search": HeroSearch,
  "destination-cards": DestinationCards,
  "listing-cards": ListingCards,
  steps: Steps,
  "split-feature": SplitFeature,
  "journal-highlights": JournalHighlights,
  faq: Faq,
  "cta-banner": CtaBanner,
};

function isKnownBlock(block: PageBlock): block is Block {
  return Object.hasOwn(blockComponents, block.blockType);
}

interface BlockRendererProps {
  blocks: PageBlock[];
}

export function BlockRenderer({ blocks }: BlockRendererProps) {
  const renderable = blocks.filter((block) => {
    if (isKnownBlock(block)) return true;
    if (process.env.NODE_ENV === "development") {
      console.warn(`[BlockRenderer] Unknown block type "${block.blockType}" (id ${block.id}), skipped.`);
    }
    return false;
  });

  // isFirst is computed on the renderable list so a skipped block never leaves the page without its <h1>.
  return renderable.map((block, index) => {
    // The registry type guarantees each component matches its block type; TS can't follow that through a dynamic key.
    const Component = blockComponents[block.blockType as keyof typeof blockComponents] as ComponentType<
      BlockProps<Block>
    >;
    return <Component key={block.id} data={block as Block} isFirst={index === 0} />;
  });
}
