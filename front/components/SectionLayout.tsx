import { cn } from "@/lib/utils";

/*
 * The `[[data-bg=…]+&]:pt-0` class: when the previous section has the same background,
 * drop the top padding so the spacing between them is not doubled.
 */
const backgrounds = {
  ivory: "bg-ivory text-night [[data-bg=ivory]+&]:pt-0",
  cream: "bg-cream text-night [[data-bg=cream]+&]:pt-0",
  "soft-cream": "bg-soft-cream text-night [[data-bg=soft-cream]+&]:pt-0",
  night: "bg-night text-ivory [[data-bg=night]+&]:pt-0",
} as const;

const widths = {
  contained: "mx-auto max-w-content px-gutter",
  full: "",
} as const;

const spacings = {
  default: "py-section",
  none: "",
} as const;

interface SectionLayoutProps {
  children: React.ReactNode;
  /** The module's `background` select from Payload. */
  background?: string | null;
  width?: keyof typeof widths;
  spacing?: keyof typeof spacings;
  as?: "section" | "div";
  id?: string;
  className?: string;
}

export function SectionLayout({
  children,
  background = "ivory",
  width = "contained",
  spacing = "default",
  as: Tag = "section",
  id,
  className,
}: SectionLayoutProps) {
  // Empty or unknown values from the CMS fall back to the defaults.
  const bg = background && background in backgrounds ? (background as keyof typeof backgrounds) : "ivory";

  return (
    <Tag
      id={id}
      data-bg={bg}
      className={cn(spacings[spacing] ?? spacings.default, backgrounds[bg], className)}
    >
      <div className={widths[width] ?? widths.contained}>{children}</div>
    </Tag>
  );
}
