"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/*
 * Rounded pills for tabs (switch between sections of content) and filters (narrow a list).
 * Same look from lg (52px tall, body text); on mobile tabs are 44px / 16px and filters 36px / 12px.
 * Colors adapt to the section: inside a `SectionLayout` with background "night" they invert.
 * Pills are presentational: the block's client component owns the state and passes `active` + `onClick`
 * (or uses PillTabs, which adds keyboard navigation).
 */
const kinds = {
  tab: "h-11 px-5.5 text-body",
  filter: "h-9 px-3.5 text-control",
} as const;

const states = {
  active: "border-night bg-night text-ivory in-data-[bg=night]:border-ivory in-data-[bg=night]:bg-ivory in-data-[bg=night]:text-night",
  inactive: cn(
    "border-night text-night hover:bg-night/10",
    "in-data-[bg=night]:border-line-light in-data-[bg=night]:text-ivory in-data-[bg=night]:hover:bg-ivory/10",
  ),
} as const;

type PillKind = keyof typeof kinds;

interface PillProps extends Omit<React.ComponentProps<"button">, "type"> {
  label: string;
  active?: boolean;
  kind?: PillKind;
}

export function Pill({ label, active = false, kind = "filter", className, ...props }: PillProps) {
  const a11y = kind === "tab" ? { role: "tab", "aria-selected": active } : { "aria-pressed": active };

  return (
    <button
      type="button"
      {...a11y}
      {...props}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-rounded border font-body whitespace-nowrap transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
        "lg:h-13 lg:px-7 lg:text-body",
        kinds[kind] ?? kinds.filter,
        active ? states.active : states.inactive,
        className,
      )}
    >
      {label}
    </button>
  );
}

interface PillGroupProps {
  children: React.ReactNode;
  kind?: PillKind;
  /** Accessible name of the group, e.g. the CMS label of the filter ("Destinations"). */
  label?: string;
  className?: string;
}

/**
 * Row of pills with 8px gaps. On mobile it scrolls horizontally and bleeds to the screen edge
 * (as in the design); from lg it wraps inside the content width.
 */
export function PillGroup({ children, kind = "filter", label, className }: PillGroupProps) {
  return (
    <div
      role={kind === "tab" ? "tablist" : "group"}
      aria-label={label}
      className={cn(
        "-mx-gutter flex gap-2 overflow-x-auto px-gutter scrollbar-none",
        "lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

interface PillTabsProps {
  tabs: { key: string; label: string }[];
  active: number;
  onSelect: (index: number) => void;
  label?: string;
  className?: string;
}

/** Tab pills with roving focus: arrow keys move between tabs and select them. */
export function PillTabs({ tabs, active, onSelect, label, className }: PillTabsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (index + step + tabs.length) % tabs.length;
    onSelect(next);
    refs.current[next]?.focus();
  }

  return (
    <PillGroup kind="tab" label={label} className={className}>
      {tabs.map((tab, index) => (
        <Pill
          key={tab.key}
          ref={(el) => {
            refs.current[index] = el;
          }}
          kind="tab"
          label={tab.label}
          active={index === active}
          tabIndex={index === active ? 0 : -1}
          onClick={() => onSelect(index)}
          onKeyDown={(event) => onKeyDown(event, index)}
        />
      ))}
    </PillGroup>
  );
}
