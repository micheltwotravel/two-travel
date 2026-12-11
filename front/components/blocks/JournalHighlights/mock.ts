import type { BlockMock } from "@/components/blocks/mocks";
import type { JournalHighlightsBlock } from "@/types/JournalHighlightsBlock";

const image = (alt: string) => ({ url: "/mock/placeholder.webp", alt, width: 800, height: 800 });

const base: JournalHighlightsBlock = {
  id: "journal-highlights-home",
  blockType: "journal-highlights",
  tagline: "Journal",
  title: "Local knowledge.",
  cta: { label: "Explore the journal", href: "/journal", style: "link" },
  articles: [
    { title: "Is Cartagena, Colombia, Safe?", category: "Cartagena · Guide", image: image("Street in Cartagena"), href: "/journal/is-cartagena-safe" },
    { title: "The Ultimate Mexico City Airport Survival Guide", category: "Mexico City · Guide", image: image("Mexico City airport"), href: "/journal/mexico-city-airport" },
    { title: "How to Budget for Your Dream Wedding in Medellín", category: "Medellín · Guide", image: image("Wedding table in Medellín"), href: "/journal/medellin-wedding-budget" },
  ],
};

export const journalHighlightsMocks: BlockMock<JournalHighlightsBlock>[] = [
  { label: "Home (design)", data: base },
  { label: "One article, no CTA or categories", data: { ...base, id: "journal-min", cta: undefined, articles: [{ ...base.articles[0], category: undefined }] } },
];
