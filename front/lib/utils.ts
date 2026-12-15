import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/*
 * tailwind-merge only knows Tailwind's default scale. Our tokens from app/(site)/globals.css
 * are registered here so conflicting classes merge correctly (e.g. `text-h1` is a
 * font size, not a color, so it must not remove `text-night`).
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "h1", "h2", "h3", "body", "tagline", "small", "control", "field"],
      radius: ["small", "medium", "rounded"],
      spacing: ["gutter", "section", "block", "element", "row"],
      container: ["content"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
