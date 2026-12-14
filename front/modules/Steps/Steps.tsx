import { SectionHeader } from "@/components/SectionHeader";
import { SectionLayout } from "@/components/SectionLayout";
import { Heading, LinkedText, Text } from "@/components/Typography";
import type { ModuleProps } from "@/modules/RenderModules";
import type { StepsModule } from "@/payload-types";

export function Steps({ data, isFirst }: ModuleProps<StepsModule>) {
  return (
    <SectionLayout background={data.background ?? "night"}>
      <SectionHeader tagline={data.tagline} title={data.title} isFirst={isFirst} />

      <ol className="mt-block lg:grid lg:grid-cols-3 lg:gap-11">
        {data.steps.map((step, index) => (
          <li
            key={step.id ?? index}
            className="flex gap-6 border-t border-line-light py-row in-data-[bg=night]:border-ivory/15 lg:block lg:pb-0"
          >
            {/* Decorative: the ordered list already numbers the steps for screen readers. */}
            <span aria-hidden className="w-8 shrink-0 font-heading text-h2 text-gold-dark in-data-[bg=night]:text-gold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <Heading as={isFirst ? "h2" : "h3"} size="h3" className="lg:mt-4">
                {step.title}
              </Heading>
              {step.text && (
                <Text size="small" className="mt-2.5 lg:mt-3 lg:text-body">
                  {step.text}
                </Text>
              )}
            </div>
          </li>
        ))}
      </ol>

      <LinkedText value={data.note} className="mt-block text-small lg:text-body" />
    </SectionLayout>
  );
}
