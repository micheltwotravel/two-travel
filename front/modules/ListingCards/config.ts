import type { Block } from "payload";
import { background } from "@/payload/fields/background";
import { catalogSection } from "@/payload/fields/catalogSection";
import { link } from "@/payload/fields/link";

const priceLabel = (name: string, example: string) => ({
  name,
  type: "text" as const,
  admin: { description: example },
});

/**
 * Header and cards of villas, boats, experiences or services. The cards come from the backend catalog;
 * the editor only chooses which sections to show and how. Hidden when the backend returns no items.
 */
export const ListingCardsConfig: Block = {
  slug: "listing-cards",
  interfaceName: "ListingCardsModule",
  labels: { singular: "Listing cards", plural: "Listing cards" },
  fields: [
    { name: "tagline", type: "text", admin: { description: "Up to 40 characters." } },
    { name: "title", type: "text", required: true, admin: { description: "Up to 80 characters." } },
    { name: "intro", type: "textarea", admin: { description: "Up to 200 characters." } },
    background("ivory"),
    {
      name: "sources",
      type: "array",
      required: true,
      minRows: 1,
      maxRows: 4,
      admin: { description: "Catalog sections to show. Two or more are shown as tabs." },
      fields: [{ type: "row", fields: [{ name: "label", type: "text", required: true }, catalogSection] }],
    },
    {
      type: "row",
      fields: [
        {
          name: "filterByDestination",
          type: "checkbox",
          defaultValue: false,
          admin: { description: "Destination pills above the cards." },
        },
        {
          name: "allLabel",
          type: "text",
          admin: {
            description: "Label of the “no filter” pill: “All”.",
            condition: (_, siblingData) => Boolean(siblingData?.filterByDestination),
          },
        },
        {
          name: "limit",
          type: "select",
          defaultValue: "3",
          options: [
            { label: "3 cards", value: "3" },
            { label: "6 cards", value: "6" },
          ],
        },
      ],
    },
    link({ name: "cta" }),
    { name: "note", type: "text", admin: { description: "Up to 120 characters, shown under the cards." } },
    {
      name: "priceLabels",
      type: "group",
      admin: { description: "Price line of the cards. {price} is replaced by the amount. Empty = no price line." },
      fields: [
        {
          type: "row",
          fields: [
            priceLabel("perNight", "“From {price} / night”"),
            priceLabel("perPerson", "“From {price} / person”"),
            priceLabel("perBoat", "“From {price} / day”"),
          ],
        },
        {
          type: "row",
          fields: [
            priceLabel("perGroup", "“From {price} / group”"),
            priceLabel("onRequest", "Items without a price: “Price on request”"),
          ],
        },
      ],
    },
  ],
};
