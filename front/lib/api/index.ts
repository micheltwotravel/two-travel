import { cacheLife, cacheTag } from "next/cache";
import { mockDestinations, mockListings } from "@/lib/api/mock";
import type { CatalogSection, Destination, ListingItem } from "@/types/catalog";

/*
 * Client for the Two Travel backend (`back/`): catalog data (destinations, villas, experiences…).
 * Content written by editors comes from the CMS (`lib/cms/`), not from here.
 * Without BACKEND_API_URL: mock data in development, empty lists in production.
 */
const baseUrl = process.env.BACKEND_API_URL;
const useMock = !baseUrl && process.env.NODE_ENV === "development";

async function request<T>(path: string): Promise<T> {
  const res = await fetch(`${baseUrl}/v1${path}`);
  if (!res.ok) throw new Error(`Backend ${path} responded ${res.status}`);
  return res.json() as Promise<T>;
}

/** Runs a backend read; any failure becomes `fallback`, so a page never breaks because of the API. */
async function safely<T>(name: string, read: () => Promise<T>, fallback: T): Promise<T> {
  if (!baseUrl) return fallback;
  try {
    return await read();
  } catch (error) {
    console.error(`[api] ${name} failed`, error);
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
  if (useMock) return mockDestinations;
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
  if (useMock) return mockListings[section].slice(0, limit);
  return safely(`getListing(${section})`, () => fetchListing(section, limit), []);
}
