# Two Travel — Frontend

@AGENTS.md

This folder (`front/`) is the frontend of the new two.travel site. The repo is a monorepo: `back/` belongs to the backend and must not be modified from frontend tasks. If a frontend task needs a backend change (an endpoint, a field, a type), stop and describe what is needed instead of editing `back/`.

The site is **CMS-driven**: content pages are assembled by editors from blocks in the CMS. The code provides the blocks; the CMS decides which blocks a page has, in which order, and all of their content.

## Stack

- Next.js (App Router), React, TypeScript (`strict`). Package manager: **npm**.
- Tailwind CSS v4: design tokens live in `app/globals.css` under `@theme`. No `tailwind.config`.
- `cn()` from `@/lib/utils` (clsx + tailwind-merge) to combine classes.
- Animations: framer-motion with the presets in `const/animations.ts`.
- Icons: lucide-react, or custom SVG icons in `components/common/UI/Icons.tsx`.
- Headless CMS: **not final yet** (Strapi is the likely option). All code must stay CMS-agnostic (see "CMS layer").
- Import alias: `@/*` → `front/*`. Always use `@/` imports, never long relative paths (`../../`).

## Folder structure

```text
front/
├── app/                      # Routes only: page.tsx, layout.tsx, metadata, sitemap, route handlers
├── components/
│   ├── blocks/               # CMS blocks: one folder per block (PascalCase)
│   │   └── <Block>/
│   │       ├── Main.tsx      # Block entry point
│   │       ├── <Sub>.tsx     # Sub-components used only by this block ('use client' parts live here)
│   │       ├── mock.ts       # Example data for /dev/blocks (all variants)
│   │       └── assets/       # Static assets used only by this block (rare: content images come from the CMS)
│   ├── <Page>/               # Only for app-like pages that are NOT built from CMS blocks (Checkout, ManageBooking…)
│   │   └── <Section>/Main.tsx
│   └── common/               # Site-wide pieces that are not CMS blocks
│       ├── Navbar/  Footer/
│       ├── SectionLayout.tsx    # Wrapper every block/section uses
│       ├── BlockRenderer.tsx    # Maps CMS blocks → block components
│       └── UI/                  # Primitives, one file per type (Buttons.tsx, Typography.tsx, Inputs.tsx, Badge.tsx, Icons.tsx…)
├── const/                    # Non-editable values only: animation presets, technical config, enums
├── lib/
│   ├── utils.ts              # cn() and small helpers
│   └── cms/                  # The only place that knows which CMS we use
└── types/                    # Shared TypeScript types (CMS-agnostic: Page, Block types, Destination, Villa…)
```

### Rules

- **A page is a list of blocks.** Every block is self-contained in its own folder and must look right in any position and next to any other block.
- **Entry = `Main.tsx` with a named export** matching the folder name: `components/blocks/HeroBanner/Main.tsx` → `export function HeroBanner()`.
- Sub-components and assets that only one block (or section) uses live **next to it**, in the same folder.
- UI primitives go in `components/common/UI/`, **grouped by type in one file** (e.g. `Buttons.tsx` exports every button variant). Add a variant to the existing file instead of creating a new file per variant.
- Every block and section is wrapped in `SectionLayout` for consistent max-width, horizontal padding, vertical spacing and background. Do not hardcode paddings/containers.
- Props: declare an `interface <Component>Props` right above the component. Use defaults in destructuring.

## Content comes from the CMS

- **Every text the user sees comes from the CMS**: headings, paragraphs, button labels and links, image alt texts, menu, footer, phone numbers, emails. Do not hardcode copy in components.
- Site-wide content (navigation, footer, contact info, default SEO) comes from a global settings entry in the CMS, fetched through `lib/cms`.
- `const/` is only for values editors never touch (animation presets, breakpoints, technical config). If you are about to put human-readable copy in `const/`, it belongs in the CMS.
- App-like pages (checkout, manage booking) may have UI microcopy in code (field labels, validation messages); keep it in one place per page so it can move to the CMS later.

## Blocks and the BlockRenderer

