import type { BlockMock } from "@/components/blocks/mocks";
import type { ListingCardsBlock } from "@/types/ListingCardsBlock";

/* Cards come from lib/api (mock catalog in development without BACKEND_API_URL). */

export const villasListing: ListingCardsBlock = {
  id: "listing-cards-villas",
  blockType: "listing-cards",
  background: "soft-cream",
  tagline: "Villas",
  title: "Private villas, hand-picked and fully staffed.",
  intro: "Every home is inspected by our team, from historic Old Town mansions to oceanfront estates.",
  sources: [{ label: "Villas", section: "villas" }],
  filterByDestination: true,
  allLabel: "All",
  limit: 6,
  cta: { label: "View all villas", href: "/villas", style: "link" },
};

export const boatsListing: ListingCardsBlock = {
  id: "listing-cards-boats",
  blockType: "listing-cards",
  tagline: "Boats",
  title: "Your day on the water.",
  intro: "Private boats with crew in Cartagena and Cabo San Lucas, with routes planned around the weather.",
  sources: [{ label: "Boats", section: "boats" }],
  cta: { label: "View all boats", href: "/boats", style: "link" },
};

export const experiencesListing: ListingCardsBlock = {
  id: "listing-cards-experiences",
  blockType: "listing-cards",
  background: "soft-cream",
  tagline: "Add to your trip",
  title: "Experiences and services, with your stay or on their own.",
  intro:
    "Tours, private transport, photographers, chefs and more, run by our local team. Add them when you book a villa, or book them on their own.",
  sources: [
    { label: "Experiences", section: "experiences" },
    { label: "Services", section: "services" },
  ],
  cta: { label: "View all experiences", href: "/experiences", style: "link" },
  note: "Booking a villa? You can add any of these at checkout.",
};

export const listingCardsMocks: BlockMock<ListingCardsBlock>[] = [
  { label: "Villas: destination filters, 6 cards", data: villasListing },
  { label: "Boats: no controls, link by the header", data: boatsListing },
  { label: "Experiences: tabs and note", data: experiencesListing },
  {
    label: "Only required fields",
    data: { id: "listing-cards-min", blockType: "listing-cards", title: "Villas", sources: [{ label: "Villas", section: "villas" }] },
  },
];
