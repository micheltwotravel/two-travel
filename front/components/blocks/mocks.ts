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
export const blockMocks: { name: string; mocks: BlockMock[] }[] = [];
