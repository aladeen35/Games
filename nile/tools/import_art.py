"""Import the cut pieces of the restyled sheets (img/src/v2/cut/*) into the game.

usage: python3 tools/import_art.py   (run from nile/)
- sprites + props -> img/sprites/*.png, sized by their height in world units (RES px per world unit);
  meta.js gets w, h, anchor (ax, ay) and k = world units per pixel, so code draws them at the right size.
  Pieces of one animation share one scale (GROUPS), so frames keep their relative sizes.
- tiles -> img/tiles/*.png (128 px per tile) + window.TILE_META (overhang above / height below the tile).
- ui -> img/ui/*.png for the HTML interface.
"""
import glob, json, os, shutil
import numpy as np
from PIL import Image

SRC = 'img/src/v2/cut'
RES = 2.4  # pixels per world unit (sharp on 2x phone screens)

def load(path):
    im = Image.open(path).convert('RGBA')
    a = np.array(im)[..., 3]
    ys, xs = np.where(a > 24)
    return im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))

# world height of the reference piece of each group, and the anchor rule
GROUPS = {
    'hero': ('hero_idle', 84), 'buddy': ('buddy_idle', 46), 'mist': ('mist', 48), 'bug': ('bug', 38),
    'guardian': ('guardian', 108), 'check': ('check_off', 112), 'valve': ('valve_off', 56), 'light': ('light_off', 330),
    'crab': ('crab', 104), 'rock': ('rock', 46), 'rune': ('rune_off', 60),
    # batch 3 (0.9 cities): props with two states, wind gusts, one enemy per city (walking + squashed)
    'tower': ('tower_off', 118), 'vent': ('vent_off', 34), 'wind': ('wind_0', 56), 'tablet': ('tablet_off', 64),
    'sluice': ('sluice_off', 84), 'svalve': ('svalve_off', 62), 'scorpion': ('scorpion', 42), 'crow': ('crow', 44),
    'hedgehog': ('hedgehog', 40), 'monkey': ('monkey', 48), 'robot': ('robot', 50),
    # batch 4 (1.0 cities): Suakin bell, one enemy per city
    'bell': ('bell_off', 66), 'seacrab': ('seacrab', 40), 'scarab': ('scarab', 36), 'lizard': ('lizard', 30),
    'pelican': ('pelican', 48), 'frog': ('frog', 40),
    # batch 5 (1.1 cities): gate switches with two states, one enemy per city
    'stela': ('stela_off', 66), 'ram': ('ram_off', 62), 'silo': ('silo_off', 88),
    'babycroc': ('babycroc', 34), 'jerboa': ('jerboa', 46), 'weaver': ('weaver', 40), 'warthog': ('warthog', 42), 'hyrax': ('hyrax', 38),
    'raft': ('raft', 20),
    # batch 6 (1.4): five bosses (attack / dizzy / calm), a second enemy per city (flying + squashed)
    'baboon': ('baboon_calm', 122), 'bscarab': ('bscarab_calm', 92), 'croc': ('croc_calm', 98), 'hog': ('hog_calm', 120),
    'mking': ('mking_calm', 165),
    'hoopoe': ('hoopoe', 44), 'bee': ('bee', 40), 'lovebird': ('lovebird', 42), 'pigeon': ('pigeon', 42), 'gull': ('gull', 42),
    'falcon': ('falcon', 46), 'sparrow': ('sparrow', 38), 'egret': ('egret', 48), 'bat': ('bat', 36), 'hornbill': ('hornbill', 46),
    'eagle': ('eagle', 50), 'gerbil': ('gerbil', 34),
    'medal': ('medal_gold', 64), 'rate': ('rate_on', 40),
    # batch 8 (1.6, cities 20-24): gate switches, ground creatures, fliers / swimmers, mechanics, two bosses
    'brazier': ('brazier_off', 58), 'sunpost': ('sunpost_off', 70), 'lamppost': ('lamppost_off', 84), 'buoy': ('buoy_off', 70), 'cairn': ('cairn_off', 72),
    'snake': ('snake', 36), 'cub': ('cub', 42), 'fowl': ('fowl', 42), 'puffer': ('puffer', 38), 'ibex': ('ibex', 46),
    'kite': ('kite', 46), 'lark': ('lark', 38), 'crane': ('crane', 50), 'shark': ('shark', 40), 'owl': ('owl', 42),
    'plate': ('plate_off', 18), 'lionhead': ('lionhead_off', 92), 'hippo': ('hippo_up', 70), 'giraffe': ('giraffe_up', 230),
    'clam': ('clam_open', 56), 'cloud': ('cloud', 46),
    'hking': ('hking_calm', 118), 'haboob': ('haboob_calm', 160),
}
SINGLE = {'bead': 26, 'drop': 44, 'star': 54, 'shard': 70, 'heart': 32, 'sign': 56, 'gate': 384, 'boat': 96,
          'jar': 52, 'chest': 40, 'flag': 96, 'drum': 50,
          # batch 2 (Port Sudan / Kassala creatures and icons)
          'jelly': 58, 'urchin': 46, 'mask': 50, 'gloves': 44, 'shade': 136,
          # batch 3: drawn stretched to their platform width in art.js (height only sets the resolution)
          'mirage': 56, 'bale': 50, 'vine': 240, 'cart': 64, 'rail': 22,
          # batch 4: also drawn stretched to their size in art.js
          'coral': 170, 'quick': 26, 'barrel': 40, 'barrels': 78, 'lift': 190, 'wheel': 300, 'seat': 64,
          # batch 5: drawn stretched to their size in art.js
          'pushblock': 48, 'belt': 18, 'belt_end': 26, 'belt_leg': 30, 'zip_handle': 44, 'zip_post': 100, 'fallrock': 42,
          # batch 6
          'mango': 24, 'sandball': 64, 'chest_open': 58, 'crackblock': 48, 'arch': 190,
          # batch 8: drawn stretched to their size in art.js
          'crusher': 96, 'manta': 44, 'plank': 34, 'ropepost': 100}
