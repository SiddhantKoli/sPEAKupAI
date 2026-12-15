#!/usr/bin/env python3
"""Build SpeakUp boss-fight sprites from Universal LPC layered parts.

Requires a local clone of LiberatedPixelCup/Universal-LPC-Spritesheet-
Character-Generator at ~/workspace/lpc-prototype (or $LPC_DIR).
Output: assets/boss/<id>.png (64x64, transparent) + assets/boss/CREDITS.txt
Recipe: LPC base + palette recolour + custom signature part drawn in
LPC shading where the library lacks it (cap/chain, hat/goggles,
star cap, butterfly, spiked shoulders). Original archetypes only.
"""
import colorsys, csv, os
from PIL import Image, ImageDraw

LPC = os.environ.get("LPC_DIR", os.path.expanduser("~/workspace/lpc-prototype"))
S = os.path.join(LPC, "spritesheets") + "/"
OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "boss")
os.makedirs(OUT, exist_ok=True)

used = {}  # sprite id -> [part paths]

def frame(sprite, path):
    used.setdefault(sprite, []).append(path)
    im = Image.open(S + path).convert("RGBA")
    return im.crop((0, 128, 64, 192))  # down-facing idle frame

def recolor(im, hue, sat, lo, hi):
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if a:
                _, _, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
                nr, ng, nb = colorsys.hsv_to_rgb(hue, sat, lo + (hi - lo) * v)
                px[x, y] = (int(nr * 255), int(ng * 255), int(nb * 255), a)
    return im

def compose(sprite, layers):
    base = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
    for layer in layers:
        if layer is not None:
            base.alpha_composite(layer)
    return base

def pattern(img, fn):
    """Recolour existing opaque pixels where fn(x, y) returns an RGB tint
    multiplier tuple, preserving the sprite's own shading."""
    px = img.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b, a = px[x, y]
            if a:
                tint = fn(x, y)
                if tint:
                    px[x, y] = (min(255, int(r * tint[0])), min(255, int(g * tint[1])),
                                min(255, int(b * tint[2])), a)
    return img

def star(d, cx, cy, color, r=2):
    pts = [(cx, cy - r), (cx, cy + r), (cx - r, cy), (cx + r, cy),
           (cx - 1, cy - 1), (cx + 1, cy - 1), (cx - 1, cy + 1), (cx + 1, cy + 1),
           (cx, cy)]
    for p in pts: d.point(p, fill=color)

def heart(d, cx, cy, color, hi):
    d.rectangle([cx - 2, cy - 1, cx - 1, cy], fill=color)
    d.rectangle([cx + 1, cy - 1, cx + 2, cy], fill=color)
    d.rectangle([cx - 2, cy + 1, cx + 2, cy + 1], fill=color)
    d.rectangle([cx - 1, cy + 2, cx + 1, cy + 2], fill=color)
    d.point((cx, cy + 3), fill=color); d.point((cx - 2, cy - 1), fill=hi)

OUT_C = (18, 18, 28, 255)
G1, G2, G3, G4 = (122,78,16,255), (201,146,42,255), (242,193,78,255), (255,224,138,255)

