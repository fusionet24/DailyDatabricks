"""Parse .qmd tip files to extract content for social image generation."""

import re
import yaml
from dataclasses import dataclass, field


def strip_inline_markdown(text):
    """Remove inline markdown so text renders cleanly as plain pixels.

    Images cannot render `code`, **bold** or [links](url), so the markers
    would otherwise be drawn literally.
    """
    if not text:
        return text
    # Links and images: keep the label, drop the target.
    text = re.sub(r"!?\[([^\]]*)\]\([^)]*\)", r"\1", text)
    # Bold, italic, and inline code markers.
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"(?<!\*)\*([^*\n]+)\*(?!\*)", r"\1", text)
    text = re.sub(r"`([^`]+)`", r"\1", text)
    return re.sub(r"[ \t]+", " ", text).strip()


@dataclass
class CodeBlock:
    """A fenced code block, with the heading it sits under."""
    lang: str = ""
    code: str = ""
    heading: str = ""
    context: str = ""
    introduction: bool = False


@dataclass
class TipContent:
    """Structured content extracted from a .qmd tip file."""
    title: str = ""
    description: str = ""
    categories: list = field(default_factory=list)
    tags: list = field(default_factory=list)
    date_modified: str = ""
    image: str = ""
    code_lang: str = ""
    code_snippet: str = ""
    callout_text: str = ""
    summary_points: list = field(default_factory=list)
    code_blocks: list = field(default_factory=list)


def _context(paragraph):
    """Select a short, complete piece of prose beside the example, if present."""
    text = paragraph.strip()
    if not text or re.match(r"[#`~:!|<>*-]|\d+[.]", text) or re.search(r"`{3}|~{3}|:::", text):
        return ""
    text = strip_inline_markdown(" ".join(text.split()))
    if len(text) > 185:
        text = re.split(r"(?<=[.!?])\s+", text, maxsplit=1)[0]
    return text if 24 <= len(text) <= 185 else ""


_FENCE = (r"^ {0,3}(?P<fence>`{3,}|~{3,})(?P<info>[^\n]*)\n"
          r"(?P<source>.*?)^ {0,3}(?P=fence)[ \t]*$")


def _extract_code_blocks(body):
    """Collect visible examples in source order, including Quarto code cells.

    Match complete fences before inspecting the info string. Otherwise comments
    inside executable or raw HTML cells can be mistaken for section headings.
    """
    blocks = []
    heading = ""
    pattern = re.compile(
        r"^#{1,6}[ \t]+(?P<heading>[^\n]*)$|" + _FENCE,
        re.DOTALL | re.MULTILINE,
    )
    for match in pattern.finditer(body):
        if match["heading"] is not None:
            heading = strip_inline_markdown(match["heading"]).rstrip(":")
            continue
        info = match["info"].strip()
        if info.startswith("{="):
            continue
        lang = re.match(r"[\w+#-]+", info.lstrip("{. "))
        lines = match["source"].splitlines()
        # Quarto YAML options belong to the cell, not to the published code.
        options = []
        while lines:
            option = re.match(r"^\s*(?:#|//|--)\|\s?(.*)$", lines[0])
            if not option and lines[0].strip():
                break
            lines.pop(0)
            if option:
                options.append(option[1])
        if re.search(r"\b(?:echo|include)\s*[:=]\s*(?:false|f|no|off|0)\b",
                     "\n".join([info, *options]), re.I):
            continue
        code = "\n".join(lines).rstrip("\n")
        if not code.strip():
            continue
        previous = _context(body[:match.start()].rstrip().split("\n\n")[-1])
        following = _context(body[match.end():].lstrip().split("\n\n")[0])
        blocks.append(CodeBlock(
            lang=lang[0].lower() if lang else "text", code=code,
            heading=heading, context=previous or following, introduction=bool(previous),
        ))
    return blocks


def parse_qmd(filepath):
    """Parse a .qmd file and return a TipContent dataclass."""
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    tip = TipContent()

    # Parse YAML frontmatter
    fm_match = re.match(r"^---\n(.*?)\n---", content, re.DOTALL)
    if fm_match:
        try:
            fm = yaml.safe_load(fm_match.group(1))
            if fm:
                tip.title = fm.get("title", "")
                tip.description = strip_inline_markdown(fm.get("description", ""))
                tip.date_modified = fm.get("date-modified", "")
                tip.image = fm.get("image", "")

                cats = fm.get("categories", [])
                if isinstance(cats, list):
                    tip.categories = cats
                elif isinstance(cats, str):
                    tip.categories = [c.strip() for c in cats.split(",")]

                tags = fm.get("tags", [])
                if isinstance(tags, list):
                    tip.tags = tags
                elif isinstance(tags, str):
                    tip.tags = [t.strip() for t in tags.split(",")]
        except yaml.YAMLError:
            pass

    body = content[fm_match.end():] if fm_match else content

    # Extract every code block, then pick a default (prefer Python).
    tip.code_blocks = _extract_code_blocks(body)
    if tip.code_blocks:
        python_blocks = [b for b in tip.code_blocks if b.lang == "python"]
        default = python_blocks[0] if python_blocks else tip.code_blocks[0]
        tip.code_lang = default.lang
        tip.code_snippet = default.code

    # Never copy cell contents into prose, even if a comment resembles Markdown.
    body = re.sub(_FENCE, "", body, flags=re.M | re.S)

    # Extract first callout block text
    callout_match = re.search(
        r'::: \{\.callout-\w+.*?\}\n(.*?)\n:::',
        body,
        re.DOTALL,
    )
    if callout_match:
        tip.callout_text = strip_inline_markdown(callout_match.group(1).strip())

    # Extract summary bullet points
    summary_match = re.search(
        r"^#{1,6}[ \t]+Summary[ \t]*\n((?:\s*[-*+][ \t]+[^\n]+)+)", body, re.M | re.I
    )
    if summary_match:
        points = re.findall(r"^\s*[-*+][ \t]+(.*)", summary_match.group(1), re.M)
        tip.summary_points = [strip_inline_markdown(p.strip()) for p in points]

    return tip
