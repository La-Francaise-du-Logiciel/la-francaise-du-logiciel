# v5: large paintings. Colour webp + a Floyd–Steinberg ink-on-paper layer at half size (shown pixelated at 2x).
import sys
from PIL import Image, ImageOps, ImageEnhance
RAW = '/tmp/v3raw/'
INK = (20, 20, 20); PAPER = (241, 239, 234)

def crop_frac(im, box):
    w, h = im.size
    return im.crop((int(box[0]*w), int(box[1]*h), int(box[2]*w), int(box[3]*h)))

def to_ratio(im, ratio, ay=.5):
    w, h = im.size
    if w / h > ratio: tw, th = int(h * ratio), h
    else: tw, th = w, int(w / ratio)
    x = (w - tw) // 2; y = int((h - th) * ay)
    return im.crop((x, y, x + tw, y + th))

def dither(im, size, contrast=1.1, bright=1.25, gamma=0.85):
    g = im.convert('L').resize(size, Image.LANCZOS)
    g = ImageOps.autocontrast(g, cutoff=1)
    g = ImageEnhance.Contrast(g).enhance(contrast)
    g = ImageEnhance.Brightness(g).enhance(bright)
    g = g.point(lambda v: int(255 * (v / 255) ** gamma))
    b = g.convert('1')
    out = Image.new('P', size)
    out.putpalette(list(INK) + list(PAPER) + [0] * 762)
    out.putdata([1 if p else 0 for p in b.get_flattened_data()])
    return out

jobs = {
    # name: (file, crop box, ratio, colour width)
    'bureau':  ('bureau.jpg',  (0.0, 0.0, 1.0, 1.0), 16/9, 2000),
    'modiste': ('modiste.jpg', (0.0, 0.0, 1.0, 1.0), 16/9, 2000),
    'gare':    ('gare.jpg',    (0.04, 0.04, 0.96, 0.96), 4/3, 1400),
    'pont':    ('pont.jpg',    (0.20, 0.0, 1.0, 1.0), 4/3, 1400),
}
for name, (f, box, ratio, cw) in jobs.items():
    im = to_ratio(crop_frac(Image.open(RAW + f).convert('RGB'), box), ratio, .42)
    ch = round(cw / ratio)
    im.resize((cw, ch), Image.LANCZOS).save(f'b-{name}.webp', quality=78, method=6)
    dw = 720 if ratio > 1.5 else 560
    dither(im, (dw, round(dw / ratio))).save(f'b-{name}-dots.png', optimize=True)
    print(name, cw, ch)
