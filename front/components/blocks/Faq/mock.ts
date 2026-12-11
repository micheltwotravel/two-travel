import type { BlockMock } from "@/components/blocks/mocks";
import type { FaqBlock } from "@/types/FaqBlock";

const base: FaqBlock = {
  id: "faq-home",
  blockType: "faq",
  tagline: "FAQ",
  title: "Questions, answered.",
  intro: { text: "Anything else?", link: { label: "Ask a concierge.", href: "/contact" } },
  items: [
    {
      question: "What kind of trip do you plan?",
      answer: "Concierge-led group travel in Colombia and Mexico: luxury stays, private boats and curated experiences for friends, families, companies and wedding guests.",
    },
    { question: "Do you work with groups or independent travelers?", answer: "Mostly groups, from couples to large celebrations. Tell us about yours and we’ll tell you how we can help." },
    { question: "Will someone support us during the trip?", answer: "Yes. A local concierge is on WhatsApp before, during and after your trip." },
    { question: "How far in advance should we book?", answer: "The earlier the better, but depending on availability we can plan a trip in as little as 48 hours." },
    { question: "How do pricing and payment work?", answer: "You receive a clear quote. Villas are paid online; experiences can be added and paid later." },
    { question: "How do we get started?", answer: "Tell us about your trip and a concierge will contact you to design your itinerary." },
  ],
};

export const faqMocks: BlockMock<FaqBlock>[] = [
  { label: "Home (design)", data: base },
  { label: "One question, no tagline or intro, night", data: { ...base, id: "faq-min", background: "night", tagline: undefined, intro: undefined, items: base.items.slice(0, 1) } },
];
