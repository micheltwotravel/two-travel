import { Button } from "@/components/Button";
import { Media } from "@/components/Media";
import { SectionHeader } from "@/components/SectionHeader";
import { SectionLayout } from "@/components/SectionLayout";
import { cn } from "@/lib/utils";
import type { ModuleProps } from "@/modules/RenderModules";
import type { SplitFeatureModule } from "@/payload-types";

export function SplitFeature({ data, isFirst }: ModuleProps<SplitFeatureModule>) {
  return (
    <SectionLayout background={data.background ?? "night"} width="full" spacing="none">
      <div className="lg:grid lg:grid-cols-2">
        <div className={cn("relative aspect-13/12 lg:aspect-auto", data.imageSide === "right" && "lg:order-last")}>
          <Media
            media={data.image}
            fill
            priority={isFirst}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="px-gutter py-section">
          <SectionHeader tagline={data.tagline} title={data.title} intro={data.text} isFirst={isFirst} />

          {data.items && data.items.length > 0 && (
            <ul className="mt-element">
              {data.items.map((item, index) => (
                <li
                  key={item.id ?? index}
                  className="border-b border-line-light py-row text-small in-data-[bg=night]:border-ivory/15 lg:text-body"
                >
                  {item.text}
                </li>
              ))}
            </ul>
          )}

          {data.ctas && data.ctas.length > 0 && (
            <div className="mt-element flex flex-col gap-3 lg:flex-row lg:gap-5.5">
              {data.ctas.map((cta, index) => (
                <Button key={cta.id ?? index} link={cta.link} />
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionLayout>
  );
}
