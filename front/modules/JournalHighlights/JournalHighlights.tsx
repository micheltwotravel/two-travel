import Link from "next/link";
import { Button } from "@/components/Button";
import { Media } from "@/components/Media";
import { SectionHeader } from "@/components/SectionHeader";
import { SectionLayout } from "@/components/SectionLayout";
import { Heading, Tagline } from "@/components/Typography";
import type { ModuleProps } from "@/modules/RenderModules";
import type { JournalHighlightsModule } from "@/payload-types";

export function JournalHighlights({ data, isFirst }: ModuleProps<JournalHighlightsModule>) {
  return (
    <SectionLayout background={data.background}>
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-8">
        <SectionHeader tagline={data.tagline} title={data.title} isFirst={isFirst} />
        <Button link={data.cta} className="hidden lg:inline-flex" />
      </div>

      {/* Mobile: list with thumbnails. Desktop: three cards. */}
      <ul className="mt-block flex flex-col gap-6 lg:grid lg:grid-cols-3 lg:gap-8">
        {data.articles.map((article, index) => (
          <li key={article.id ?? index}>
            <Link href={article.url} className="focus-ring flex gap-4 rounded-medium lg:flex-col lg:gap-0">
              <div className="relative h-27.5 w-26 shrink-0 overflow-hidden rounded-medium bg-cream lg:aspect-10/7 lg:h-auto lg:w-full">
                <Media
                  media={article.image}
                  fill
                  sizes="(min-width: 1024px) 30vw, 104px"
                  className="hover-zoom object-cover"
                />
              </div>
              <div className="pt-5 lg:pt-0">
                {article.category && (
                  <Tagline as="span" className="block lg:mt-2.5">
                    {article.category}
                  </Tagline>
                )}
                <Heading as={isFirst ? "h2" : "h3"} size="h3" className="hover-underline mt-2 lg:mt-3">
                  {article.title}
                </Heading>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <Button link={data.cta} className="mt-element lg:hidden" />
    </SectionLayout>
  );
}
