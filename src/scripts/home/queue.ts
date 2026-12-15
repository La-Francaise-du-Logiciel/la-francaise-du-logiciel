/*
 * The stage's window: the client's request queue, then the feature it
 * delivered. A loop of two scenes, played only while the window is on
 * screen; the cursor moves on eased, slightly curved paths and types at a
 * human pace. Under reduced motion the queue simply stands as rendered.
 *
 * Every string comes from the server-rendered markup: the new card and the
 * new row are <template>s, the typed values are data attributes.
 */
import { $, $$, clamp, easeHand, nap, reduced, tween, visibility } from '@/src/scripts/motion'

function start(app: HTMLElement) {
  const cur = $('.cursor', app)!
  const scrA = $('#scr-a', app)!
  const scrB = $('#scr-b', app)!
  const cols = $('.cols', scrA)!
  const colsHTML = cols.innerHTML
  const barSwaps = $$('.app-bar [data-scr]', app)
  const btnNew = $('#btn-new', app)!
  const sheet = $('#sheet', app)!
  const btnCreate = $('#btn-create', app)!
  const stock = $('#stock', app)!
  const toast = $('#toast', app)!
  const rows = $('#rows', app)!
  const rowsHTML = rows.innerHTML
  const wood = $('#f-wood', app)!
  const cardTpl = $<HTMLTemplateElement>('#tpl-card', app)!
  const rowTpl = $<HTMLTemplateElement>('#tpl-row', app)!
  const pipe = Object.fromEntries($$('#pipe > div', app).map((el) => [el.dataset.k!, el]))
  const base: Record<string, number> = Object.fromEntries(
    Object.entries(pipe).map(([k, el]) => [k, Number($('b', el)!.textContent)]),
  )
  const total = Object.values(base).reduce((a, b) => a + b, 0)

  let Q = bind()
  function bind() {
    return {
      todo: $('#c-todo', cols)!,
      doing: $('#c-doing', cols)!,
      done: $('#c-done', cols)!,
      add: $('#add', cols)!,
      addText: $('#add-text', cols)!,
      ctTodo: $('#ct-todo', cols)!,
      ok: $('#ok-stock', cols)!,
      card: (id: string) => $(`.card[data-id="${id}"]`, cols)!,
    }
  }

  function setCounts(next: Record<string, number>, bump: string[] = []) {
    for (const k in pipe) {
      $('b', pipe[k])!.textContent = String(next[k])
      $('i', pipe[k])!.style.setProperty('--w', (next[k] / total).toFixed(3))
      if (bump.includes(k)) {
        pipe[k].classList.remove('bump')
        void pipe[k].offsetWidth
        pipe[k].classList.add('bump')
      }
    }
  }
  function show(which: 'a' | 'b') {
    scrA.classList.toggle('on', which === 'a')
    scrB.classList.toggle('on', which === 'b')
    barSwaps.forEach((s) => s.classList.toggle('on', s.dataset.scr === which))
  }
  function resetA() {
    cols.innerHTML = colsHTML
    Q = bind()
  }
  function resetB() {
    rows.innerHTML = rowsHTML
    sheet.classList.remove('open')
    stock.classList.remove('show')
    toast.classList.remove('show')
    $('span', wood)!.textContent = ''
    wood.classList.remove('focus')
    setCounts(base)
  }
  const swapMeta = (card: Element) => $$(':scope > span', $('.sw', card) ?? card).forEach((s) => s.classList.toggle('on'))
  function bumpCount(el: HTMLElement, n: number) {
    el.textContent = String(n)
    el.classList.remove('bump')
    void el.offsetWidth
    el.classList.add('bump')
  }

  const vis = visibility(app)
  const stage = app.closest<HTMLElement>('.stage')!
  const toggle = $<HTMLButtonElement>('.demo-toggle', stage)!
  toggle.hidden = false
  let animations: Animation[] = []
  toggle.addEventListener('click', () => {
    const paused = stage.toggleAttribute('data-paused')
    vis.setPaused(paused)
    toggle.setAttribute('aria-label', paused ? toggle.dataset.resume! : toggle.dataset.pause!)
    if (paused) {
      animations = app.getAnimations({ subtree: true }).filter((a) => a.playState === 'running')
      animations.forEach((a) => a.pause())
    } else {
      animations.forEach((a) => a.play())
      animations = []
    }
    stage.dispatchEvent(new Event('playbackchange'))
  })
  const sleep = (ms: number) => nap(ms, () => vis.wait())

  /* The cursor */
  let cx = 0
  let cy = 0
  let drag: { el: HTMLElement; x: number; y: number } | null = null
  function put(x: number, y: number) {
    cx = x
    cy = y
    cur.style.transform = `translate3d(${(x - 2).toFixed(1)}px, ${(y - 1).toFixed(1)}px, 0)`
    if (drag) {
      drag.el.style.transform = `translate3d(${(x - drag.x).toFixed(1)}px, ${(y - drag.y).toFixed(1)}px, 0) rotate(-.8deg)`
    }
  }
  function at(el: Element, fx = 0.5, fy = 0.5): [number, number] {
    const a = app.getBoundingClientRect()
    const r = el.getBoundingClientRect()
    return [r.left - a.left + r.width * fx, r.top - a.top + r.height * fy]
  }
  async function moveTo(x: number, y: number, slow = 1) {
    const x0 = cx
    const y0 = cy
    const dist = Math.hypot(x - x0, y - y0)
    if (dist < 1) return
    const dur = clamp(420 + dist * 0.95, 520, 1500) * slow
    const nx = -(y - y0) / dist
    const ny = (x - x0) / dist
    const bend = Math.min(60, dist * 0.12)
    const qx = (x0 + x) / 2 + nx * bend
    const qy = (y0 + y) / 2 + ny * bend
    await tween(
      dur,
      (t) => {
        const e = easeHand(t)
        const u = 1 - e
        put(u * u * x0 + 2 * u * e * qx + e * e * x, u * u * y0 + 2 * u * e * qy + e * e * y)
      },
      vis,
    )
    await sleep(90)
  }
  const go = (el: Element, fx?: number, fy?: number, slow?: number) => moveTo(...at(el, fx, fy), slow)
  async function click(el?: Element) {
    cur.classList.remove('click')
    void cur.offsetWidth
    cur.classList.add('click')
    if (el) {
      el.classList.add('press')
      await sleep(140)
      el.classList.remove('press')
    }
    await sleep(160)
  }
  async function typeInto(span: Element, text: string) {
    for (let k = 1; k <= text.length; k++) {
      span.textContent = text.slice(0, k)
      const ch = text[k - 1]
      await sleep(62 + Math.random() * 78 + (ch === ' ' ? 50 : 0) + (Math.random() < 0.06 ? 220 : 0))
    }
  }

  /* FLIP: measure, change the DOM, let transforms carry the cards. */
  async function flip(mutate: () => void, dur = 900) {
    const els = $$('.card, .add', cols)
    const first = new Map(els.map((e) => [e, e.getBoundingClientRect()]))
    mutate()
    const moved: HTMLElement[] = []
    $$('.card, .add', cols).forEach((e) => {
      const f = first.get(e)
      if (!f) return
      e.style.transition = 'none'
      e.style.transform = ''
      const l = e.getBoundingClientRect()
      const dx = f.left - l.left
      const dy = f.top - l.top
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return
      e.style.transform = `translate3d(${dx}px, ${dy}px, 0)`
      moved.push(e)
    })
    void cols.offsetWidth
    moved.forEach((e) => {
      e.style.transition = `transform ${dur}ms cubic-bezier(.16, 1, .3, 1)`
      e.style.transform = ''
    })
    await sleep(dur + 40)
    moved.forEach((e) => (e.style.transition = ''))
  }

  async function sceneA() {
    await sleep(1400)
    /* 1. The client adds a request… */
    cur.classList.add('vis')
    await go(Q.add, 0.28, 0.5)
    await click()
    Q.add.classList.add('typing')
    await sleep(380)
    const card = cardTpl.content.firstElementChild!.cloneNode(true) as HTMLElement
    await typeInto(Q.addText, $('b', card)!.textContent ?? '')
    await sleep(520)
    const settled = flip(() => {
      Q.todo.insertBefore(card, Q.add)
      Q.add.classList.remove('typing')
    }, 700)
    requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('in')))
    await settled
    Q.addText.textContent = ''
    bumpCount(Q.ctTodo, 4)
    await sleep(1300)

    /* 2. …and moves another one to the top of the queue. */
    const plan = Q.card('planning')
    const top = Q.card('export')
    await go(plan, 0.42, 0.42)
    await click()
    const gx = cx
    const gy = cy
    drag = { el: plan, x: gx, y: gy }
    plan.style.transition = 'none'
    plan.classList.add('lift')
    await sleep(240)
    const dy = top.getBoundingClientRect().top - plan.getBoundingClientRect().top
    await moveTo(gx + 6, gy + dy, 1.25)
    await sleep(200)
    drag = null
    await flip(() => Q.todo.insertBefore(plan, Q.todo.firstElementChild), 760)
    plan.classList.remove('lift')
    await sleep(500)
    await moveTo(cx + 80, cy + 130, 1.3)
    await sleep(1100)

    /* 3. The request in progress is reviewed and delivered; the next starts. */
    const stk = Q.card('stock')
    const old = Q.card('import')
    swapMeta(stk)
    await sleep(1200)
    old.classList.add('gone')
    await sleep(650)
    stk.classList.add('lift')
    await flip(() => {
      old.remove()
      Q.done.insertBefore(stk, Q.done.firstElementChild)
    }, 1000)
    stk.classList.remove('lift')
    await sleep(700)
    const next = Q.card('planning')
    next.classList.add('lift')
    await flip(() => Q.doing.appendChild(next), 1000)
    next.classList.remove('lift')
    bumpCount(Q.ctTodo, 3)
    swapMeta(next)
    await sleep(900)
    Q.ok.classList.remove('hide')
    await sleep(700)

    /* 4. The client opens the delivery. */
    await go(Q.ok, 0.5, 0.55)
    await click(Q.ok)
    await sleep(200)
  }

  async function sceneB() {
    show('b')
    await moveTo(cx - 40, cy + 40, 1.2)
    await sleep(700)
    await go(btnNew, 0.5, 0.6)
    await click(btnNew)
    sheet.classList.add('open')
    await sleep(750)
    await go(wood, 0.3, 0.55)
    await click()
    wood.classList.add('focus')
    await sleep(180)
    await typeInto($('span', wood)!, wood.dataset.type ?? '')
    await sleep(240)
    wood.classList.remove('focus')
    await sleep(350)
    stock.classList.add('show')
    await sleep(1900)
    await go(btnCreate, 0.5, 0.6)
    await click(btnCreate)
    sheet.classList.remove('open')
    await sleep(500)
    /* The new order slides in at the top of the list. */
    const list = $$('.tr', rows)
    const h = list[0].getBoundingClientRect().height
    const last = list[list.length - 1]
    last.classList.add('leave')
    list.forEach((r) => {
      r.classList.add('slide')
      r.style.transform = `translate3d(0, ${h}px, 0)`
    })
    setCounts({ ...base, devis: base.devis + 1 }, ['devis'])
    await sleep(820)
    const row = rowTpl.content.firstElementChild!.cloneNode(true) as HTMLElement
    list.forEach((r) => {
      r.classList.remove('slide')
      r.style.transform = ''
    })
    last.remove()
    rows.prepend(row)
    void row.offsetWidth
    row.classList.add('in')
    await sleep(400)
    toast.classList.add('show')
    await moveTo(cx - 150, cy + 60, 1.5)
    await sleep(3600)
    toast.classList.remove('show')
    cur.classList.remove('vis')
    await sleep(900)
  }

  async function loop() {
    const a = app.getBoundingClientRect()
    put(a.width * 0.78, a.height * 0.9)
    for (;;) {
      await sceneA()
      await sceneB()
      /* A clean restart: the queue fades back, reset while unseen. */
      resetA()
      cur.classList.remove('vis')
      show('a')
      await sleep(800)
      resetB()
      const r = app.getBoundingClientRect()
      put(r.width * 0.78, r.height * 0.9)
    }
  }
  vis.wait().then(loop)
}

const app = $('#app')
if (app && !reduced) start(app)
