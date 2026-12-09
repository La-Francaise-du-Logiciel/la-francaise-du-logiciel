/*
 * The paintings: ink dots until they sit well in view, then the colour
 * develops through them. Every painting is dithered in the page at its
 * displayed size, one ink dot to 2 CSS px, with the same tone curve, so
 * they all share one grain.
 *
 * The dots are drawn on a canvas laid over the colour image, and the
 * colour does not cross-fade in: the dots dissolve, cell by cell, in an
 * order that mixes a slow wave out from the painting's focus, soft
 * blotches and a little per-dot noise. Each dot fades over a short
 * window rather than blinking out, so the painting reads as developing
 * rather than as two images laid over each other. Out of view, the dots
 * come back without being seen, so the next visit develops again.
 *
 * The static PNG (and, on hover, the colour) is what shows without
 * JavaScript.
 */
import { $, $$, reduced } from '@/src/scripts/motion'

const DOT = 2
const INK = [20, 20, 20]
const PAPER = [241, 239, 234]

/** How long the colour takes to develop, and how soft each dot's fade is. */
const DEVELOP_MS = 1400
const SOFT = 0.22

function loadImg(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

/** `50% 10%` → [0.5, 0.1]: where an object-position puts the crop. */
function focusOf(el: Element): [number, number] {
  const parts = (el instanceof HTMLElement ? el.dataset.focus ?? '' : '').split(/\s+/).map(parseFloat)
  const at = (v: number | undefined) => (v !== undefined && Number.isFinite(v) ? v / 100 : 0.5)
  return [at(parts[0]), at(parts[1])]
}

interface Dots {
  w: number
  h: number
  /** 1 where a cell is ink, 0 where it is paper. */
  ink: Uint8Array
}

/** Floyd–Steinberg to one ink on paper, object-fit: cover at `focus`. */
function dither(img: HTMLImageElement, cssW: number, cssH: number, focus: [number, number]): Dots | null {
  const w = Math.max(8, Math.round(cssW / DOT))
  const h = Math.max(8, Math.round(cssH / DOT))
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d', { willReadFrequently: true })
  if (!g) return null
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight)
  const sw = w / s
  const sh = h / s
  g.imageSmoothingQuality = 'high'
  g.drawImage(img, (img.naturalWidth - sw) * focus[0], (img.naturalHeight - sh) * focus[1], sw, sh, 0, 0, w, h)
  const D = g.getImageData(0, 0, w, h).data
  const n = w * h
  const L = new Float32Array(n)
  const hist = new Uint32Array(256)
  for (let i = 0; i < n; i++) {
    const v = 0.299 * D[i * 4] + 0.587 * D[i * 4 + 1] + 0.114 * D[i * 4 + 2]
    L[i] = v
    hist[v | 0]++
  }
  /* Autocontrast, 1 % cut at each end. */
  let lo = 0
  let hi = 255
  let acc = 0
  const cut = n * 0.01
  while (lo < 255 && (acc += hist[lo]) < cut) lo++
  acc = 0
  while (hi > 0 && (acc += hist[hi]) < cut) hi--
  const span = Math.max(1, hi - lo)
  let mean = 0
  for (let i = 0; i < n; i++) {
    L[i] = Math.min(255, Math.max(0, ((L[i] - lo) * 255) / span))
    mean += L[i]
  }
  mean /= n
  for (let i = 0; i < n; i++) {
    let v = mean + (L[i] - mean) * 1.1
    v = Math.min(255, Math.max(0, v * 1.25))
    L[i] = 255 * Math.pow(v / 255, 0.85)
  }
  const ink = new Uint8Array(n)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      const o = L[i]
      const v = o < 128 ? 0 : 255
      const e = o - v
      ink[i] = v ? 0 : 1
      if (x + 1 < w) L[i + 1] += (e * 7) / 16
      if (y + 1 < h) {
        if (x > 0) L[i + w - 1] += (e * 3) / 16
        L[i + w] += (e * 5) / 16
        if (x + 1 < w) L[i + w + 1] += e / 16
      }
    }
  }
  return { w, h, ink }
}

