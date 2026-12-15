#!/usr/bin/env python3
"""Pixelate generated menacing character images into true pixel art.

Source: assets/boss-gen/*.webp (1120x2240 generated portraits, dark bg).
Output: assets/boss-pixel/*.png at a 224x336 pixel grid, ~64 colours,
no dithering (clean edges), displayed nearest-neighbour via
image-rendering: pixelated.

Crop is waist-up only (top 52% of frame, centre 2:3 slice,
Street-Fighter VS splash style) so faces/props fill the tall
character-select rectangles and the arena splash.

Grid is matched to the LPC reference sprites (assets/boss/*.png):
those are 128x128 and were displayed ~190px tall on the cards, i.e.
~1.48 screen px per sprite pixel. The splash fills a ~500px-tall
card rectangle, so a 336px-tall grid lands at the same ~1.49 screen
px per pixel instead of the chunky ~3.5px of the old 96x144 grid.
64 colours also matches the LPC sprites' 62-91 colour range.
"""
import os
from PIL import Image, ImageEnhance, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), "..")
SRC = os.path.join(ROOT, "assets", "boss-gen")
DST = os.path.join(ROOT, "assets", "boss-pixel")
GRID = (224, 336)
COLORS = 64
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
    # Keep the glowing aura prominent: boost saturation only where it is
    # already strong (aura flames), leaving skin/cloth tones untouched,
    # so the 64-colour palette cannot crush the aura to mud.
    hsv = im.convert("HSV")
    h, sat, v = hsv.split()
    sat = sat.point(lambda x: min(255, int(x * 1.35)) if x > 110 else x)
    im = Image.merge("HSV", (h, sat, v)).convert("RGB")
    im = im.filter(ImageFilter.UnsharpMask(radius=2, percent=80))
    # Crush to the pixel grid, then quantize to a tight palette.
    small = im.resize(GRID, Image.LANCZOS)
    small = ImageEnhance.Contrast(small).enhance(1.08)
    pal = small.quantize(colors=COLORS, method=Image.MEDIANCUT,
                         dither=Image.Dither.NONE)
    return pal  # keep palette mode: far smaller PNG, same pixels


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
