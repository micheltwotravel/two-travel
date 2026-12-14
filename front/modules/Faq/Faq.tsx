import { ChevronRight } from "lucide-react";
import { SectionLayout } from "@/components/SectionLayout";
import { Heading, LinkedText, Tagline, Text } from "@/components/Typography";
import type { ModuleProps } from "@/modules/RenderModules";
import type { FaqModule } from "@/payload-types";

export function Faq({ data, isFirst }: ModuleProps<FaqModule>) {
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
          <LinkedText value={data.intro} className="mt-4 text-body" />
        </div>

        {/* Native <details>: no client JS, works without JavaScript, several answers can stay open. */}
        <div className="mt-element lg:col-span-8 lg:mt-0">
          {data.items.map((item, index) => (
            <details
              key={item.id ?? index}
              open={index === 0}
              className="group details-animate border-t border-line-light py-row in-data-[bg=night]:border-ivory/15"
            >
              <summary className="focus-ring flex cursor-pointer list-none items-start gap-3.5 rounded-small [&::-webkit-details-marker]:hidden">
                <ChevronRight aria-hidden className="mt-1.5 size-4 shrink-0 group-open:rotate-90 motion-safe:transition-transform" />
                <Heading as={isFirst ? "h2" : "h3"} size="h3" className="hover-underline">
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
