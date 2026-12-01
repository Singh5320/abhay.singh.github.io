"""Render the supplied scanline treatment with Pillow.

Run from the portfolio with: python scripts/render-steve-jobs-scanline.py
Pass the original PNG as an argument to render that source instead.
Default source: Blake Patterson, Steve Jobs presents iPhone (cropped).
https://commons.wikimedia.org/wiki/File:Steve_Jobs_presents_iPhone_(cropped).jpg
License: https://creativecommons.org/licenses/by/2.0/
"""

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageOps


def main():
    script_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", nargs="?", type=Path, default=script_dir / "steve-jobs-source.jpg")
    parser.add_argument("--svg", type=Path, help="Also save the scanline ribbons as an SVG.")
    args = parser.parse_args()

    width, height = 1680, 1260
    columns, rows = 560, 270
    dx, dy = width / (columns - 1), height / rows
    background, ink = "#09080a", "#f2d2aa"
    with Image.open(args.source) as original:
        source = ImageOps.pad(original.convert("L"), (width, height), color=0)
        samples = source.filter(ImageFilter.GaussianBlur(2)).resize(
            (columns, rows), Image.Resampling.LANCZOS
        ).load()

    scale = 2
    preview = Image.new("RGB", (width * scale, height * scale), background)
    draw = ImageDraw.Draw(preview)
    paths = []
    for row in range(rows):
        y = (row + .5) * dy
        top, bottom = [], []
        for column in range(columns):
            tone = min(1, max(0, (samples[column, row] / 255 - .018) / .81)) ** .8
            half = max(0, tone - .014) * dy * .89 / 2
            x = column * dx
            top.append((x, y - half))
            bottom.append((x, y + half))
        ribbon = top + bottom[::-1]
        draw.polygon([(x * scale, y * scale) for x, y in ribbon], fill=ink)
        if args.svg:
            coordinates = " ".join(f"{x:.1f},{y:.2f}" for x, y in ribbon)
            paths.append(f'<path d="M{coordinates} Z"/>')

    preview.resize((width, height), Image.Resampling.LANCZOS).save(
        script_dir.parent / "src" / "assets" / "steve-jobs-scanline-preview.png", optimize=True
    )
    if args.svg:
        svg = (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}">'
            f'<rect width="100%" height="100%" fill="{background}"/><g fill="{ink}">'
            + "\n".join(paths)
            + "</g></svg>"
        )
        args.svg.write_text(svg, encoding="utf-8")


if __name__ == "__main__":
    main()