def cap_crusader():
    sid = "cap-crusader"
    # Chain FIRST (behind coat/shoulder): hangs from side/back of cap
    # down behind the left shoulder, thick gold links, no front loop.
    chain = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
    d = ImageDraw.Draw(chain)
    links = [(20,20),(19,22),(18,24),(17,26),(17,28),(17,30),(17,32),(18,34),(18,36),(19,38)]
    for i, (x, y) in enumerate(links):
        d.rectangle([x, y, x+1, y+1], fill=G2)
        d.point((x, y), fill=G4); d.point((x+1, y+1), fill=G1)
        if i % 2: d.point((x+1, y), fill=G3)
    img = compose(sid, [
        frame(sid, "body/bodies/male/walk.png"),
        frame(sid, "head/heads/human/male/walk.png"),
        chain,
        recolor(frame(sid, "legs/pants/male/walk.png"), 0.65, 0.35, 0.03, 0.22),
        recolor(frame(sid, "feet/shoes/basic/male/walk.png"), 0.65, 0.2, 0.02, 0.18),
        recolor(frame(sid, "torso/clothes/longsleeve/longsleeve2_vneck/male/walk.png"), 0.45, 0.35, 0.08, 0.4),
        frame(sid, "torso/jacket/frock/male/walk/black.png"),
        recolor(frame(sid, "hair/cowlick_tall/adult/walk.png"), 0.65, 0.4, 0.02, 0.28),
    ])
    d = ImageDraw.Draw(img)
    D1, D2, D3, HI = (30,30,42,255), (42,42,58,255), (58,58,78,255), (86,86,112,255)
    dome = [(11,27,37),(12,25,39),(13,24,40),(14,23,41),(15,23,41),(16,22,42),
            (17,22,42),(18,22,42),(19,22,42),(20,22,42)]
    for y, x0, x1 in dome:
        d.rectangle([x0, y, x1, y], fill=D2)
        d.rectangle([x0, y, x0+1, y], fill=D1); d.rectangle([x1-1, y, x1, y], fill=D1)
        d.point((x0, y), fill=OUT_C); d.point((x1, y), fill=OUT_C)
    for x in range(27, 34): d.point((x, 12), fill=HI)
    for x in range(26, 31): d.point((x, 13), fill=D3)
    for y in range(13, 20): d.point((32, y), fill=D1)
    d.rectangle([22, 20, 42, 21], fill=D1); d.rectangle([22, 20, 42, 20], fill=OUT_C)
    d.rectangle([21, 22, 43, 23], fill=D1); d.rectangle([22, 22, 42, 22], fill=D3)
    for x in range(24, 41): d.point((x, 23), fill=OUT_C)
    for (x, y) in [(31,17),(32,17),(33,17),(30,18),(34,18),(30,19),(34,19),(31,20),(32,20),(33,20)]:
        d.point((x, y), fill=G2)
    d.rectangle([31, 18, 33, 19], fill=G3); d.point((31, 18), fill=G4)
    d.rectangle([37, 18, 39, 19], fill=G2); d.point((37, 18), fill=G4)
    d.rectangle([22, 24, 23, 27], fill=D1); d.rectangle([41, 24, 42, 27], fill=D1)
    # chain anchor at cap side (over hair, behind brim edge)
    d.rectangle([20, 20, 21, 21], fill=G2); d.point((20, 20), fill=G4)
    for by in (36, 40, 44):  # gold coat buttons
        d.rectangle([24, by, 25, by+1], fill=G2); d.point((24, by), fill=G4)
        d.rectangle([39, by, 40, by+1], fill=G2); d.point((39, by), fill=G4)
    for i in range(4):  # stern brows
        d.point((25+i, 25+(i > 1)), fill=OUT_C); d.point((25+i, 26+(i > 1)), fill=OUT_C)
        d.point((39-i, 25+(i > 1)), fill=OUT_C); d.point((39-i, 26+(i > 1)), fill=OUT_C)
    return img

