"""Batch 4 (1.0 cities) fix-ups on the cut pieces before tools/import_art.py.
usage: python3 tools/prep_batch4.py   (run from nile/, after cutting img/src/v4 into img/src/v2/cut)
- coral: drop the painted water ring at the foot (the game draws the tide over the pillar).
- wheel: the painting has seats fixed to the rim, but in the game the seats hang level while the
  wheel turns. The wheel is 8-fold symmetric, so it is rebuilt from one clean 45-degree wedge.
"""
import numpy as np
from PIL import Image

D = 'img/src/v2/cut/props4'

# ---- coral pillar: cut just above the first row with water (cyan) in it
im = Image.open(f'{D}/coral.png').convert('RGBA'); a = np.array(im).astype(int)
r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
cyan = (al > 128) & (b > r + 40) & (g > r + 20)
rows = cyan.sum(1); y = int(np.argmax(rows > 4))
im.crop((0, 0, im.width, y - 4)).save(f'{D}/coral.png')

# ---- water wheel: rebuild from the wedge between angles W0 and W0+45 (screen angles, y down)
W0 = -157.0
im = np.array(Image.open(f'{D}/wheel.png').convert('RGBA')).astype(np.float32)
a = im[..., 3]
gray = (a > 200) & (np.abs(im[..., 0] - im[..., 1]) < 14) & (np.abs(im[..., 1] - im[..., 2]) < 14) & (im[..., 0] > 60) & (im[..., 0] < 170)
# the hub cap: the gray blob in the upper part of the picture
ys, xs = np.where(gray[: im.shape[0] * 3 // 5]); cx, cy = xs.mean(), ys.mean()
col = a[: int(cy), int(cx)] > 128; R = cy - np.argmax(col)  # rim radius: straight up from the hub to the outer edge
S = int(np.ceil(R)) + 4; N = 2 * S
yy, xx = np.mgrid[0:N, 0:N].astype(np.float32); dx, dy = xx - S, yy - S
ang = np.degrees(np.arctan2(dy, dx)); rad = np.hypot(dx, dy)
src = W0 + np.mod(ang - W0, 45.0)
sx = cx + rad * np.cos(np.radians(src)); sy = cy + rad * np.sin(np.radians(src))
x0 = np.clip(np.floor(sx).astype(int), 0, im.shape[1] - 2); y0 = np.clip(np.floor(sy).astype(int), 0, im.shape[0] - 2)
fx = (sx - x0)[..., None]; fy = (sy - y0)[..., None]
out = (im[y0, x0] * (1 - fx) * (1 - fy) + im[y0, x0 + 1] * fx * (1 - fy) + im[y0 + 1, x0] * (1 - fx) * fy + im[y0 + 1, x0 + 1] * fx * fy)
# the hub cap is copied from the painting; its lower half (where the post overlaps it) mirrors the upper half
hr = 0.15 * R; m = rad < hr
out[m] = im[np.clip((cy - np.abs(dy[m])).astype(int), 0, im.shape[0] - 1), np.clip((cx + dx[m]).astype(int), 0, im.shape[1] - 1)]
out[rad > R + 2, 3] = 0
# leftover leaves of the painted seats that fall inside the wedge
green = (out[..., 1] > out[..., 0] + 25) & (out[..., 1] > out[..., 2] + 25)
green = np.array(Image.fromarray(green.astype(np.uint8) * 255).filter(__import__('PIL.ImageFilter').ImageFilter.MaxFilter(7))) > 0
out[green & (rad > hr), 3] = 0
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(f'{D}/wheel.png')
print('coral cut at', y, '| wheel hub', round(cx), round(cy), 'radius', round(R))
