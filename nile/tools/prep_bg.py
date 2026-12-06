"""Turn restyled city concepts (img/src/v2/bg-*.png) into parallax backgrounds for the game.
Removes the gameplay boxes painted into each concept and cuts off the ground strip.
usage: python3 tools/prep_bg.py   (run from nile/)"""
import numpy as np, cv2

def patch(img, box, dx, dy, feather=10):
    """cover box (x0,y0,x1,y1) with the pixels at offset (dx,dy), blended softly at the border"""
    x0, y0, x1, y1 = box
    src = img[y0 + dy:y1 + dy, x0 + dx:x1 + dx].astype(np.float32)
    m = np.zeros((y1 - y0, x1 - x0), np.float32); m[feather:-feather, feather:-feather] = 1
    m = cv2.GaussianBlur(m, (0, 0), feather / 2)[..., None]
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
}
for city, (src, h, patches) in CITIES.items():
    im = cv2.imread(f'img/src/v2/{src}.png')
    for box, dx, dy, f in patches: patch(im, box, dx, dy, f)
    im = im[:h]
    cv2.imwrite(f'img/bg/{city}.jpg', im, [cv2.IMWRITE_JPEG_QUALITY, 86])
    print(city, im.shape, im[:6].mean((0, 1)).astype(int)[::-1])
