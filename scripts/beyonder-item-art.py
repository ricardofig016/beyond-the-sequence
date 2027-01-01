# /// script
# requires-python = ">=3.10"
# dependencies = ["mwclient==0.11.0", "numpy", "Pillow"]
# ///
"""Download the wiki art for Beyonder items and cut it into src/art/beyonder-items/.

Run from anywhere: uv run scripts/beyonder-item-art.py
All coordinates are pixels in the original wiki image.
Potion artwork is maintained by wiki-art.mjs.
"""
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / '.agents' / 'skills' / 'wiki-gg-api'))
from wiki import Wiki

ART = ROOT / 'src' / 'art' / 'beyonder-items'
SIZE = 512

LAMP = [(207, 52), (213, 57), (215, 66), (219, 72), (219, 81), (216, 87), (216, 95), (222, 102), (227, 110), (229, 117), (235, 119), (240, 116), (255, 107), (270, 99), (285, 88), (297, 79), (308, 76), (318, 81), (324, 92), (323, 107), (321, 115), (324, 121), (318, 123), (313, 133), (303, 141), (294, 142), (288, 141), (285, 155), (276, 175), (262, 197), (247, 213), (235, 222), (225, 226), (226, 230), (240, 233), (256, 241), (268, 253), (273, 266), (270, 278), (261, 289), (245, 299), (225, 304), (205, 305), (188, 302), (172, 293), (160, 281), (155, 268), (157, 255), (166, 245), (182, 236), (203, 230), (203, 229), (180, 229), (160, 226), (140, 219), (120, 220), (105, 226), (90, 234), (73, 243), (60, 249), (52, 249), (50, 243), (54, 230), (62, 220), (72, 214), (82, 205), (92, 198), (105, 196), (120, 187), (133, 180), (138, 170), (148, 157), (160, 148), (175, 138), (181, 133), (182, 126), (189, 120), (190, 110), (197, 102), (202, 97), (202, 88), (200, 80), (199, 65), (201, 55)]
LAMP_HOLES = [
    [(297, 95), (305, 91), (310, 96), (311, 110), (308, 122), (302, 131), (294, 133), (291, 126), (291, 112), (293, 101)],
    [(203, 62), (207, 57), (211, 62), (211, 66), (206, 69), (203, 75)],
]
DIE = [(1324, 596), (1393, 594), (1420, 661), (1386, 719), (1311, 715), (1282, 645)]
# Leaves out the other views and the emblem on the same sheets.
WHISTLE = [(0, 0), (1900, 0), (1900, 1740), (1000, 1740), (0, 1950)]
GLOVE = [(0, 480), (520, 480), (585, 640), (600, 900), (720, 1200), (720, 1528), (0, 1528)]


def polygon(size, outline, holes=()):
    # Drawn at four times the size for smooth edges.
    mask = Image.new('L', (size[0] * 4, size[1] * 4))
    draw = ImageDraw.Draw(mask)
    draw.polygon([(x * 4, y * 4) for x, y in outline], fill=255)
    for hole in holes:
        draw.polygon([(x * 4, y * 4) for x, y in hole], fill=0)
    return mask.resize(size, Image.Resampling.LANCZOS)


def with_alpha(image, alpha):
    result = image.convert('RGB')
    result.putalpha(alpha)
    return result


def to_alpha(values):
    return Image.fromarray(np.clip(values * 255, 0, 255).astype('uint8'))


def outside(background):
    """The part of a background mask connected to the image border."""
    # floodfill silently does nothing on the read-only image fromarray returns, hence the copy.
    padded = Image.fromarray(np.pad(background, 1, constant_values=True).astype('uint8') * 255).copy()
    ImageDraw.floodfill(padded, (0, 0), 128)
    return np.asarray(padded)[1:-1, 1:-1] == 128


def cut_whistle(image):
    red, green, _ = np.moveaxis(np.asarray(image.convert('RGB').filter(ImageFilter.GaussianBlur(1.5))).astype(float), 2, 0)
    alpha = to_alpha((red - green + 6) / 8).filter(ImageFilter.MedianFilter(9))
    return with_alpha(image, ImageChops.multiply(alpha, polygon(image.size, WHISTLE)))