def spin_rider():
    sid = "spin-rider"
    img = compose(sid, [
        recolor(frame(sid, "hair/long/adult/walk.png"), 0.11, 0.55, 0.25, 0.95),
        frame(sid, "body/bodies/male/walk.png"),
        frame(sid, "head/heads/human/male/walk.png"),
        recolor(frame(sid, "legs/pants/male/walk.png"), 0.08, 0.45, 0.28, 0.72),  # tan pants
        recolor(frame(sid, "feet/boots/basic/male/walk.png"), 0.07, 0.5, 0.06, 0.32),
        recolor(frame(sid, "torso/clothes/longsleeve/longsleeve2/male/walk.png"), 0.78, 0.5, 0.12, 0.55),  # purple shirt
        recolor(frame(sid, "hair/long/adult/walk.png"), 0.11, 0.55, 0.3, 1.0),
    ])
    d = ImageDraw.Draw(img)
    TAN, TAN_D, TAN_L, TAN_X = (168,132,82,255), (112,84,48,255), (214,178,122,255), (76,56,32,255)
    # tall rounded crown
    for y, x0, x1 in [(6,29,35),(7,27,37),(8,26,38),(9,26,38),(10,25,39),(11,25,39),(12,25,39),(13,25,39),(14,25,39)]:
        d.rectangle([x0, y, x1, y], fill=TAN)
        d.rectangle([x0, y, x0+1, y], fill=TAN_D); d.rectangle([x1-1, y, x1, y], fill=TAN_D)
        d.point((x0, y), fill=OUT_C); d.point((x1, y), fill=OUT_C)
    d.rectangle([28, 7, 32, 9], fill=TAN_L)
    # goggles pushed up on crown, strap around
    d.rectangle([24, 10, 40, 10], fill=(70,44,110,255))
    for gx in (25, 34):
        d.rectangle([gx, 9, gx+5, 12], fill=(52,36,84,255))
        d.rectangle([gx+1, 10, gx+4, 11], fill=(165,220,245,255))
        d.point((gx+1, 10), fill=(255,255,255,255))
    d.rectangle([31, 10, 33, 11], fill=(52,36,84,255))
    # curved wide brim, dipped at sides
    for y, x0, x1 in [(15,20,44),(16,17,47),(17,16,48),(18,17,47)]:
        d.rectangle([x0, y, x1, y], fill=TAN)
        d.point((x0, y), fill=OUT_C); d.point((x1, y), fill=OUT_C)
    d.rectangle([20, 15, 44, 15], fill=TAN_L)
    d.rectangle([17, 18, 47, 18], fill=TAN_D)
    d.rectangle([25, 14, 39, 14], fill=TAN_X)  # hat band shadow under goggles
    # toothy grin, gold tooth, green gum hint
    d.rectangle([29, 30, 35, 30], fill=(120,60,50,255))
    d.rectangle([29, 31, 35, 31], fill=(255,255,255,255))
    for x in (30, 32): d.point((x, 31), fill=(170,170,170,255))
    d.point((34, 31), fill=G3); d.point((35, 31), fill=(255,255,255,255))
    # cape strap diagonal
    for i in range(8): d.rectangle([24+i, 34+i, 25+i, 35+i], fill=TAN_D)
    d.rectangle([31, 42, 33, 43], fill=G2, outline=G1)  # strap buckle at hip
    # green steel ball in viewer-right hand
    d.ellipse([42, 38, 50, 46], fill=(52,140,84,255), outline=(20,70,42,255))
    d.rectangle([44, 40, 45, 41], fill=(170,240,195,255))
    d.arc([42, 38, 50, 46], 20, 160, fill=(24,84,48,255))
    d.rectangle([42, 45, 44, 46], fill=(242,194,155,255))  # thumb over ball edge
    return img

def nail_gunner():
    sid = "nail-gunner"
    img = compose(sid, [
        recolor(frame(sid, "hair/long/adult/walk.png"), 0.12, 0.6, 0.4, 1.0),  # blonde sides
        frame(sid, "body/bodies/male/walk.png"),
        frame(sid, "head/heads/human/male/walk.png"),
        recolor(frame(sid, "legs/pants/male/walk.png"), 0.62, 0.65, 0.18, 0.62),  # blue pants
        recolor(frame(sid, "feet/shoes/basic/male/walk.png"), 0.6, 0.4, 0.35, 0.9),
        recolor(frame(sid, "torso/clothes/longsleeve/longsleeve2/male/walk.png"), 0.75, 0.06, 0.72, 1.0),  # white top
        recolor(frame(sid, "hair/bangs/adult/walk.png"), 0.12, 0.6, 0.45, 1.0),
    ])
    # purple stripes across white top
    pattern(img, lambda x, y: (0.55, 0.35, 1.15) if 22 <= x <= 42 and y in (35, 36, 40, 41) else None)
    d = ImageDraw.Draw(img)
    W, W_D, W_L = (238,240,248,255), (178,186,214,255), (255,255,255,255)
    BLUE, BLUE_D = (52,92,196,255), (30,56,132,255)
    # white knit bandana dome
    for y, x0, x1 in [(9,29,35),(10,27,37),(11,26,38),(12,25,39),(13,24,40),(14,24,40),(15,24,40),(16,23,41),(17,23,41)]:
        d.rectangle([x0, y, x1, y], fill=W)
        d.rectangle([x0, y, x0+1, y], fill=W_D); d.rectangle([x1-1, y, x1, y], fill=W_D)
        d.point((x0, y), fill=OUT_C); d.point((x1, y), fill=OUT_C)
    d.rectangle([28, 10, 32, 11], fill=W_L)
    d.rectangle([23, 18, 41, 20], fill=W); d.rectangle([23, 20, 41, 20], fill=W_D)
    d.rectangle([23, 18, 41, 18], fill=OUT_C)
    # blue stars on bandana
    star(d, 26, 13, BLUE, 1); star(d, 38, 13, BLUE, 1)
    # gold horseshoe emblem centre front
    for (x, y) in [(29,13),(29,14),(29,15),(29,16),(30,17),(31,18),(32,18),(33,18),(34,17),(35,16),(35,15),(35,14),(35,13)]:
        d.rectangle([x, y, x+1, y], fill=G2)
    d.point((29, 13), fill=G4); d.point((36, 13), fill=G4)
    # blue heart shoulder pads
    for cx in (21, 43):
        d.ellipse([cx-3, 32, cx+3, 37], fill=BLUE, outline=BLUE_D)
        heart(d, cx, 34, (150,200,255,255), (255,255,255,255))
    # white stars on blue pants
    d.point((27,50),fill=W_L); d.point((37,54),fill=W_L); d.point((36,47),fill=W_L)
    # light blue nails
    # light-blue nails on viewer-right hand + tiny nail sparkle touching fingertip
    for nx in (42, 44, 46): d.point((nx, 46), fill=(140,215,250,255))
    return img

