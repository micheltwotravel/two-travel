#!/usr/bin/env python3
"""
Extract design specs from a PDF exported from Figma (vector export).

Figma exports text as real text and shapes as vectors, so we can recover
font family/weight, font size, text color, rectangles (fills) and image
placements with their coordinates. 1 Figma px == 1 PDF point.

Usage:
    python3 pdf_specs.py <file.pdf> [--page N] [--frame-width 1440]

--frame-width: width of the Figma frame in px. If the PDF page width differs
(some exporters use 0.75 pt per px), every value is rescaled to frame px.

Output: a Markdown report per page (text styles, colors, rectangles,
images and the vertical gaps between elements), meant to be read by Claude
next to the visual render of the same page.

Requires: pdfplumber  (pip install pdfplumber)
"""
import sys
from collections import Counter

try:
    import pdfplumber
except ImportError:
    sys.exit("pdfplumber is not installed. Ask the user before running: pip install pdfplumber")


def to_hex(color):
    """pdfplumber colors come as tuples of 0-1 floats (gray, RGB or CMYK)."""
    if color is None:
        return None
    if isinstance(color, (int, float)):
        color = (color,)
    color = tuple(float(c) for c in color if isinstance(c, (int, float)))
    if len(color) == 1:
        r = g = b = color[0]
    elif len(color) == 3:
        r, g, b = color
    elif len(color) == 4:  # CMYK
        c, m, y, k = color
        r, g, b = (1 - c) * (1 - k), (1 - m) * (1 - k), (1 - y) * (1 - k)
    else:
        return None
    return "#{:02x}{:02x}{:02x}".format(*(max(0, min(255, round(v * 255))) for v in (r, g, b)))


def clean_font(name):
    # Embedded fonts look like "ABCDEF+PlayfairDisplay-SemiBold"
    return (name or "?").split("+", 1)[-1]


def text_lines(page):
    words = page.extract_words(
        extra_attrs=["fontname", "size", "non_stroking_color"],
        keep_blank_chars=True,
        use_text_flow=True,
    )
    lines = []
    for w in words:
        key = (clean_font(w["fontname"]), round(w["size"], 1), to_hex(w["non_stroking_color"]))
        last = lines[-1] if lines else None
        if (
            last
            and last["key"] == key
            and abs(last["top"] - w["top"]) < 1.5
            and w["x0"] - last["x1"] < w["size"] * 1.2
        ):
            last["text"] += " " + w["text"]
            last["x1"] = max(last["x1"], w["x1"])
            last["bottom"] = max(last["bottom"], w["bottom"])
        else:
            lines.append({"key": key, "text": w["text"], "x0": w["x0"], "x1": w["x1"],
                          "top": w["top"], "bottom": w["bottom"]})
    return lines


