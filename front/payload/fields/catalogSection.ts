import type { SelectField } from "payload";

/** A section of the backend catalog, each with its own listing page (`/villas`, `/boats`…). */
export const catalogSection: SelectField = {
  name: "section",
  type: "select",
  required: true,
  options: [
    { label: "Villas", value: "villas" },
    { label: "Boats", value: "boats" },
    { label: "Experiences", value: "experiences" },
    { label: "Services", value: "services" },
  ],
};
