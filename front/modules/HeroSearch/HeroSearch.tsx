import { Star } from "lucide-react";
import { Media } from "@/components/Media";
import { SectionLayout } from "@/components/SectionLayout";
import { Heading, Tagline, Text } from "@/components/Typography";
import { getDestinations } from "@/modules/HeroSearch/api";
import { SearchBar } from "@/modules/HeroSearch/SearchBar";
import type { ModuleProps } from "@/modules/RenderModules";
import type { HeroSearchModule } from "@/payload-types";

export async function HeroSearch({ data, isFirst }: ModuleProps<HeroSearchModule>) {
  const tabs = data.search?.tabs ?? [];
  // Destinations are catalog data from the backend, not CMS content.
  const destinations = tabs.length ? await getDestinations() : [];
  const stars = Math.min(5, Math.max(1, Math.round(data.rating?.stars ?? 5)));
  const hasTrustRow = data.rating?.text || data.highlights?.length;

  return (
    <SectionLayout background="night" spacing="none" className="relative isolate overflow-hidden">
      <Media media={data.image} fill priority={isFirst} sizes="100vw" className="-z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-night/50" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-night/60" />

      {/* pt-46 leaves room for the navbar, which sits over the hero. */}
      <div className="flex flex-col pt-46 pb-block lg:min-h-svh">
        <div className="max-w-208">
          {data.tagline && <Tagline>{data.tagline}</Tagline>}
          <Heading as={isFirst ? "h1" : "h2"} size="display" className="mt-4 lg:mt-2.5">
            {data.title}
          </Heading>
          {data.subtitle && <Text className="mt-4">{data.subtitle}</Text>}
        </div>

        <div className="mt-block lg:mt-auto lg:pt-block">
          {tabs.length > 0 && <SearchBar tabs={tabs} labels={data.search?.labels ?? {}} destinations={destinations} />}

          {hasTrustRow && (
            <ul className="mt-element flex flex-col gap-1 text-small lg:flex-row lg:flex-wrap lg:gap-x-5 lg:text-body">
              {data.rating?.text && (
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
                <li key={highlight.id ?? highlight.text}>{highlight.text}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </SectionLayout>
  );
}
