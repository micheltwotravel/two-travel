import Form from "next/form";
import { cn } from "@/lib/utils";
import type { Destination } from "@/modules/HeroSearch/api";
import type { HeroSearchModule } from "@/payload-types";

type Search = NonNullable<HeroSearchModule["search"]>;
export type SearchTab = NonNullable<Search["tabs"]>[number];
export type SearchLabels = NonNullable<Search["labels"]>;

const MAX_GUESTS = 20;

export interface SearchValues {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: string;
}

const layouts = {
  // Desktop: one row inside an ivory bar, submit on the right.
  bar: {
    form: "flex h-22 overflow-hidden rounded-medium bg-ivory text-night",
    field: "flex flex-1 flex-col justify-center gap-1.5 px-5 transition-colors hover:bg-soft-cream/60 focus-within:bg-soft-cream",
    submit: "w-42 bg-gold text-control uppercase outline-none hover:bg-gold-dark hover:text-ivory focus-visible:bg-gold-dark focus-visible:text-ivory",
  },
  // Mobile panel: stacked fields, full-width submit.
  panel: {
    form: "flex flex-col",
    field: "flex flex-col gap-1.5 border-b border-line-light py-4 transition-colors focus-within:border-night",
    submit: "focus-ring press mt-8 h-12 rounded-medium bg-gold text-control uppercase hover:bg-gold-dark hover:text-ivory",
  },
} as const;

interface SearchFormProps {
  section: SearchTab["section"];
  labels: SearchLabels;
  destinations: Destination[];
  values: SearchValues;
  onChange: (patch: Partial<SearchValues>) => void;
  layout: keyof typeof layouts;
  onSubmit?: () => void;
  className?: string;
}

/**
 * GET form to the listing page of the active section, with the query params the backend accepts:
 * `/villas?destination=cartagena&checkIn=2027-01-10&checkOut=2027-01-15&guests=4`.
 * Empty fields have no `name`, so they don't end up in the URL.
 */
export function SearchForm({
  section,
  labels,
  destinations,
  values,
  onChange,
  layout,
  onSubmit,
  className,
}: SearchFormProps) {
  const styles = layouts[layout];
  const label = "text-tagline uppercase text-ink-muted";
  const control = "w-full cursor-pointer appearance-none bg-transparent text-field outline-none";

  return (
    <Form action={`/${section}`} onSubmit={onSubmit} className={cn(styles.form, className)}>
      <label className={styles.field}>
        <span className={label}>{labels.destination}</span>
        <select
          name={values.destination ? "destination" : undefined}
          value={values.destination}
          onChange={(event) => onChange({ destination: event.target.value })}
          className={control}
        >
          <option value="">{labels.anyDestination}</option>
          {destinations.map((destination) => (
            <option key={destination.slug} value={destination.slug}>
              {destination.name}
            </option>
          ))}
        </select>
      </label>

      <div className={styles.field}>
        <span aria-hidden className={label}>
          {labels.checkIn} / {labels.checkOut}
        </span>
        <DatesInput labels={labels} values={values} onChange={onChange} />
      </div>

      <label className={styles.field}>
        <span className={label}>{labels.guests}</span>
        <select
          name={values.guests ? "guests" : undefined}
          value={values.guests}
          onChange={(event) => onChange({ guests: event.target.value })}
          className={control}
        >
          <option value="">{labels.guestsPlaceholder}</option>
          {Array.from({ length: MAX_GUESTS }, (_, index) => (
            <option key={index + 1} value={index + 1}>
              {index + 1}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" className={cn("cursor-pointer font-body transition", styles.submit)}>
        {labels.submit}
      </button>
    </Form>
  );
}

const dateFormat = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });
export const formatDate = (value: string) => dateFormat.format(new Date(`${value}T00:00:00Z`));

/** The day after `value` (YYYY-MM-DD), so check-out can't be on or before check-in. */
function nextDay(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

interface DatesInputProps {
  labels: SearchLabels;
  values: SearchValues;
  onChange: (patch: Partial<SearchValues>) => void;
}

/**
 * Native date inputs (no date-picker dependency yet). They are invisible over the formatted
 * text ("Add dates" / "Jan 10 – Jan 15"); clicking each half opens the browser's picker.
 */
function DatesInput({ labels, values, onChange }: DatesInputProps) {
  const text = values.checkIn
    ? `${formatDate(values.checkIn)} – ${values.checkOut ? formatDate(values.checkOut) : (labels.checkOut ?? "")}`
    : labels.datesPlaceholder;
  const input =
    "absolute inset-y-0 w-1/2 cursor-pointer opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0";
  const openPicker = (event: React.MouseEvent<HTMLInputElement>) => {
    try {
      event.currentTarget.showPicker();
    } catch {
      // Browsers without showPicker() open it on click anyway.
    }
  };

  return (
    <div className="relative text-field">
      <span aria-hidden>{text}</span>
      <input
        type="date"
        aria-label={labels.checkIn ?? undefined}
        name={values.checkIn ? "checkIn" : undefined}
        value={values.checkIn}
        onClick={openPicker}
        onChange={(event) => {
          const checkIn = event.target.value;
          const keepCheckOut = values.checkOut && checkIn && values.checkOut > checkIn;
          onChange({ checkIn, checkOut: keepCheckOut ? values.checkOut : "" });
        }}
        className={cn(input, "left-0")}
      />
      <input
        type="date"
        aria-label={labels.checkOut ?? undefined}
        name={values.checkOut ? "checkOut" : undefined}
        value={values.checkOut}
        min={values.checkIn ? nextDay(values.checkIn) : undefined}
        onClick={openPicker}
        onChange={(event) => onChange({ checkOut: event.target.value })}
        className={cn(input, "right-0")}
      />
    </div>
  );
}
