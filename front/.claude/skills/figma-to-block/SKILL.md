---
name: figma-to-block
description: Build CMS blocks (or sections of an app-like page) for the Two Travel frontend from the design — a PDF exported from Figma (default) or a Figma URL when the Figma MCP is available. Can also take a full-page PDF, split it into blocks and detect which blocks already exist. Use when the user runs /figma-to-block or asks to implement, build or code a block, section or page from a design.
argument-hint: "<BlockName> [design-folder | figma-url] [--section <Page>] | --page <PageName> [design-folder]"
---

# /figma-to-block

Turns one design (one block) into code that follows `front/CLAUDE.md`. The design defines **how it looks**; `CLAUDE.md` defines **how it is built**. If they conflict, structure and rules from `CLAUDE.md` win and visual details come from the design.

Arguments: `$ARGUMENTS`
- `<BlockName>`: PascalCase name (e.g. `HeroBanner`). CMS id = kebab-case (`hero-banner`).
- Design source (optional): a folder or PDF path, or a Figma URL. Default folder: `design/blocks/<BlockName>/`.
- `--section <Page>`: build a section of an app-like page (`components/<Page>/<BlockName>/`) instead of a CMS block. Skip every CMS step (type spec, mapper, registry, mock variants for the CMS).
- `--page <PageName>`: take a **full-page** PDF, split it into blocks, reuse the ones that already exist and build the rest. See "Page mode" at the end. Default folder: `design/pages/<PageName>/` with `desktop.pdf` (and `mobile.pdf`).

The block catalog lives in `components/blocks/CATALOG.md` (one row per block: name · CMS id · what it is · layout summary · variants · used on). Create it if it does not exist and **update it every time a block is created or gets a new variant**.

## Expected design files

```text
design/blocks/<BlockName>/
├── desktop.pdf            # required — the block's frame exported from Figma as PDF
├── mobile.pdf             # strongly recommended
├── desktop-<variant>.pdf  # optional — one per variant (e.g. desktop-image-right.pdf, desktop-dark.pdf)
└── assets/                # optional — icons (SVG) and placeholder photos exported separately
```

If `mobile.pdf` is missing, say so, then build mobile from the rules (stacked layout, mobile type scale) and list it as an assumption.

## Step 1 — Read the design

**From PDF (default):**
1. Look at every PDF with the Read tool (it renders the pages).
2. Run the spec extractor on each PDF:
   ```bash
   python3 .claude/skills/figma-to-block/scripts/pdf_specs.py design/blocks/<BlockName>/desktop.pdf
   ```
   It reports text styles (font, size, color), fills, backgrounds, rounded shapes, images and vertical gaps, in Figma px.
   - If the page width is not the frame width (e.g. 1440 / 390), add `--frame-width 1440` (or `390` for mobile).
   - Gaps are measured between glyph boxes: the CSS spacing ≈ gap − (line-height − font-size) of the text involved. Round to the nearest spacing step used in the codebase.
   - If `pdfplumber` is missing, ask the user before installing it (`pip install pdfplumber`).
3. **What the extractor can and cannot be trusted for.** In PDFs exported from Figma, text comes out as the font "FigmaGlyphs" in `#000000`, so deduce the **font and text color** from the render and the tokens (headings → Playfair, body → Questrial). Text **sizes and positions** are reliable. Shape fills can also come out as grays (`#7a7a7a`, `#efefef`, `#dfdfdf`) where the render shows gold, ivory or soft-cream: take every color from the render and map it to a token. 1px borders come out as thin strips along the edges instead of a stroked shape, and the report does not include corner radius.

**From a Figma URL (only if the Figma MCP tools are available):**
- Follow the official Figma design-to-code skill, but keep the budget tight: **one `get_design_context` per block (+ one screenshot at most)**. The user's plan has a low monthly MCP quota; never loop over child nodes. If a call fails for quota, stop and ask for the PDF instead.

## Step 2 — Analyze before writing code

1. **Reuse first.** Check `components/blocks/CATALOG.md`, the previews in `design/blocks/*/preview-desktop.png` and `components/common/UI/`. If an existing block can cover this design with a new variant or field, propose that instead of a new block.
2. **Map every value to tokens** from `app/globals.css` (`@theme`) and the components in `UI/` (Typography levels, Buttons variants, radius). Text styles → Typography components; fills → color tokens; pills → `rounded` radius. If a value has no token, list it — do not invent one.
3. **Define the CMS fields**: which parts are editable content (headings, rich text, images + alt, links, lists of items), which are variants (background, image side, columns, show CTA), which are optional. Everything a visitor reads is a field.
4. **Content of unknown size**: decide behavior for long titles, min/max items, and each optional field missing.
5. **Client parts**: identify what needs the browser (carousel, tabs, accordion, animation) and isolate it in its own `'use client'` file.

