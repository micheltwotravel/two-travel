import type { GroupField } from "payload";

interface LinkOptions {
  /** Field name in the parent (default `link`). */
  name?: string;
  /** When true, label and URL must be filled in. Optional links render nothing when empty. */
  required?: boolean;
}

/**
 * The one link shape every module and global uses (generated as the `Link` interface).
 * `required` is enforced with `validate` instead of Payload's `required`, so the type stays the same everywhere.
 */
export function link({ name = "link", required = false }: LinkOptions = {}): GroupField {
  const validateRequired = (value: unknown) => !required || Boolean(value) || "This field is required.";

  return {
    name,
    type: "group",
    interfaceName: "Link",
    fields: [
      {
        type: "row",
        fields: [
          { name: "label", type: "text", validate: validateRequired },
          {
            name: "url",
            type: "text",
            validate: validateRequired,
            admin: { description: "Internal path (/cartagena) or full URL (https://…)." },
          },
        ],
      },
      {
        type: "row",
        fields: [
          {
            name: "style",
            type: "select",
            defaultValue: "primary",
            options: [
              { label: "Primary", value: "primary" },
              { label: "Outlined", value: "outlined" },
              { label: "Link", value: "link" },
            ],
          },
          { name: "newTab", label: "Open in a new tab", type: "checkbox", defaultValue: false },
        ],
      },
    ],
  };
}
