"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { CardRow } from "@/components/CardRow";
import { Pill, PillGroup, PillTabs } from "@/components/Pills";
import { cn } from "@/lib/utils";
import { type ListingCardData, ListingCard } from "@/modules/ListingCards/ListingCard";
import type { Link } from "@/payload-types";

interface ListingBrowserProps {
  tabs: { key: string; label: string; items: ListingCardData[] }[];
  /** Destination pills; empty = no filtering. */
  filters: { slug: string; name: string }[];
  allLabel?: string | null;
  limit: number;
  headingAs: "h2" | "h3";
  /** Desktop CTA next to the tabs/filters row (the module decides where its CTA goes). */
  controlsCta?: Link;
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
        <div className="mt-block flex items-end justify-between gap-8">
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
          <Button link={controlsCta} className="hidden lg:inline-flex" />
        </div>
      )}

      <CardRow className={cn(hasControls ? "mt-element" : "mt-block")}>
        {items.slice(0, limit).map((item) => (
          <ListingCard key={item.slug} item={item} headingAs={headingAs} />
        ))}
      </CardRow>
    </>
  );
}
