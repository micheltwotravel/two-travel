import type { BlockMock } from "@/components/blocks/mocks";
import type { CtaBannerBlock } from "@/types/CtaBannerBlock";

const base: CtaBannerBlock = {
  id: "cta-banner-home",
  blockType: "cta-banner",
  title: "Let’s plan your trip.",
  text: "Tell us where, when and who’s coming. A concierge will reply personally within 24 hours.",
  image: { url: "/mock/cta-banner.webp", alt: "Friends looking over a bay from a hilltop", width: 1920, height: 1280 },
  ctas: [
    { label: "Plan your trip", href: "/plan-your-trip", style: "primary" },
    // The design uses the Luna button style, which doesn't exist yet.
    { label: "Chat with Luna", href: "/luna", style: "outlined" },
  ],
};

export const ctaBannerMocks: BlockMock<CtaBannerBlock>[] = [
  { label: "Home (design)", data: base },
  { label: "No image, no logo, no text", data: { ...base, id: "cta-banner-min", image: undefined, showLogo: false, text: undefined } },
];
