"""Helpers shared by the art scripts (from prep_mini.py). Prepare the 2.0 art batch (Deffufa Bricks, Camel Caravan) for the game.

usage: python3 tools/prep_mini.py <download_dir>      (run from nile/)
- sheets are split into equal cells (brick_mud x5, brick_fired x2, brick_glazed x3, gifts x5, loads x5,
  rocks x3, scorpion x2, camel x4, camel_lead x4); the white background is removed on the whole sheet
- animation frames (camel, camel_lead, scorpion) share one crop box, so they do not jitter
- bricks_bg / caravan_bg stay opaque; card_* go to img/cards/
Output: img/mini/*.webp
"""
import sys, os
import numpy as np, cv2


def webp(path, im, q=84):
    cv2.imwrite(path, im, [cv2.IMWRITE_WEBP_QUALITY, q])

def unwhite(path, thr=240, hole=1200, solid=False):
    """white background connected to the border -> transparent, with a soft, un-mixed edge (as cut_sheet.py)"""
    img = cv2.imread(path, cv2.IMREAD_COLOR).astype(np.float32)
    h, w = img.shape[:2]
    mx, mn = img.max(2), img.min(2)
    ff = ((mn > thr) & (mx - mn < 14)).astype(np.uint8)
    mask = np.zeros((h + 2, w + 2), np.uint8)
    for x in range(0, w, 4):
        for y in (0, h - 1):
            if ff[y, x] == 1: cv2.floodFill(ff, mask, (x, y), 2)
    for y in range(0, h, 4):
        for x in (0, w - 1):
            if ff[y, x] == 1: cv2.floodFill(ff, mask, (x, y), 2)
    bg = ff == 2
    holes = (ff == 1).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(holes, 8)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > hole: bg |= lab == i
    fg = (~bg).astype(np.uint8)
    fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    if solid:  # white objects (the salt block): close the gaps the flood ate, then fill each outline
        fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8))
        cs, _ = cv2.findContours(fg, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        fg = np.zeros_like(fg); cv2.drawContours(fg, cs, -1, 1, -1)
    dist = cv2.distanceTransform(fg, cv2.DIST_L2, 3)
    alpha = np.clip(dist / 1.6, 0, 1)
    white_amt = np.clip((mn - 236) / 19, 0, 1) * (1 - np.clip((mx - mn) / 14, 0, 1))
    alpha = np.where(dist < 4, np.minimum(alpha, 1 - white_amt * 0.85), alpha)
    a3 = np.maximum(alpha[..., None], 1e-3)
    col = np.clip((img - (1 - a3) * 255) / a3, 0, 255)
    return np.dstack([col, alpha * 255]).astype(np.uint8)

def bbox(a, pad=2):
    ys, xs = np.where(a[..., 3] > 8)
    return max(0, ys.min() - pad), ys.max() + pad + 1, max(0, xs.min() - pad), xs.max() + pad + 1

def fit(im, side=None, height=None):
    h, w = im.shape[:2]
    k = (height / h) if height else min(1, side / max(h, w))
    return cv2.resize(im, (max(1, round(w * k)), max(1, round(h * k))), interpolation=cv2.INTER_AREA) if k < 1 else im

def cells(rgba, n):
    w = rgba.shape[1] // n
    return [rgba[:, i * w:(i + 1) * w] for i in range(n)]

