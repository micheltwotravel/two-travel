---
name: figma-to-block
description: Build Payload modules for the Two Travel frontend from the Figma design exported as PDF (one module, or a full page split into modules, reusing the ones that already exist). Use when the user runs /figma-to-block or asks to build a module, section or page from the design.
argument-hint: "<ModuleName> [design-folder] | --page <PageName> [design-folder]"
---

# /figma-to-block

Turns the design into modules that follow `CLAUDE.md`.

**The PDF is a guide, the theme is the source of truth.** Take from the PDF the layout, composition, hierarchy, content and proportions. Take every *value* — font sizes, line heights, colors, radius, spacing — from the tokens in `app/(site)/globals.css` and the components in `components/`. When the PDF and the theme differ, the theme wins and that is not a mismatch to report.

Arguments: `$ARGUMENTS`
- `<ModuleName>` (PascalCase): build one module. Design in `design/modules/<ModuleName>/` (`desktop.pdf`, `mobile.pdf`, optional `desktop-<variant>.pdf`).
- `--page <PageName>`: split a full page (`design/pages/<PageName>/desktop.pdf` + `mobile.pdf`) into modules, reuse existing ones, build the rest. See "Page mode".

## Reading the PDFs

1. Look at each PDF with the Read tool.
2. Extract measurements:
   ```bash
   python3 .claude/skills/figma-to-block/scripts/pdf_specs.py <file.pdf> [--frame-width 1512|390]
   ```
   - Use it to understand **structure and proportions**: how many columns, widths and aspect ratios of images/cards, alignment, which text is bigger than which, relative gaps.
   - **Text sizes from the PDF are only hierarchy hints.** Map each text to its role — H1 / H2 / H3 / Body / Small / Tagline / Button — by its place in the hierarchy (the biggest heading of the module is the module's heading, card titles are H3, running text is Body…), never by its px value. Never create a size or arbitrary class (`text-[22px]`) to match the PDF.
   - Spacing: round to the theme's spacing scale; section spacing and gutters always come from `SectionLayout` (`py-section`, `px-gutter`).
   - Figma exports text as "FigmaGlyphs" in `#000000`: font and text color come from the render and the tokens.
   - Gaps are between glyph boxes: CSS spacing ≈ gap − (line-height − font-size).
   - If `pdfplumber` is missing, ask before `pip install pdfplumber`.

## Single module

**1. Analyze, then show a plan and wait for confirmation**
- Reuse first: check `modules/configs.ts` and the existing module folders. If an existing module can cover the design with a new variant or optional field, propose that instead.
- Map every text to its Typography role and every color, radius and spacing to the theme tokens and `components/` (Typography, Button, Pills…). Differences in size with the PDF are expected and not reported. Only flag a genuinely new need (a role or color the theme does not have) — never invent a token.
- Payload fields: every text, image (+ alt), link, list of items; variants as `select` with default; which fields are optional; limits.
- Client parts (carousel, tabs, accordion, animation) and, if the module shows catalog data, which backend endpoint it uses.

The plan: module name / slug, fields table (name · type · required · default/limits), variants, the Typography role of each text, files to create, new token needs (if any), open questions.

**2. Build**
1. `modules/<ModuleName>/config.ts` — Payload block: `slug` (kebab-case), `interfaceName: '<ModuleName>Module'`, fields (reuse `payload/fields/` such as `link`), `imageURL` pointing to the module's preview thumbnail if there is one.
2. Register it in `modules/configs.ts` and `modules/RenderModules.tsx`, then `npm run generate:types`.
3. `modules/<ModuleName>/<ModuleName>.tsx` — Server Component typed with the generated interface, props `{ data, isFirst }`:
   `SectionLayout` for spacing/background · `<h1>` only when `isFirst`, else `<h2>` (size from Typography) · main image with `next/image` (`priority` when `isFirst`) · nothing rendered for empty optional fields · `aria-label` on icon-only controls.
4. Client parts in small `'use client'` files in the same folder; catalog fetch in `api.ts` in the same folder.

**3. Verify**
- `npm run lint` and `npm run build` pass.
- Add the module to a draft test page in Payload (or ask the user to) and compare it with the PDF at desktop and 390px for **layout, hierarchy and proportions** (columns, alignment, image ratios, order of elements, relative emphasis) — not for exact px sizes, which come from the theme. With Playwright available, screenshot the page and compare side by side; otherwise tell the user exactly what to check.
- Try the edge cases: long title, minimum and maximum items, optional fields empty, every variant.

**4. Report**: files created, the module's fields (so editors know what they can change), new token needs (if any), assumptions and open questions.

## Page mode (`--page <PageName>`)

1. Get candidate boundaries and look at the render:
   ```bash
   python3 .claude/skills/figma-to-block/scripts/split_page.py suggest design/pages/<PageName>/desktop.pdf --frame-width 1512
   python3 .claude/skills/figma-to-block/scripts/split_page.py suggest design/pages/<PageName>/mobile.pdf --frame-width 390
   ```
   Bands are hints (background edges, large gaps): merge or split them by looking at the design. Navbar and footer are not page modules.
2. Match each section against the existing modules **by structure** (layout, kind of content, repeated items), not by colors or copy: **Existing** (reuse) · **Existing + variant/field** · **New**. Sections of the same page with the same structure are one module used twice.
3. Show a table (order · name · classification · matched module · y-range desktop · y-range mobile) and wait for confirmation.
4. Cut the PDFs with the confirmed names (same names for desktop and mobile; `--suffix desktop-<variant>` for a new variant of an existing module):
   ```bash
   python3 .claude/skills/figma-to-block/scripts/split_page.py cut design/pages/<PageName>/desktop.pdf \
     --frame-width 1512 --suffix desktop --out design/modules --cuts "HeroSearch:0-925,Destinations:925-1715"
   ```
5. Build each New / Existing + variant module with the single-module flow, **one at a time**, confirming each plan.
6. Report the page as an ordered list of modules (reused / variant added / new) so the editor can assemble it in Payload.
