import { Button } from "@/components/Button";
import { SectionHeader } from "@/components/SectionHeader";
import { SectionLayout } from "@/components/SectionLayout";
import { Text } from "@/components/Typography";
import { getDestinations, getListing, type ListingItem } from "@/modules/ListingCards/api";
import type { ListingCardData } from "@/modules/ListingCards/ListingCard";
import { ListingBrowser } from "@/modules/ListingCards/ListingBrowser";
import type { ModuleProps } from "@/modules/RenderModules";
import type { ListingCardsModule } from "@/payload-types";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const priceTemplates = {
  night: "perNight",
  person: "perPerson",
  boat: "perBoat",
  group: "perGroup",
} as const;

/** "From {price} / night" with the amount, or the on-request label. Empty label = no price line. */
function priceLabel(item: ListingItem, labels: ListingCardsModule["priceLabels"]) {
  if (!item.price) return labels?.onRequest || undefined;
  const template = labels?.[priceTemplates[item.price.unit]];
  return template ? template.replace("{price}", usd.format(item.price.amountUsd)) : undefined;
}

export async function ListingCards({ data, isFirst }: ModuleProps<ListingCardsModule>) {
  // Cards are catalog data from the backend; texts and labels come from Payload.
  const [destinations, ...listings] = await Promise.all([
    data.filterByDestination ? getDestinations() : [],
    ...data.sources.map((source) => getListing(source.section)),
  ]);

  const tabs = data.sources
    .map((source, index) => ({
      key: source.section,
      label: source.label,
      items: listings[index].map((item): ListingCardData => ({ ...item, priceLabel: priceLabel(item, data.priceLabels) })),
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
        {ctaPlacement === "header" && <Button link={data.cta} className="hidden lg:inline-flex" />}
      </div>

      <ListingBrowser
        tabs={tabs}
        filters={destinations}
        allLabel={data.allLabel}
        limit={data.limit === "6" ? 6 : 3}
        headingAs={isFirst ? "h2" : "h3"}
        controlsCta={ctaPlacement === "controls" ? data.cta : undefined}
      />

      {data.note && (
        <div className="mt-block flex items-center justify-between gap-8 border-t border-line-light pt-5 lg:pt-4">
          <Text size="small" className="lg:text-body">
            {data.note}
          </Text>
          <Button link={data.cta} className="hidden lg:inline-flex" />
        </div>
      )}

      <Button link={data.cta} className="mt-element lg:hidden" />
    </SectionLayout>
  );
}
