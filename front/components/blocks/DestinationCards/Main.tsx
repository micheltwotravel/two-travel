import Image from "next/image";
import Link from "next/link";
import { CardRow } from "@/components/common/CardRow";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SectionLayout } from "@/components/common/SectionLayout";
import { Heading, Text } from "@/components/common/UI/Typography";
import type { BlockProps } from "@/types/blocks";
import type { DestinationCardsBlock } from "@/types/DestinationCardsBlock";

export function DestinationCards({ data, isFirst }: BlockProps<DestinationCardsBlock>) {
  return (
    <SectionLayout background={data.background}>
      <SectionHeader tagline={data.tagline} title={data.title} intro={data.intro} isFirst={isFirst} />

      <CardRow columns={5} className="mt-9 lg:mt-19">
        {data.destinations.map((destination, index) => {
          const content = (
            <>
              <div className="relative aspect-4/5 overflow-hidden rounded-medium bg-cream">
                <Image
                  src={destination.image.url}
                  alt={destination.image.alt}
                  fill
                  priority={isFirst && index === 0}
                  sizes="(min-width: 1024px) 20vw, 228px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <Heading as={isFirst ? "h2" : "h3"} size="h3" className="mt-3">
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
            <li key={destination.name} className="w-57 shrink-0 snap-start lg:w-auto">
              {destination.href ? (
                <Link href={destination.href} className="group block">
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