def quiet_killer():
    sid = "quiet-killer"
    img = compose(sid, [
        frame(sid, "body/bodies/male/walk.png"),
        frame(sid, "head/heads/human/male/walk.png"),
        recolor(frame(sid, "legs/formal/male/walk.png"), 0.75, 0.16, 0.32, 0.72),  # light purple/grey suit
        recolor(frame(sid, "feet/shoes/basic/male/walk.png"), 0.07, 0.45, 0.06, 0.3),
        recolor(frame(sid, "torso/clothes/longsleeve/formal/male/walk/white.png"), 0.38, 0.45, 0.2, 0.62),  # green shirt
        recolor(frame(sid, "torso/jacket/collared/male/walk/white.png"), 0.75, 0.16, 0.42, 0.88),
        recolor(frame(sid, "neck/tie/necktie/male/walk/red.png"), 0.8, 0.35, 0.08, 0.32),  # dark tie
        recolor(frame(sid, "hair/parted/adult/walk.png"), 0.12, 0.5, 0.5, 1.0),  # slicked blonde
    ])
    # green shirt vertical stripes (centre chest only)
    pattern(img, lambda x, y: (0.7, 0.9, 0.7) if 29 <= x <= 35 and 35 <= y <= 43 and x % 3 == 0 else None)
    d = ImageDraw.Draw(img)
    # gold skull emblem on tie
    d.ellipse([31, 37, 33, 40], fill=G3, outline=G1)
    d.point((31, 38), fill=OUT_C); d.point((33, 38), fill=OUT_C)
    # calm smirk, heavy-lidded eyes
    d.rectangle([30, 30, 34, 30], fill=(138,75,58,255)); d.point((34, 29), fill=(138,75,58,255))
    d.rectangle([26, 25, 29, 25], fill=(90,70,40,255)); d.rectangle([35, 25, 38, 25], fill=(90,70,40,255))
    # raised hand, index finger up
    return img

