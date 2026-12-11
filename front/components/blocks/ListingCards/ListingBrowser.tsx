"use client";

import { useState } from "react";
import { type ListingCardData, ListingCard } from "@/components/blocks/ListingCards/ListingCard";
import { CardRow } from "@/components/common/CardRow";
import { Button } from "@/components/common/UI/Buttons";
import { Pill, PillGroup, PillTabs } from "@/components/common/UI/Pills";
import { cn } from "@/lib/utils";
import type { Cta } from "@/types/cms";

interface ListingBrowserProps {
  tabs: { key: string; label: string; items: ListingCardData[] }[];
  /** Destination pills; empty = no filtering. */
  filters: { slug: string; name: string }[];
  allLabel?: string;
  limit: number;
  headingAs: "h2" | "h3";
  /** Desktop CTA next to the tabs/filters row (the block decides where its CTA goes). */
  controlsCta?: Cta;
}

/** Tabs (one per catalog section) and destination filters over the cards. Filtering is client-side. */
export function ListingBrowser({ tabs, filters, allLabel, limit, headingAs, controlsCta }: ListingBrowserProps) {
  const [tab, setTab] = useState(0);
  const [destination, setDestination] = useState("");

  const items = tabs[tab].items.filter((item) => !destination || item.destination === destination);
  const visibleFilters = filters.filter((filter) => tabs[tab].items.some((item) => item.destination === filter.slug));
  const hasControls = tabs.length > 1 || visibleFilters.length > 1;

  return (
    <>
      {hasControls && (
        <div className="mt-8 flex items-end justify-between gap-8 lg:mt-19">
          <div className="flex min-w-0 flex-col gap-4">
            {tabs.length > 1 && (
              <PillTabs
                tabs={tabs}
                active={tab}
                onSelect={(index) => {
                  setTab(index);
                  setDestination("");
                }}
              />
            )}
            {visibleFilters.length > 1 && (
              <PillGroup>
                <Pill label={allLabel ?? ""} active={!destination} onClick={() => setDestination("")} />
                {visibleFilters.map((filter) => (
                  <Pill
                    key={filter.slug}
                    label={filter.name}
                    active={destination === filter.slug}
                    onClick={() => setDestination(filter.slug)}
                  />
                ))}
              </PillGroup>
            )}
          </div>
          {controlsCta && <Button cta={controlsCta} className="hidden lg:inline-flex" />}
        </div>
      )}

      <CardRow className={cn(hasControls ? "mt-8" : "mt-9 lg:mt-19")}>
        {items.slice(0, limit).map((item) => (
          <ListingCard key={item.slug} item={item} headingAs={headingAs} />
        ))}
      </CardRow>
    </>
  );
}
