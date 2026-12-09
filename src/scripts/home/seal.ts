/*
 * The seal on its construction drawing: the layers tilt toward the pointer,
 * each by its depth, damped, and settle back when it leaves. Nothing moves
 * on touch screens or under reduced motion; the ring's slow turn (an SVG
 * animation) is paused there too.
 */
import { $, $$, clamp, reduced, touch } from '@/src/scripts/motion'

const sigil = $('#sigil')
const seal = $<SVGSVGElement>('#seal')
if (seal && reduced) seal.pauseAnimations()

if (sigil && !reduced && !touch) {
  const layers = $$('.lyr', sigil).map((el) => ({ el, k: Number(el.dataset.depth) }))
  let tx = 0
  let ty = 0
  let x = 0
  let y = 0
  let raf = 0
  let last = -1
  const apply = () =>
    layers.forEach(({ el, k }) => {
      el.style.transform = `rotateX(${(-y * 7 * k).toFixed(3)}deg) rotateY(${(x * 9 * k).toFixed(3)}deg)`
    })
  const step = (now: number) => {
    const dt = last < 0 ? 16 : Math.min(48, now - last)
    last = now
    const a = 1 - Math.exp(-dt / 320)
    x += (tx - x) * a
    y += (ty - y) * a
    if (Math.abs(tx - x) + Math.abs(ty - y) < 0.0006) {
      x = tx
      y = ty
      apply()
      raf = 0
      last = -1
      return
    }
    apply()
    raf = requestAnimationFrame(step)
  }
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(step)
  }
  sigil.addEventListener(
    'pointermove',
    (e) => {
      const r = sigil.getBoundingClientRect()
      tx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1)
      ty = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1)
      kick()
    },
    { passive: true },
  )
  sigil.addEventListener('pointerleave', () => {
    tx = ty = 0
    kick()
  })
}