/** The dots as an opaque PNG, for the seal's SVG image. */
function dotsUrl({ w, h, ink }: Dots): string {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')
  if (!g) return ''
  const px = g.createImageData(w, h)
  for (let i = 0; i < w * h; i++) {
    const k = ink[i] ? INK : PAPER
    px.data.set([k[0], k[1], k[2], 255], i * 4)
  }
  g.putImageData(px, 0, 0)
  return c.toDataURL('image/png')
}

/* A small deterministic hash, so a painting develops the same way twice. */
function hash(x: number, y: number) {
  let h = (x * 374761393 + y * 668265263) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}

/** Value noise on a coarse grid, bilinear: soft blotches. */
function blotch(x: number, y: number, cell: number) {
  const gx = x / cell
  const gy = y / cell
  const x0 = Math.floor(gx)
  const y0 = Math.floor(gy)
  const fx = gx - x0
  const fy = gy - y0
  const sx = fx * fx * (3 - 2 * fx)
  const sy = fy * fy * (3 - 2 * fy)
  const a = hash(x0, y0)
  const b = hash(x0 + 1, y0)
  const c = hash(x0, y0 + 1)
  const d = hash(x0 + 1, y0 + 1)
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy
}

/**
 * When each dot dissolves, 0 to 1: mostly a wave out from the focus,
 * broken up by blotches, with a little per-dot grain at the edge.
 */
function orderOf(w: number, h: number, focus: [number, number]): Float32Array {
  const t = new Float32Array(w * h)
  const fx = focus[0] * w
  const fy = focus[1] * h
  const reach = Math.hypot(Math.max(fx, w - fx), Math.max(fy, h - fy)) || 1
  const cell = Math.max(12, Math.round(Math.max(w, h) / 9))
  let min = Infinity
  let max = -Infinity
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const v =
        0.5 * (Math.hypot(x - fx, y - fy) / reach) + 0.35 * blotch(x, y, cell) + 0.15 * hash(x + 7919, y + 104729)
      t[y * w + x] = v
      if (v < min) min = v
      if (v > max) max = v
    }
  }
  const span = max - min || 1
  for (let i = 0; i < t.length; i++) t[i] = (t[i] - min) / span
  return t
}

const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

/** A painting: the colour image, and the dots over it on a canvas. */
class Duo {
  readonly el: HTMLElement
  private readonly col: HTMLImageElement
  private readonly canvas = document.createElement('canvas')
  private readonly g: CanvasRenderingContext2D | null
  private dots: Dots | null = null
  private order: Float32Array | null = null
  private px: ImageData | null = null
  private key: string | null = null
  /** How far the colour has developed, 0 (all dots) to 1 (all colour). */
  private p = 0
  private target = 0
  private raf = 0
  seen = false

  constructor(el: HTMLElement, col: HTMLImageElement) {
    this.el = el
    this.col = col
    this.canvas.className = 'duo__ink'
    this.canvas.setAttribute('aria-hidden', 'true')
    this.g = this.canvas.getContext('2d')
  }

  /** Dithers the painting at its drawn size; again after a resize. */
  async prepare() {
    const r = this.el.getBoundingClientRect()
    if (!r.width || !r.height || !this.g) return
    const key = `${Math.round(r.width / DOT)}x${Math.round(r.height / DOT)}`
    if (this.key === key) return
    this.key = key
    try {
      const img = await image(this.col.currentSrc || this.col.src)
      /* The colour has to be ready under the dots before they can lift. */
      await this.col.decode().catch(() => undefined)
      const focus = focusOf(this.el)
      const dots = dither(img, r.width, r.height, focus)
      if (!dots) return
      this.dots = dots
      this.order = orderOf(dots.w, dots.h, focus)
      this.canvas.width = dots.w
      this.canvas.height = dots.h
      this.px = this.g.createImageData(dots.w, dots.h)
      this.draw()
      if (!this.canvas.isConnected) this.el.append(this.canvas)
      this.el.classList.add('dithered')
      if (this.target !== this.p) this.animate()
    } catch {
      this.key = null
    }
  }

  private draw() {
    const { dots, order, px, g } = this
    if (!dots || !order || !px || !g) return
    const d = px.data
    /* p runs past 1 by SOFT so the last dots finish their fade. */
    const p = this.p * (1 + SOFT)
    for (let i = 0; i < order.length; i++) {
      const a = Math.min(1, Math.max(0, (order[i] + SOFT - p) / SOFT))
      const k = dots.ink[i] ? INK : PAPER
      const o = i * 4
      d[o] = k[0]
      d[o + 1] = k[1]
      d[o + 2] = k[2]
      d[o + 3] = a * 255
    }
    g.putImageData(px, 0, 0)
  }

