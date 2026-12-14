import Link from "next/link";
import { pagePath } from "@/payload/preview";

/**
 * Shown on the preview URLs, to editors (not visitors), so its text is not a Payload field.
 * `data-bg="night"` gives the link the night-section colors and focus ring.
 */
export function PreviewBanner({ slug }: { slug: string }) {
  return (
    <div role="status" data-bg="night" className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-gutter">
      <p className="rounded-rounded bg-night px-5 py-2.5 font-body text-small text-ivory">
        Draft preview ·{" "}
        <Link
          href={pagePath(slug)}
          className="focus-ring rounded-small text-gold underline underline-offset-4 transition-colors hover:decoration-transparent"
        >
          View published page
        </Link>
      </p>
    </div>
  );
}
