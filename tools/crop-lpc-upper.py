#!/usr/bin/env python3
"""Crop LPC chibi sprites (assets/boss/*.png) to menacing upper body.

Head + torso only (waist-up), tight to the sprite's own bounding box with a
small pad. The LPC pixels themselves are untouched — no recolour, no redraw —
so the result is exactly the LPC reference art, enlarged pixel-perfect in UI.
Output: assets/boss-upper/*.png
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "boss"
DST = ROOT / "assets" / "boss-upper"
WAIST_Y = 98  # torso cut: below belt/buttons, above legs (sprites are 128 tall)
PAD_X, PAD_TOP = 5, 4

DST.mkdir(parents=True, exist_ok=True)
for path in sorted(SRC.glob("*.png")):
    im = Image.open(path).convert("RGBA")
    bbox = im.getbbox()
    x0 = max(0, bbox[0] - PAD_X)
    x1 = min(im.width, bbox[2] + PAD_X)
    y0 = max(0, bbox[1] - PAD_TOP)
    crop = im.crop((x0, y0, x1, WAIST_Y))
    crop.save(DST / path.name, optimize=True)
    print(path.name, crop.size)
