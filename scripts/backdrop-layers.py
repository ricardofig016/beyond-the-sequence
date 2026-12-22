"""Cut src/art/backdrop/painting.webp into the three parallax layers used by the backdrop.

Needs Pillow and numpy. Run from anywhere: python scripts/backdrop-layers.py
The outlines are pixel coordinates traced on the 1920x920 painting.
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ART = Path(__file__).resolve().parent.parent / 'src' / 'art' / 'backdrop'
W, H = 1920, 920
LEDGE_Y = 838

# Front layer: loose outlines, narrowed to the dark pixels inside them.
RUIN = [(480, 480), (560, 470), (565, 400), (600, 350), (645, 350), (675, 400), (690, 490), (735, 520), (745, 700), (752, 850), (455, 850), (455, 690), (480, 660)]
LEFT_EDGE = [(0, 240), (82, 250), (108, 365), (108, 385), (82, 440), (66, 590), (50, 600), (72, 730), (84, 850), (0, 850)]
DOME = [(1270, 850), (1270, 670), (1330, 625), (1325, 560), (1370, 510), (1430, 465), (1432, 400), (1455, 380), (1445, 240), (1478, 195), (1481, 85), (1494, 85), (1505, 175), (1553, 245), (1540, 275), (1545, 390), (1585, 392), (1597, 450), (1690, 522), (1760, 580), (1808, 650), (1822, 730), (1850, 765), (1860, 850)]
FIGURES = [
    [(890, 790), (925, 790), (925, 850), (890, 850)],
    [(965, 795), (1010, 795), (1010, 850), (965, 850)],
    [(1060, 830), (1105, 830), (1105, 850), (1060, 850)],
    [(1105, 792), (1132, 792), (1132, 850), (1105, 850)],
    [(1165, 805), (1275, 805), (1275, 850), (1165, 850)],
]
# Always solid, so lit windows and highlights don't become holes.
FRONT_CORES = [
    [(505, 510), (700, 530), (715, 700), (725, 845), (475, 845), (475, 710), (500, 660)],
    [(0, 300), (60, 300), (55, 440), (48, 590), (30, 640), (62, 740), (76, 850), (0, 850)],
    [(1290, 845), (1290, 690), (1345, 640), (1350, 570), (1400, 510), (1450, 470), (1465, 250), (1535, 250), (1540, 400), (1580, 450), (1690, 530), (1755, 590), (1800, 655), (1815, 740), (1850, 845)],
]
# Moonlight makes the top of the ruin too bright for a darkness cut, so it is traced closely.
RUIN_SHOULDER = [(572, 400), (585, 385), (610, 372), (612, 354), (634, 354), (634, 375), (658, 395), (664, 440), (690, 490), (720, 520), (715, 540), (520, 540), (520, 496), (568, 484)]
RUIN_TOP = [(550, 490), (560, 480), (572, 462), (571, 440), (573, 427), (580, 420), (581, 405), (588, 397), (600, 391), (613, 388), (616, 375), (615, 362), (621, 358), (631, 362), (630, 378), (631, 388), (645, 389), (655, 395), (660, 405), (659, 420), (658, 440), (666, 450), (660, 465), (667, 480), (678, 490), (688, 508), (700, 514), (712, 518), (717, 530), (717, 552), (550, 552)]

# Middle layer: close outlines, snapped to the painted edge.
STEEP_ROOF = [(1003, 297), (1012, 290), (1021, 278), (1022, 293), (1029, 295), (1028, 320), (1029, 350), (1028, 385), (1025, 395), (1024, 450), (1032, 463), (1050, 437), (1075, 393), (1100, 350), (1112, 321), (1120, 319), (1165, 328), (1200, 341), (1228, 350), (1250, 390), (1280, 450), (1300, 478), (1312, 488), (1322, 478), (1333, 463), (1333, 400), (1340, 390), (1346, 385), (1348, 362), (1349, 390), (1354, 400), (1354, 464), (1365, 465), (1400, 458), (1430, 447), (1475, 445), (1475, 800), (935, 800), (940, 725), (955, 700), (960, 650), (965, 590), (971, 550), (976, 490), (982, 488), (984, 492), (988, 470), (991, 430), (992, 400), (997, 350), (1000, 325), (1007, 315)]
RIGHT_SPIRES = [(1664, 0), (1662, 45), (1656, 50), (1650, 100), (1641, 150), (1634, 200), (1630, 235), (1622, 290), (1630, 325), (1630, 345), (1606, 357), (1600, 335), (1597, 290), (1572, 250), (1548, 275), (1548, 400), (1540, 470), (1640, 560), (1740, 640), (1770, 760), (1790, 850), (1904, 850), (1904, 800), (1906, 750), (1911, 735), (1902, 725), (1896, 690), (1892, 640), (1886, 600), (1868, 555), (1857, 513), (1850, 530), (1846, 547), (1840, 548), (1830, 515), (1822, 480), (1815, 440), (1806, 400), (1800, 350), (1792, 335), (1782, 340), (1776, 400), (1774, 443), (1765, 443), (1766, 400), (1760, 350), (1752, 300), (1744, 288), (1738, 250), (1728, 200), (1718, 150), (1708, 100), (1698, 50), (1688, 0)]
LEFT_TOWER = [(345, 346), (350, 375), (353, 410), (361, 445), (367, 480), (368, 515), (373, 520), (375, 545), (380, 575), (378, 600), (373, 620), (388, 628), (393, 650), (394, 670), (394, 720), (275, 720), (275, 670), (280, 620), (288, 590), (298, 550), (304, 530), (316, 515), (317, 495), (313, 490), (320, 455), (327, 420), (335, 395), (341, 365)]

yy, xx = np.mgrid[:H, :W]


def poly(*outlines):
    mask = Image.new('L', (W, H))
    draw = ImageDraw.Draw(mask)
    for outline in outlines:
        draw.polygon(outline, fill=255)
    return np.asarray(mask) > 0


def to_image(mask):
    return Image.fromarray((mask * 255).astype('uint8'))


def grow(mask, size):
    return np.asarray(to_image(mask).filter(ImageFilter.MaxFilter(size))) > 0


def shrink(mask, size):
    return np.asarray(to_image(mask).filter(ImageFilter.MinFilter(size))) > 0


def blur(values, radius):
    # Pillow can't blur floating-point images.
    reach = int(3 * radius + 1)
    kernel = np.exp(-np.arange(-reach, reach + 1) ** 2 / (2 * radius * radius))
    kernel /= kernel.sum()
    values = np.asarray(values, float)
    for axis in (0, 1):
        pad = [(reach, reach) if i == axis else (0, 0) for i in (0, 1)]
        padded = np.pad(values, pad, 'edge')
        size = values.shape[axis]
        values = sum(k * np.take(padded, np.arange(i, i + size), axis) for i, k in enumerate(kernel))
    return values


def smoothstep(values):
    t = np.clip(values, 0, 1)
    return t * t * (3 - 2 * t)


def snap(mask, grey, radius=3):
    """Move a traced outline to the brightness midpoint between its two sides."""
    core = shrink(mask, 2 * radius + 1)
    wide = grow(mask, 2 * radius + 1)
    inside, outside = core.astype(float), (~wide).astype(float)
    inner = blur(grey * inside, 7) / (blur(inside, 7) + 1e-4)
    outer = blur(grey * outside, 7) / (blur(outside, 7) + 1e-4)
    has_edge = outer > inner + 4
    snapped = core | (wide & has_edge & (grey < (inner + outer) / 2)) | (mask & ~has_edge)
    return np.asarray(to_image(snapped).filter(ImageFilter.MedianFilter(5))) > 0


def fill(paint, hole):
    """Mirror nearby paint into a hole's rim; the deep interior is never uncovered."""
    near_y, near_x = yy.copy(), xx.copy()
    known = ~hole
    depth = np.where(hole, 99, 0)
    for step in range(45):
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            shift = lambda values: np.roll(values, (dy, dx), (0, 1))
            reached = shift(known)
            if dy:
                reached[0 if dy == 1 else -1] = False
            else:
                reached[:, 0 if dx == 1 else -1] = False
            new = reached & ~known
            near_y[new], near_x[new] = shift(near_y)[new], shift(near_x)[new]
            depth[new] = step
            known = known | new
    from_y = np.clip(2 * near_y - yy, 0, H - 1)
    from_x = np.clip(2 * near_x - xx, 0, W - 1)
    blocked = hole[from_y, from_x]
    from_y[blocked], from_x[blocked] = near_y[blocked], near_x[blocked]
    filled = np.where(hole[..., None], paint[from_y, from_x], paint)
    softened = np.asarray(Image.fromarray(filled.astype('uint8')).filter(ImageFilter.GaussianBlur(5))).astype(float)
    soften = (np.clip(blur(hole * 255.0, 3) / 255 * 2 - 1, 0, 1) * 0.6)[..., None]
    filled = filled * (1 - soften) + softened * soften
    deep = np.clip((depth - 28) / 14, 0, 1)[..., None]
    return filled * (1 - deep) + paint * deep


