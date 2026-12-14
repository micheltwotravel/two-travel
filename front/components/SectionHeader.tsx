import { Heading, Tagline, Text } from "@/components/Typography";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  tagline?: string | null;
  title: string;
  intro?: string | null;
  /** First block of the page: the title is the page <h1>. */
  isFirst?: boolean;
  align?: "left" | "center";
  className?: string;
}

/** Tagline + H2-sized title + intro: the header most blocks open with. */
export function SectionHeader({ tagline, title, intro, isFirst = false, align = "left", className }: SectionHeaderProps) {
  return (
    <div className={cn("max-w-208", align === "center" && "mx-auto text-center", className)}>
      {tagline && <Tagline className="mb-3">{tagline}</Tagline>}
      <Heading as={isFirst ? "h1" : "h2"} size="h2">
        {title}
      </Heading>
      {intro && <Text className="mt-4">{intro}</Text>}
    </div>
  );
}
