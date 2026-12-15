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

OUT_C = (18, 18, 28, 255)
G1, G2, G3, G4 = (122,78,16,255), (201,146,42,255), (242,193,78,255), (255,224,138,255)

def cap_crusader():
    sid = "cap-crusader"
    # Chain FIRST (behind coat/shoulder): hangs from side/back of cap
    # down behind the left shoulder, thick gold links, no front loop.
    chain = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
    d = ImageDraw.Draw(chain)
    links = [(19,19),(17,22),(16,25),(15,28),(15,31),(15,34),(16,37),(16,40),(17,43),(17,46)]
    for (x, y) in links:
        d.rectangle([x, y, x+2, y+2], fill=G2)
        d.point((x, y), fill=G4); d.point((x+2, y+2), fill=G1)
        d.point((x+1, y+1), fill=G3)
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
    d.rectangle([19, 19, 21, 21], fill=G2); d.point((19, 19), fill=G4)
    for i in range(4):  # stern brows
        d.point((25+i, 25+(i > 1)), fill=OUT_C); d.point((25+i, 26+(i > 1)), fill=OUT_C)
        d.point((39-i, 25+(i > 1)), fill=OUT_C); d.point((39-i, 26+(i > 1)), fill=OUT_C)
    return img

def spin_rider():
    sid = "spin-rider"
    img = compose(sid, [
        recolor(frame(sid, "hair/long/adult/walk.png"), 0.11, 0.55, 0.25, 0.95),  # back hair
        frame(sid, "body/bodies/male/walk.png"),
        frame(sid, "head/heads/human/male/walk.png"),
        recolor(frame(sid, "legs/pants/male/walk.png"), 0.07, 0.5, 0.08, 0.45),
        recolor(frame(sid, "feet/boots/basic/male/walk.png"), 0.07, 0.45, 0.05, 0.35),
        recolor(frame(sid, "torso/clothes/longsleeve/longsleeve2/male/walk.png"), 0.36, 0.55, 0.1, 0.65),
        frame(sid, "torso/jacket/frock/male/walk/purple.png"),
        recolor(frame(sid, "hair/long/adult/walk.png"), 0.11, 0.55, 0.3, 1.0),
    ])
    d = ImageDraw.Draw(img)
    TAN, TAN_D, TAN_L = (150,116,72,255), (104,78,44,255), (196,160,106,255)
    # wide-brim hat
    d.rectangle([28, 8, 36, 15], fill=TAN); d.rectangle([28, 8, 36, 9], fill=TAN_L)
    d.rectangle([26, 11, 38, 15], fill=TAN)
    d.rectangle([26, 14, 38, 15], fill=TAN_D)
    d.rectangle([18, 16, 46, 18], fill=TAN); d.rectangle([18, 16, 46, 16], fill=TAN_L)
    d.rectangle([18, 18, 46, 18], fill=TAN_D)
    for x in (18, 46):
        for y in (16, 17, 18): d.point((x, y), fill=OUT_C)
    # goggles on hat band
    d.rectangle([25, 11, 39, 13], fill=(80,40,120,255))
    d.rectangle([26, 11, 30, 13], fill=(170,220,255,255))
    d.rectangle([34, 11, 38, 13], fill=(170,220,255,255))
    d.rectangle([31, 12, 33, 12], fill=(40,20,60,255))
    # toothy grin
    d.rectangle([28, 29, 36, 30], fill=(255,255,255,255))
    for x in range(29, 36, 2): d.point((x, 29), fill=(120,120,120,255))
    # steel ball in viewer-right hand
    d.ellipse([44, 38, 52, 46], fill=(150,160,175,255), outline=OUT_C)
    d.ellipse([46, 40, 49, 43], fill=(225,235,245,255))
    d.arc([44, 38, 52, 46], 20, 160, fill=(90,100,115,255))
    return img

def nail_gunner():
    sid = "nail-gunner"
    img = compose(sid, [
        recolor(frame(sid, "body/bodies/male/walk.png"), 0.07, 0.45, 0.18, 0.62),
        recolor(frame(sid, "head/heads/human/male/walk.png"), 0.07, 0.45, 0.18, 0.62),
        recolor(frame(sid, "legs/pants/male/walk.png"), 0.65, 0.3, 0.04, 0.25),
        recolor(frame(sid, "feet/shoes/basic/male/walk.png"), 0.75, 0.4, 0.1, 0.5),
        recolor(frame(sid, "torso/clothes/longsleeve/longsleeve2/male/walk.png"), 0.62, 0.6, 0.12, 0.6),
        frame(sid, "torso/jacket/frock/male/walk/blue.png"),
    ])
    d = ImageDraw.Draw(img)
    BLUE, BLUE_D, BLUE_L = (40,70,160,255), (24,44,104,255), (90,130,220,255)
    # star knit cap
    for y, x0, x1 in [(10,28,36),(11,26,38),(12,25,39),(13,24,40),(14,24,40),(15,24,40),(16,23,41),(17,23,41)]:
        d.rectangle([x0, y, x1, y], fill=BLUE)
        d.rectangle([x0, y, x0+1, y], fill=BLUE_D); d.rectangle([x1-1, y, x1, y], fill=BLUE_D)
    d.rectangle([23, 18, 41, 20], fill=BLUE_D); d.rectangle([23, 18, 41, 18], fill=BLUE_L)
    # yellow star centre
    for (x, y) in [(32,11),(32,12),(31,13),(32,13),(33,13),(30,14),(31,14),(32,14),(33,14),(34,14),
                   (31,15),(33,15),(30,16),(34,16)]:
        d.point((x, y), fill=G3)
    d.point((32, 13), fill=G4)
    # aim fingers viewer-right
    d.rectangle([43, 36, 48, 37], fill=(198,134,66,255))
    d.rectangle([48, 35, 51, 35], fill=(230,238,255,255))
    return img

