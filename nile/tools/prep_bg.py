"""Turn restyled city concepts (img/src/v2/bg-*.png) into parallax backgrounds for the game.
Removes the gameplay boxes painted into each concept and cuts off the ground strip.
usage: python3 tools/prep_bg.py   (run from nile/)"""
import numpy as np, cv2

def patch(img, box, dx, dy, feather=10, flip=False, hard_top=False):
    """cover box (x0,y0,x1,y1) with the pixels at offset (dx,dy), blended softly at the border.
    flip mirrors the source horizontally; hard_top keeps the top edge sharp (box starts at a horizon line)"""
    x0, y0, x1, y1 = box
    src = img[y0 + dy:y1 + dy, x0 + dx:x1 + dx].astype(np.float32)
    if flip: src = src[:, ::-1]
    m = np.zeros((y1 - y0, x1 - x0), np.float32); m[0 if hard_top else feather:-feather, feather:-feather] = 1
    m = cv2.GaussianBlur(m, (0, 0), feather / 2)
    if hard_top: m[:feather] = m[feather]
    m = m[..., None]
    dst = img[y0:y1, x0:x1].astype(np.float32)
    img[y0:y1, x0:x1] = (src * m + dst * (1 - m)).astype(np.uint8)

G = 14  # grow each box so the feather sits outside the object
CITIES = {
    'khartoum': ('bg-01-khartoum', 612, [((308 - G, 486 - G, 494 + G, 562 + G), -230, 0, 10),    # box row on the left
                                         ((1508 - G, 486 - G, 1699 + G, 560 + G), -1200, 0, 10),  # box row on the right: cleaned water on the left
                                         ((950, 428, 1022, 494), 64, 0, 6)]),                     # small box on the shore
    'omdurman': ('bg-02-omdurman', 636, [((325 - G, 490 - G, 515 + G, 560 + G), 240, 0, 10),
                                         ((1482 - G - 6, 490 - G, 1668 + G + 6, 560 + G), -1157, 0, 20),
                                         ((968, 428, 1039, 496), 68, 0, 6)]),
    'portsudan': ('bg-03-portsudan', 672, [((330, 489, 528, 650), 200, 0, 10, True, True),   # left box row + reflection (mirrored water)
                                           ((1554, 489, 1762, 650), -318, 0, 12, False, True), # right box row
                                           ((978, 424, 1052, 492), 80, 0, 6)]),               # box on the pier
    'kassala': ('bg-04-kassala', 640, [((294, 488, 540, 642), 270, 0, 14, False, True),    # box row in the lake (left)
                                       ((1508, 488, 1752, 642), -310, 0, 14, False, True),  # box row (right)
                                       ((982, 421, 1050, 490), 54, 0, 5)]),                 # box on the rope bridge
    # second wave of cities (0.9): box rows on the left and right, one box in the middle
    'dongola': ('bg-05-dongola', 650, [((300, 480, 512, 620), 250, 0, 14),
                                       ((1490, 480, 1700, 620), -280, 0, 14),
                                       ((908, 420, 1092, 506), 200, 0, 10)]),
    'madani': ('bg-06-madani', 676, [((270, 472, 500, 615), 250, 0, 14),
                                     ((1490, 472, 1716, 615), -300, 0, 14),
                                     ((910, 408, 1134, 512), 260, 0, 12)]),
    'elobeid': ('bg-07-elobeid', 652, [((316, 500, 520, 606), 230, 0, 12),
                                       ((1470, 500, 1676, 606), -240, 0, 12),
                                       ((978, 466, 1048, 530), -64, 0, 6)]),
    'nyala': ('bg-08-nyala', 628, [((326, 480, 524, 610), 230, 0, 14),
                                   ((1500, 480, 1700, 610), -280, 0, 14),
                                   ((912, 422, 1118, 510), 210, 0, 12)]),
    'atbara': ('bg-09-atbara', 642, [((312, 518, 530, 612), 240, 0, 12),
                                     ((1456, 518, 1680, 612), -250, 0, 12),
                                     ((950, 464, 1122, 534), 230, 0, 10)]),
    # third wave (1.0): Suakin by night
    'suakin': ('bg-10-suakin', 664, [((296, 476, 562, 584), 0, 84, 14),
                                     ((1466, 476, 1716, 584), 0, 84, 14),
                                     ((968, 430, 1044, 506), 64, 0, 6)]),
    # batch 4 (scaled from the 1400 px pages): only El Fasher has gameplay boxes painted in its water
    'meroe': ('bg-11-meroe', 650, []),
    'fasher': ('bg-12-fasher', 650, [((430, 489, 640, 648), 220, 0, 12, False, True),
                                     ((1483, 489, 1694, 648), 214, 0, 12, False, True)]),
    'kosti': ('bg-13-kosti', 650, []),
    'sennar': ('bg-14-sennar', 650, []),
    # batch 5 (1.1): pages scaled to 1916 px and the white label strip above the sky cut off (y < 124)
    'halfa': ('bg-15-halfa', 474, []),
    'karima': ('bg-16-karima', 506, [((290 - G, 414 - G, 466 + G, 476 + G), -260, 0, 12),
                                     ((910 - G, 391 - G, 1073 + G, 446 + G), -200, 0, 12),
                                     ((1450 - G, 416 - G, 1628 + G, 476 + G), -220, 0, 12)]),
    'gedaref': ('bg-17-gedaref', 470, [((305 - G, 368 - G, 491 + G, 430 + G), 240, 0, 12),
                                       ((1443 - G, 369 - G, 1626 + G, 431 + G), -560, 0, 12)]),
    'damazin': ('bg-18-damazin', 490, []),
    'kadugli': ('bg-19-kadugli', 500, [((320 - G, 380 - G, 491 + G, 438 + G), 230, 0, 12),
                                       ((912 - G, 338 - G, 1033 + G, 390 + G), -180, 0, 10),
                                       ((1480 - G, 382 - G, 1646 + G, 438 + G), -260, 0, 12)]),
    # batch 8 (1.6, cities 20-24): pages scaled to 1916 px, label strip cut off; h stops above the painted brick band
    'kerma': ('bg-20-kerma', 497, []), 'naqa': ('bg-21-naqa', 452, []), 'dinder': ('bg-22-dinder', 456, []),
    'sanganeb': ('bg-23-sanganeb', 576, []), 'erkowit': ('bg-24-erkowit', 510, []),
}
ONLY = __import__('sys').argv[1:]
for city, (src, h, patches) in CITIES.items():
    if ONLY and city not in ONLY: continue
    im = cv2.imread(f'img/src/v2/{src}.png')
    for box, dx, dy, f, *opt in patches: patch(im, box, dx, dy, f, *opt)
    im = im[:h]
    cv2.imwrite(f'img/bg/{city}.jpg', im, [cv2.IMWRITE_JPEG_QUALITY, 86])
    print(city, im.shape, im[:6].mean((0, 1)).astype(int)[::-1])
