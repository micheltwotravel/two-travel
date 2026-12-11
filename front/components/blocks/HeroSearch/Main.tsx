import Image from "next/image";
import { Star } from "lucide-react";
import { SearchBar } from "@/components/blocks/HeroSearch/SearchBar";
import { SectionLayout } from "@/components/common/SectionLayout";
import { Heading, Tagline, Text } from "@/components/common/UI/Typography";
import { getDestinations } from "@/lib/api";
import type { BlockProps } from "@/types/blocks";
import type { HeroSearchBlock } from "@/types/HeroSearchBlock";

export async function HeroSearch({ data, isFirst }: BlockProps<HeroSearchBlock>) {
  // Destinations are catalog data from the backend, not CMS content.
  const destinations = data.search ? await getDestinations() : [];
  const stars = Math.min(5, Math.max(1, Math.round(data.rating?.stars ?? 5)));
  const hasTrustRow = data.rating || data.highlights?.length;

  return (
    <SectionLayout background="night" spacing="none" className="relative isolate overflow-hidden">
      <Image
        src={data.image.url}
        alt={data.image.alt}
        fill
        priority={isFirst}
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-night/50" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-night/60" />

      {/* pt-46 leaves room for the navbar, which sits over the hero. */}
      <div className="flex flex-col pt-46 pb-6 lg:min-h-svh lg:pb-11">
        <div className="max-w-208">
          {data.tagline && <Tagline>{data.tagline}</Tagline>}
          <Heading as={isFirst ? "h1" : "h2"} size="h1" className="mt-4 lg:mt-2.5">
            {data.title}
          </Heading>
          {data.subtitle && <Text className="mt-4">{data.subtitle}</Text>}
        </div>

        <div className="mt-8 lg:mt-auto lg:pt-28">
          {data.search && <SearchBar search={data.search} destinations={destinations} />}

          {hasTrustRow && (
            <ul className="mt-6 flex flex-col gap-1 text-small lg:mt-7 lg:flex-row lg:flex-wrap lg:gap-x-5 lg:text-body">
              {data.rating && (
                <li className="flex items-center gap-2">
                  <span aria-hidden className="flex gap-0.5 text-gold">
                    {Array.from({ length: stars }, (_, index) => (
                      <Star key={index} className="size-3 fill-current lg:size-4" />
                    ))}
                  </span>
                  {data.rating.text}
                </li>
              )}
              {data.highlights?.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </SectionLayout>
  );
}