def quiet_killer():
    sid = "quiet-killer"
    img = compose(sid, [
        frame(sid, "body/bodies/male/walk.png"),
        frame(sid, "head/heads/human/male/walk.png"),
        recolor(frame(sid, "legs/formal/male/walk.png"), 0.1, 0.25, 0.3, 0.75),
        recolor(frame(sid, "feet/shoes/basic/male/walk.png"), 0.07, 0.5, 0.08, 0.4),
        frame(sid, "torso/clothes/longsleeve/formal/male/walk/white.png"),
        recolor(frame(sid, "torso/jacket/collared/male/walk/white.png"), 0.1, 0.18, 0.45, 0.95),
        recolor(frame(sid, "neck/tie/bowtie/adult/walk.png"), 0.95, 0.5, 0.3, 0.8),
        recolor(frame(sid, "hair/parted/adult/walk.png"), 0.12, 0.5, 0.45, 1.0),
    ])
    d = ImageDraw.Draw(img)
    # calm smile + raised hand hint
    d.rectangle([30, 30, 34, 30], fill=(138,75,58,255))
    d.rectangle([44, 28, 46, 35], fill=(242,194,155,255), outline=OUT_C)
    for x in (44, 45, 46): d.rectangle([x, 25, x, 28], fill=(242,194,155,255))
    return img

def string_fighter():
    sid = "string-fighter"
    img = compose(sid, [
        recolor(frame(sid, "hair/bunches/adult/bg/walk.png"), 0.58, 0.6, 0.1, 0.6),
        frame(sid, "body/bodies/female/walk.png"),
        frame(sid, "head/heads/human/female/walk.png"),
        recolor(frame(sid, "legs/leggings/thin/walk.png"), 0.62, 0.45, 0.12, 0.5),
        recolor(frame(sid, "feet/shoes/basic/thin/walk.png"), 0.52, 0.6, 0.2, 0.8),
        recolor(frame(sid, "torso/clothes/longsleeve/longsleeve2/female/walk.png"), 0.6, 0.65, 0.15, 0.75),
        recolor(frame(sid, "hair/bunches/adult/fg/walk.png"), 0.58, 0.6, 0.15, 0.7),
    ])
    d = ImageDraw.Draw(img)
    # butterfly motif chest
    d.rectangle([28, 36, 30, 39], fill=(125,211,252,255))
    d.rectangle([34, 36, 36, 39], fill=(255,143,171,255))
    d.rectangle([31, 35, 33, 40], fill=OUT_C)
    # strings from hands
    d.line([(18, 42), (32, 50), (46, 42)], fill=(232,237,255,255))
    d.line([(18, 42), (46, 42)], fill=(180,200,230,255))
    return img

def vampire_lord():
    sid = "vampire-lord"
    img = compose(sid, [
        frame(sid, "body/bodies/male/walk.png"),
        frame(sid, "head/heads/human/male/walk.png"),
        recolor(frame(sid, "legs/pants/male/walk.png"), 0.12, 0.55, 0.2, 0.7),
        recolor(frame(sid, "feet/boots/basic/male/walk.png"), 0.0, 0.5, 0.05, 0.3),
        recolor(frame(sid, "torso/clothes/longsleeve/longsleeve2_vneck/male/walk.png"), 0.0, 0.3, 0.03, 0.2),
        frame(sid, "torso/jacket/frock/male/walk/yellow.png"),
        recolor(frame(sid, "hair/spiked/adult/walk.png"), 0.12, 0.7, 0.4, 1.0),
    ])
    d = ImageDraw.Draw(img)
    # heart belt buckle + pointing hand + smirk
    d.rectangle([30, 44, 34, 47], fill=(200,30,58,255))
    d.point((32, 48), fill=(200,30,58,255)); d.point((31, 44), fill=(255,150,170,255))
    d.rectangle([43, 34, 50, 36], fill=(242,194,155,255), outline=OUT_C)
    d.rectangle([50, 33, 54, 34], fill=(242,194,155,255), outline=OUT_C)
    d.rectangle([31, 30, 35, 30], fill=(120,40,40,255)); d.point((35, 29), fill=(120,40,40,255))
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
    if spikes:
        d = ImageDraw.Draw(img)
        for i in range(4):
            d.polygon([(20-i*2, 38), (14-i*2, 30-i*3), (22-i*2, 32)], fill=(60,10,20,255))
            d.polygon([(44+i*2, 38), (50+i*2, 30-i*3), (42+i*2, 32)], fill=(60,10,20,255))
        # red eyes glow
        d.rectangle([27, 25, 29, 26], fill=(255,59,87,255))
        d.rectangle([35, 25, 37, 26], fill=(255,59,87,255))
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
