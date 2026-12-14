import type { Block } from "payload";
import { catalogSection } from "@/payload/fields/catalogSection";

const label = (name: string, description: string) => ({ name, type: "text" as const, admin: { description } });

/** Full-bleed photo with the page title and a search bar over it. Meant to be the first module. */
export const HeroSearchConfig: Block = {
  slug: "hero-search",
  interfaceName: "HeroSearchModule",
  labels: { singular: "Hero with search", plural: "Heroes with search" },
  fields: [
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
      admin: { description: "Landscape, at least 2400px wide. Darkened by an overlay." },
    },
    { name: "tagline", type: "text", admin: { description: "Up to 60 characters: “Since 2016 · Colombia & Mexico”." } },
    {
      name: "title",
      type: "text",
      required: true,
      admin: { description: "Up to 80 characters. The page's main heading when this is the first module." },
    },
    { name: "subtitle", type: "textarea", admin: { description: "Up to 200 characters." } },
    {
      name: "search",
      type: "group",
      admin: { description: "No tabs = no search bar. Destinations come from the backend." },
      fields: [
        {
          name: "tabs",
          type: "array",
          maxRows: 4,
          admin: { description: "One per catalog section; with a single tab no tabs are shown." },
          fields: [{ type: "row", fields: [{ name: "label", type: "text", required: true }, catalogSection] }],
        },
        {
          name: "labels",
          type: "group",
          admin: { condition: (_, siblingData) => Boolean(siblingData?.tabs?.length) },
          fields: [
            {
              type: "row",
              fields: [
                label("destination", "“Destination”"),
                label("anyDestination", "Option for no destination: “All destinations”"),
              ],
            },
            {
              type: "row",
              fields: [
                label("checkIn", "“Check-in”"),
                label("checkOut", "“Check-out”"),
                label("datesPlaceholder", "“Add dates”"),
              ],
            },
            { type: "row", fields: [label("guests", "“Guests”"), label("guestsPlaceholder", "“How many?”")] },
            {
              type: "row",
              fields: [
                label("submit", "“Search”"),
                label("mobileTitle", "Mobile search card: “Where to?”"),
                label("mobileSubmit", "Mobile search card: “Search stays”"),
              ],
            },
            label("close", "Close button of the mobile search panel, for screen readers: “Close”"),
          ],
        },
      ],
    },
    {
      name: "rating",
      type: "group",
      admin: { description: "Empty text = no rating." },
      fields: [
        {
          type: "row",
          fields: [
            { name: "stars", type: "number", min: 1, max: 5, defaultValue: 5 },
            { name: "text", type: "text", admin: { description: "“5.0 on Google · 619 reviews”" } },
          ],
        },
      ],
    },
    {
      name: "highlights",
      type: "array",
      maxRows: 4,
      admin: { description: "Short lines next to the rating, up to 40 characters each." },
      fields: [{ name: "text", type: "text", required: true }],
    },
  ],
};
