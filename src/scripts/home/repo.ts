/*
 * The repository that changes owner: the history types out, the tree
 * lights the files each commit touches, the sentences beside it come up as
 * the log reaches them, and the owner line passes to the client. Plays once
 * when the repository is in view; « Rejouer » plays it again. The rendered
 * HTML is the finished state, which is what reduced motion keeps.
 */
import { $, $$, nap, reduced, visibility } from '@/src/scripts/motion'

/* Which tree groups each commit touches, and which sentence it brings up. */
const TOUCHES: [string[], string | null][] = [
  [['readme', 'src'], 'code'],
  [['src'], null],
  [['src'], null],
  [['src'], null],
  [['src'], null],
  [['docs', 'infra'], 'docs'],
]

function start(repo: HTMLElement) {
  const term = $('.term', repo)!
  const replay = $<HTMLButtonElement>('[data-replay]')
  const done = $('.done', repo)!
  const from = $('[data-o="from"]', repo)!
  const to = $('[data-o="to"]', repo)!
  const tree = $$('.tree li', repo)
  const keys = Object.fromEntries($$('[data-key]').map((p) => [p.dataset.key!, p]))

  /* The script reads its lines from the finished state. */
  const cmds = $$('[data-cmd]', term).map((l) => l.dataset.cmd ?? '')
  const commits = $$('[data-commit]', term).map((l) => l.innerHTML)
  const remote = $('[data-remote]', term)?.textContent ?? ''

  const vis = visibility(repo)
  const sleep = (ms: number) => nap(ms, () => vis.wait())
  let runId = 0

  const hi = (groups: string[]) => tree.forEach((li) => li.classList.toggle('hi', groups.includes(li.dataset.t ?? '')))
  const line = (html: string, fade = true) => {
    const s = document.createElement('span')
    s.className = fade ? 'ln fade' : 'ln'
    s.innerHTML = html
    term.appendChild(s)
    return s
  }
  async function typeCmd(cmd: string, id: number) {
    const s = line('<span class="p">$</span> ', false)
    const c = document.createElement('span')
    s.appendChild(c)
    const caret = document.createElement('i')
    caret.className = 't-caret'
    s.appendChild(caret)
    await sleep(600)
    for (let i = 1; i <= cmd.length; i++) {
      if (id !== runId) return
      c.textContent = cmd.slice(0, i)
      await sleep(55 + Math.random() * 65 + (cmd[i - 1] === ' ' ? 40 : 0))
    }
    await sleep(320)
    caret.remove()
  }
  function initial() {
    term.innerHTML = ''
    hi([])
    from.className = ''
    to.className = 'off'
    done.classList.add('wait')
    /* The sentences wait for the log only when they sit beside it. */
    if (matchMedia('(min-width: 981px)').matches) Object.values(keys).forEach((p) => p.classList.add('wait'))
  }
  const reveal = (key: string | null) => key && keys[key]?.classList.remove('wait')

  async function run() {
    const id = ++runId
    if (replay) replay.hidden = true
    initial()
    await typeCmd(cmds[0] ?? '', id)
    if (id !== runId) return
    await sleep(260)
    for (const [i, html] of commits.entries()) {
      if (id !== runId) return
      line(html)
      hi(TOUCHES[i]?.[0] ?? [])
      reveal(TOUCHES[i]?.[1] ?? null)
      await sleep(620)
    }
    await sleep(400)
    await typeCmd(cmds[1] ?? '', id)
    if (id !== runId) return
    await sleep(240)
    line(remote.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!))
    hi(['root', 'access'])
    reveal('access')
    await sleep(1300)
    if (id !== runId) return
    from.className = 'away'
    to.className = ''
    await sleep(500)
    done.classList.remove('wait')
    reveal('leave')
    await sleep(1100)
    hi([])
    if (replay) replay.hidden = false
  }

  initial()
  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        io.disconnect()
        run()
      }
    },
    { threshold: 0.45 },
  )
  io.observe(repo)
  replay?.addEventListener('click', run)
}

const repo = $('#repo')
if (repo && !reduced) start(repo)