def cut_axe(image):
    image = image.convert('RGB').crop((110, 0, 440, 655))
    ImageDraw.Draw(image).rectangle((0, 560, 90, 655), fill='white')
    white = np.asarray(image).min(2) > 240
    background = outside(white)
    ring = np.s_[100:135, 160:210]
    background[ring] |= white[ring]
    solid = ~background
    alpha = Image.fromarray(solid.astype('uint8') * 255).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6))
    return with_alpha(image, alpha)


def cut_glove(image):
    """Keep the glove solid and turn the white behind its smoke transparent."""
    pixels = np.asarray(image.convert('RGB')).astype(float)
    body = Image.fromarray((pixels.min(2) < 130).astype('uint8') * 255)
    body = body.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(3))
    solid = np.asarray(body.filter(ImageFilter.GaussianBlur(1.5))) / 255
    smoke = 1 - pixels.min(2) / 255
    alpha = np.maximum(solid, smoke)
    colour = (pixels - 255 * (1 - alpha[..., None])) / np.maximum(alpha[..., None], 0.01)
    unmixed = Image.fromarray(np.clip(colour, 0, 255).astype('uint8'))
    return with_alpha(unmixed, ImageChops.multiply(to_alpha(alpha), polygon(image.size, GLOVE)))


def cut_outline(outline, holes=()):
    return lambda image: with_alpha(image, polygon(image.size, outline, holes))


def crop(*box):
    return lambda image: image.convert('RGB').crop(box)


ITEMS = {
    'quill_of_alzuhod': ('Quill of Alzuhod.png', None),
    'aziks_copper_whistle': ('Azik Copper Whistle.jpg', cut_whistle),
    # The black paper is the mirror's glass, so this one keeps its background.
    'spirit_mediums_mirror': ("HK-Spirit Medium's Mirror.jpg", crop(93, 66, 302, 314)),
    'axe_of_hurricane': ('Axe of Hurricane.png', cut_axe),
    'slumber_charm': ('Slumber Charm.png', None),
    'arrodes': ('Qidian Arrodes.png', None),
    'creeping_hunger': ('CreepingHunger.jpg', cut_glove),
    'die_of_probability': ('Wheel of Fortune A5.jpg', cut_outline(DIE)),
    'magic_wishing_lamp': ('Magic Wishing Lamp.png', cut_outline(LAMP, LAMP_HOLES)),
    'angel_of_concealment': ('THvol32.jpg', crop(292, 90, 1382, 1180)),
    'sefirah_castle': ('PathsoftheDivine SefirahCastle.png', None),
    'chaos_sea': ('PathsoftheDivine ChaosSea.png', None),
    'river_of_eternal_darkness': ('PathsoftheDivine RiverofDarkness.png', None),
    'brood_hive': ('PathsoftheDivine BroodHive.png', None),
    'knowledge_moor': ('PathsoftheDivine KnowledgeMoor.png', None),
    'tenebrous_world': ('PathsoftheDivine TenebrousWorld.png', None),
    'key_of_light': ('PathsoftheDivine KeyofLight.png', None),
    'city_of_calamity': ('PathsoftheDivine Calamity.png', None),
    'nation_of_disorder': ('PathsoftheDivine NationofDisorder.png', None),
}


def main():
    ART.mkdir(parents=True, exist_ok=True)
    wiki = Wiki()
    pages = {page['title']: page for page in wiki.images([source for source, _ in ITEMS.values()])}
    with TemporaryDirectory() as folder:
        for item, (source, process) in ITEMS.items():
            save(item, Image.open(wiki.download(pages[f'File:{source}'], folder)), process)


def save(item, image, process):
    image = process(image) if process else image.convert('RGBA')
    if image.mode == 'RGBA':
        image = image.crop(image.getchannel('A').point(lambda value: 255 if value > 8 else 0).getbbox())
    image.thumbnail((SIZE, SIZE), Image.Resampling.LANCZOS)
    path = ART / f'{item}.webp'
    image.save(path, quality=86, alpha_quality=95, method=6)
    print(f'{path.name}: {image.width}x{image.height}, {path.stat().st_size / 1000:.0f} KB')


main()
