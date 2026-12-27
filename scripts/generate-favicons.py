#!/usr/bin/env python3
"""Generate raster favicons from the site palette."""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1] / "public"
BG = "#0B1220"
ACCENT = "#3EE0B0"
RING = (62, 224, 176, 72)


def font_for(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "/System/Library/Fonts/SFNSRounded.ttf",
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/Library/Fonts/Arial Bold.ttf",
        "/System/Library/Fonts/Supplemental/Helvetica.ttc",
    ]
    for path in candidates:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def draw_icon(size: int) -> Image.Image:
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    radius = max(4, round(size * 0.25))
    draw.rounded_rectangle((0, 0, size - 1, size - 1), radius=radius, fill=BG)

    inset = max(2, round(size * 0.08))
    draw.rounded_rectangle(
        (inset, inset, size - inset - 1, size - inset - 1),
        radius=max(3, round(size * 0.2)),
        outline=RING,
        width=max(1, round(size / 24)),
    )

    font = font_for(max(10, round(size * 0.56)))
    text = "S"
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    x = (size - tw) // 2 - bbox[0]
    y = (size - th) // 2 - bbox[1] - round(size * 0.03)
    draw.text((x, y), text, fill=ACCENT, font=font)

    bar_h = max(1, round(size * 0.07))
    bar_w = round(size * 0.42)
    bar_x = (size - bar_w) // 2
    bar_y = size - inset - bar_h - round(size * 0.02)
    draw.rounded_rectangle(
        (bar_x, bar_y, bar_x + bar_w, bar_y + bar_h),
        radius=bar_h // 2,
        fill=(62, 224, 176, 140),
    )
    return img


def main() -> None:
    ROOT.mkdir(parents=True, exist_ok=True)
    sizes = [16, 32, 48]
    images = [draw_icon(s) for s in sizes]
    ico_path = ROOT / "favicon.ico"
    images[-1].save(
        ico_path,
        format="ICO",
        sizes=[(s, s) for s in sizes],
        append_images=images[:-1],
    )

    draw_icon(32).save(ROOT / "favicon-32x32.png", format="PNG")
    draw_icon(16).save(ROOT / "favicon-16x16.png", format="PNG")
    draw_icon(180).save(ROOT / "apple-touch-icon.png", format="PNG")
    draw_icon(192).save(ROOT / "icon-192.png", format="PNG")
    draw_icon(512).save(ROOT / "icon-512.png", format="PNG")
    print("Wrote favicon assets to", ROOT)


if __name__ == "__main__":
    main()