def front_mask(grey):
    ruin = poly(RUIN)
    darkness = np.zeros((H, W))
    darkness[ruin] = 30
    darkness[poly(RUIN_SHOULDER)] = 62
    darkness[poly(LEFT_EDGE)] = 20
    darkness[poly(DOME, *FIGURES)] = 22
    # Dark sky beside the ruin's left wall.
    darkness[ruin & (((yy < 548) & (xx >= 555)) | ((yy < 492) & (xx < 530)))] = 0
    mask = (grey < darkness) | poly(*FRONT_CORES)
    mask &= ~((yy < 545) & (xx >= 555) & (xx < 760))
    mask |= snap(poly(RUIN_TOP), grey, 2)
    mask[LEDGE_Y:] = True

    # Keep what is connected to the ledge, then close holes that don't reach the sky.
    image = to_image(mask).filter(ImageFilter.MedianFilter(5))
    ImageDraw.floodfill(image, (960, 900), 128)
    image = image.point(lambda v: 255 if v == 128 else 0)
    ImageDraw.floodfill(image, (960, 300), 128)
    return np.asarray(image) != 128


def front_alpha(mask):
    alpha = np.asarray(to_image(mask).filter(ImageFilter.GaussianBlur(1))).astype(float) / 255
    # The ledge dissolves into fog at the far left.
    foggy = np.clip((330 - xx) / 50, 0, 1) * np.clip((xx - 84) / 8, 0, 1)
    return alpha * (1 - foggy * (1 - np.clip((yy - LEDGE_Y) / 50, 0, 1)))