Then show the user a **short plan** and wait for confirmation:
- block name / CMS id / folder
- fields table (name · type · required · limits)
- variants
- files to create
- token mismatches and open questions

## Step 3 — Build

For a CMS block, in this order:
1. **Type** in `types/` (`<BlockName>Block`) with the **CMS field spec** as a comment block at the top (fields, types, required/optional, limits, allowed variants).
2. **Component** `components/blocks/<BlockName>/Main.tsx` — Server Component, named export `<BlockName>`, props `{ data: <BlockName>Block; isFirst?: boolean }`:
   - wrapped in `SectionLayout` (background from the variant field);
   - main heading: `<h1>` only when `isFirst`, otherwise `<h2>`; visual size from `Typography`, independent of the tag;
   - main image: `next/image`, `priority` when `isFirst`, correct `sizes`; backgrounds with `<Image fill>`;
   - renders nothing for empty optional fields (no empty boxes); icon-only controls have `aria-label`.
3. **Client sub-components** next to `Main.tsx`, small, receiving only the data they need. Animations use the presets in `const/animations.ts`.
4. **Mapper** in `lib/cms/` from the CMS response to the type. If `lib/cms/` does not exist yet, skip it and note it in the report.
5. **Registry**: add the block to `components/common/BlockRenderer.tsx`.
6. **`mock.ts`**: one entry per variant **plus edge cases** (long title, minimum items, maximum items, optional fields empty). Images in mocks: files from `design/blocks/<BlockName>/assets/` copied to `public/mock/` or a neutral placeholder — never hotlink.
7. **`/dev/blocks`**: make sure the block and all its mock entries render there.
8. **Catalog**: add or update the block's row in `components/blocks/CATALOG.md`.

For `--section <Page>`: only steps 2 and 3 apply, in `components/<Page>/<BlockName>/`, and the page's `page.tsx` lists the section in order.

## Step 4 — Verify

1. `npm run lint` and `npm run build` pass.
2. Visual check against the PDF at 1440px and 390px:
   - If Playwright is available, screenshot `/dev/blocks` (dev server running) at both widths and compare it side by side with the PDF render: spacing, sizes, colors, alignment, line breaks.
   - If not, ask the user to open `/dev/blocks` and confirm, and point out what to look at.
3. Check every mock edge case renders without overflow or broken layout.
4. Fix differences before reporting. Small differences caused by tokens (a value rounded to the nearest token) are expected — list them.

## Step 5 — Report

Reply with:
- files created/changed;
- the CMS field spec (copy of the comment in `types/`), ready to hand to whoever configures the CMS;
- values that did not match a token and how they were resolved;
- assumptions made (e.g. no mobile design) and open questions.

## Page mode (`--page <PageName>`)

Use it when the user gives a whole page instead of one block.

1. **Look at the page** (Read the PDF) and get candidate boundaries for desktop and mobile:
   ```bash
   python3 .claude/skills/figma-to-block/scripts/split_page.py suggest design/pages/<PageName>/desktop.pdf --frame-width 1440
   python3 .claude/skills/figma-to-block/scripts/split_page.py suggest design/pages/<PageName>/mobile.pdf --frame-width 390
   ```
   Bands are only hints (background edges and large gaps). Decide the real blocks visually: merge bands that are one block, split a band that holds two. Navbar and footer are not blocks (they live in `common/`): leave them out.
2. **Match every block against the catalog** (`components/blocks/CATALOG.md` + previews). Compare by **structure** — layout, kind of content, repeated items — not by colors or copy. Classify each one:
   - **Existing** — the same block with different content → reuse, nothing to build.
   - **Existing + variant/field** — same block with a difference that fits as a new variant or optional field.
   - **New** — nothing similar exists.
   Also check repetition **inside this page**: two blocks with the same structure are one block used twice.
3. **Show the user a table and wait for confirmation**: order · proposed name · classification · matched block (if any) · y-range desktop · y-range mobile.
4. **Cut the PDFs** with the confirmed names and ranges (same names for desktop and mobile):
   ```bash
   python3 .claude/skills/figma-to-block/scripts/split_page.py cut design/pages/<PageName>/desktop.pdf \
     --frame-width 1440 --suffix desktop --out design/blocks --cuts "HeroBanner:0-820,AboutIntro:820-1460"
   ```
   Repeat with `mobile.pdf`, `--frame-width 390`, `--suffix mobile`. For an *Existing + variant* block, use `--suffix desktop-<variant>` so it does not overwrite the original design.
5. **Build** each *New* and *Existing + variant* block with the single-block flow above (Steps 1–5), **one block at a time**, confirming each plan with the user.
6. **Compose the page**: add `<PageName>` to the mock adapter in `lib/cms/` as the ordered list of its blocks with mock data, so `app/.../page.tsx` renders it through `BlockRenderer` exactly as it will with the real CMS.
7. **Report**: the page's block list (existing reused / variants added / new), and the CMS field specs of the new blocks.
