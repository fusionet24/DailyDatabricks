#!/usr/bin/env python3
"""Generate a portrait Daily Databricks carousel from a Quarto article.

    python scripts/generate_carousel.py site/tips/Performance/NOOP.qmd
    python scripts/generate_carousel.py site/tips/Performance/NOOP.qmd --list-code
    python scripts/generate_carousel.py site/tips/Performance/NOOP.qmd --code-index 2 3

Published guides use the website's reviewed slides by default. For other
articles or explicit --code-index selections, the PDF uses visible examples
from the article. No Quarto cells are executed.
"""

import argparse
from functools import lru_cache
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

import yaml
from PIL import Image, ImageDraw, ImageFont

from brand import (CAROUSEL_SIZE, CTA_NEWSLETTER, CTA_SITE, OUTPUT_DIR,
                   RED, font_bold, font_mono, font_regular)
from build_library import COPY, SITE, entry
from qmd_parser import parse_qmd, strip_inline_markdown

W, H = CAROUSEL_SIZE
MARGIN = 76
WIDTH = W - 2 * MARGIN
PAPER, INK, MUTED, RULE = "#FAF9F6", "#191B23", "#596171", "#D9DAD9"
FONTS = Path(__file__).resolve().parents[1] / "site/assets/fonts"
TYPE = {
    "bold": ("Inter_700Bold.woff", font_bold),
    "body": ("Inter_400Regular.woff", font_regular),
    "mono": ("DMMono_400Regular.woff", font_mono),
}


@lru_cache(maxsize=96)
def _font(face, size):
    file, fallback = TYPE[face]
    try:
        return ImageFont.truetype(str(FONTS / file), size)
    except OSError:
        return fallback(size)


def _fit(text, face, largest, width, height):
    """Fit whole words, including long identifiers. Never cut a line off."""
    for size in range(largest, 21, -2):
        font = _font(face, size)
        leading = round(size * (1.14 if face == "bold" else 1.32))
        lines = []
        for word in text.split():
            if font.getlength(word) > width:
                break
            if lines and font.getlength(f"{lines[-1]} {word}") <= width:
                lines[-1] += " " + word
            else:
                lines.append(word)
        else:
            if len(lines) * leading <= height:
                return font, leading, lines
    raise ValueError(f"Too much text for this slide. Shorten this passage: {text[:72]}")


def _paragraph(draw, x, y, layout, color=INK):
    font, leading, lines = layout
    for line in lines:
        draw.text((x, y), line, font=font, fill=color, anchor="lt")
        y += leading
    return y


def _mark(draw, x, y, scale):
    # Polygon equivalents of site/assets/mark.svg for Pillow's raster canvas.
    def face(points, color):
        draw.polygon([(x + a * scale, y + b * scale) for a, b in points], color)
    for start in (9.2, 19, 29.5):
        center = 17 if start == 9.2 else start + 8.5
        face([(1, start), (24, center), (24, center + 6), (1, center - 2.5)], RED)
        face([(24, center), (47, start), (47, center - 2.5), (24, center + 6)], "#B80F22")
    face([(24, 1), (47, 9.2), (24, 17), (1, 9.2)], "#FF4A46")


def _page(tip, page, total, label):
    image = Image.new("RGB", (W, H), PAPER)
    draw = ImageDraw.Draw(image)
    _mark(draw, MARGIN, 62, 1.32)
    draw.text((156, 106), "Daily Databricks", INK, _font("bold", 41), anchor="ls")
    topic = next((str(v) for v in tip.categories + tip.tags
                  if str(v).lower() not in ("databricks", "tips")), "Databricks")
    if _font("mono", 28).getlength(topic.upper()) > 422:
        topic = "Databricks"
    draw.text((W - MARGIN, 102), topic.upper(), MUTED, _font("mono", 28), anchor="rs")
    draw.line((MARGIN, 162, W - MARGIN, 162), RULE, 2)
    draw.rectangle((MARGIN, 212, MARGIN + 33, 218), RED)
    draw.text((129, 225), label, RED, _font("mono", 30), anchor="ls")

    gap = min(10, WIDTH / (2 * total))
    step = (WIDTH + gap) / total
    for i in range(total):
        x = MARGIN + i * step
        draw.rectangle((x, 1190, x + step - gap, 1196), RED if i < page else RULE)
    draw.text((MARGIN, 1258), CTA_SITE, MUTED, _font("mono", 31), anchor="ls")
    draw.text((W - MARGIN, 1258), f"{page:02d} / {total:02d}", INK, _font("mono", 30), anchor="rs")
    return image, draw


