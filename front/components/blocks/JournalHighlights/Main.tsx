import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SectionLayout } from "@/components/common/SectionLayout";
import { Button } from "@/components/common/UI/Buttons";
import { Heading, Tagline } from "@/components/common/UI/Typography";
import type { BlockProps } from "@/types/blocks";
import type { JournalHighlightsBlock } from "@/types/JournalHighlightsBlock";

export function JournalHighlights({ data, isFirst }: BlockProps<JournalHighlightsBlock>) {
  return (
    <SectionLayout background={data.background}>
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-8">
        <SectionHeader tagline={data.tagline} title={data.title} isFirst={isFirst} />
        {data.cta && <Button cta={data.cta} className="hidden lg:inline-flex" />}
      </div>

      {/* Mobile: list with thumbnails. Desktop: three cards. */}
      <ul className="mt-8 flex flex-col gap-6 lg:mt-19 lg:grid lg:grid-cols-3 lg:gap-8">
        {data.articles.map((article) => (
          <li key={article.href}>
            <Link href={article.href} className="group flex gap-4 lg:flex-col lg:gap-0">
              <div className="relative h-27.5 w-26 shrink-0 overflow-hidden rounded-medium bg-cream lg:aspect-10/7 lg:h-auto lg:w-full">
                <Image
                  src={article.image.url}
                  alt={article.image.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 104px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="pt-5 lg:pt-0">
                {article.category && (
                  <Tagline as="span" className="block lg:mt-2.5">
                    {article.category}
                  </Tagline>
                )}
                <Heading as={isFirst ? "h2" : "h3"} size="h3" className="mt-2 lg:mt-3">
                  {article.title}
                </Heading>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {data.cta && <Button cta={data.cta} className="mt-7 lg:hidden" />}
    </SectionLayout>
  );
}
