"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { PillTabs } from "@/components/Pills";
import type { Destination } from "@/modules/HeroSearch/api";
import { formatDate, SearchForm, type SearchLabels, type SearchTab, type SearchValues } from "@/modules/HeroSearch/SearchForm";

interface SearchBarProps {
  /** At least one. */
  tabs: SearchTab[];
  labels: SearchLabels;
  destinations: Destination[];
}

/**
 * Desktop: section tabs + inline search bar.
 * Mobile: a compact card that opens the same form in a full-screen panel (not in the design; assumed).
 */
export function SearchBar({ tabs: searchTabs, labels, destinations }: SearchBarProps) {
  const [tab, setTab] = useState(0);
  const [values, setValues] = useState<SearchValues>({ destination: "", checkIn: "", checkOut: "", guests: "" });
  const [panelOpen, setPanelOpen] = useState(false);

  const formProps = {
    section: searchTabs[tab]?.section ?? searchTabs[0].section,
    labels,
    destinations,
    values,
    onChange: (patch: Partial<SearchValues>) => setValues((current) => ({ ...current, ...patch })),
  };

  const tabs = searchTabs.length > 1 && (
    <PillTabs
      tabs={searchTabs.map(({ label, section }) => ({ key: section, label }))}
      active={tab}
      onSelect={setTab}
    />
  );

  const destinationName = destinations.find((d) => d.slug === values.destination)?.name;
  const summary = [
    destinationName ?? labels.anyDestination,
    values.checkIn
      ? `${formatDate(values.checkIn)} – ${values.checkOut ? formatDate(values.checkOut) : (labels.checkOut ?? "")}`
      : labels.datesPlaceholder,
    values.guests ? `${values.guests} ${labels.guests ?? ""}` : labels.guests,
  ].join(" · ");

  return (
    <>
      <div className="hidden lg:block">
        {tabs}
        <SearchForm {...formProps} layout="bar" className="mt-element max-w-246" />
      </div>

      <button
        type="button"
        onClick={() => setPanelOpen(true)}
        className="group/card focus-ring press w-full cursor-pointer overflow-hidden rounded-medium bg-ivory text-left text-night transition lg:hidden"
      >
        <span className="block px-3.5 py-3">
          <span className="block text-tagline uppercase text-ink-muted">{labels.mobileTitle}</span>
          <span className="mt-1 block truncate text-control">{summary}</span>
        </span>
        <span className="flex h-12 items-center justify-center bg-gold text-control uppercase transition-colors group-hover/card:bg-gold-dark group-hover/card:text-ivory">{labels.mobileSubmit}</span>
      </button>

      {/* Portaled to <body> so the panel doesn't inherit the hero's night-section colors. */}
      {panelOpen &&
        createPortal(
          <dialog
            ref={(dialog) => {
              if (dialog && !dialog.open) dialog.showModal();
            }}
            onClose={() => setPanelOpen(false)}
            aria-label={labels.mobileTitle ?? undefined}
            className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ivory px-gutter pt-6 pb-10 text-night lg:hidden"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                aria-label={labels.close ?? undefined}
                className="focus-ring -mr-2 cursor-pointer rounded-small p-2 transition-opacity hover:opacity-70"
              >
                <X aria-hidden className="size-6" />
              </button>
            </div>
            {tabs}
            <SearchForm {...formProps} layout="panel" className="mt-6" onSubmit={() => setPanelOpen(false)} />
          </dialog>,
          document.body,
        )}
    </>
  );
}
