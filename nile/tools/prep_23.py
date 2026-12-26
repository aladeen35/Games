"""Prepare the 2.3 art (six new games, Atbara Station, home cards) extracted from the owner's PDFs.

usage: python3 tools/prep_23.py <cards_dir> <station_dir> <catalog_dir>      (run from nile/)
- backgrounds and tile textures stay opaque; every other item gets its white background removed
  (the same soft-edge method as prep_mini.py); canvas sizes are kept exactly as delivered
- cards -> img/cards/<name>.webp (900 px); st_* -> img/train/; the rest -> img/mini/
"""
import sys, os, importlib.util
import numpy as np, cv2
spec = importlib.util.spec_from_file_location('pm', os.path.join(os.path.dirname(__file__), 'prep_mini_lib.py'))
pm = importlib.util.module_from_spec(spec); spec.loader.exec_module(pm)
CARDS, STATION, CAT = sys.argv[1:4]
OPAQUE = lambda n: n.endswith('_bg') or n.startswith('palms_ground_') or n.startswith('fl_land_')
SOFT = {'fl_sandbar0', 'fl_sandbar1'}   # meant to be half see-through over the water

def webp(path, im, q=82): cv2.imwrite(path, im, [cv2.IMWRITE_WEBP_QUALITY, q])
def item(src, dst, solid=False):
    # no trimming: the games place each picture by the exact canvas size that was requested and delivered
    webp(dst, pm.unwhite(src, 246, 1200, solid))

for f in sorted(os.listdir(CARDS)):
    im = cv2.imread(os.path.join(CARDS, f)); webp(f'img/cards/{f[:-4]}.webp', pm.fit(im, 900), 80)
for f in sorted(os.listdir(STATION)):
    n, src = f[:-4], os.path.join(STATION, f)
    if n == 'st_bg': webp('img/train/st_bg.webp', cv2.imread(src), 80)
    else: webp(f'img/train/{n}.webp', pm.unwhite(src, 246, 1200))   # keep the full 800x1000 frame: the game scales by it
for f in sorted(os.listdir(CAT)):
    n, src = f[:-4], os.path.join(CAT, f)
    if n == 'tea_bg': continue   # the first one did not fit the seats; the revised tea_bg (2000x1125) was converted separately
    if OPAQUE(n): webp(f'img/mini/{n}.webp', cv2.imread(src), 78); continue
    if n in SOFT:
        rgba = pm.unwhite(src, 246, 1200); rgba[..., 3] = (rgba[..., 3] * 0.75).astype(np.uint8)
        webp(f'img/mini/{n}.webp', rgba); continue
    item(src, f'img/mini/{n}.webp', solid=n in ('fl_bead', 'palms_bead', 'lt_fruit'))
print('done')
