# Builds the images of the v3 concept site from raw Wikimedia downloads in /tmp/v3raw/.
import sys
from PIL import Image, ImageOps, ImageEnhance, ImageFilter
RAW = '/tmp/v3raw/'
OUT = sys.argv[1]
INK = (20, 20, 20); PAPER = (241, 239, 234)

def crop_frac(im, box):  # box in fractions (l, t, r, b)
    w, h = im.size
    return im.crop((int(box[0]*w), int(box[1]*h), int(box[2]*w), int(box[3]*h)))

def dither(im, size, contrast=1.25, bright=1.08, gamma=0.9):
    g = im.convert('L').resize(size, Image.LANCZOS)
    g = ImageOps.autocontrast(g, cutoff=1)
    g = ImageEnhance.Contrast(g).enhance(contrast)
    g = ImageEnhance.Brightness(g).enhance(bright)
    g = g.point(lambda v: int(255 * (v / 255) ** gamma))
    b = g.convert('1')  # Floyd–Steinberg
    out = Image.new('P', size)
    out.putpalette(list(INK) + list(PAPER) + [0] * 762)
    out.putdata([1 if p else 0 for p in b.get_flattened_data()])
    return out

# Stage
r = Image.open(RAW + 'raboteurs.jpg').convert('RGB')
st = r.resize((2200, int(2200 * r.height / r.width)), Image.LANCZOS)
st.save(OUT + 'stage-raboteurs.jpg', quality=72, progressive=True, optimize=True)
st.resize((1200, int(1200 * r.height / r.width)), Image.LANCZOS).save(OUT + 'stage-raboteurs-1200.jpg', quality=72, progressive=True, optimize=True)

thumbs = {
    'bureau':  ('bureau.jpg',  (0.08, 0.10, 0.92, 0.90)),
    'modiste': ('modiste.jpg', (0.20, 0.00, 1.00, 0.80)),
    'gare':    ('gare.jpg',    (0.10, 0.12, 0.90, 0.92)),
    'pont':    ('pont.jpg',    (0.36, 0.04, 1.00, 0.86)),
}
for name, (f, box) in thumbs.items():
    im = crop_frac(Image.open(RAW + f).convert('RGB'), box)
    # force 4:3
    w, h = im.size; tw = min(w, int(h * 4 / 3)); th = int(tw * 3 / 4)
    im = im.crop(((w - tw) // 2, (h - th) // 2, (w - tw) // 2 + tw, (h - th) // 2 + th))
    im.resize((720, 540), Image.LANCZOS).save(OUT + f't-{name}.webp', quality=80, method=6)
    dither(im, (176, 132), contrast=1.1, bright=1.3, gamma=0.85).save(OUT + f't-{name}-dots.png', optimize=True)

# Seal centre: the middle planer, square crop, dithered
seal = crop_frac(r, (0.0, 0.20, 0.26, 0.56))
w, h = seal.size; s = min(w, h)
seal = seal.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s))
dither(seal, (250, 250), contrast=1.25, bright=1.15).save(OUT + 'seal-dots.png', optimize=True)
