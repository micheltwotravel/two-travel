import { cacheLife, cacheTag } from "next/cache";
import type { ListingCardsModule } from "@/payload-types";

/*
 * Catalog cards (villas, boats, experiences, services) and destinations from the Two Travel backend
 * (`back/`), not from Payload. Without BACKEND_API_URL, or when the backend fails, lists are empty
 * and the module hides itself.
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

export type CatalogSection = ListingCardsModule["sources"][number]["section"];

export interface Destination {
  slug: string;
  name: string;
  country: string;
}

/** A villa, boat, experience or service as shown on a card. */
export interface ListingItem {
  slug: string;
  href: string;
  name: string;
  /** "Cartagena · Old Town" */
  eyebrow: string;
  destination: string;
  /** Short line under the name ("Full day · Lunch included"). */
  summary?: string;
  /** Missing = price on request. */
  price?: { amountUsd: number; unit: "night" | "person" | "boat" | "group" };
  image?: { url: string; alt: string };
}

async function request<T>(path: string): Promise<T> {
  const res = await fetch(`${baseUrl}/v1${path}`).catch((error: unknown) => {
    throw isConnectionRefused(error) ? new Error(UNREACHABLE) : error;
  });
  if (!res.ok) throw new Error(`Backend ${path} responded ${res.status}`);
  return res.json() as Promise<T>;
}

/** Runs a backend read; any failure becomes `fallback`, so a page never breaks because of the API. */
async function safely<T>(name: string, read: () => Promise<T>, fallback: T): Promise<T> {
  if (!baseUrl) return fallback;
  try {
    return await read();
  } catch (error) {
    // Backend not running in development: one short line, not a stack trace on every render.
    if (process.env.NODE_ENV === "development" && error instanceof Error && error.message === UNREACHABLE) {
      if (!warnedUnreachable) console.warn(`[ListingCards] Backend unreachable at ${baseUrl}: no catalog cards.`);
      warnedUnreachable = true;
    } else {
      console.error(`[ListingCards] ${name} failed`, error);
    }
    return fallback;
  }
}

/** Backend photo paths like `/v1/media/:id` are relative to the API. */
const absolute = (url: string) => (url.startsWith("/") ? `${baseUrl}${url}` : url);

async function fetchDestinations() {
  "use cache";
  cacheTag("destinations");
  cacheLife("hours");
  const { items } = await request<{ items: Destination[] }>("/destinations");
  return items;
}

/** Published destinations, in the backend's order. */
export async function getDestinations(): Promise<Destination[]> {
  return safely("getDestinations", fetchDestinations, []);
}

interface VillaCard {
  slug: string;
  path: string;
  name: string;
  eyebrow: string;
  destination: string;
  fromNightlyUsd: number;
  photo: { url: string; alt: string } | null;
}

interface ExperienceCard {
  slug: string;
  path: string;
  name: string;
  eyebrow: string;
  durationLabel: string;
  priceOnRequest: boolean;
  fromPriceUsd: number;
  pricingUnit: "per_person" | "per_boat" | "per_group";
  photo: { url: string; alt: string } | null;
}

const experienceKinds = { boats: "boat", experiences: "experience", services: "service" } as const;
const pricingUnits = { per_person: "person", per_boat: "boat", per_group: "group" } as const;

async function fetchListing(section: CatalogSection, limit: number): Promise<ListingItem[]> {
  "use cache";
  cacheTag(`listing:${section}`);
  cacheLife("hours");

  if (section === "villas") {
    const { items } = await request<{ items: VillaCard[] }>(`/villas?limit=${limit}`);
    return items.map((villa) => ({
      slug: villa.slug,
      href: villa.path,
      name: villa.name,
      eyebrow: villa.eyebrow,
      destination: villa.destination,
      // The villa card has no short description yet (backend request pending).
      price: { amountUsd: villa.fromNightlyUsd, unit: "night" },
      image: villa.photo ? { url: absolute(villa.photo.url), alt: villa.photo.alt } : undefined,
    }));
  }

  const { items } = await request<{ items: (ExperienceCard & { destination?: string })[] }>(
    `/experiences?kind=${experienceKinds[section]}&limit=${limit}`,
  );
  return items.map((experience) => ({
    slug: experience.slug,
    href: experience.path,
    name: experience.name,
    eyebrow: experience.eyebrow,
    // The experience card has no destination slug yet; the eyebrow starts with its name.
    destination: experience.destination ?? "",
    summary: experience.durationLabel || undefined,
    price: experience.priceOnRequest
      ? undefined
      : { amountUsd: experience.fromPriceUsd, unit: pricingUnits[experience.pricingUnit] },
    image: experience.photo ? { url: absolute(experience.photo.url), alt: experience.photo.alt } : undefined,
  }));
}

/** Cards of one catalog section, in the backend's recommended order. */
export async function getListing(section: CatalogSection, limit = 24): Promise<ListingItem[]> {
  return safely(`getListing(${section})`, () => fetchListing(section, limit), []);
}
