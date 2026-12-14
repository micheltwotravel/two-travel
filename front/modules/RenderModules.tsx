import type { ComponentType } from "react";
import { CtaBanner } from "@/modules/CtaBanner/CtaBanner";
import { DestinationCards } from "@/modules/DestinationCards/DestinationCards";
import { Faq } from "@/modules/Faq/Faq";
import { HeroSearch } from "@/modules/HeroSearch/HeroSearch";
import { JournalHighlights } from "@/modules/JournalHighlights/JournalHighlights";
import { ListingCards } from "@/modules/ListingCards/ListingCards";
import { SplitFeature } from "@/modules/SplitFeature/SplitFeature";
import { Steps } from "@/modules/Steps/Steps";
import type { Page } from "@/payload-types";

type PageModule = NonNullable<Page["modules"]>[number];

/** Props every module component receives. */
export interface ModuleProps<M extends PageModule> {
  data: M;
  /** First module of the page: render the heading as <h1> and load the main image with `priority`. */
  isFirst: boolean;
}

/** Payload blockType → module component. Add one entry per module (same order as `configs.ts`). */
const moduleComponents: {
  [M in PageModule as M["blockType"]]: ComponentType<ModuleProps<M>>;
} = {
  "hero-search": HeroSearch,
  "destination-cards": DestinationCards,
  "listing-cards": ListingCards,
  steps: Steps,
  "split-feature": SplitFeature,
  "journal-highlights": JournalHighlights,
  faq: Faq,
  "cta-banner": CtaBanner,
};

function isKnownModule(module: PageModule): boolean {
  if (Object.hasOwn(moduleComponents, module.blockType)) return true;
  if (process.env.NODE_ENV === "development") {
    console.warn(`[RenderModules] Unknown module type "${module.blockType}", skipped.`);
  }
  return false;
}

interface RenderModulesProps {
  modules: Page["modules"];
}

export function RenderModules({ modules }: RenderModulesProps) {
  const renderable = modules?.filter(isKnownModule) ?? [];

  // isFirst is computed on the renderable list so a skipped module never leaves the page without its <h1>.
  return renderable.map((module, index) => {
    // The registry type guarantees each component matches its module type; TS can't follow that through a dynamic key.
    const Component = moduleComponents[module.blockType] as ComponentType<ModuleProps<PageModule>>;
    return <Component key={module.id ?? index} data={module} isFirst={index === 0} />;
  });
}
