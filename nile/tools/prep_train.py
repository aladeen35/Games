"""Prepare the Atbara Train art batch (1.8) for the game.

usage: python3 tools/prep_train.py <download_dir>      (run from nile/)
- items on white: background removed (cut_sheet.py), trimmed, longest side <= 512, saved as img/train/<name>.webp
- RGBA items (gears, magnet): trimmed and resized only
- bg_0..7 (2400x800): the sky and skyline above the horizon, 1600 px wide, for the 3D horizon strip
  and the 2D fallback (img/train/bg_N.webp)
- card_*: the title screen cards (img/cards/<name>.webp)
- hero_<outfit>: a 7-frame sheet (run1-4, jump, slide, fall) -> img/train/hero_<outfit>_<pose>.webp
"""
import sys, os, glob, subprocess, tempfile, shutil
import numpy as np, cv2

SRC = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
os.makedirs('img/train', exist_ok=True); os.makedirs('img/cards', exist_ok=True)

def webp(path, rgba, q=84):
    cv2.imwrite(path, rgba, [cv2.IMWRITE_WEBP_QUALITY, q])

def fit(im, side):
    h, w = im.shape[:2]; k = min(1, side / max(h, w))
    return cv2.resize(im, (round(w * k), round(h * k)), interpolation=cv2.INTER_AREA) if k < 1 else im

def trim(rgba):
    a = rgba[..., 3]; ys, xs = np.where(a > 8)
    if not len(xs): return rgba
    return rgba[max(0, ys.min() - 2):ys.max() + 3, max(0, xs.min() - 2):xs.max() + 3]

def cut(path, names, env=None):
    """run cut_sheet on one image; returns the pieces (BGRA) in sheet order"""
    tmp = tempfile.mkdtemp()
    e = dict(os.environ, **(env or {}))
    subprocess.run([sys.executable, os.path.join(HERE, 'cut_sheet.py'), path, tmp] + names, check=True, env=e, stdout=subprocess.DEVNULL)
    out = [cv2.imread(os.path.join(tmp, n + '.png'), cv2.IMREAD_UNCHANGED) for n in names if os.path.exists(os.path.join(tmp, n + '.png'))]
    shutil.rmtree(tmp); return out

SIDE = {'pole': 640, 'pillar': 640, 'truss': 640, 'signal_red': 400, 'signal_green': 400, 'lamp': 256, 'coal': 256,
        'gear': 192, 'gear_x2': 192, 'gear_heart': 192, 'gear_blue': 192, 'gear_key': 192}
for f in sorted(glob.glob(os.path.join(SRC, '*.png'))):
    name = os.path.basename(f)[:-4]
    if name.startswith('bg_'):
        im = cv2.imread(f, cv2.IMREAD_COLOR); h = im.shape[0]
        im = im[:int(h * 0.56)]  # sky and skyline; the painted ground below the horizon is the 3D ground's job
        webp(f'img/train/{name}.webp', fit(im, 1600), 80); print(name, 'bg'); continue
    if name.startswith('card_'):
        im = cv2.imread(f, cv2.IMREAD_COLOR)
        webp(f'img/cards/{name[5:]}.webp', fit(im, 900), 80); print(name, 'card'); continue
    if name.startswith('hero_'):
        outfit = name[5:]
        poses = ['run1', 'run2', 'run3', 'run4', 'jump', 'slide', 'fall']
        pieces = cut(f, poses, {'DIL': '9', 'SPLIT': '1.25'})
        for p, im in zip(poses, pieces): webp(f'img/train/hero_{outfit}_{p}.webp', fit(trim(im), 360))
        print(name, len(pieces), 'frames'); continue
    im = cv2.imread(f, cv2.IMREAD_UNCHANGED)
    if im.shape[2] == 4 and im[..., 3].min() < 250: rgba = trim(im)
    else: rgba = trim(cut(f, [name], {'NOSPLIT': '1', 'DIL': '61', 'HOLE': '4000'})[0])
    webp(f'img/train/{name}.webp', fit(rgba, SIDE.get(name, 512)))
    print(name, rgba.shape)
