import { cn } from "@/lib/utils";

const columns = {
  3: "lg:grid-cols-3",
  5: "lg:grid-cols-5",
} as const;

interface CardRowProps {
  children: React.ReactNode;
  columns?: keyof typeof columns;
  className?: string;
}

/**
 * List of cards: a horizontal scroll that bleeds to the screen edge on mobile (cards set their own
 * mobile width, e.g. `w-70 shrink-0 snap-start lg:w-auto`), a grid from lg.
 */
export function CardRow({ children, columns: count = 3, className }: CardRowProps) {
  return (
    <ul
      className={cn(
        "-mx-gutter flex snap-x snap-mandatory scroll-px-gutter gap-4 overflow-x-auto px-gutter scrollbar-none",
        "lg:mx-0 lg:grid lg:gap-x-8 lg:gap-y-block lg:overflow-visible lg:px-0",
        columns[count] ?? columns[3],
        className,
      )}
    >
      {children}
    </ul>
  );
}