def _cover_art(draw, y):
    """A small isometric data flow using the same red planes as the mark."""
    for row in range(-5, 6):
        for col in range(31):
            x, cy = MARGIN + col * 31, y + 32 * row
            draw.ellipse((x - 1, cy - 1, x + 1, cy + 1), "#DADAD7")
    for x in (305, 736):
        draw.line((x, y, x + 40, y), MUTED, 3)
        draw.line((x + 30, y - 10, x + 40, y, x + 30, y + 10), MUTED, 3)
    for i in range(4):
        for j in range(3):
            x, cy = 96 + i * 46, y - 61 + j * 46
            draw.rounded_rectangle((x, cy, x + 33, cy + 33), 3, RED if i == 1 else INK)
    for i, h in enumerate((68, 130, 92, 158)):
        x = 814 + i * 46
        draw.rounded_rectangle((x, y + 78 - h, x + 33, y + 78), 3, RED if i == 3 else INK)
    # Three separated slabs with visible top and sides.
    for i in (1, 0, -1):
        baseline = y + i * 67 - 12
        top, left, right = (("#FF4A46", RED, "#B80F22") if i == -1
                            else ("#DCE0E5", "#ACB4C0", "#858D9C"))
        draw.polygon([(390, baseline), (540, baseline + 56),
                      (540, baseline + 82), (390, baseline + 26)], left)
        draw.polygon([(690, baseline), (540, baseline + 56),
                      (540, baseline + 82), (690, baseline + 26)], right)
        draw.polygon([(390, baseline), (540, baseline + 56),
                      (690, baseline), (540, baseline - 56)], top)


