---
name: figma-to-block
description: Build a CMS block (or a section of an app-like page) for the Two Travel frontend from its design — a PDF exported from Figma (default) or a Figma URL when the Figma MCP is available. Use when the user runs /figma-to-block or asks to implement, build or code a block/section from a design.
argument-hint: "<BlockName> [path/to/design-folder | figma-url] [--section <Page>]"
---

# /figma-to-block

Turns one design (one block) into code that follows `front/CLAUDE.md`. The design defines **how it looks**; `CLAUDE.md` defines **how it is built**. If they conflict, structure and rules from `CLAUDE.md` win and visual details come from the design.

Arguments: `$ARGUMENTS`
- `<BlockName>`: PascalCase name (e.g. `HeroBanner`). CMS id = kebab-case (`hero-banner`).
- Design source (optional): a folder or PDF path, or a Figma URL. Default folder: `design/blocks/<BlockName>/`.
- `--section <Page>`: build a section of an app-like page (`components/<Page>/<BlockName>/`) instead of a CMS block. Skip every CMS step (type spec, mapper, registry, mock variants for the CMS).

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

**From a Figma URL (only if the Figma MCP tools are available):**
- Follow the official Figma design-to-code skill, but keep the budget tight: **one `get_design_context` per block (+ one screenshot at most)**. The user's plan has a low monthly MCP quota; never loop over child nodes. If a call fails for quota, stop and ask for the PDF instead.

## Step 2 — Analyze before writing code

1. **Reuse first.** Check `components/blocks/` and `components/common/UI/`. If an existing block can cover this design with a new variant or field, propose that instead of a new block.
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
