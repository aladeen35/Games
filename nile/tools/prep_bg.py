"""Turn a restyled city concept (img/src/v2/bg-*.png) into a parallax background for the game.
Removes the gameplay boxes painted into the concept and cuts off the ground strip.
usage: python3 tools/prep_bg.py   (run from nile/)"""
import numpy as np, cv2

def patch(img, box, dx, dy, feather=10):
    """cover box (x0,y0,x1,y1) with the pixels at offset (dx,dy), blended softly at the border"""
    x0, y0, x1, y1 = box
    src = img[y0 + dy:y1 + dy, x0 + dx:x1 + dx].astype(np.float32)
    m = np.zeros((y1 - y0, x1 - x0), np.float32); m[feather:-feather, feather:-feather] = 1
    m = cv2.GaussianBlur(m, (0, 0), feather / 2)[..., None]
    # outer feather band extends beyond the box: grow the box first
    dst = img[y0:y1, x0:x1].astype(np.float32)
    img[y0:y1, x0:x1] = (src * m + dst * (1 - m)).astype(np.uint8)

im = cv2.imread('img/src/v2/bg-01-khartoum.png')
G = 14  # grow each box so the feather sits outside the object
patch(im, (308 - G, 486 - G, 494 + G, 562 + G), -230, 0)          # box row on the left
patch(im, (1508 - G, 486 - G, 1699 + G, 560 + G), -1200, 0)       # box row on the right (copy the cleaned water on the left)
patch(im, (950, 428, 1022, 494), 64, 0, 6)                          # small box on the shore: repeat the awning beside it
im = im[:612]
cv2.imwrite('img/bg/khartoum.jpg', im, [cv2.IMWRITE_JPEG_QUALITY, 86])
print(im.shape)
