import Link from "next/link";
import { CardRow } from "@/components/CardRow";
import { Media } from "@/components/Media";
import { SectionHeader } from "@/components/SectionHeader";
import { SectionLayout } from "@/components/SectionLayout";
import { Heading, Text } from "@/components/Typography";
import { cn } from "@/lib/utils";
import type { ModuleProps } from "@/modules/RenderModules";
import type { DestinationCardsModule } from "@/payload-types";

export function DestinationCards({ data, isFirst }: ModuleProps<DestinationCardsModule>) {
  return (
    <SectionLayout background={data.background}>
      <SectionHeader tagline={data.tagline} title={data.title} intro={data.intro} isFirst={isFirst} />

      <CardRow columns={5} className="mt-block">
        {data.destinations.map((destination, index) => {
          const content = (
            <>
              <div className="relative aspect-4/5 overflow-hidden rounded-medium bg-cream">
                <Media
                  media={destination.image}
                  fill
                  priority={isFirst && index === 0}
                  sizes="(min-width: 1024px) 20vw, 228px"
                  className="hover-zoom object-cover"
                />
              </div>
              <Heading as={isFirst ? "h2" : "h3"} size="h3" className={cn("mt-3", destination.url && "hover-underline")}>
                {destination.name}
              </Heading>
              {destination.text && (
                <Text size="small" className="mt-3 lg:text-body">
                  {destination.text}
                </Text>
              )}
            </>
          );

          return (
            <li key={destination.id ?? index} className="w-57 shrink-0 snap-start lg:w-auto">
              {destination.url ? (
                <Link href={destination.url} className="focus-ring block rounded-medium">
                  {content}
                </Link>
              ) : (
                content
              )}
            </li>
          );
        })}
      </CardRow>
    </SectionLayout>
  );
}
