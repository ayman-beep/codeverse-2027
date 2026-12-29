"""Makes a depth map for each Byte drawing, used by the 3D Byte on page titles.
Thick parts of the drawing (the body) bulge forward, thin parts (legs, claw tips)
stay close to the flat drawing, and the drawing's own light and dark add small
surface detail. Run: python3 scripts/byte-depth.py
"""
from pathlib import Path
from PIL import Image, ImageFilter, ImageChops
import numpy as np

SRC = Path(__file__).resolve().parent.parent / "src/assets/img/byte"
OUT = SRC / "depth"
OUT.mkdir(exist_ok=True)

def distance(mask: Image.Image, steps: int) -> np.ndarray:
    # chamfer distance by repeated erosion
    acc = np.zeros((mask.height, mask.width), np.float32)
    m = mask
    for _ in range(steps):
        a = np.asarray(m, np.float32) / 255
        if a.max() == 0:
            break
        acc += a
        m = m.filter(ImageFilter.MinFilter(3))
    return acc

for f in sorted(SRC.glob("byte-*.webp")):
    im = Image.open(f).convert("RGBA")
    w, h = im.size
    alpha = im.getchannel("A").point(lambda v: 255 if v > 110 else 0)
    big = int(min(w, h) * 0.2)
    d = distance(alpha, big)
    body = np.sqrt(np.clip(d / big, 0, 1))                 # dome over thick parts
    thin = np.sqrt(np.clip(d / 24, 0, 1))                  # every part gets a little round edge
    lum = np.asarray(im.convert("L"), np.float32) / 255
    lum = np.asarray(Image.fromarray((lum * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.8)), np.float32) / 255
    depth = 0.76 * body + 0.18 * thin + 0.06 * lum
    depth *= np.asarray(alpha, np.float32) / 255
    img = Image.fromarray((np.clip(depth, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.4))
    name = f.stem + "-d.webp"
    img.save(OUT / name, quality=92)
    print(name, w, h, round(float(depth.max()), 2))
