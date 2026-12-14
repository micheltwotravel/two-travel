import type { ComponentType } from "react";

interface ModuleData {
  blockType: string;
  id?: string | null;
}

interface ModuleProps {
  data: ModuleData;
  isFirst: boolean;
}

/** Payload blockType → module component. Add one entry per module (same order as `configs.ts`). */
const moduleComponents: Record<string, ComponentType<ModuleProps>> = {};

function isKnownModule(module: unknown): module is ModuleData {
  const blockType = (module as Partial<ModuleData> | null)?.blockType;
  if (typeof blockType === "string" && Object.hasOwn(moduleComponents, blockType)) return true;
  if (process.env.NODE_ENV === "development") {
    console.warn(`[RenderModules] Unknown module type "${blockType}", skipped.`);
  }
  return false;
}

interface RenderModulesProps {
  // `unknown` until the first module exists: Pages has no `modules` field yet (see payload/collections/Pages.ts).
  modules: unknown;
}

export function RenderModules({ modules }: RenderModulesProps) {
  const renderable = Array.isArray(modules) ? modules.filter(isKnownModule) : [];

  // isFirst is computed on the renderable list so a skipped module never leaves the page without its <h1>.
  return renderable.map((module, index) => {
    const Component = moduleComponents[module.blockType];
    return <Component key={module.id ?? index} data={module} isFirst={index === 0} />;
  });
}
