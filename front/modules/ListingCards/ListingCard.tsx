import Image from "next/image";
import Link from "next/link";
import { Heading, Tagline, Text } from "@/components/Typography";

/** A catalog item ready to render: the price line is already formatted with the Payload labels. */
export interface ListingCardData {
  slug: string;
  href: string;
  name: string;
  eyebrow: string;
  destination: string;
  summary?: string;
  priceLabel?: string;
  image?: { url: string; alt: string };
}

interface ListingCardProps {
  item: ListingCardData;
  headingAs: "h2" | "h3";
}

export function ListingCard({ item, headingAs }: ListingCardProps) {
  return (
    <li className="w-70 shrink-0 snap-start lg:w-auto">
      <Link href={item.href} className="focus-ring flex h-full flex-col rounded-medium">
        <div className="relative aspect-9/7 overflow-hidden rounded-medium bg-cream lg:aspect-10/7">
          {item.image && (
            <Image
              src={item.image.url}
              alt={item.image.alt}
              fill
              sizes="(min-width: 1024px) 30vw, 280px"
              className="hover-zoom object-cover"
            />
          )}
        </div>
        <Tagline as="span" className="mt-3 lg:mt-2.5">
          {item.eyebrow}
        </Tagline>
        <Heading as={headingAs} size="h3" className="hover-underline mt-2 lg:mt-3">
          {item.name}
        </Heading>
        {item.summary && (
          <Text size="small" className="mt-2.5 lg:mt-3 lg:text-body">
            {item.summary}
          </Text>
        )}
        {item.priceLabel && (
          <Text
            size="small"
            className="mt-auto pt-4 text-teal-dark in-data-[bg=night]:text-gold lg:pt-6 lg:text-body"
          >
            {item.priceLabel}
          </Text>
        )}
      </Link>
    </li>
  );
}
