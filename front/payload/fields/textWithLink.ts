import type { GroupField } from "payload";
import { link } from "@/payload/fields/link";

/** A sentence followed by an inline link: "Anything else? [Ask a concierge.]" (generated as `TextWithLink`). */
export function textWithLink(name: string): GroupField {
  return {
    name,
    type: "group",
    interfaceName: "TextWithLink",
    admin: { description: "Empty text = not shown. The link's style is ignored: it is always an underlined link." },
    fields: [{ name: "text", type: "text" }, link()],
  };
}