def _slide_hook(tip, total):
    image, draw = _page(tip, 1, total, "DATABRICKS TIP")
    font, leading, lines = _fit(strip_inline_markdown(tip.title), "bold", 98, WIDTH, 322)
    y = 273
    for i, line in enumerate(lines):
        draw.text((MARGIN, y), line, RED if i else INK, font, anchor="lt")
        y += leading
    _cover_art(draw, (y + 938) // 2)
    description = tip.description or tip.callout_text or ""
    if len(description) > 230:
        description = re.split(r"(?<=[.!?])\s+", description, maxsplit=1)[0]
    _paragraph(draw, MARGIN, 962, _fit(description, "body", 42, WIDTH, 210))
    return image


# A visual wrap never adds punctuation or deletes indentation. The number in
# the gutter records each logical source line; a bent arrow denotes a wrap.
CODE_WIDTH = WIDTH - 120
CODE_HEIGHT = 666


def _code_rows(code, size):
    font = _font("mono", size)
    limit = int(CODE_WIDTH / font.getlength("0"))
    offset = 0
    for number, line in enumerate(code.split("\n"), 1):
        while len(line) > limit:
            split = max((i + 1 for i, ch in enumerate(line[:limit]) if ch in " ,("), default=0)
            if split < limit // 2:
                split = limit
            yield number, line[:split], offset
            line = line[split:]
            offset += split
            number = None
        yield number, line, offset
        offset += len(line) + 1


def _code_pages(block):
    code = block.code.expandtabs(4)
    candidates = []
    table = bool(re.search(r"^-{2,}\s+-{2,}", code, re.M))
    for size in range(40, 27, -2):
        rows = list(_code_rows(code, size))
        capacity = CODE_HEIGHT // (size + 10)
        count = (len(rows) + capacity - 1) // capacity
        wraps = sum(number is None for number, _, _ in rows)
        # Preserve aligned result columns and favour whole lines over soft wraps.
        candidates.append((count, wraps * (20 if table else 4) - size, -size, rows))
    count, _, negative_size, rows = min(candidates)
    # Balance the pages so the last one never has just a stranded line.
    length = (len(rows) + count - 1) // count
    return [(block, -negative_size, rows[i:i+length], i // length + 1, count)
            for i in range(0, len(rows), length)]


@lru_cache(maxsize=8)
def _colours(code, language):
    """Lex once before wrapping so multi-line strings and comments stay intact."""
    colors = ["#F9FAFD"] * len(code)
    try:
        from pygments.lexers import get_lexer_by_name
        from pygments.token import Comment, String, Number, Keyword, Name
        from pygments.util import ClassNotFound
    except ImportError:
        return colors
    try:
        lexer = get_lexer_by_name(language)
    except ClassNotFound:
        return colors
    palette = [(Comment, "#B0B9C8"), (String, "#A6E7CD"), (Number, "#FFCC85"),
               (Keyword, "#FF928D"), (Name.Function, "#A6CFFF")]
    for offset, token, value in lexer.get_tokens_unprocessed(code):
        for kind, color in palette:
            if token in kind:
                colors[offset:offset+len(value)] = [color] * len(value)
                break
    return colors


def _draw_code_line(draw, x, y, line, font, colors):
    start = 0
    for end in range(1, len(line) + 1):
        if end == len(line) or colors[end] != colors[start]:
            draw.text((x + font.getlength(line[:start]), y), line[start:end],
                      colors[start], font, anchor="ls")
            start = end


def _slide_code(tip, spec, page, total):
    block, size, rows, part, parts = spec
    lang = block.lang.upper()
    if lang in ("TEXT", "TXT") and re.search(r"^-{2,}\s+-{2,}", block.code, re.M):
        lang = "RESULT"
    elif lang in ("TEXT", "TXT") or len(lang) > 24 or (tip.categories and lang == str(tip.categories[0]).upper()):
        lang = "EXAMPLE"
    label = f"{lang}   /   {part} OF {parts}" if parts > 1 else lang
    image, draw = _page(tip, page, total, label)
    heading = block.heading or strip_inline_markdown(tip.title)
    if heading.lower() in ("introduction", "detail", "summary"):
        heading = tip.title
    title = _fit(heading, "bold", 66, WIDTH, 154)
    y = _paragraph(draw, MARGIN, 266, title)
    height = len(rows) * (size + 10) + 64
    context = block.context if part == (1 if block.introduction else parts) else ""
    if not context and parts == 1 and height < 280:
        context = tip.summary_points[0] if tip.summary_points else tip.description
    caption = _fit(context, "body", 36, WIDTH, 202) if context and y + height < 870 else None
    spare = 1155 - y - height - (len(caption[2]) * caption[1] + 42 if caption else 0)
    y += max(38, spare // 3)
    if caption and block.introduction:
        y = _paragraph(draw, MARGIN, y, caption, MUTED) + 42
    draw.rounded_rectangle((MARGIN, y, W - MARGIN, y + height), 24, INK)
    font = _font("mono", size)
    colors = _colours(block.code.expandtabs(4), block.lang)
    for i, (number, line, offset) in enumerate(rows):
        baseline = y + 30 + size + i * (size + 10)
        x = MARGIN + 60
        if number:
            draw.text((x, baseline), str(number), "#A9B1C1", _font("mono", 21), anchor="rs")
        else:
            draw.line((x - 19, baseline - 15, x - 19, baseline - 7, x, baseline - 7),
                      "#A9B1C1", 2)
            draw.line((x - 6, baseline - 13, x, baseline - 7, x - 6, baseline - 1),
                      "#A9B1C1", 2)
        _draw_code_line(draw, MARGIN + 88, baseline, line, font, colors[offset:offset+len(line)])
    if caption and not block.introduction:
        _paragraph(draw, MARGIN, y + height + 42, caption, MUTED)
    return image


def _slide_summary(tip, points, page, total, start):
    image, draw = _page(tip, page, total, "RECAP")
    draw.text((MARGIN, 272), "What to remember", INK, _font("bold", 72), anchor="lt")
    height = 690 // len(points)
    y = 396
    for i, point in enumerate(points):
        draw.line((MARGIN, y, W - MARGIN, y), RULE, 2)
        draw.text((MARGIN, y + 38), f"{start + i:02d}", RED, _font("mono", 34), anchor="lt")
        layout = _fit(point, "body", 46, WIDTH - 94, height - 45)
        _paragraph(draw, MARGIN + 94, y + 34, layout)
        y += height
    if page == total:
        draw.text((MARGIN, 1140), f"Newsletter  /  {CTA_NEWSLETTER}", MUTED, _font("mono", 27), anchor="ls")
    return image


def _guide_for(source):
    """Match the full published path, including tutorial indexes and spaces."""
    if source.suffix != ".qmd" or not source.is_relative_to(SITE) or not source.is_file():
        return None

    def records(name):
        # Both data files are JSON arrays assigned to a window property.
        data = (SITE / "assets" / f"{name}.js").read_text(encoding="utf-8")
        return json.loads(data.split(f"window.DD_{name.upper()} =", 1)[1].strip().removesuffix(";"))

    url = source.relative_to(SITE).with_suffix(".html").as_posix()
    article = next((card for card in records("library") if card["url"] == url), None)
    if article:
        return next((story for story in records("stories") if story["id"] == article["id"]), None)
    return None


def _render_guide(guide, pdf_path):
    """Keep the requested filename and export only the finished PDF."""
    key = guide["key"]
    renderer = Path(__file__).resolve().with_name("render_guides.cjs")
    for tool in ("node", "inkscape", "pdfunite"):
        if not shutil.which(tool):
            sys.exit(f"Error: {tool} is required to export the reviewed slides. "
                     "Use --code-index 1 to export the first article example instead.")
    target = Path(pdf_path).absolute()
    target.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=target.parent) as folder:
        subprocess.run(["node", str(renderer), folder, "--pdf", f"--only={key}"], check=True)
        (Path(folder) / key / f"{key}.pdf").replace(target)


def generate_carousel(qmd_path, output_dir=None, code_indices=None):
    """Export a reviewed guide or use 1-based indices into visible code blocks."""
    source = Path(qmd_path).resolve()
    out_dir = output_dir or OUTPUT_DIR
    basename = source.parent.name if source.stem == "index" else source.stem.strip()
    pdf_path = os.path.join(out_dir, f"{basename}-carousel.pdf")
    guide = _guide_for(source) if not code_indices else None
    if guide:
        _render_guide(guide, pdf_path)
        total = len(guide["scenes"])
    else:
        total = _render_examples(source, pdf_path, code_indices)
    print(f"Carousel PDF saved to: {pdf_path}")
    print(f"Total slides: {total}")
    print(f"Dimensions: {W}x{H} px (LinkedIn portrait)")
    return pdf_path


def _render_examples(source, pdf_path, code_indices):
    tip = parse_qmd(source)
    # Share the site's edited headline, summary and topic, where available.
    if source.is_relative_to(SITE) and COPY.exists():
        card = entry(source, yaml.safe_load(COPY.read_text(encoding="utf-8")) or {})
        if card:
            tip.title = card["title"]
            tip.description = card["summary"]
            tip.categories = [card["topic"]]
    if not tip.title:
        sys.exit(f"Error: Could not parse title from {source}")
    if code_indices and any(i < 1 or i > len(tip.code_blocks) for i in code_indices):
        sys.exit(f"Error: --code-index out of range. {source} has {len(tip.code_blocks)} code blocks.")

    blocks = [tip.code_blocks[i-1] for i in code_indices] if code_indices else tip.code_blocks[:1]
    examples = [spec for block in blocks for spec in _code_pages(block)]
    points = tip.summary_points or [tip.callout_text or tip.description]
    if not any(points):
        sys.exit(f"Error: No summary, callout or description in {source}")
    group_count = (len(points) + 2) // 3
    groups = [points[i*len(points)//group_count:(i+1)*len(points)//group_count]
              for i in range(group_count)]
    total = 1 + len(examples) + len(groups)
    slides = [_slide_hook(tip, total)]
    slides.extend(_slide_code(tip, spec, i, total) for i, spec in enumerate(examples, 2))
    next_point = 1
    for group in groups:
        slides.append(_slide_summary(tip, group, len(slides) + 1, total, next_point))
        next_point += len(group)

    Path(pdf_path).parent.mkdir(parents=True, exist_ok=True)
    slides[0].save(pdf_path, save_all=True, append_images=slides[1:],
                   resolution=150, quality=96, subsampling=0, title=tip.title)
    return len(slides)


def list_code_blocks(qmd_path):
    """Print the post's code blocks so you can pick indices for --code-index."""
    tip = parse_qmd(qmd_path)
    if not tip.code_blocks:
        print("No code blocks found.")
        return
    for i, block in enumerate(tip.code_blocks, 1):
        first_line = block.code.splitlines()[0][:60]
        print(f"{i:>2}. [{block.lang}] {block.heading or '(no heading)'}")
        print(f"    {first_line}")


def main():
    parser = argparse.ArgumentParser(
        description="Export a reviewed LinkedIn carousel for a published guide. "
                    "Other articles use the first visible code block."
    )
    parser.add_argument("qmd_file", help="Path to the .qmd tip file")
    parser.add_argument(
        "--output-dir",
        default=None,
        help="Output directory (default: output/)",
    )
    parser.add_argument(
        "--code-index",
        type=int,
        nargs="+",
        default=None,
        metavar="N",
        help="Build slides from these 1-based code blocks in order, overriding "
             "any reviewed guide. Use --list-code to see them.",
    )
    parser.add_argument(
        "--list-code",
        action="store_true",
        help="List the post's code blocks with their indices, then exit.",
    )
    args = parser.parse_args()

    if not os.path.exists(args.qmd_file):
        print(f"Error: File not found: {args.qmd_file}")
        sys.exit(1)

    if args.list_code:
        list_code_blocks(args.qmd_file)
        return

    generate_carousel(
        args.qmd_file,
        output_dir=args.output_dir,
        code_indices=args.code_index,
    )


if __name__ == "__main__":
    main()
