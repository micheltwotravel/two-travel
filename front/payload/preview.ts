/*
 * Draft preview of pages lives on its own URLs: `/preview` (home), `/preview/cartagena/villas`…
 * (app/(site)/preview/[[...slug]]), for logged-in editors only. The page URLs always show the published version.
 */

export const siteUrl = process.env.SITE_URL ?? "http://localhost:3001";

/** Same rule as the Pages slug field: lowercase sections separated by `/`. */
export const slugPattern = /^[a-z0-9-]+(\/[a-z0-9-]+)*$/;

/** Slugs taken by fixed routes in app/(site)/, which win over `[[...slug]]`. */
export const reservedSlugs = ["preview"];

/** Public path: `home` → `/`, `cartagena/villas` → `/cartagena/villas`. */
export function pagePath(slug: string) {
  return slug === "home" ? "/" : `/${slug}`;
}

/** Preview path: `home` → `/preview`, `cartagena/villas` → `/preview/cartagena/villas`. */
export function previewPath(slug: string) {
  return slug === "home" ? "/preview" : `/preview/${slug}`;
}

/** Absolute preview URL for the admin (Live Preview iframe, "Preview" button), or null while the page has no slug. */
export function previewUrl(slug: unknown) {
  if (typeof slug !== "string" || !slugPattern.test(slug)) return null;
  return `${siteUrl}${previewPath(slug)}`;
}
