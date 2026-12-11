import type { BlockMock } from "@/components/blocks/mocks";
import type { HeroSearchBlock } from "@/types/HeroSearchBlock";

const base: HeroSearchBlock = {
  id: "hero-search-home",
  blockType: "hero-search",
  image: {
    url: "/mock/hero-search.webp",
    alt: "Infinity pool of a beachfront villa at sunset",
    width: 1920,
    height: 1280,
  },
  tagline: "Since 2016 · Colombia & Mexico",
  title: "Luxury Travel Concierge in Colombia & Mexico",
  subtitle: "Private villas, yachts and a local team that handles every detail, so your group only has to show up.",
  search: {
    tabs: [
      { label: "Villas", section: "villas" },
      { label: "Boats", section: "boats" },
      { label: "Experiences", section: "experiences" },
      { label: "Services", section: "services" },
    ],
    labels: {
      destination: "Destination",
      anyDestination: "All destinations",
      checkIn: "Check-in",
      checkOut: "Check-out",
      datesPlaceholder: "Add dates",
      guests: "Guests",
      guestsPlaceholder: "How many?",
      submit: "Search",
      mobileTitle: "Where to?",
      mobileSubmit: "Search stays",
      close: "Close",
    },
  },
  rating: { stars: 5, text: "5.0 on Google · 619 reviews" },
  highlights: ["Local teams in 5 destinations", "No service fees. Your local team."],
};

export const heroSearchMocks: BlockMock<HeroSearchBlock>[] = [
  { label: "Home (design)", data: base },
  {
    label: "Long title and subtitle",
    data: {
      ...base,
      id: "hero-search-long",
      title: "Private villas, yachts and weddings across the Caribbean coast of Colombia and Mexico",
      subtitle:
        "From colonial mansions in Cartagena to jungle villas in Tulum, our local concierge team plans every transfer, chef and excursion so your group can simply arrive and enjoy.",
    },
  },
  {
    label: "Single tab (no tabs shown)",
    data: { ...base, id: "hero-search-one-tab", search: { ...base.search!, tabs: [base.search!.tabs[0]] } },
  },
  {
    label: "Only required fields (no search, no trust row)",
    data: { id: "hero-search-minimal", blockType: "hero-search", image: base.image, title: base.title },
  },
];
