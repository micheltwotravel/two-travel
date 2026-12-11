import type { BlockMock } from "@/components/blocks/mocks";
import type { StepsBlock } from "@/types/StepsBlock";

const base: StepsBlock = {
  id: "steps-home",
  blockType: "steps",
  tagline: "How it works",
  title: "Three steps. Then you just show up.",
  steps: [
    { title: "Tell us about your group.", text: "Dates, guests and the occasion. A few messages is enough." },
    { title: "Receive your plan.", text: "Hand-picked stays and experiences, with clear pricing." },
    { title: "Travel with a local concierge.", text: "On WhatsApp before, during and after your trip." },
  ],
  note: {
    text: "Last-minute? We can plan in as little as 48 hours.",
    link: { label: "Talk to a concierge →", href: "/contact" },
  },
};

export const stepsMocks: BlockMock<StepsBlock>[] = [
  { label: "Home (design)", data: base },
  {
    label: "Ivory, two steps, no texts or note",
    data: {
      ...base,
      id: "steps-light",
      background: "ivory",
      note: undefined,
      steps: base.steps.slice(0, 2).map(({ title }) => ({ title })),
    },
  },
];