def report(pdf_path, only_page=None, frame_width=None):
    out = []
    with pdfplumber.open(pdf_path) as pdf:
        for i, page in enumerate(pdf.pages, start=1):
            if only_page and i != only_page:
                continue
            # Pages cut by split_page.py keep the original coordinates with an offset bbox:
            # keep only what is inside the visible box and re-origin everything to its top-left.
            ox, oy = page.bbox[0], page.bbox[1]
            page = page.crop(page.bbox)  # clips objects that overflow the box (e.g. backgrounds)
            k = (frame_width / page.width) if frame_width else 1.0
            W, H = round(page.width * k), round(page.height * k)
            out.append(f"## Page {i} — {W} × {H} px" + (f" (rescaled ×{k:.3f})" if k != 1.0 else "") + "\n")

            def shift(o):
                o = dict(o)
                for key in ("x0", "x1"):
                    o[key] = o[key] - ox
                for key in ("top", "bottom"):
                    o[key] = o[key] - oy
                return o

            lines = [shift(l) for l in text_lines(page)]
            shapes = []  # filled rectangles and filled curves (rounded rects, pills, circles)
            for r in map(shift, page.rects):
                if r["width"] > 2 and r["height"] > 2 and r.get("fill"):
                    shapes.append({"x0": r["x0"], "x1": r["x1"], "top": r["top"], "bottom": r["bottom"],
                                   "fill": to_hex(r.get("non_stroking_color")),
                                   "stroke": to_hex(r.get("stroking_color")) if r.get("stroke") else None, "kind": "rect"})
            for c in map(shift, page.curves):
                if c.get("fill") and (c["x1"] - c["x0"]) > 2 and (c["bottom"] - c["top"]) > 2:
                    shapes.append({"x0": c["x0"], "x1": c["x1"], "top": c["top"], "bottom": c["bottom"],
                                   "fill": to_hex(c.get("non_stroking_color")),
                                   "stroke": to_hex(c.get("stroking_color")) if c.get("stroke") else None, "kind": "shape"})
            images = [shift(im) for im in page.images]

            def contains(a, b):
                return a["x0"] <= b["x0"] + 1 and a["x1"] >= b["x1"] - 1 and a["top"] <= b["top"] + 1 and a["bottom"] >= b["bottom"] - 1

            content = lines + [{"x0": im["x0"], "x1": im["x1"], "top": im["top"], "bottom": im["bottom"]} for im in images]
            backgrounds = [s_ for s_ in shapes if any(contains(s_, c) for c in content)]
            small_shapes = [s_ for s_ in shapes if s_ not in backgrounds]

            def px(v):
                return f"{v * k:.0f}"

            styles = Counter(l["key"] for l in lines)
            out.append("### Text styles (font · size · color → occurrences)")
            for (font, size, color), n in styles.most_common():
                out.append(f"- {font} · {size * k:.1f}px · {color} → {n}")
            out.append("")

            if backgrounds:
                out.append("### Backgrounds / containers (shapes that contain content)")
                for b in sorted(backgrounds, key=lambda b: b["top"]):
                    out.append(f"- {b['kind']} x={px(b['x0'])} y={px(b['top'])} {px(b['x1'] - b['x0'])}×{px(b['bottom'] - b['top'])} fill {b['fill']}"
                               + (f" stroke {b['stroke']}" if b["stroke"] else ""))
                out.append("")

            if lines:
                left = min(l["x0"] for l in lines)
                right = max(l["x1"] for l in lines)
                out.append(f"### Content bounds\n- text from x={px(left)} to x={px(right)} "
                           f"(left margin {px(left)}px, right margin {px(page.width - right)}px)\n")

            elems = [(l["top"], l["bottom"], l["x0"], l["x1"],
                      f'{l["key"][0]} {l["key"][1] * k:.1f}px {l["key"][2]} “{l["text"][:70]}”') for l in lines]
            elems += [(im["top"], im["bottom"], im["x0"], im["x1"],
                       f'image {px(im["x1"] - im["x0"])}×{px(im["bottom"] - im["top"])}') for im in images]
            elems += [(s_["top"], s_["bottom"], s_["x0"], s_["x1"],
                       f'{s_["kind"]} {px(s_["x1"] - s_["x0"])}×{px(s_["bottom"] - s_["top"])} fill {s_["fill"]}'
                       + (f' stroke {s_["stroke"]}' if s_["stroke"] else "")) for s_ in small_shapes]
            elems.sort(key=lambda e: (round(e[0]), e[2]))

            out.append("### Elements (top → bottom). gap = vertical space from the previous element's bottom")
            out.append("| y | x | w | h | gap | element |")
            out.append("|---|---|---|---|---|---|")
            prev_bottom = None
            for top, bottom, x0, x1, desc in elems:
                gap = "" if prev_bottom is None else px(top - prev_bottom)
                out.append(f"| {px(top)} | {px(x0)} | {px(x1 - x0)} | {px(bottom - top)} | {gap} | {desc} |")
                prev_bottom = bottom if prev_bottom is None else max(prev_bottom, bottom)
            out.append("")
    return "\n".join(out)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    page_arg = int(sys.argv[sys.argv.index("--page") + 1]) if "--page" in sys.argv else None
    fw = float(sys.argv[sys.argv.index("--frame-width") + 1]) if "--frame-width" in sys.argv else None
    print(report(sys.argv[1], page_arg, fw))
