import { ChevronRight } from "lucide-react";
import { SectionLayout } from "@/components/common/SectionLayout";
import { Heading, LinkedText, Tagline, Text } from "@/components/common/UI/Typography";
import type { BlockProps } from "@/types/blocks";
import type { FaqBlock } from "@/types/FaqBlock";

export function Faq({ data, isFirst }: BlockProps<FaqBlock>) {
  // FAQPage structured data; `<` is escaped so an answer can never close the script tag.
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }).replace(/</g, "\\u003c");

  return (
    <SectionLayout background={data.background ?? "soft-cream"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <div className="lg:grid lg:grid-cols-13">
        <div className="lg:col-span-5 lg:pr-10">
          {data.tagline && <Tagline className="mb-3">{data.tagline}</Tagline>}
          <Heading as={isFirst ? "h1" : "h2"} size="h2">
            {data.title}
          </Heading>
          {data.intro && <LinkedText value={data.intro} className="mt-4 text-body" />}
        </div>

        {/* Native <details>: no client JS, works without JavaScript, several answers can stay open. */}
        <div className="mt-7 lg:col-span-8 lg:mt-0">
          {data.items.map((item, index) => (
            <details
              key={item.question}
              open={index === 0}
              className="group border-t border-line-light py-5 in-data-[bg=night]:border-ivory/15 lg:py-6"
            >
              <summary className="flex cursor-pointer list-none items-start gap-3.5 [&::-webkit-details-marker]:hidden">
                <ChevronRight aria-hidden className="mt-1.5 size-4 shrink-0 transition-transform group-open:rotate-90" />
                <Heading as={isFirst ? "h2" : "h3"} size="h3">
                  {item.question}
                </Heading>
              </summary>
              <Text className="mt-3.5">{item.answer}</Text>
            </details>
          ))}
        </div>
      </div>
    </SectionLayout>
  );
}
