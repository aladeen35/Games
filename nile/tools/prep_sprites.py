"""Post-process cut sprites for the game: soften white halos, trim, resize, write img/sprites/meta.js.

usage: python3 prep_sprites.py   (run from nile/)
meta.js holds per-sprite size and the anchor point (ax, ay as 0..1 of the image), so all frames of an
animation stand on the same spot. Hero anchor x = centre of the head (top quarter), y = bottom.
"""
import glob, json, os
import numpy as np
from PIL import Image

D = 'img/sprites'
HALO = {'drop', 'star', 'shard', 'bead'}
SCALE = {'guardian': 0.7, 'guardian_calm': 0.7}
DEFAULT_SCALE = 0.62
meta = {}
for f in sorted(glob.glob(D + '/*.png')):
    name = os.path.splitext(os.path.basename(f))[0]
    im = np.array(Image.open(f).convert('RGBA')).astype(np.float32)
    if name in HALO:  # turn the white glow into translucent light
        rgb, a = im[..., :3], im[..., 3]
        mn, mx = rgb.min(2), rgb.max(2)
        glow = np.clip((mn - 200) / 55, 0, 1) * (1 - np.clip((mx - mn) / 60, 0, 1))
        im[..., 3] = a * (1 - glow * 0.92)
    a = im[..., 3]
    ys, xs = np.where(a > 24)
    im = im[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    out = Image.fromarray(im.clip(0, 255).astype(np.uint8), 'RGBA')
    s = SCALE.get(name, DEFAULT_SCALE)
    out = out.resize((max(1, round(out.width * s)), max(1, round(out.height * s))), Image.LANCZOS)
    out.save(f, optimize=True)
    a = np.array(out)[..., 3]
    ax = 0.5
    if name.startswith('hero'):
        top = a[: max(1, a.shape[0] // 4)]
        cols = top.sum(0)
        ax = float((cols * np.arange(len(cols))).sum() / cols.sum() / a.shape[1])
    meta[name] = {'w': out.width, 'h': out.height, 'ax': round(ax, 3), 'ay': 1}
with open(D + '/meta.js', 'w') as fh:
    fh.write('window.SPRITE_META = ' + json.dumps(meta, indent=1) + ';\n')
print(json.dumps(meta))
