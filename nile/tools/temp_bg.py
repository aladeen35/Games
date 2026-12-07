"""Temporary backgrounds for the 1.0 cities that have no painted backdrop yet:
an existing city backdrop, mirrored and colour-graded so each new city reads differently.
usage: python3 tools/temp_bg.py   (run from nile/). Replace with prep_bg.py once the art arrives."""
import numpy as np, cv2

def grade(src, mul, add=(0, 0, 0), sat=1.0, flip=True):
    im = cv2.imread(f'img/bg/{src}.jpg').astype(np.float32)
    if flip: im = im[:, ::-1]
    g = im.mean(2, keepdims=True); im = g + (im - g) * sat          # saturation
    im = im * np.array(mul[::-1], np.float32) + np.array(add[::-1], np.float32)  # RGB in, BGR out
    return np.clip(im, 0, 255).astype(np.uint8)

TEMP = {  # city: (source backdrop, RGB multiply, RGB add, saturation)
    'meroe': ('dongola', (1.06, 0.9, 0.78), (10, 0, 0), 1.1),    # redder dusk over the pyramids' desert
    'fasher': ('nyala', (1.08, 1.0, 0.82), (14, 6, 0), 0.7),     # dry, golden Darfur
    'kosti': ('madani', (1.05, 0.95, 0.85), (8, 4, 0), 1.0),     # late afternoon on the White Nile
    'sennar': ('khartoum', (0.92, 1.0, 1.05), (0, 4, 10), 1.05), # cool morning by the dam
}
for city, (src, mul, add, sat) in TEMP.items():
    im = grade(src, mul, add, sat)
    cv2.imwrite(f'img/bg/{city}.jpg', im, [cv2.IMWRITE_JPEG_QUALITY, 86])
    print(city, im.shape, im[:6].mean((0, 1)).astype(int)[::-1])