def string_fighter():
    sid = "string-fighter"
    img = compose(sid, [
        recolor(frame(sid, "hair/ponytail/adult/bg/walk.png"), 0.12, 0.6, 0.4, 1.0),  # blonde braid/ponytail
        frame(sid, "body/bodies/female/walk.png"),
        frame(sid, "head/heads/human/female/walk.png"),
        recolor(frame(sid, "legs/leggings/thin/walk.png"), 0.38, 0.55, 0.08, 0.38),  # dark green pants
        recolor(frame(sid, "feet/shoes/basic/thin/walk.png"), 0.38, 0.5, 0.1, 0.45),
        recolor(frame(sid, "torso/clothes/longsleeve/longsleeve2/female/walk.png"), 0.38, 0.55, 0.1, 0.45),  # dark green top
        recolor(frame(sid, "hair/bangs/adult/walk.png"), 0.12, 0.6, 0.45, 1.0),  # blonde fringe
    ])
    # grid pattern on top + pants
    pattern(img, lambda x, y: (1.18, 1.35, 1.18) if 32 <= y <= 60 and (x % 4 == 0 or y % 4 == 0) else None)
    d = ImageDraw.Draw(img)
    GRN, GRN_D, GRN_L = (28,140,84,255), (14,84,50,255), (90,220,150,255)
    # two green buns
    for cx in (23, 41):
        d.ellipse([cx-4, 10, cx+4, 18], fill=GRN, outline=GRN_D)
        d.ellipse([cx-2, 12, cx-1, 13], fill=GRN_L)
    # green eyes + lips
    d.point((27, 25), fill=GRN_L); d.point((37, 25), fill=GRN_L)
    d.rectangle([31, 30, 33, 30], fill=GRN)
    # butterfly chest emblem, gold + green
    d.rectangle([28, 35, 30, 37], fill=(70,200,130,255)); d.rectangle([34, 35, 36, 37], fill=(70,200,130,255))
    d.rectangle([28, 39, 30, 41], fill=G3); d.rectangle([34, 39, 36, 41], fill=G3)
    d.rectangle([32, 35, 32, 40], fill=OUT_C); d.point((32, 34), fill=G3)
    # arm tattoo butterfly (viewer-left arm)
    d.point((21, 38), fill=GRN_L); d.point((22, 37), fill=GRN_L)  # tiny arm tattoo
    # gold buckles belt
    d.rectangle([30, 44, 34, 46], fill=G2, outline=G1)
    # strings from fingers
    d.line([(20, 46), (26, 52), (32, 53)], fill=(235,255,240,255))
    d.line([(32, 53), (38, 52), (44, 46)], fill=(235,255,240,255))
    return img

def vampire_lord():
    sid = "vampire-lord"
    img = compose(sid, [
        frame(sid, "body/bodies/male/walk.png"),
        frame(sid, "head/heads/human/male/walk.png"),
        recolor(frame(sid, "legs/pants/male/walk.png"), 0.12, 0.6, 0.25, 0.78),  # gold pants
        recolor(frame(sid, "feet/boots/basic/male/walk.png"), 0.0, 0.4, 0.03, 0.22),
        recolor(frame(sid, "torso/clothes/longsleeve/longsleeve2_vneck/male/walk.png"), 0.0, 0.25, 0.02, 0.16),  # black turtleneck
        frame(sid, "torso/jacket/frock/male/walk/yellow.png"),
        recolor(frame(sid, "hair/spiked/adult/walk.png"), 0.12, 0.7, 0.45, 1.0),
    ])
    d = ImageDraw.Draw(img)
    # black turtleneck collar
    d.rectangle([29, 34, 35, 36], fill=(22,22,30,255))
    d.rectangle([29, 34, 35, 34], fill=(52,52,68,255))
    # green heart headband
    d.rectangle([23, 17, 41, 19], fill=(24,130,74,255))
    d.rectangle([23, 17, 41, 17], fill=(70,200,125,255))
    heart(d, 32, 17, (40,200,110,255), (190,255,215,255))
    # green heart belt buckle
    heart(d, 32, 45, (40,200,110,255), (190,255,215,255))
    d.rectangle([24, 45, 29, 46], fill=G2); d.rectangle([35, 45, 40, 46], fill=G2)
    # pointing hand + smirk + red eyes
    d.rectangle([30, 30, 35, 30], fill=(120,40,40,255)); d.point((35, 29), fill=(120,40,40,255))
    d.point((27, 29), fill=(220,40,60,255)); d.point((37, 29), fill=(220,40,60,255))
    return img

