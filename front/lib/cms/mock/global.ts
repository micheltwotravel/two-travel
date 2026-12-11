import type { Global } from "@/types/cms";

export const global: Global = {
  siteName: "Two Travel",
  seo: {
    title: "Two Travel Concierge",
    description: "Luxury travel concierge: villas, boats, experiences and weddings.",
  },
  logo: { url: "/mock/logo.webp", alt: "Two Travel", width: 600, height: 326 },
  contact: {
    phone: "+57 300 000 0000",
    email: "hello@two.travel",
  },
  priceLabels: {
    perNight: "From {price} / night",
    perPerson: "From {price} / person",
    perBoat: "From {price} / day",
    perGroup: "From {price} / group",
    onRequest: "Price on request",
  },
};
