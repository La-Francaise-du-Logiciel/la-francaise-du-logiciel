/*
 * Small helpers the motion modules share. Motion is slow and quiet; only
 * transform and opacity move; every loop has a still state under
 * prefers-reduced-motion and pauses when it is off-screen or the tab is
 * hidden.
 */

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
export const touch = matchMedia('(hover: none)').matches

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

export const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s)
export const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => [
  ...c.querySelectorAll<T>(s),
]

const raw = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

export interface Visibility {
  readonly on: boolean
  wait(): Promise<void>
}

/** Whether an element (and the tab) is visible; wait() resolves when it is. */
export function visibility(el: Element, margin = '0px') {
  let paused = false
  let vis = false
  let waiters: (() => void)[] = []
  const flush = () => {
    if (vis && !paused && !document.hidden) {
      waiters.forEach((w) => w())
      waiters = []
    }
  }
  new IntersectionObserver(
    ([e]) => {
      vis = e.isIntersecting
      flush()
    },
    { rootMargin: margin },
  ).observe(el)
  document.addEventListener('visibilitychange', flush)
  return {
    setPaused(value: boolean) {
      paused = value
      flush()
    },
    get on() {
      return vis && !paused && !document.hidden
    },
    wait() {
      return vis && !paused && !document.hidden ? Promise.resolve() : new Promise<void>((r) => waiters.push(r))
    },
  }
}

/** A sleep that only counts time while the gate lets it. */
export async function nap(ms: number, gate?: () => Promise<void>) {
  let left = ms
  while (left > 0) {
    if (gate) await gate()
    const t = performance.now()
    await raw(Math.min(left, 80))
    left -= Math.min(performance.now() - t, 120)
  }
}

/** A rAF tween whose clock stops while the element is off-screen. */
export function tween(dur: number, fn: (t: number) => void, vis?: Visibility) {
  return new Promise<void>((done) => {
    let elapsed = 0
    let last = -1
    const step = (now: number) => {
      if (vis && !vis.on) {
        last = -1
        vis.wait().then(() => requestAnimationFrame(step))
        return
      }
      if (last >= 0) elapsed += Math.min(50, now - last)
      last = now
      const t = Math.min(1, elapsed / dur)
      fn(t)
      if (t < 1) requestAnimationFrame(step)
      else done()
    }
    requestAnimationFrame(step)
  })
}

/** A hand's ease: a smoothstep blended with a cubic ease-out. */
export const easeHand = (t: number) => {
  const s = t * t * (3 - 2 * t)
  return 0.45 * s + 0.55 * (1 - Math.pow(1 - t, 3))
}
