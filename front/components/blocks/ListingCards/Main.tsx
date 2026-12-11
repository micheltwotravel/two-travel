import type { ListingCardData } from "@/components/blocks/ListingCards/ListingCard";
import { ListingBrowser } from "@/components/blocks/ListingCards/ListingBrowser";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SectionLayout } from "@/components/common/SectionLayout";
import { Button } from "@/components/common/UI/Buttons";
import { Text } from "@/components/common/UI/Typography";
import { getDestinations, getListing } from "@/lib/api";
import { getGlobal } from "@/lib/cms";
import type { BlockProps } from "@/types/blocks";
import type { ListingItem } from "@/types/catalog";
import type { Global } from "@/types/cms";
import type { ListingCardsBlock } from "@/types/ListingCardsBlock";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const priceTemplates = {
  night: "perNight",
  person: "perPerson",
  boat: "perBoat",
  group: "perGroup",
} as const;

function priceLabel(item: ListingItem, labels: Global["priceLabels"]) {
  if (!item.price) return labels.onRequest;
  return labels[priceTemplates[item.price.unit]].replace("{price}", usd.format(item.price.amountUsd));
}

export async function ListingCards({ data, isFirst }: BlockProps<ListingCardsBlock>) {
  // Cards are catalog data from the backend; texts and labels come from the CMS.
  const [global, destinations, ...listings] = await Promise.all([
    getGlobal(),
    data.filterByDestination ? getDestinations() : [],
    ...data.sources.map((source) => getListing(source.section)),
  ]);

  const tabs = data.sources
    .map((source, index) => ({
      key: source.section,
      label: source.label,
      items: listings[index].map((item): ListingCardData => ({ ...item, priceLabel: priceLabel(item, global.priceLabels) })),
    }))
    .filter((tab) => tab.items.length > 0);

  if (tabs.length === 0) return null;

  // Same rule ListingBrowser uses to show the tabs/filters row (filters are per tab; the first tab is the initial one).
  const filterCount = destinations.filter((d) => tabs[0].items.some((item) => item.destination === d.slug)).length;
  const hasControls = tabs.length > 1 || filterCount > 1;
  // Desktop CTA position, as in the design: next to the note, else next to the tabs/filters, else next to the header.
  const ctaPlacement = data.note ? "note" : hasControls ? "controls" : "header";

  return (
    <SectionLayout background={data.background}>
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-8">
        <SectionHeader tagline={data.tagline} title={data.title} intro={data.intro} isFirst={isFirst} />
        {data.cta && ctaPlacement === "header" && <Button cta={data.cta} className="hidden lg:inline-flex" />}
      </div>

      <ListingBrowser
        tabs={tabs}
        filters={destinations}
        allLabel={data.allLabel}
        limit={data.limit === 6 ? 6 : 3}
        headingAs={isFirst ? "h2" : "h3"}
        controlsCta={ctaPlacement === "controls" ? data.cta : undefined}
      />

      {data.note && (
        <div className="mt-7 flex items-center justify-between gap-8 border-t border-line-light pt-5 lg:mt-19 lg:pt-4">
          <Text size="small" className="lg:text-body">
            {data.note}
          </Text>
          {data.cta && <Button cta={data.cta} className="hidden lg:inline-flex" />}
        </div>
      )}

      {data.cta && <Button cta={data.cta} className="mt-6 lg:hidden" />}
    </SectionLayout>
  );
}
