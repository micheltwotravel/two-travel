import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Link as LinkFields } from "@/payload-types";

/*
 * Colors adapt to the section they sit in: inside a `SectionLayout` with background "night"
 * (`data-bg="night"`), outlined and link buttons switch to gold.
 * Text 12 → 14px (text-control). Mobile: 34px tall, full width. From lg: 52px tall, auto width.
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

/** Classes of a link style, for elements that must look like a button but aren't a link (e.g. a form submit). */
export function buttonClasses(style?: LinkFields["style"]) {
  // Empty or unknown values fall back to primary.
  const resolved: ButtonStyle = style && style in styles ? style : "primary";
  return cn(
    "group/button inline-flex shrink-0 items-center justify-center font-body text-control uppercase transition",
    "focus-ring press",
    styles[resolved],
  );
}

interface ButtonProps {
  /** A `link` field from Payload. Renders nothing without label and URL. */
  link?: LinkFields | null;
  className?: string;
}

export function Button({ link, className }: ButtonProps) {
  if (!link?.label || !link.url) return null;

  return (
    <Link
      href={link.url}
      className={cn(buttonClasses(link.style), className)}
      {...(link.newTab && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {link.label}
      {link.style === "link" && (
        <ArrowRight
          aria-hidden
          className="hidden size-5 transition-transform motion-safe:group-hover/button:translate-x-1 lg:block"
        />
      )}
    </Link>
  );
}
