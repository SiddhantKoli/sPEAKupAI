#!/usr/bin/env python3
"""Build SpeakUp boss-fight sprites from Universal LPC layered parts.

Requires a local clone of LiberatedPixelCup/Universal-LPC-Spritesheet-
Character-Generator at ~/workspace/lpc-prototype (or $LPC_DIR).
Output: assets/boss/<id>.png (128x128 detailed, transparent) + assets/boss/CREDITS.txt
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
    links = [(23,24),(22,26),(22,28),(22,30),(22,32),(22,34),(23,36)]
    for i, (x, y) in enumerate(links):
        d.rectangle([x, y, x+1, y+1], fill=G2)
        d.point((x, y), fill=G4); d.point((x+1, y+1), fill=G1)
        if i % 2: d.point((x+1, y), fill=G3)
    img = compose(sid, [
        frame(sid, "body/bodies/male/walk.png"),
        frame(sid, "head/heads/human/male/walk.png"),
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
    img.alpha_composite(chain)  # links hug coat edge, contained
    # chain anchor at cap side
    d.rectangle([21, 20, 22, 21], fill=G2); d.point((21, 20), fill=G4)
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
    # green steel ball cupped in viewer-right hand (attached, not floating)
    d.ellipse([40, 39, 47, 46], fill=(52,140,84,255), outline=(20,70,42,255))
    d.rectangle([42, 41, 43, 42], fill=(170,240,195,255))
    d.arc([40, 39, 47, 46], 20, 160, fill=(24,84,48,255))
    d.rectangle([40, 44, 42, 45], fill=(242,194,155,255))  # fingers over ball edge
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
    d.point((28,51),fill=W_L); d.point((36,55),fill=W_L)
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
    pattern(img, lambda x, y: (1.18, 1.35, 1.18) if 24 <= x <= 40 and 34 <= y <= 58 and (x % 4 == 0 or y % 4 == 0) else None)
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
    d.line([(21, 47), (27, 50), (32, 50)], fill=(235,255,240,255))
    d.line([(32, 50), (37, 50), (43, 47)], fill=(235,255,240,255))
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
    d.rectangle([26, 45, 29, 46], fill=G2); d.rectangle([35, 45, 38, 46], fill=G2)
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


# ---------- 128x128 detail pass ----------
# Reference notes (multiple image searches per character, 2026-12-15):
# Cap: peaked black cap, gold circular emblem+plate, chain cap->behind
#   shoulder, long high-collar coat, gold buttons, stern blue-grey eyes.
# Nail: white star bandana + gold horseshoe, blonde waves, blue eyes/lips,
#   white top blue/purple stripes, heart shoulder pads, star pants.
# Spin: tan wide-brim hat, goggles on crown, long blonde hair, purple
#   jacket green accents, red buttons, green steel ball, toothy grin.
# Quiet: slicked blonde, light purple suit, striped shirt, dark skull tie,
#   smug calm expression, lapels/pockets.
# String: blonde fringe, two green buns w/ gold bands, side braid, green
#   eyes/lips, dark-green gold-grid outfit, butterfly emblem, gold buckles.
# Vampire: spiky blonde, green heart headband, black turtleneck, open gold
#   jacket/pants, green heart buckle, red eyes, smirk.
# Bosses: suit folds/lapels, patterned tie, glasses shine, forehead lines.

def _shade(c, f):
    return tuple(min(255, int(v * f)) for v in c[:3]) + (255,)

def _rim(img):
    """1px rim light on left silhouette edge, shade on right edge."""
    src = img.copy(); px, sp = img.load(), src.load()
    for y in range(128):
        for x in range(128):
            r, g, b, a = sp[x, y]
            if not a: continue
            if x == 0 or sp[x-1, y][3] == 0:
                px[x, y] = _shade((r, g, b), 1.35)
            elif x == 127 or sp[x+1, y][3] == 0:
                px[x, y] = _shade((r, g, b), 0.62)
    return img

def _face(d, iris, brow, mouth, lash=True, lip=None):
    d.rectangle([51, 48, 77, 66], fill=(242,194,155,255))  # clean canvas over LPC eyes
    d.rectangle([55, 67, 73, 67], fill=(242,194,155,255))  # rounded chin
    d.rectangle([51, 48, 52, 66], fill=(232,178,138,255))
    d.rectangle([76, 48, 77, 66], fill=(222,166,126,255))
    # eyes centred ~ (55,54) and (73,54) on 128 grid
    for cx in (55, 73):
        d.rectangle([cx-3, 52, cx+3, 56], fill=(252,252,255,255))
        d.ellipse([cx-2, 52, cx+2, 56], fill=iris)
        d.ellipse([cx-1, 53, cx+1, 55], fill=(12,12,20,255))
        d.point((cx-1, 52), fill=(255,255,255,255))
        if lash: d.line([(cx-4, 51), (cx+4, 51)], fill=(18,18,28,255), width=2)
    # brows (angled by brow slope), nose shadow, mouth
    d.line([(50, 47), (60, 47 + brow)], fill=(52,38,26,255), width=2)
    d.line([(78, 47), (68, 47 + brow)], fill=(52,38,26,255), width=2)
    d.line([(64, 56), (63, 60)], fill=(214,164,128,255), width=1)
    d.point((62, 61), fill=(196,142,108,255))
    mc = lip or (150,82,66,255)
    if mouth == "stern": d.line([(58, 65), (70, 65)], fill=mc, width=2)
    elif mouth == "smirk":
        d.line([(58, 65), (69, 65)], fill=mc, width=2); d.line([(69, 65), (71, 63)], fill=mc, width=2)
    elif mouth == "grin":
        d.rectangle([58, 63, 70, 68], fill=(120,52,44,255))
        d.rectangle([59, 64, 69, 67], fill=(255,255,255,255))
        for x in range(61, 69, 3): d.line([(x, 64), (x, 67)], fill=(176,176,176,255))
        d.rectangle([66, 64, 68, 67], fill=G3)
        d.rectangle([59, 63, 69, 63], fill=(84,150,92,255))  # green gum line
    elif mouth == "lips":
        d.rectangle([59, 64, 69, 66], fill=mc); d.line([(59, 65), (69, 65)], fill=_shade(mc, .7))
    # cheek shade
    d.point((50, 62), fill=(240,190,160,255)); d.point((78, 62), fill=(240,190,160,255))

def _strands(d, box, dark, light, n=7, vertical=True):
    x0, y0, x1, y1 = box
    for i in range(n):
        x = x0 + (x1 - x0) * i // max(1, n - 1)
        c = dark if i % 2 else light
        if vertical: d.line([(x, y0), (x + (1 if i % 2 else -1), y1)], fill=c, width=1)
        else: d.line([(x0, y0 + i * 2), (x1, y0 + i * 2 + 1)], fill=c, width=1)

def _folds(d, lines, dark, light=None):
    for (x0, y0, x1, y1) in lines:
        d.line([(x0, y0), (x1, y1)], fill=dark, width=1)
        if light: d.line([(x0+1, y0), (x1+1, y1)], fill=light, width=1)

def _star128(d, cx, cy, color, r=4):
    d.polygon([(cx, cy-r), (cx+1, cy-1), (cx+r, cy-1), (cx+2, cy+1),
               (cx+3, cy+r), (cx, cy+2), (cx-3, cy+r), (cx-2, cy+1),
               (cx-r, cy-1), (cx-1, cy-1)], fill=color)

def detail128(sid, img64):
    img = _rim(img64.resize((128, 128), Image.NEAREST))
    d = ImageDraw.Draw(img)
    if sid == "cap-crusader":
        _face(d, (70,110,160,255), 3, "stern")
        # cap panel seams + finer emblem/plate
        _folds(d, [(46,26,44,40),(64,22,64,38),(82,26,84,40)], (22,22,34,255), (92,92,120,255))
        d.ellipse([59, 32, 69, 42], fill=G2, outline=G1)
        _star128(d, 64, 37, G4, 3)
        d.rectangle([75, 35, 81, 40], fill=G2, outline=G1); d.point((76, 36), fill=G4)
        # chain: finer oval links cap side -> behind shoulder
        for i, (x, y) in enumerate([(47,46),(46,51),(45,56),(45,61),(45,66),(46,71)]):
            d.ellipse([x-2, y-2, x+2, y+2], outline=G3, width=2)
            d.point((x-1, y-1), fill=G4)
        _folds(d, [(50,78,48,104),(78,78,80,104),(56,108,54,120),(72,108,74,120)],
               (16,16,26,255), (80,80,104,255))
        for by in (74, 82, 90):  # button shine
            d.point((49, by), fill=G4); d.point((79, by), fill=G4)
    elif sid == "nail-gunner":
        _face(d, (60,130,220,255), 1, "lips", lip=(130,200,235,255))
        _strands(d, (43,40,49,64), (190,150,70,255), (255,230,160,255), 3)
        _strands(d, (79,40,85,64), (190,150,70,255), (255,230,160,255), 3)
        for (x, y) in [(52,27),(76,27)]: _star128(d, x, y, (52,92,196,255), 2)
        _folds(d, [(52,72,50,88),(76,72,78,88)], (170,180,215,255), (255,255,255,255))
        for (x, y) in [(56,103),(72,111)]: _star128(d, x, y, (255,255,255,255), 2)
    elif sid == "spin-rider":
        _face(d, (60,160,90,255), 2, "grin")
        _strands(d, (41,38,48,72), (190,150,70,255), (255,230,160,255), 5)
        _strands(d, (80,38,87,72), (190,150,70,255), (255,230,160,255), 5)
        # goggle lens shine + strap stitching
        for gx in (52, 70):
            d.line([(gx, 22), (gx+6, 27)], fill=(255,255,255,255), width=2)
        for x in range(48, 82, 4): d.point((x, 20), fill=(214,178,122,255))
        # red jacket buttons + green shoulder accents
        for by in (76, 84, 92):
            d.ellipse([62, by, 66, by+4], fill=(205,45,55,255), outline=(120,20,30,255))
            d.point((63, by+1), fill=(255,170,170,255))
        # steel ball spiral + shine (ball cupped in hand)
        d.arc([81, 80, 94, 92], 30, 320, fill=(20,70,42,255), width=2)
        d.arc([84, 83, 91, 90], 30, 320, fill=(120,220,160,255), width=1)
        d.ellipse([84, 81, 87, 84], fill=(200,255,220,255))
        _folds(d, [(54,98,52,116),(74,98,76,116)], (112,84,48,255), (214,178,122,255))
    elif sid == "quiet-killer":
        _face(d, (90,130,170,255), 1, "smirk")
        _strands(d, (46,24,82,40), (190,150,70,255), (255,238,180,255), 8)
        # lapels, pocket square, suit folds, trouser crease
        d.polygon([(54,70),(60,70),(57,84)], fill=(150,140,185,255))
        d.polygon([(74,70),(68,70),(71,84)], fill=(150,140,185,255))
        d.rectangle([50, 79, 53, 81], fill=(255,255,255,255))
        _folds(d, [(50,88,48,102),(78,88,80,102),(56,104,56,120),(72,104,72,120)],
               (130,120,165,255), (215,208,235,255))
        # skull tie detail: eye sockets + teeth
        d.ellipse([61, 75, 67, 82], fill=G3, outline=G1)
        d.ellipse([62, 77, 63, 79], fill=(20,16,10,255))
        d.ellipse([65, 77, 66, 79], fill=(20,16,10,255))
        for x in (62, 64, 66): d.line([(x, 80), (x, 82)], fill=G1)
    elif sid == "string-fighter":
        _face(d, (40,180,110,255), 2, "lips", lip=(70,160,90,255), lash=True)
        # bun braid wraps (gold bands) + strand detail
        for cx in (46, 82):
            d.arc([cx-6, 22, cx+6, 34], 200, 340, fill=G3, width=2)
        _strands(d, (50,36,78,44), (190,150,70,255), (255,230,160,255), 6)
        # finer gold grid, torso + legs only (never arms/hands)
        for x in range(50, 80, 6): d.line([(x, 70), (x, 88)], fill=(128,112,52,255))
        for y in range(72, 90, 6): d.line([(48, y), (80, y)], fill=(128,112,52,255))
        for x in range(52, 78, 6): d.line([(x, 94), (x, 116)], fill=(128,112,52,255))
        for y in range(96, 118, 6): d.line([(50, y), (78, y)], fill=(128,112,52,255))
        # butterfly wings detail, contained on chest
        for (x0, x1) in [(54, 62), (66, 74)]:
            d.ellipse([x0, 72, x1, 79], fill=(90,220,160,255), outline=(14,84,50,255))
            d.ellipse([x0+1, 79, x1-1, 85], fill=G3, outline=G1)
        d.line([(64, 72), (64, 86)], fill=(18,18,28,255), width=2)
        # strings hand-to-hand at waist, shallow sag
        d.line([(42, 94), (53, 99), (64, 100)], fill=(240,255,245,255), width=1)
        d.line([(64, 100), (75, 99), (86, 94)], fill=(240,255,245,255), width=1)
    elif sid == "vampire-lord":
        _face(d, (220,40,60,255), 3, "smirk")
        _strands(d, (46,20,82,36), (205,160,60,255), (255,240,170,255), 8)
        # jacket folds, chest shading, belt segments
        _folds(d, [(48,74,46,98),(80,74,82,98),(54,102,52,118),(74,102,76,118)],
               (150,105,25,255), (255,220,120,255))
        for x in range(52, 74, 6):
            d.rectangle([x, 91, x+4, 94], fill=(170,200,220,255), outline=(90,120,150,255))
        heart(d, 64, 89, (40,200,110,255), (190,255,215,255))
    else:  # bosses
        iris = (70,100,140,255)
        _face(d, (255,59,87,255) if sid == "boss-external" else iris, 2, "stern")
        # forehead wrinkles (elderly only) + cheek lines
        if sid != "boss-assistant":
            for y in (41, 45): d.line([(56, y), (72, y)], fill=(220,175,145,255))
        d.line([(50, 60), (54, 66)], fill=(220,175,145,255))
        d.line([(78, 60), (74, 66)], fill=(220,175,145,255))
        # glasses shine
        for gx in (48, 66):
            d.rectangle([gx, 49, gx+14, 58], outline=(24,24,34,255), width=2)
            d.line([(gx+2, 51), (gx+5, 54)], fill=(255,255,255,255), width=1)
        d.line([(62, 52), (66, 52)], fill=(24,24,34,255), width=2)
        # lapels, pocket square, tie stripes, suit folds, creases
        lapel = {"boss-assistant": (128,84,50,255), "boss-professor": (74,74,88,255),
                 "boss-external": (44,44,56,255)}[sid]
        d.polygon([(54,70),(60,70),(57,85)], fill=lapel)
        d.polygon([(74,70),(68,70),(71,85)], fill=lapel)
        d.rectangle([50, 79, 53, 81], fill=(255,255,255,255))
        for i, y in enumerate(range(75, 90, 5)):
            d.line([(62, y), (66, y+2)], fill=(255,205,120,255), width=1)
        _folds(d, [(50,88,48,102),(78,88,80,102),(56,104,56,120),(72,104,72,120)],
               (28,28,40,255), (105,105,125,255))
        if sid == "boss-assistant":
            _strands(d, (48,25,80,38), (90,55,30,255), (165,110,70,255), 7)
        else:
            _strands(d, (44,36,49,50), (150,150,155,255), (235,235,240,255), 3)
            _strands(d, (79,36,84,50), (150,150,155,255), (235,235,240,255), 3)
    # clip stray detail lines to (dilated) original silhouette
    base = img64.resize((128, 128), Image.NEAREST)
    ba = base.load(); px = img.load()
    keep = [[False]*128 for _ in range(128)]
    for y in range(128):
        for x in range(128):
            if ba[x, y][3]:
                for dy in range(-1, 2):
                    for dx in range(-1, 2):
                        if 0 <= x+dx < 128 and 0 <= y+dy < 128: keep[y+dy][x+dx] = True
    for y in range(128):
        for x in range(128):
            if not keep[y][x]: px[x, y] = (0, 0, 0, 0)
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
        "with palette recolours, 128x128 detail pass and original signature parts",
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
        img = detail128(sid, build())
        img.save(os.path.join(OUT, f"{sid}.png"), optimize=True)
        print(sid, img.size, img.getbbox())
    write_credits()
    print("credits written")
