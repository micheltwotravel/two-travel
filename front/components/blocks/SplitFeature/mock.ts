import type { BlockMock } from "@/components/blocks/mocks";
import type { SplitFeatureBlock } from "@/types/SplitFeatureBlock";

const base: SplitFeatureBlock = {
  id: "split-feature-weddings",
  blockType: "split-feature",
  tagline: "Weddings",
  title: "Destination weddings, planned on the ground.",
  text: "From ceremonies on Cartagena’s historic walls to garden estates outside Medellín, our wedding team handles venues, vendors and every guest.",
  image: { url: "/mock/split-feature.webp", alt: "Bride and groom kissing under a shower of petals", width: 1067, height: 1600 },
  items: [
    "Hand-picked venues in Cartagena and Medellín",
    "Planners, vendors and budgets in one place",
    "Villas, transfers and plans for every guest",
  ],
  ctas: [
    { label: "Plan your wedding", href: "/weddings", style: "primary" },
    { label: "Explore venues", href: "/weddings/venues", style: "outlined" },
  ],
};

export const splitFeatureMocks: BlockMock<SplitFeatureBlock>[] = [
  { label: "Home (design)", data: base },
  {
    label: "Image right, ivory, no list, one CTA",
    data: { ...base, id: "split-feature-right", imageSide: "right", background: "ivory", items: undefined, ctas: base.ctas?.slice(0, 1) },
  },
];
