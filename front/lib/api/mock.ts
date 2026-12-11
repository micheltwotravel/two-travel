import type { CatalogSection, Destination, ListingItem } from "@/types/catalog";

/* Local catalog data for development without the backend. Never used in production. */

export const mockDestinations: Destination[] = [
  { slug: "cartagena", name: "Cartagena", country: "CO" },
  { slug: "medellin", name: "Medellín", country: "CO" },
  { slug: "mexico-city", name: "Mexico City", country: "MX" },
  { slug: "tulum", name: "Tulum", country: "MX" },
  { slug: "cabo", name: "Cabo", country: "MX" },
];

const item = (
  section: CatalogSection,
  slug: string,
  name: string,
  destination: string,
  area: string,
  summary: string | undefined,
  price?: ListingItem["price"],
): ListingItem => ({
  slug,
  href: `/${section}/${slug}`,
  name,
  eyebrow: `${mockDestinations.find((d) => d.slug === destination)?.name} · ${area}`,
  destination,
  summary,
  price,
});

export const mockListings: Record<CatalogSection, ListingItem[]> = {
  villas: [
    item("villas", "casa-cuartel", "Casa Cuartel", "cartagena", "Old Town", "Colonial mansion with rooftop pool, steps from the walls.", { amountUsd: 1500, unit: "night" }),
    item("villas", "casa-lunas", "Casa Lunas", "cartagena", "Getsemaní", "Restored townhouse with a courtyard and private chef.", { amountUsd: 950, unit: "night" }),
    item("villas", "villa-poblado", "Villa El Poblado", "medellin", "El Poblado", "Hillside villa with city views and a heated pool.", { amountUsd: 720, unit: "night" }),
    item("villas", "casa-roma", "Casa Roma", "mexico-city", "Roma Norte", "Art-filled residence close to the best tables in town.", { amountUsd: 880, unit: "night" }),
    item("villas", "villa-selva", "Villa Selva", "tulum", "Aldea Zamá", "Jungle villa with cenote access and an open-air living room.", { amountUsd: 1100, unit: "night" }),
    item("villas", "casa-pedregal", "Casa Pedregal", "cabo", "Pedregal", "Oceanfront estate with an infinity pool over the Pacific.", { amountUsd: 2400, unit: "night" }),
    item("villas", "casa-baru", "Casa Barú", "cartagena", "Barú", "Beach house on the islands, reachable only by boat.", undefined),
  ],
  boats: [
    item("boats", "azimut-60", "Azimut 60", "cartagena", "Rosario Islands", "Up to 14 guests · Crew included", { amountUsd: 2100, unit: "boat" }),
    item("boats", "lagoon-42", "Lagoon 42", "cartagena", "Barú", "Up to 12 guests · Crew included", { amountUsd: 1300, unit: "boat" }),
    item("boats", "sunseeker-75", "Sunseeker 75", "cabo", "Marina", "Up to 18 guests · Crew included", { amountUsd: 3800, unit: "boat" }),
  ],
  experiences: [
    item("experiences", "rosario-islands", "Rosario Islands by private boat", "cartagena", "Rosario Islands", "Full day · Lunch included", { amountUsd: 180, unit: "person" }),
    item("experiences", "comuna-13", "Comuna 13 street-art walk", "medellin", "Comuna 13", "3 hours · Private guide", { amountUsd: 60, unit: "person" }),
    item("experiences", "teotihuacan", "Teotihuacán at sunrise", "mexico-city", "Teotihuacán", "Half day · Hot-air balloon option", { amountUsd: 240, unit: "person" }),
  ],
  services: [
    item("services", "private-chef", "Private chef", "cartagena", "At your villa", "Breakfast, lunch or dinner at home", { amountUsd: 90, unit: "person" }),
    item("services", "photographer", "Photographer", "tulum", "Anywhere", "2-hour session · Edited photos", { amountUsd: 450, unit: "group" }),
    item("services", "airport-transfer", "Airport transfer", "mexico-city", "Airport", "Private van · Meet and greet", undefined),
  ],
};
