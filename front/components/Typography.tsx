import Link from "next/link";
import { cn } from "@/lib/utils";
import type { TextWithLink } from "@/payload-types";

/*
 * Type scale from the design. The visual size and the HTML tag are independent:
 * a block can look like H1 and render <h2> (see `isFirst` in CLAUDE.md).
 */
const headingSizes = {
  display: "text-display",
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
} as const;

interface HeadingProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "p";
  size?: keyof typeof headingSizes;
  className?: string;
}

export function Heading({ children, as: Tag = "h2", size = "h2", className }: HeadingProps) {
  return <Tag className={cn("font-heading", headingSizes[size], className)}>{children}</Tag>;
}

interface TaglineProps {
  children: React.ReactNode;
  as?: "p" | "span";
  className?: string;
}

/** Small uppercase label above headings. Gold on night sections. */
export function Tagline({ children, as: Tag = "p", className }: TaglineProps) {
  return (
    <Tag className={cn("font-body text-tagline uppercase in-data-[bg=night]:text-gold", className)}>{children}</Tag>
  );
}

const textSizes = {
  body: "text-body",
  small: "text-small",
} as const;

interface TextProps {
  children: React.ReactNode;
  as?: "p" | "span" | "div";
  size?: keyof typeof textSizes;
  className?: string;
}

export function Text({ children, as: Tag = "p", size = "body", className }: TextProps) {
  return <Tag className={cn("font-body", textSizes[size], className)}>{children}</Tag>;
}

interface LinkedTextProps {
  /** Renders nothing without text; the link is left out without label and URL. */
  value?: TextWithLink | null;
  as?: "p" | "span";
  className?: string;
}

/** "Anything else? Ask a concierge." — a sentence and an underlined inline link (gold on night). */
export function LinkedText({ value, as: Tag = "p", className }: LinkedTextProps) {
  if (!value?.text) return null;
  const { link } = value;

  return (
    <Tag className={cn("font-body", className)}>
      {value.text}
      {link?.label && link.url && (
        <>
          {" "}
          <Link
            href={link.url}
            className="focus-ring rounded-small underline underline-offset-4 transition-colors hover:decoration-transparent in-data-[bg=night]:text-gold"
            {...(link.newTab && { target: "_blank", rel: "noopener noreferrer" })}
          >
            {link.label}
          </Link>
        </>
      )}
    </Tag>
  );
}
