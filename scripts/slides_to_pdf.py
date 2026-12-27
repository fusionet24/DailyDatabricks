#!/usr/bin/env python3
"""Combine slide images into one carousel PDF, one 1920x1080 pt page per slide.

Usage: slides_to_pdf.py output.pdf slide-0.png slide-1.png ...
"""

import sys

from PIL import Image


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    output, *paths = sys.argv[1:]
    pages = [Image.open(path).convert("RGB") for path in paths]
    # 72 dpi maps pixels to points, so a 2x render needs 144 to stay 1920x1080.
    dpi = 72 * pages[0].width / 1920
    pages[0].save(
        output,
        "PDF",
        save_all=True,
        append_images=pages[1:],
        resolution=dpi,
        quality=85,
        optimize=True,
        progressive=True,
    )


if __name__ == "__main__":
    main()