  /** Develop the colour (1), or bring the dots back (0). */
  to(target: number, instant = false) {
    this.target = target
    this.el.classList.toggle('colour', target === 1)
    /* Not dithered yet (a jump straight to the painting): keep the target,
       and prepare() develops from the dots once they exist. */
    if (!this.dots && !instant && !reduced) return
    if (instant || reduced || !this.dots) {
      this.p = target
      cancelAnimationFrame(this.raf)
      this.raf = 0
      this.draw()
      return
    }
    this.animate()
  }

  private animate() {
    if (this.raf) return
    const from = this.p
    const to = this.target
    const ms = DEVELOP_MS * Math.abs(to - from)
    const start = performance.now()
    const step = (now: number) => {
      const x = ms ? Math.min(1, (now - start) / ms) : 1
      this.p = from + (to - from) * easeInOut(x)
      this.draw()
      if (x < 1 && this.target === to) {
        this.raf = requestAnimationFrame(step)
      } else {
        this.raf = 0
        if (this.target !== to) this.animate()
      }
    }
    this.raf = requestAnimationFrame(step)
  }
}

const cache = new Map<string, Promise<HTMLImageElement>>()
function image(src: string) {
  if (!cache.has(src)) cache.set(src, loadImg(src))
  return cache.get(src)!
}

const duos: Duo[] = []
for (const el of $$('[data-duo]')) {
  const col = $<HTMLImageElement>('.duo__col', el)
  if (col) duos.push(new Duo(el, col))
}
const duoOf = (el: Element) => duos.find((d) => d.el === el)

/* Dither ahead of the viewport, so the swap from the static dots never
   shows, and fetch the colour early enough to be decoded in time. */
const ahead = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      const duo = duoOf(e.target)
      if (!duo || !e.isIntersecting) return
      duo.seen = true
      duo.prepare()
    }),
  { rootMargin: '1200px 0px' },
)

/* The colour develops once a good part of the painting is on screen. */
const develop = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) duoOf(e.target)?.to(1)
    }),
  { threshold: 0.35 },
)

/* Fully off screen, the dots come back unseen, ready for the next visit. */
const away = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) duoOf(e.target)?.to(0, true)
    }),
  { threshold: 0 },
)

for (const duo of duos) {
  ahead.observe(duo.el)
  develop.observe(duo.el)
  away.observe(duo.el)
  duo.el.closest('.has-duo')?.addEventListener('pointerenter', () => duo.to(1))
}

let resizeT = 0
addEventListener('resize', () => {
  clearTimeout(resizeT)
  resizeT = window.setTimeout(() => duos.forEach((d) => d.seen && d.prepare()), 250)
})

/* The seal's engraving: dots only, no colour. */
for (const svgImage of $$<SVGImageElement>('image[data-dither-src]')) {
  const src = svgImage.dataset.ditherSrc ?? ''
  const run = async () => {
    const r = svgImage.getBoundingClientRect()
    if (!r.width || !r.height || !src) return
    try {
      const dots = dither(await image(src), r.width, r.height, [0.5, 0.5])
      if (dots) svgImage.setAttribute('href', dotsUrl(dots))
    } catch {
      /* The static image stays. */
    }
  }
  new IntersectionObserver(([e], io) => {
    if (e.isIntersecting) {
      io.disconnect()
      run()
    }
  }, { rootMargin: '1200px 0px' }).observe(svgImage)
}

/* Photographs (the founders' portraits) develop the same way in spirit: a
   class the CSS eases from grey print to colour once they are well in
   view, cleared unseen when they leave the screen. */
const prints = $$('[data-develop]')
if (prints.length) {
  const inView = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('colour')),
    { threshold: 0.6 },
  )
  const gone = new IntersectionObserver(
    (entries) => entries.forEach((e) => !e.isIntersecting && e.target.classList.remove('colour')),
    { threshold: 0 },
  )
  prints.forEach((el) => {
    inView.observe(el)
    gone.observe(el)
  })
}
