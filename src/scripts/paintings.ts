/*
 * The paintings: ink dots until they sit well in view, then the colour
 * develops (.45 s in, .3 s out, in CSS). Every painting is dithered in the
 * page at its displayed size, one ink dot to 2 CSS px, with the same tone
 * curve, so they all share one grain. The static PNGs (or a greyed
 * photograph, for a portrait) are what shows without JavaScript.
 */
import { $, $$ } from '@/src/scripts/motion'

const DOT = 2
const INK = [20, 20, 20]
const PAPER = [241, 239, 234]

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

/** Floyd–Steinberg to one ink on paper, object-fit: cover at `focus`. */
function dither(img: HTMLImageElement, cssW: number, cssH: number, focus: [number, number]): string {
  const w = Math.max(8, Math.round(cssW / DOT))
  const h = Math.max(8, Math.round(cssH / DOT))
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d', { willReadFrequently: true })
  if (!g) return ''
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight)
  const sw = w / s
  const sh = h / s
  g.imageSmoothingQuality = 'high'
  g.drawImage(img, (img.naturalWidth - sw) * focus[0], (img.naturalHeight - sh) * focus[1], sw, sh, 0, 0, w, h)
  const px = g.getImageData(0, 0, w, h)
  const D = px.data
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
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      const o = L[i]
      const v = o < 128 ? 0 : 255
      const e = o - v
      L[i] = v
      if (x + 1 < w) L[i + 1] += (e * 7) / 16
      if (y + 1 < h) {
        if (x > 0) L[i + w - 1] += (e * 3) / 16
        L[i + w] += (e * 5) / 16
        if (x + 1 < w) L[i + w + 1] += e / 16
      }
    }
  }
  for (let i = 0; i < n; i++) {
    const k = L[i] ? PAPER : INK
    D[i * 4] = k[0]
    D[i * 4 + 1] = k[1]
    D[i * 4 + 2] = k[2]
    D[i * 4 + 3] = 255
  }
  g.putImageData(px, 0, 0)
  return c.toDataURL('image/png')
}

interface Job {
  el: Element
  src: () => string
  set: (url: string) => void
  key?: string | null
  seen?: boolean
}

const jobs: Job[] = []
const cache = new Map<string, Promise<HTMLImageElement>>()

for (const duo of $$('[data-duo]')) {
  const col = $<HTMLImageElement>('.duo__col', duo)
  const dots = $<HTMLImageElement>('.duo__dots', duo)
  if (col && dots) {
    jobs.push({
      el: duo,
      src: () => col.currentSrc || col.src,
      set: (url) => {
        dots.src = url
        dots.removeAttribute('srcset')
        duo.classList.add('dithered')
      },
    })
  }
}

for (const image of $$<SVGImageElement>('image[data-dither-src]')) {
  jobs.push({
    el: image,
    src: () => image.dataset.ditherSrc ?? '',
    set: (url) => image.setAttribute('href', url),
  })
}

async function run(job: Job) {
  const r = job.el.getBoundingClientRect()
  if (!r.width || !r.height) return
  const key = `${Math.round(r.width / DOT)}x${Math.round(r.height / DOT)}`
  if (job.key === key) return
  job.key = key
  const src = job.src()
  if (!src) return
  try {
    if (!cache.has(src)) cache.set(src, loadImg(src))
    const img = await cache.get(src)!
    job.set(dither(img, r.width, r.height, focusOf(job.el)))
  } catch {
    job.key = null
  }
}

/* Dither ahead of the viewport, so the swap never shows. */
const ahead = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return
      const job = jobs.find((j) => j.el === e.target)
      if (job) {
        job.seen = true
        run(job)
      }
    }),
  { rootMargin: '1200px 0px' },
)
jobs.forEach((j) => ahead.observe(j.el))

let resizeT = 0
addEventListener('resize', () => {
  clearTimeout(resizeT)
  resizeT = window.setTimeout(() => jobs.forEach((j) => j.seen && run(j)), 250)
})

/* The colour develops while the painting sits mid-screen. */
const colour = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.target.classList.toggle('colour', e.isIntersecting)),
  { rootMargin: '-30% 0px -30% 0px' },
)
$$('.duo').forEach((el) => colour.observe(el))
