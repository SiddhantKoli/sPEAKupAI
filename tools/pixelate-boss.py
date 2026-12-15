#!/usr/bin/env python3
"""Pixelate generated menacing character images into true pixel art.

Source: assets/boss-gen/*.webp (1120x2240 generated portraits, dark bg).
Output: assets/boss-pixel/*.png at a 96x144 pixel grid, ~32 colours,
no dithering (clean edges), displayed nearest-neighbour via
image-rendering: pixelated.

Crop is waist-up only (top 52% of frame, centre 2:3 slice,
Street-Fighter VS splash style) so faces/props fill the tall
character-select rectangles and the arena splash.
"""
import os
from PIL import Image, ImageEnhance, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), "..")
SRC = os.path.join(ROOT, "assets", "boss-gen")
DST = os.path.join(ROOT, "assets", "boss-pixel")
GRID = (96, 144)
COLORS = 32
NAMES = [
    "cap-crusader", "spin-rider", "nail-gunner", "quiet-killer",
    "string-fighter", "vampire-lord", "boss-professor", "boss-external",
]


def pixelate(path):
    im = Image.open(path).convert("RGB")
    w, h = im.size
    # Waist-up splash crop: top 52% of frame, centre 2:3 slice.
    crop_h = int(h * 0.52)
    crop_w = int(crop_h * GRID[0] / GRID[1])
    x0 = max(0, (w - crop_w) // 2)
    im = im.crop((x0, 0, x0 + crop_w, crop_h))
    # Punch up before crushing: contrast + saturation + slight sharpen
    # so signature colours survive quantization.
    im = ImageEnhance.Contrast(im).enhance(1.12)
    im = ImageEnhance.Color(im).enhance(1.18)
    im = im.filter(ImageFilter.UnsharpMask(radius=2, percent=80))
    # Crush to the pixel grid, then quantize to a tight palette.
    small = im.resize(GRID, Image.LANCZOS)
    small = ImageEnhance.Contrast(small).enhance(1.08)
    pal = small.quantize(colors=COLORS, method=Image.MEDIANCUT,
                         dither=Image.Dither.NONE)
    return pal.convert("RGB")


def main():
    os.makedirs(DST, exist_ok=True)
    for name in NAMES:
        out = pixelate(os.path.join(SRC, name + ".webp"))
        path = os.path.join(DST, name + ".png")
        out.save(path, optimize=True)
        print(name, out.size, len(out.getcolors(1 << 20)), "colours",
              os.path.getsize(path), "bytes")


if __name__ == "__main__":
    main()
