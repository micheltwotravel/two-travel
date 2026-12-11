import type { Metadata } from "next";
import { blockMocks } from "@/components/blocks/mocks";
import { BlockRenderer } from "@/components/common/BlockRenderer";

export const metadata: Metadata = {
  title: "Blocks",
};

/** Renders every block with its mock data, through the same BlockRenderer as real pages. */
export default function DevBlocksPage() {
  if (blockMocks.length === 0) {
    return (
      <p className="px-gutter py-section text-ink-muted">
        No blocks yet. Add each block&apos;s mocks to components/blocks/mocks.ts.
      </p>
    );
  }

  return blockMocks.map(({ name, mocks }) =>
    mocks.map((mock) => (
      <div key={`${name}-${mock.label}`}>
        <p className="sticky top-0 z-10 bg-night px-gutter py-2 font-body text-small text-ivory">
          {name} · {mock.label}
        </p>
        <BlockRenderer blocks={[mock.data]} />
      </div>
    )),
  );
}
