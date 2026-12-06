"""Cut an AI-generated sprite sheet on a white background into separate transparent PNGs.

usage: python3 cut_sheet.py sheet.jpg out_dir [name1 name2 ...]
Pieces are ordered top-to-bottom by row, then left-to-right. Without names they are
saved as piece_00.png ... and a numbered preview (_preview.png) is written to pick names.
"""
import sys, os
import numpy as np, cv2

src, out = sys.argv[1], sys.argv[2]
names = sys.argv[3:]
os.makedirs(out, exist_ok=True)
img = cv2.imread(src, cv2.IMREAD_COLOR).astype(np.float32)
h, w = img.shape[:2]

# background = bright, low-saturation pixels connected to the border
mx, mn = img.max(2), img.min(2)
whiteish = ((mn > 243) & (mx - mn < 12)).astype(np.uint8)
ff = whiteish.copy()
mask = np.zeros((h + 2, w + 2), np.uint8)
for x in range(0, w, 8):
    for y in (0, h - 1):
        if ff[y, x] == 1: cv2.floodFill(ff, mask, (x, y), 2)
for y in range(0, h, 8):
    for x in (0, w - 1):
        if ff[y, x] == 1: cv2.floodFill(ff, mask, (x, y), 2)
bg = (ff == 2)
# enclosed white holes that are large are background too (e.g. between arm and body)
holes = (ff == 1).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(holes, 8)
for i in range(1, n):
    if st[i, cv2.CC_STAT_AREA] > int(os.environ.get("HOLE", 900)): bg |= (lab == i)  # HOLE: keep white eyes

fg = (~bg).astype(np.uint8)
fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
# soft alpha: distance-based feather plus "whiteness" for halos and soft shadows
dist = cv2.distanceTransform(fg, cv2.DIST_L2, 3)
alpha = np.clip(dist / 1.6, 0, 1)
white_amt = np.clip((mn - 236) / 19, 0, 1) * (1 - np.clip((mx - mn) / 14, 0, 1))
alpha = np.where(dist < 4, np.minimum(alpha, 1 - white_amt * 0.85), alpha)
# un-mix the white background from edge colours
a3 = np.maximum(alpha[..., None], 1e-3)
col = np.clip((img - (1 - a3) * 255) / a3, 0, 255)

# group pieces: dilate so loose bits (scarf fringe, sparkles) join their sprite
D = int(os.environ.get("DIL", 15))  # raise it to keep far bubbles or splashes with their sprite
grp = cv2.dilate(fg, np.ones((D, D), np.uint8))
n, lab, st, _ = cv2.connectedComponentsWithStats(grp, 8)
boxes = [tuple(st[i, :4]) for i in range(1, n) if st[i, cv2.CC_STAT_AREA] > 1500]

def split(b):
    # a piece much wider than tall is usually two sprites touching: cut at the thinnest column
    x, y, bw, bh = b
    if os.environ.get("NOSPLIT") or bw < float(os.environ.get("SPLIT", 1.45)) * bh: return [b]
    cols = fg[y:y + bh, x:x + bw].sum(0).astype(float)
    a, z = int(bw * 0.3), int(bw * 0.7)
    c = a + int(np.argmin(cols[a:z]))
    return split((x, y, c, bh)) + split((x + c, y, bw - c, bh))
boxes = [p for b in boxes for p in split(b)]
# rows: cluster by vertical centre
boxes.sort(key=lambda b: b[1] + b[3] / 2)
rows, cur = [], []
for b in boxes:
    if cur and (b[1] + b[3] / 2) - (cur[-1][1] + cur[-1][3] / 2) > 120: rows.append(cur); cur = []
    cur.append(b)
if cur: rows.append(cur)
ordered = [b for r in rows for b in sorted(r, key=lambda b: b[0])]

prev = img.copy().astype(np.uint8)
pad = 6
for i, (x, y, bw, bh) in enumerate(ordered):
    x0, y0, x1, y1 = max(0, x - pad), max(0, y - pad), min(w, x + bw + pad), min(h, y + bh + pad)
    rgba = np.dstack([col[y0:y1, x0:x1, ::-1], alpha[y0:y1, x0:x1] * 255]).astype(np.uint8)
    # keep only this piece (other pieces may overlap the box)
    sel = lab[y0:y1, x0:x1]
    ids, cnt = np.unique(sel[sel > 0], return_counts=True)
    main = ids[np.argmax(cnt)] if len(ids) else 0
    rgba[..., 3] = np.where((sel == main) | (sel == 0), rgba[..., 3], 0)
    # drop slivers of a neighbouring sprite cut off at the box edge
    n2, l2, s2, _ = cv2.connectedComponentsWithStats((rgba[..., 3] > 20).astype(np.uint8), 8)
    if n2 > 2:
        big = s2[1:, cv2.CC_STAT_AREA].max()
        for k in range(1, n2):
            xx, yy, ww, hh, ar = s2[k]
            if ar < big * 0.3 and (xx <= 1 or xx + ww >= rgba.shape[1] - 1): rgba[..., 3][l2 == k] = 0
    name = names[i] if i < len(names) else f'piece_{i:02d}'
    cv2.imwrite(os.path.join(out, name + '.png'), cv2.cvtColor(rgba, cv2.COLOR_RGBA2BGRA))
    cv2.rectangle(prev, (x0, y0), (x1, y1), (0, 0, 255), 2)
    cv2.putText(prev, str(i), (x0 + 4, y0 + 24), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 0, 255), 2)
cv2.imwrite(os.path.join(out, '_preview.png'), prev)
print(len(ordered), 'pieces')
