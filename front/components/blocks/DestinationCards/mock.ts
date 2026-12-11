import type { BlockMock } from "@/components/blocks/mocks";
import type { DestinationCardsBlock } from "@/types/DestinationCardsBlock";

const image = (alt: string) => ({ url: "/mock/placeholder.webp", alt, width: 800, height: 800 });

const base: DestinationCardsBlock = {
  id: "destination-cards-home",
  blockType: "destination-cards",
  tagline: "Destinations",
  title: "Five destinations. One team on the ground in each.",
  destinations: [
    { name: "Cartagena", text: "Colonial mansions, private islands and Caribbean nights.", image: image("Cartagena old town"), href: "/destinations/cartagena" },
    { name: "Medellín", text: "Eternal spring, hillside villas and the city’s best tables.", image: image("Medellín hills"), href: "/destinations/medellin" },
    { name: "Mexico City", text: "Elegant residences, tasting menus and private culture.", image: image("Mexico City"), href: "/destinations/mexico-city" },
    { name: "Tulum", text: "Jungle villas, cenotes and a quieter stretch of coast.", image: image("Tulum beach"), href: "/destinations/tulum" },
    { name: "Cabo San Lucas", text: "Oceanfront estates and days at sea.", image: image("Cabo San Lucas arch"), href: "/destinations/cabo" },
  ],
};

export const destinationCardsMocks: BlockMock<DestinationCardsBlock>[] = [
  { label: "Home (design)", data: base },
  {
    label: "Two items, no texts, not links, soft-cream",
    data: {
      ...base,
      id: "destination-cards-min",
      background: "soft-cream",
      tagline: undefined,
      destinations: base.destinations.slice(0, 2).map(({ name, image }) => ({ name, image })),
    },
  },
];