def professor(sid, head, hair_recolor, jacket, tie_recolor, glasses, spikes=False, suit_dark=None):
    jacket_layer = frame(sid, jacket)
    if suit_dark: jacket_layer = recolor(jacket_layer, *suit_dark)
    layers = [
        frame(sid, "body/bodies/male/walk.png"),
        frame(sid, head),
        recolor(frame(sid, "legs/formal/male/walk.png"), 0.65, 0.15, 0.04, 0.28),
        recolor(frame(sid, "feet/shoes/basic/male/walk.png"), 0.65, 0.2, 0.02, 0.18),
        frame(sid, "torso/clothes/longsleeve/formal/male/walk/white.png"),
        jacket_layer,
    ]
    tie = frame(sid, "neck/tie/necktie/male/walk/red.png")
    if tie_recolor: tie = recolor(tie, *tie_recolor)
    layers.append(tie)
    hair = frame(sid, "hair/balding/adult/walk.png") if "elderly" in head else \
        frame(sid, "hair/parted/adult/walk.png")
    layers.append(recolor(hair, *hair_recolor))
    layers.append(frame(sid, glasses))
    img = compose(sid, layers)
    if "elderly" in head:
        d = ImageDraw.Draw(img)
        for yy in range(15, 22):
            for xx in range(26, 31):
                r, g, b, a = img.getpixel((xx, yy))
                if a and r > 240 and g > 228 and b > 215:
                    d.point((xx, yy), fill=(248, 214, 185, 255))
    if spikes:
        d = ImageDraw.Draw(img)
        d.polygon([(22, 38), (16, 30), (24, 33)], fill=(60,10,20,255))
        d.polygon([(22, 42), (17, 36), (24, 37)], fill=(45,8,16,255))
        d.polygon([(42, 38), (48, 30), (40, 33)], fill=(60,10,20,255))
        d.polygon([(42, 42), (47, 36), (40, 37)], fill=(45,8,16,255))
        # red glow inside shade lenses
        d.point((28, 29), fill=(255,59,87,255))
        d.point((36, 29), fill=(255,59,87,255))
    return img

SPRITES = {
    "cap-crusader": cap_crusader,
    "spin-rider": spin_rider,
    "nail-gunner": nail_gunner,
    "quiet-killer": quiet_killer,
    "string-fighter": string_fighter,
    "vampire-lord": vampire_lord,
    "boss-assistant": lambda: professor(
        "boss-assistant", "head/heads/human/male/walk.png", (0.07, 0.5, 0.1, 0.5),
        "torso/jacket/collared/male/walk/brown.png", (0.6, 0.6, 0.15, 0.6),
        "facial/glasses/round/adult/walk.png"),
    "boss-professor": lambda: professor(
        "boss-professor", "head/heads/human/male_elderly/walk.png", (0.1, 0.08, 0.35, 0.85),
        "torso/jacket/collared/male/walk/charcoal.png", None,
        "facial/glasses/glasses/adult/walk/black.png"),
    "boss-external": lambda: professor(
        "boss-external", "head/heads/human/male_elderly/walk.png", (0.1, 0.05, 0.5, 0.95),
        "torso/jacket/collared/male/walk/black.png", None,
        "facial/glasses/shades/adult/walk.png", spikes=True),
}

def write_credits():
    credits = {}
    with open(os.path.join(LPC, "CREDITS.csv"), newline="", encoding="utf-8") as fh:
        for row in csv.DictReader(fh):
            credits[row["filename"].strip()] = row
    lines = [
        "SpeakUp boss-fight sprites — Liberated Pixel Cup (LPC) credits",
        "Composed from Universal LPC Spritesheet Character Generator parts",
        "(https://github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator)",
        "with palette recolours and original signature parts (cap/chain, hat/goggles,",
        "star cap, butterfly, spiked shoulders) drawn by SpeakUp in LPC style.",
        "Licenses per part below: CC0 / OGA-BY 3.0 / CC-BY 3.0 / CC-BY-SA 3.0 / GPL 3.0.",
        "Derivative sprites are shared under CC-BY-SA 3.0 where that license applies.",
        "",
    ]
    for sid in SPRITES:
        lines.append(f"== {sid} ==")
        for path in dict.fromkeys(used.get(sid, [])):
            key = path
            row = credits.get(key)
            if row is None:  # colour variant -> credits keyed by walk.png
                key = os.path.join(os.path.dirname(os.path.dirname(path)), "walk.png")
                row = credits.get(key)
            if row:
                lines.append(f"{path} | authors={row['authors'].strip()} | licenses={row['licenses'].strip()}")
            else:
                lines.append(f"{path} | authors=see LPC CREDITS.csv | licenses=see LPC CREDITS.csv")
        lines.append("")
    with open(os.path.join(OUT, "CREDITS.txt"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))

if __name__ == "__main__":
    for sid, build in SPRITES.items():
        img = build()
        img.save(os.path.join(OUT, f"{sid}.png"), optimize=True)
        print(sid, img.size, img.getbbox())
    write_credits()
    print("credits written")
