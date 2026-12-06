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
}
SINGLE = {'bead': 26, 'drop': 44, 'star': 54, 'shard': 70, 'heart': 32, 'sign': 56, 'gate': 384, 'boat': 96,
          'jar': 52, 'chest': 40, 'flag': 96, 'drum': 50}
def group_of(n):
    for g in GROUPS:
        if n == g or n.startswith(g + '_'): return g
    return None

out = 'img/sprites'
shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
pieces = {os.path.splitext(os.path.basename(f))[0]: f for d in ('sprites', 'props') for f in glob.glob(f'{SRC}/{d}/*.png') if '_preview' not in f}
ims = {n: load(f) for n, f in pieces.items()}
meta = {}
for n, im in sorted(ims.items()):
    g = group_of(n)
    if g: ref, wh = GROUPS[g]; k = wh / ims[ref].height
    elif n.startswith('sym_'): k = 48 / im.height
    else: k = SINGLE[n] / im.height
    px = RES * k  # output pixels per source pixel
    o = im.resize((max(1, round(im.width * px)), max(1, round(im.height * px))), Image.LANCZOS)
    o.save(f'{out}/{n}.png', optimize=True)
    a = np.array(o)[..., 3].astype(float)
    ax = 0.5
    if n.startswith('hero') or n.startswith('buddy'):  # anchor x on the head / body mass so frames do not jitter
        band = a[: max(1, a.shape[0] // 3)] if n.startswith('hero') else a
        cols = band.sum(0); ax = float((cols * np.arange(len(cols))).sum() / cols.sum() / a.shape[1])
    ay = 1
    if n == 'boat':  # the deck (widest row of the hull) is where the player stands
        rows = (a > 128).sum(1); ay = float(np.argmax(rows[a.shape[0] // 2:]) + a.shape[0] // 2) / a.shape[0]
    meta[n] = {'w': o.width, 'h': o.height, 'ax': round(ax, 3), 'ay': round(ay, 3), 'k': round(1 / RES, 4)}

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