# poses drawn in another sheet at another scale: their own world height (matched by turban width)
EXTRA = {'hero_swim': 63, 'hero_tread': 88, 'hero_wall': 80}
CENTER = {'jelly', 'mask', 'gloves', 'shade', 'crow', 'crow_flat', 'pelican', 'pelican_flat', 'barrel', 'wheel', 'weaver', 'weaver_flat', 'fallrock', 'belt_end', 'mango', 'sandball', 'mking_atk', 'mking_hit', 'mking_calm', 'lionhead_off', 'lionhead_on', 'manta', 'cloud', 'cloud_fade', 'haboob_atk', 'haboob_hit', 'haboob_calm'} | {f'{b}{s}' for b in ('hoopoe', 'bee', 'lovebird', 'pigeon', 'gull', 'falcon', 'sparrow', 'egret', 'bat', 'hornbill', 'eagle', 'kite', 'lark', 'crane', 'shark', 'owl', 'puffer') for s in ('', '_flat')} | {f'wind_{i}' for i in range(6)}  # drawn around their centre, not standing on the ground
def group_of(n):
    for g in GROUPS:
        if n == g or n.startswith(g + '_'): return g
    return None

out = 'img/sprites'
shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
pieces = {os.path.splitext(os.path.basename(f))[0]: f for d in ('sprites', 'props', 'props3', 'props4', 'props5', 'props6', 'props7') for f in glob.glob(f'{SRC}/{d}/*.png') if '_preview' not in f}
ims = {n: load(f) for n, f in pieces.items()}
meta = {}
for n, im in sorted(ims.items()):
    g = None if n in EXTRA else group_of(n)
    if n in EXTRA: k = EXTRA[n] / im.height
    elif g: ref, wh = GROUPS[g]; k = wh / ims[ref].height
    elif n.startswith('sym_'): k = 48 / im.height
    else: k = SINGLE[n] / im.height
    px = RES * k  # output pixels per source pixel
    o = im.resize((max(1, round(im.width * px)), max(1, round(im.height * px))), Image.LANCZOS)
    o.save(f'{out}/{n}.png', optimize=True)
    a = np.array(o)[..., 3].astype(float)
    ax = 0.5
    if n == 'hero_wall':  # the rock strip (73% across) sits just inside the wall: hitbox half width 14 + 6
        ax = (0.732 * o.width / RES - 20) / (o.width / RES)
    elif n == 'hero_swim': ax = 0.5
    elif n.startswith('hero') or n.startswith('buddy'):  # anchor x on the head / body mass so frames do not jitter
        band = a[: max(1, a.shape[0] // 3)] if n.startswith('hero') else a
        cols = band.sum(0); ax = float((cols * np.arange(len(cols))).sum() / cols.sum() / a.shape[1])
    ay = 0.5 if n in CENTER else 1
    if n == 'boat':  # the deck (widest row of the hull) is where the player stands
        rows = (a > 128).sum(1); ay = float(np.argmax(rows[a.shape[0] // 2:]) + a.shape[0] // 2) / a.shape[0]
    meta[n] = {'w': o.width, 'h': o.height, 'ax': round(ax, 3), 'ay': round(ay, 3), 'k': round(1 / RES, 4)}
    if n in ('mirage', 'cart'):  # standing surface: first row that is mostly solid (wisps / rim above it)
        rows = (a > 128).sum(1); meta[n]['deck'] = round(float(np.argmax(rows > 0.75 * rows.max())) / a.shape[0], 3)

# ---- tiles (one set per city)
TS = 128
tout = 'img/tiles'; shutil.rmtree(tout, ignore_errors=True)
tmeta = {}
SETS = {
    'khartoum': {'top': 'khartoum_top', 'fill': 'khartoum_fill', 'stone': 'khartoum_block', 'box': 'khartoum_box',
                 'palm': 'khartoum_plat', 'brick': 'omdurman_block', 'bridge': 'omdurman_plat'},
    'omdurman': {'top': 'omdurman_top', 'fill': 'omdurman_fill', 'stone': 'elobeid_block', 'box': 'omdurman_box',
                 'palm': 'khartoum_plat', 'brick': 'omdurman_block', 'bridge': 'omdurman_plat'},
    'portsudan': {'top': 'portsudan_top', 'fill': 'portsudan_fill', 'stone': 'portsudan_block', 'box': 'portsudan_box',
                  'palm': 'portsudan_plat', 'brick': 'omdurman_block', 'bridge': 'suakin_plat'},
    'kassala': {'top': 'kassala_top', 'fill': 'kassala_fill', 'stone': 'kassala_block', 'box': 'kassala_box',
                'palm': 'dongola_plat', 'brick': 'omdurman_block', 'bridge': 'kassala_plat'},
    'dongola': {'top': 'dongola_top', 'fill': 'dongola_fill', 'stone': 'dongola_block', 'box': 'dongola_box',
                'palm': 'dongola_plat', 'brick': 'omdurman_block', 'bridge': 'suakin_plat'},
    'madani': {'top': 'madani_top', 'fill': 'madani_fill', 'stone': 'madani_block', 'box': 'madani_box',
               'palm': 'madani_plat', 'brick': 'omdurman_block', 'bridge': 'omdurman_plat'},
    'elobeid': {'top': 'elobeid_top', 'fill': 'elobeid_fill', 'stone': 'elobeid_block', 'box': 'elobeid_box',
                'palm': 'elobeid_plat', 'brick': 'omdurman_block', 'bridge': 'omdurman_plat'},
    'nyala': {'top': 'nyala_top', 'fill': 'nyala_fill', 'stone': 'nyala_block', 'box': 'nyala_box',
              'palm': 'nyala_plat', 'brick': 'omdurman_block', 'bridge': 'kassala_plat'},
    'atbara': {'top': 'atbara_top', 'fill': 'atbara_fill', 'stone': 'atbara_block', 'box': 'atbara_box',
               'palm': 'omdurman_plat', 'brick': 'omdurman_block', 'bridge': 'atbara_plat'},
    # third wave (1.0): each city has its own set (batch 4)
    'suakin': {'top': 'suakin_top', 'fill': 'suakin_fill', 'stone': 'suakin_block', 'box': 'suakin_box',
               'palm': 'portsudan_plat', 'brick': 'omdurman_block', 'bridge': 'suakin_plat'},
    **{c: {'top': c + '_top', 'fill': c + '_fill', 'stone': c + '_block', 'box': c + '_box',
           'palm': c + '_plat', 'brick': 'omdurman_block', 'bridge': c + '_plat'} for c in ('meroe', 'fasher', 'kosti', 'sennar',
                                                                                    'halfa', 'karima', 'gedaref', 'damazin', 'kadugli',
                                                                                    'kerma', 'naqa', 'dinder', 'sanganeb', 'erkowit')},
}
for city, pick in SETS.items():
    os.makedirs(f'{tout}/{city}'); tmeta[city] = {}
    for key, src in pick.items():
        im = load(f'{SRC}/tiles/{src}.png')
        w, h = im.size
        if key == 'fill':  # drop the bevel so the fill repeats like a texture
            im = im.crop((int(w * .06), int(h * .06), int(w * .94), int(h * .94))).resize((TS, TS), Image.LANCZOS); up, down = 0, 1
        elif key == 'top':  # body is the bottom square; decoration sticks up above the tile
            im = im.crop((int(w * .05), 0, int(w * .95), int(h - w * .05)))
            s = TS / im.width; im = im.resize((TS, round(im.height * s)), Image.LANCZOS)
            up = max(0, (im.height - TS) / TS); down = 1
        elif key in ('palm', 'bridge'):  # platforms: top edge on the tile top, may hang below
            s = TS / w; im = im.resize((TS, round(h * s)), Image.LANCZOS); up, down = 0, im.height / TS
            if src == 'kassala_plat':  # rope bridge: the hand ropes stick up, the planks sit on the tile top
                a = np.array(im)[..., 3] > 128; rows = a.sum(1)
                plank = int(np.argmax(rows > 0.85 * TS))
                up = plank / TS; down = (im.height - plank) / TS
        else:
            im = im.resize((TS, TS), Image.LANCZOS); up, down = 0, 1
        im.save(f'{tout}/{city}/{key}.png', optimize=True)
        tmeta[city][key] = {'up': round(up, 3), 'down': round(down, 3)}

with open(f'{out}/meta.js', 'w') as fh:
    fh.write('window.SPRITE_META = ' + json.dumps(meta) + ';\n')
    fh.write('window.TILE_META = ' + json.dumps(tmeta) + ';\n')

# ---- ui
uout = 'img/ui'; shutil.rmtree(uout, ignore_errors=True); os.makedirs(uout)
for d in ('ui', 'ui2'):
    for f in glob.glob(f'{SRC}/{d}/*.png'):
        n = os.path.splitext(os.path.basename(f))[0]
        if n.startswith('_'): continue
        im = load(f)
        cap = 900 if n == 'panel' else 480 if n in ('pill_gold', 'pill_cream', 'pill_teal', 'ribbon', 'hud_pill', 'hud_pill2') else 144
        s = min(1, cap / max(im.size))
        im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS).save(f'{uout}/{n}.png', optimize=True)
print(len(meta), 'sprites,', len(tmeta), 'tiles')
print(json.dumps(tmeta))