def middle_alpha(grey, near_front):
    def cut(outline, fade):
        traced = poly(outline)
        return blur(np.where(near_front, traced, snap(traced, grey)), 1) * fade

    roof_fog = np.interp(xx, [960, 1150, 1300, 1430], [640, 580, 490, 470])
    return np.maximum.reduce([
        cut(STEEP_ROOF, smoothstep(1 - (yy - roof_fog) / 110)),
        cut(RIGHT_SPIRES, 1),
        cut(LEFT_TOWER, smoothstep(1 - (yy - 580) / 95)),
    ])


def to_pixels(values):
    return values.round().clip(0, 255).astype('uint8')


def save(name, colour, alpha=None):
    pixels = colour if alpha is None else np.dstack([colour, alpha * 255])
    path = ART / f'{name}.webp'
    Image.fromarray(to_pixels(pixels)).save(path, quality=86, alpha_quality=95, method=6)
    print(f'{path.name}: {path.stat().st_size / 1000:.0f} KB')


def main():
    source = Image.open(ART / 'painting.webp').convert('RGB')
    if source.size != (W, H):
        raise SystemExit(f'painting.webp is {source.size}, but the outlines were traced at {(W, H)}. Retrace or scale them first.')
    painting = np.asarray(source).astype(float)
    grey = np.asarray(source.convert('L').filter(ImageFilter.GaussianBlur(1.2))).astype(float)

    front = front_mask(grey)
    near_front = grow(front, 9)
    behind_front = fill(painting, near_front)

    middle = middle_alpha(grey, near_front)
    behind_middle = fill(behind_front, grow(middle > 0.04, 7))
    # Where the middle layer fades into fog, the back keeps its original paint.
    replaced = np.where(grow(middle > 0.9, 9), blur(grow(middle > 0.5, 5), 2), blur(middle, 2))
    replaced = blur(np.clip(replaced, 0, 1), 1)[..., None]

    save('back', behind_front * (1 - replaced) + behind_middle * replaced)
    save('middle', behind_front, middle)
    save('front', painting, front_alpha(front))


main()
