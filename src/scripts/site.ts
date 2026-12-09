/*
 * What every page runs: the film grain, the frame's scroll and click cues,
 * the header's state, the mobile menu, the reveals, the closing's fitted
 * capitals and the footer curtain. A few kilobytes, no dependency. Every
 * piece degrades to a still page: without this script, nothing is hidden.
 */
import { $, $$, clamp, reduced } from '@/src/scripts/motion'

const root = document.documentElement

/* ---------- Film grain: one 128 px tile, drawn once ---------- */
{
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const x = c.getContext('2d')
  if (x) {
    const im = x.createImageData(128, 128)
    for (let i = 0; i < im.data.length; i += 4) {
      const v = (Math.random() * 255) | 0
      im.data[i] = im.data[i + 1] = im.data[i + 2] = v
      im.data[i + 3] = Math.random() < 0.5 ? 26 : 0
    }
    x.putImageData(im, 0, 0)
    root.style.setProperty('--grain', `url(${c.toDataURL()})`)
  }
}

/* ---------- Frame cues and header state ---------- */
{
  const cues = $$('.fx-cue')
  const click = $('.fx-click')
  let raf = 0
  let stopT = 0
  const update = () => {
    raf = 0
    const max = root.scrollHeight - innerHeight
    const y = max > 0 ? (scrollY / max) * innerHeight : 0
    cues.forEach((c) => (c.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`))
    root.classList.toggle('is-scrolled', scrollY > 24)
  }
  addEventListener(
    'scroll',
    () => {
      if (!raf) raf = requestAnimationFrame(update)
      if (reduced) return
      root.classList.add('is-scrolling')
      clearTimeout(stopT)
      stopT = window.setTimeout(() => root.classList.remove('is-scrolling'), 700)
    },
    { passive: true },
  )
  addEventListener('resize', () => {
    if (!raf) raf = requestAnimationFrame(update)
  })
  update()

  if (!reduced && click) {
    addEventListener(
      'pointerdown',
      (e) => {
        const w = innerWidth
        const h = innerHeight
        const { clientX: x, clientY: y } = e
        const m = Math.min(x, w - x, y, h - y)
        const cx = m === x ? 0 : m === w - x ? w : x
        const cy = m === y ? 0 : m === h - y ? h : y
        click.classList.remove('on')
        click.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
        void click.offsetWidth
        click.classList.add('on')
      },
      { passive: true },
    )
  }
}

/* ---------- Mobile menu ---------- */
for (const button of $$<HTMLButtonElement>('[data-menu-toggle]')) {
  const panel = document.getElementById(button.getAttribute('aria-controls') ?? '')
  if (!panel) continue
  const set = (open: boolean) => {
    button.setAttribute('aria-expanded', String(open))
    button.setAttribute('aria-label', (open ? button.dataset.closeLabel : button.dataset.openLabel) ?? '')
    panel.hidden = !open
    root.classList.toggle('menu-open', open)
    if (open) panel.querySelector<HTMLElement>('a')?.focus()
  }
  button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'))
  /* A link to an anchor on the same page leaves the panel open otherwise. */
  panel.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) set(false)
  })
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      set(false)
      button.focus()
    }
  })
  matchMedia('(min-width: 901px)').addEventListener('change', (e) => e.matches && set(false))
}

/* ---------- Reveals: opacity and 8 px, once. What is already on screen is
   marked shown before the page is armed, so it never blinks. ---------- */
{
  const els = $$('[data-reveal]')
  if (els.length && !reduced && 'IntersectionObserver' in window) {
    const fold = innerHeight * 0.94
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -6% 0px' },
    )
    for (const el of els) {
      if (el.getBoundingClientRect().top < fold) el.classList.add('in')
      else io.observe(el)
    }
    root.classList.add('rv')
  }
}

/* ---------- Fitted capitals: the closing fills its column ---------- */
{
  const fits = $$('[data-fit]')
  const fit = () => {
    for (const el of fits) {
      const span = el.firstElementChild
      if (!span) continue
      el.style.fontSize = '100px'
      const w = span.getBoundingClientRect().width
      if (w > 0) el.style.fontSize = `${((100 * el.clientWidth) / w).toFixed(2)}px`
    }
  }
  if (fits.length) {
    fit()
    document.fonts?.ready.then(fit)
    let raf = 0
    addEventListener('resize', () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(fit)
    })
  }
}

/* ---------- Footer curtain: the page lifts off the footer, when the
   footer fits the viewport. Otherwise it simply follows the page. ---------- */
{
  const foot = $('[data-curtain]')
  const page = $('.page')
  const inner = foot && $('.site-footer__in', foot)
  if (foot && page && inner && !reduced) {
    let raf = 0
    const shade = () => {
      raf = 0
      if (!foot.classList.contains('curtain')) {
        inner.style.setProperty('--fo', '1')
        return
      }
      const h = foot.offsetHeight
      const shown = scrollY + innerHeight - (root.scrollHeight - h)
      inner.style.setProperty('--fo', (0.25 + 0.75 * clamp(shown / h, 0, 1)).toFixed(3))
    }
    const size = () => {
      const h = foot.offsetHeight
      const ok = h < innerHeight * 0.85
      foot.classList.toggle('curtain', ok)
      page.style.setProperty('--fh', ok ? `${h}px` : '0px')
      shade()
    }
    new ResizeObserver(size).observe(foot)
    addEventListener('resize', size)
    addEventListener(
      'scroll',
      () => {
        if (!raf) raf = requestAnimationFrame(shade)
      },
      { passive: true },
    )
    size()
  }
}
