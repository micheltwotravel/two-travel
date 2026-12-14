import type { SelectField } from "payload";

/** Section background (see `components/SectionLayout`). Each module picks its own default. */
export function background(defaultValue: "ivory" | "cream" | "soft-cream" | "night" = "ivory"): SelectField {
  return {
    name: "background",
    type: "select",
    defaultValue,
    options: [
      { label: "Ivory", value: "ivory" },
      { label: "Cream", value: "cream" },
      { label: "Soft cream", value: "soft-cream" },
      { label: "Night", value: "night" },
    ],
  };
}
