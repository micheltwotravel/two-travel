#!/usr/bin/env python3
"""
Split a full-page PDF exported from Figma into one PDF per block.

Two commands:

  suggest  — propose block boundaries (full-width backgrounds and large gaps)
      python3 split_page.py suggest <page.pdf> [--frame-width 1440] [--min-gap 80]

  cut      — write one vector PDF + a PNG preview per block
      python3 split_page.py cut <page.pdf> --cuts "HeroBanner:0-820,Intro:820-1460" \
          [--suffix desktop] [--out design/blocks] [--frame-width 1440]

Coordinates are in Figma frame px, top → bottom (same as pdf_specs.py).
Output: <out>/<Block>/<suffix>.pdf (vectors and text preserved, so pdf_specs.py
works on it) and <out>/<Block>/preview-<suffix>.png.

Requires: pdfplumber (it ships pypdfium2, used for cropping and rendering).
"""
import os
import sys

try:
    import pdfplumber
    import pypdfium2 as pdfium
except ImportError:
    sys.exit("pdfplumber is not installed. Ask the user before running: pip install pdfplumber")


def arg(name, default=None, cast=str):
    return cast(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


def scale_for(page_width, frame_width):
    return (frame_width / page_width) if frame_width else 1.0


def suggest(pdf_path, frame_width=None, min_gap=80):
    with pdfplumber.open(pdf_path) as pdf:
        page = pdf.pages[0]
        k = scale_for(page.width, frame_width)
        W, H = page.width, page.height

        # Edges of full-width backgrounds (rects, curves, images) are strong block boundaries.
        strong = {0.0, H}
        wide = [o for o in (page.rects + page.curves + page.images)
                if (o["x1"] - o["x0"]) >= W * 0.9 and (o["bottom"] - o["top"]) >= 40]
        for o in wide:
            strong.add(round(o["top"], 1))
            strong.add(round(o["bottom"], 1))
        weak = set()

        # Large vertical gaps between content are weaker boundaries.
        words = page.extract_words(extra_attrs=["size"])
        content = sorted([(w["top"], w["bottom"]) for w in words] +
                         [(im["top"], im["bottom"]) for im in page.images
                          if (im["x1"] - im["x0"]) < W * 0.9])
        prev = None
        for top, bottom in content:
            # a gap that already contains a background edge adds nothing
            if prev is not None and (top - prev) * k >= min_gap and not any(prev <= e <= top for e in strong):
                weak.add(round((prev + top) / 2, 1))
            prev = bottom if prev is None else max(prev, bottom)

        cuts = sorted(e for e in (strong | weak) if 0 <= e <= H)
        merged = []
        for c in cuts:  # drop edges closer than 24px to the previous one
            if not merged or (c - merged[-1]) * k >= 24:
                merged.append(c)

        print(f"Page {W * k:.0f} × {H * k:.0f} px — candidate bands (frame px):\n")
        print("| # | y0 | y1 | height | starts at | first text in band |")
        print("|---|---|---|---|---|---|")
        for i in range(len(merged) - 1):
            y0, y1 = merged[i], merged[i + 1]
            first = next((w["text"] for w in sorted(words, key=lambda w: (w["top"], w["x0"]))
                          if y0 <= w["top"] < y1), "")
            kind = "background edge" if y0 in strong else "large gap"
            print(f"| {i + 1} | {y0 * k:.0f} | {y1 * k:.0f} | {(y1 - y0) * k:.0f} | {kind} | {first[:50]} |")
        print("\nBands are only candidates: look at the render, merge bands that belong to the same block,"
              " then call `cut` with named ranges.")


def cut(pdf_path, cuts, suffix="desktop", out="design/blocks", frame_width=None):
    src = pdfium.PdfDocument(pdf_path)
    left, bottom, right, top = src[0].get_mediabox()
    page_w, page_h = right - left, top - bottom
    k = scale_for(page_w, frame_width)

    for item in cuts.split(","):
        name, rng = item.split(":")
        y0, y1 = (float(v) / k for v in rng.split("-"))
        doc = pdfium.PdfDocument.new()
        doc.import_pages(src, [0])
        pg = doc[0]
        # PDF boxes are bottom-up; our coordinates are top-down.
        box = (left, top - y1, right, top - y0)
        pg.set_mediabox(*box)
        pg.set_cropbox(*box)
        folder = os.path.join(out, name.strip())
        os.makedirs(folder, exist_ok=True)
        pdf_out = os.path.join(folder, f"{suffix}.pdf")
        doc.save(pdf_out)
        png_out = os.path.join(folder, f"preview-{suffix}.png")
        pg.render(scale=min(2.0, 1000 / page_w)).to_pil().save(png_out)
        print(f"{name.strip()}: {pdf_out} ({(y1 - y0) * k:.0f}px tall), {png_out}")


if __name__ == "__main__":
    if len(sys.argv) < 3 or sys.argv[1] not in ("suggest", "cut"):
        sys.exit(__doc__)
    fw = arg("--frame-width", None, float)
    if sys.argv[1] == "suggest":
        suggest(sys.argv[2], fw, arg("--min-gap", 80, float))
    else:
        cuts = arg("--cuts")
        if not cuts:
            sys.exit("cut needs --cuts \"Name:y0-y1,Name2:y1-y2\"")
        cut(sys.argv[2], cuts, arg("--suffix", "desktop"), arg("--out", "design/blocks"), fw)
