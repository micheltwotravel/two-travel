import { cacheLife, cacheTag } from "next/cache";

/*
 * Destinations of the search, from the Two Travel backend (`back/`), not from Payload.
 * Without BACKEND_API_URL, or when the backend fails, the list is empty and the page still renders.
 */
const baseUrl = process.env.BACKEND_API_URL;

/*
 * Errors thrown inside "use cache" reach the caller re-created, without their `cause`, so a refused
 * connection is detected inside and rethrown with this message.
 */
const UNREACHABLE = "Backend unreachable";
let warnedUnreachable = false;

/** fetch() rejects with `cause.code` ECONNREFUSED when nothing listens at BACKEND_API_URL. */
const isConnectionRefused = (error: unknown) =>
  error instanceof TypeError && (error.cause as { code?: string } | undefined)?.code === "ECONNREFUSED";

export interface Destination {
  slug: string;
  name: string;
  country: string;
}

async function fetchDestinations() {
  "use cache";
  cacheTag("destinations");
  cacheLife("hours");

  const res = await fetch(`${baseUrl}/v1/destinations`).catch((error: unknown) => {
    throw isConnectionRefused(error) ? new Error(UNREACHABLE) : error;
  });
  if (!res.ok) throw new Error(`Backend /destinations responded ${res.status}`);
  const { items } = (await res.json()) as { items: Destination[] };
  return items;
}

/** Published destinations, in the backend's order. */
export async function getDestinations(): Promise<Destination[]> {
  if (!baseUrl) return [];
  try {
    return await fetchDestinations();
  } catch (error) {
    // Backend not running in development: one short line, not a stack trace on every render.
    if (process.env.NODE_ENV === "development" && error instanceof Error && error.message === UNREACHABLE) {
      if (!warnedUnreachable) console.warn(`[HeroSearch] Backend unreachable at ${baseUrl}: no destinations.`);
      warnedUnreachable = true;
    } else {
      console.error("[HeroSearch] getDestinations failed", error);
    }
    return [];
  }
}
