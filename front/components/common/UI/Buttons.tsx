import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Cta } from "@/types/cms";

/*
 * Colors adapt to the section they sit in: inside a `SectionLayout` with background "night"
 * (`data-bg="night"`), outlined and link buttons switch to gold.
 * Mobile: 34px tall, 12px text, full width. From lg: 52px tall, body text, auto width.
 */
const box = "h-8.5 w-full px-4.5 lg:h-13 lg:w-auto lg:px-7 rounded-small border";

const outlinedColors = cn(
  "border-night text-night hover:bg-night hover:text-ivory",
  "in-data-[bg=night]:border-gold in-data-[bg=night]:text-gold",
  "in-data-[bg=night]:hover:bg-gold in-data-[bg=night]:hover:text-night",
);

const styles = {
  primary: cn(box, "border-gold bg-gold text-night hover:border-gold-dark hover:bg-gold-dark hover:text-ivory"),
  outlined: cn(box, outlinedColors),
  // Outlined box on mobile (as in the design); underlined text link with an arrow from lg.
  link: cn(
    box,
    outlinedColors,
    "lg:h-auto lg:gap-2 lg:border-0 lg:px-0 lg:text-teal-dark lg:underline lg:underline-offset-8",
    "lg:hover:bg-transparent lg:hover:text-night",
    "lg:in-data-[bg=night]:text-gold lg:in-data-[bg=night]:hover:bg-transparent lg:in-data-[bg=night]:hover:text-ivory",
  ),
} as const;

type ButtonStyle = keyof typeof styles;

/** Classes of a CTA style, for elements that must look like a button but aren't a link (e.g. a form submit). */
export function buttonClasses(style?: Cta["style"]) {
  // "secondary" is not designed yet; it and any unknown value fall back to primary.
  const resolved: ButtonStyle = style && style in styles ? (style as ButtonStyle) : "primary";
  return cn(
    "inline-flex shrink-0 items-center justify-center font-body text-control uppercase transition-colors lg:text-body",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
    styles[resolved],
  );
}

interface ButtonProps {
  cta: Cta;
  className?: string;
}

export function Button({ cta, className }: ButtonProps) {
  return (
    <Link
      href={cta.href}
      className={cn(buttonClasses(cta.style), className)}
      {...(cta.openInNewTab && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {cta.label}
      {cta.style === "link" && <ArrowRight aria-hidden className="hidden size-5 lg:block" />}
    </Link>
  );
}
