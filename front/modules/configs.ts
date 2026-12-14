import type { Block } from "payload";
import { CtaBannerConfig } from "@/modules/CtaBanner/config";
import { DestinationCardsConfig } from "@/modules/DestinationCards/config";
import { FaqConfig } from "@/modules/Faq/config";
import { HeroSearchConfig } from "@/modules/HeroSearch/config";
import { JournalHighlightsConfig } from "@/modules/JournalHighlights/config";
import { ListingCardsConfig } from "@/modules/ListingCards/config";
import { SplitFeatureConfig } from "@/modules/SplitFeature/config";
import { StepsConfig } from "@/modules/Steps/config";

/** Payload block configs of every module → the `modules` field of Pages. Add one entry per module. */
export const moduleConfigs: Block[] = [
  HeroSearchConfig,
  DestinationCardsConfig,
  ListingCardsConfig,
  StepsConfig,
  SplitFeatureConfig,
  JournalHighlightsConfig,
  FaqConfig,
  CtaBannerConfig,
];
