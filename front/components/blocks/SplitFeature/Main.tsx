import Image from "next/image";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SectionLayout } from "@/components/common/SectionLayout";
import { Button } from "@/components/common/UI/Buttons";
import { cn } from "@/lib/utils";
import type { BlockProps } from "@/types/blocks";
import type { SplitFeatureBlock } from "@/types/SplitFeatureBlock";

export function SplitFeature({ data, isFirst }: BlockProps<SplitFeatureBlock>) {
  return (
    <SectionLayout background={data.background ?? "night"} width="full" spacing="none">
      <div className="lg:grid lg:grid-cols-2">
        <div className={cn("relative aspect-13/12 lg:aspect-auto", data.imageSide === "right" && "lg:order-last")}>
          <Image
            src={data.image.url}
            alt={data.image.alt}
            fill
            priority={isFirst}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="px-gutter py-section">
          <SectionHeader tagline={data.tagline} title={data.title} intro={data.text} isFirst={isFirst} />

          {data.items && data.items.length > 0 && (
            <ul className="mt-8 lg:mt-11">
              {data.items.map((item) => (
                <li
                  key={item}
                  className="border-b border-line-light py-4.5 text-small in-data-[bg=night]:border-ivory/15 lg:py-6 lg:text-body"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}

          {data.ctas && data.ctas.length > 0 && (
            <div className="mt-7 flex flex-col gap-3 lg:mt-11 lg:flex-row lg:gap-5.5">
              {data.ctas.map((cta) => (
                <Button key={cta.label} cta={cta} />
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionLayout>
  );
}