- **Naming:** the CMS block identifier, the type and the component match: `hero-banner` (CMS) ↔ `HeroBannerBlock` (type in `types/`) ↔ `components/blocks/HeroBanner/` ↔ `export function HeroBanner`.
- **Registry:** `BlockRenderer` holds the map `blockType → component`. Adding a block = component + type in `types/` + mapping in `lib/cms/` + one registry entry + `mock.ts`.
- **Unknown blocks** (the CMS sends a type the frontend doesn't have yet) must never break the page: skip them in production, log a warning in development.
- **Position-aware props:** `BlockRenderer` passes every block `isFirst` (index 0). Blocks use it to:
  - load their main image with `priority` (it is probably the LCP);
  - render their main heading as `<h1>` only when `isFirst`, otherwise `<h2>`. A block never hardcodes `<h1>`.
- **Variants are props, not new blocks.** Image left/right, background (ivory, cream, night…), with/without CTA, number of columns → fields the editor chooses in the CMS.
- **Content of unknown size:** every block must handle long titles, 1 to N items, and optional fields left empty (render nothing for that part, never an empty box).
- **Spacing between blocks:** background is a block option; `SectionLayout` handles vertical spacing so two consecutive blocks with the same background don't double their spacing.
- **Shared CMS types** live in `types/cms.ts` and every block reuses them instead of redefining fields:
  ```ts
  export interface Cta { label: string; href: string; style?: "primary" | "secondary" | "outlined" | "link"; openInNewTab?: boolean }
  export interface CmsImage { url: string; alt: string; width: number; height: number }
  ```
  Add new shared shapes there (rich text, video, link list…) when a second block needs them. UI components accept these types directly: `{data.cta && <Button cta={data.cta} />}`.
- **Optional fields** are `?` in the type. Mappers in `lib/cms/` turn empty CMS values (`""`, `null`, empty arrays) into `undefined`, so a block only checks `if (data.x)`.
- **Variants** are unions of allowed values with a default, resolved through a lookup object — never free strings or scattered `if`s in JSX:
  ```ts
  background?: "ivory" | "cream" | "night"; // default "ivory"
  const backgrounds = { ivory: "bg-ivory text-night", cream: "bg-cream text-night", night: "bg-night text-ivory" } as const;
  ```
  An empty or unknown variant from the CMS falls back to the default.
- **Block catalog:** `components/blocks/CATALOG.md` lists every block (name · CMS id · what it is · layout summary · variants · used on). Check it before creating a block, and update it whenever a block is added or gets a new variant.
- For each new block, write its **CMS field spec** (field name, type, required/optional, limits, allowed variants) as a comment block at the top of its type in `types/`. It is the contract for whoever configures the CMS.

## Pages

- CMS pages: `page.tsx` fetches the page through `lib/cms`, exports `generateMetadata` (from the CMS SEO fields) and renders `<BlockRenderer blocks={page.blocks} />`. Nothing else.
- App-like pages: `page.tsx` only lists its section components in order (same idea as blocks).
- `/dev/blocks` (development only) renders every block with its `mock.ts` data and all its variants, to check blocks against the design without a CMS. It must not be reachable in production.

## CMS layer (`lib/cms/`)

- Components never call the CMS or know its response shape. `lib/cms/` fetches and **maps CMS responses to our own types** in `types/`.
- Changing CMS must only require changes inside `lib/cms/`.
- Prepare for: cache tags per page/global so content can be revalidated on publish (CMS webhook → route handler → `revalidateTag`), and draft/preview mode for unpublished content.
- CMS media domain goes in `images.remotePatterns` in `next.config.ts`. Images always render with `next/image`; alt text comes from the CMS.
- Base URL, tokens and similar values come from environment variables (`.env.local`, never committed). Document new variables in `.env.example`.

## Server and client components

- **Blocks and sections are Server Components by default.** `Main.tsx` receives its data as props and renders the HTML, so content is in the initial HTML for SEO.
- Anything that needs the browser (framer-motion, carousels, state, event handlers) goes in a **separate small file with `'use client'`** inside the block folder (e.g. `Gallery/Carousel.tsx`). Never put `'use client'` on `Main.tsx` just to animate a wrapper.
- Use `next/dynamic` only for heavy client parts (carousels, maps, video players) that are not needed for the first paint. Server-rendered blocks don't need it.

## Design system (from the Figma file "Two Travel Website 2.0")

Figma is the source of truth for visuals. Tokens in `@theme` must use the Figma names:

- **Colors:** gold `#d6c27a`, gold-dark `#7a6628`, cream `#ede1cc`, ivory `#faf6ef`, soft-cream `#efe6df`, night `#0e0e0e`, ink-muted `#4f493f`, stone `#b9af9c`, teal-dark `#1d3a31`, line-light `#c9bba0`.
- **Fonts:** Playfair Display (headings), Questrial (body), loaded with `next/font`.
- **Type scale:** H1 80/95 Playfair Regular · H2 50 Playfair SemiBold · H3 26 · Body 18 / 140% Questrial · Tagline 14, 15% letter-spacing, uppercase · Small. Implemented as components in `UI/Typography.tsx`, where the **visual size and the HTML tag are independent** (a block can look like H1 but render `<h2>`).
- **Radius:** small 6px, medium 12px, rounded 500px (pill).
- **Buttons:** Primary, Secondary, Outlined, Link, Luna — all in `UI/Buttons.tsx`.
- Never hardcode a hex value or font size that exists as a token. If the design needs a value that is not a token, ask before adding it.

To build a block or section from the design, use the `/figma-to-block` skill. Visuals come from the design; structure always follows this file.

## Performance and SEO (non-negotiable)

- The first block's main image (LCP) uses `next/image` with `priority` and correct `sizes`. Hero backgrounds use `<Image fill>`, not CSS `background-image`.
- Images: `next/image` always, with real `width`/`height` (or `fill` + `sizes`) to avoid layout shift. Prefer WebP/AVIF.
- Avoid shipping client JS that is not needed; keep `'use client'` files small.
- Third-party scripts (analytics, chat, HubSpot…) with `next/script` and `strategy="lazyOnload"` or `afterInteractive`, never in the critical path.
- **One `<h1>` per page** (from the first block). Headings in order inside each block, no jumps (h2 → h3, never h2 → h5).
- `<main>` landmark in the root layout; `<nav>`, `<footer>`, `<section>` where they apply.
- Icon-only buttons and links have `aria-label`; image links have alt text or `aria-label`; meaningful images have descriptive `alt`, decorative ones `alt=""`.
- Text contrast ≥ 4.5:1 (check gold/stone on light backgrounds). Links inside paragraphs are underlined.
- Every page exports metadata (title, description, canonical, Open Graph). Keep `app/sitemap.ts` updated (CMS pages come from `lib/cms`).

## Conventions

- Code (names, components, props, files) in English.
- Commits: Conventional Commits (`feat:`, `fix:`, `refactor:`, `chore:`…), short and in English.
- Before finishing a task: `npm run lint` and `npm run build` must pass with no errors.
- Do not install new dependencies without asking first.
