import type { MiddlewareHandler } from 'astro'
import { prefersMarkdown } from '@/lib/accept'
import { ARTICLES_BASE } from '@/lib/articles'
import { LOCATIONS_BASE } from '@/lib/locations'
import { COMPARISONS_BASE } from '@/lib/comparisons'
import { SECTORS_BASE } from '@/lib/sectors'
import { isLocale, LOCALE_COOKIE, localeOf, negotiateLocale, rootLocale, type Locale } from '@/lib/locale'
import { MARKDOWN_MISSING, markdownPage } from '@/lib/markdown/serve'
import { alternatePath, isPublicPage, pageIdOf } from '@/lib/routes'
import { SITE_HOST } from '@/lib/site'

/**
 * Canonical host and locale routing, for every request that reaches the
 * app — `astro dev` and production alike. Static files from public/ are
 * served by Vercel's file system before this runs (vercel.json gives them
 * the llms.txt Link); every page renders on demand precisely so that none
 * of them skips it.
 *
 * The jobs, in order:
 *
 *  0. A trailing slash is not part of a path: `/conseil/` 308s to
 *     `/conseil`, as it always has.
 *  1. `www` is attached to the same container as the apex, so send it to
 *     the apex, which is the host every canonical URL names.
 *  2. `/fr/...` is the French site's old internal form, never a public
 *     address: redirect it to the unprefixed path so each page has one.
 *  3. Answer a client that asks for text/markdown, or for a `.md` address,
 *     with the markdown form of the page rather than the HTML.
 *  4. Send a visitor who does not read French to the English version of the
 *     page they asked for, once, before they have chosen a language.
 *
 * Then the page renders, and the response gets the headers every page
 * carries: the llms.txt pointer, and the Vary that says what it was
 * negotiated on.
 *
 * `route` makes every decision and is a pure function of the request, so
 * the tests can read the decisions without a server; `onRequest` turns
 * them into responses.
 */

export type Route =
  /** A redirect. `bare` ones carry no headers of their own. */
  | { kind: 'redirect'; status: 301 | 307 | 308; location: string; negotiated?: boolean; bare?: boolean }
  /**
   * The markdown form of a page, in the vocabulary of lib/markdown/serve.
   * `negotiated` when it answers a page's own address rather than a `.md`.
   */
  | { kind: 'markdown'; locale: Locale; page: string; negotiated?: boolean }
  /** Render the page. `locale` is the language its URL is written in. */
  | { kind: 'page'; locale: Locale }
  /** A file, an endpoint under /api, or a path outside these rules. */
  | { kind: 'pass' }

type MarkdownRoute = Extract<Route, { kind: 'markdown' }>

const ROOT_PREFIX = `/${rootLocale}`
/** What a page response carries when the platform does not override it. */
const NEGOTIATED_CACHE = 'public, max-age=0, must-revalidate'
const MARKDOWN_SUFFIX = '.md'

/**
 * The files served from src/pages rather than public/. They have a dot in
 * their name like any static file, and are named here so that the www
 * redirect covers them too.
 */
export const AGENT_FILES = ['/robots.txt', '/sitemap.xml', '/llms.txt', '/feed.xml']

/** The global pointer to llms.txt, on every response but the markdown ones. */
export const LLMS_LINK = '</llms.txt>; rel="describedby"; type="text/plain"'

/**
 * Whether the routing rules apply to a path at all.
 *
 * /api is left alone: nothing there is a page, and nothing POSTs to a page.
 * A path with a dot in it is a file, and a file that reached the app is one
 * that does not exist, so it is left to 404 — except the agent files and
 * every `.md` address, which are pages of a kind.
 */
export function inScope(pathname: string): boolean {
  if (pathname === '/api' || pathname.startsWith('/api/')) return false
  if (pathname.endsWith(MARKDOWN_SUFFIX)) return true
  if (AGENT_FILES.includes(pathname)) return true
  return !pathname.includes('.')
}

export function route(request: Request): Route {
  const url = new URL(request.url)
  const { pathname, search } = url

  if (pathname !== '/' && pathname.endsWith('/')) {
    const trimmed = pathname.replace(/\/+$/, '') || '/'
    return { kind: 'redirect', status: 308, location: local(trimmed, search), bare: true }
  }

  if (!inScope(pathname)) return { kind: 'pass' }

  const canonical = canonicalHostRedirect(request, url)
  if (canonical) return canonical

  /* `/audit.md` is the same page as `/audit`, addressed so an agent can
     reach the markdown without negotiating for it. There is no HTML at
     this address to fall back to, so an unknown one gets the markdown
     404. */
  if (pathname.endsWith(MARKDOWN_SUFFIX)) {
    return markdownFor(pageOf(pathname)) ?? markdownNotFound(pathname)
  }

  /* A dot means a file rather than a page. The agent files are in scope
     only for the redirect above. */
  if (pathname.includes('.')) return { kind: 'pass' }

  if (pathname === ROOT_PREFIX || pathname.startsWith(`${ROOT_PREFIX}/`)) {
    const target = pathname.slice(ROOT_PREFIX.length) || '/'
    return { kind: 'redirect', status: 308, location: local(target, search) }
  }

  /* Ahead of language negotiation on purpose: a client that named a URL
     and asked for markdown gets that URL's markdown, rather than a
     redirect to whichever translation its Accept-Language prefers.
     A path we do not know at all gets the markdown 404, which lists the
     site; a redirect stub is left alone, since forwarding it is more use
     than telling an agent it does not exist. */
  if (prefersMarkdown(request.headers.get('accept'))) {
    const markdown = markdownFor(pathname) ?? (pageIdOf(pathname) === null ? markdownNotFound(pathname) : null)
    if (markdown) return { ...markdown, negotiated: true }
  }

  const locale = localeOf(pathname)

  /* Prefixed locales are an explicit request; only the unprefixed French
     URLs are open to negotiation. */
  if (locale !== rootLocale) return { kind: 'page', locale }

  const preferred = isPageLoad(request) ? preferredLocale(request) : null
  if (preferred && preferred !== rootLocale) {
    const target = alternatePath(pathname, preferred)
    if (target) {
      return { kind: 'redirect', status: 307, location: `${target}${search}`, negotiated: true }
    }
  }

  return { kind: 'page', locale }
}

export const onRequest: MiddlewareHandler = async (context, next) => {
  const decision = route(context.request)

  switch (decision.kind) {
    case 'redirect':
      return redirect(decision)
    case 'markdown': {
      /* lib/markdown/response sets the headers: content type, Vary on
         Accept, the canonical HTML and the llms.txt pointer. */
      const response = markdownPage(decision.locale, decision.page)
      /* Markdown served at a page's own address must not sit in a shared
         cache: one that keys on the path alone would hand it to the next
         browser. Under Next the rewrite gave it an address of its own; here
         it shares the page's, so only the `.md` addresses keep s-maxage. */
      if (decision.negotiated) response.headers.set('cache-control', NEGOTIATED_CACHE)
      return response
    }
    case 'page':
    case 'pass': {
      const response = await next()
      return finish(context.url.pathname, decision, response)
    }
  }
}

/**
 * A Location on this site. A path that starts `//` would be read as another
 * host (`/fr//evil.example` must not leave the site), so the leading
 * slashes collapse to one.
 */
function local(pathname: string, search: string): string {
  return `${pathname.replace(/^\/{2,}/, '/')}${search}`
}

function redirect(decision: Extract<Route, { kind: 'redirect' }>): Response {
  const headers = new Headers({ location: decision.location })
  if (!decision.bare) headers.set('link', LLMS_LINK)
  if (decision.negotiated) {
    /* A negotiated redirect depends on who is asking, so no cache may reuse
       it: one shared copy of `/ -> /en` would drag French readers into
       English. Vary states the inputs; no-store keeps intermediaries that
       ignore Vary out of it altogether. It costs nothing, the response
       carries no content. */
    headers.set('vary', 'Accept-Language, Cookie')
    headers.set('cache-control', 'no-store')
  }
  return new Response(null, { status: decision.status, headers })
}

/**
 * The headers a rendered response leaves with.
 *
 * Link points at llms.txt (RFC 8288), on everything but /api and the
 * markdown answers, which set a Link of their own naming the HTML as
 * canonical: one from here would replace theirs rather than join it.
 *
 * A page also says what it was negotiated on. Every page answers markdown
 * to a client that prefers it, so it varies on Accept; an unprefixed French
 * page may also have redirected on Accept-Language or the locale cookie.
 * Under Next the HTML could not say so — the framework wrote its own Vary
 * over the page's — so a shared cache had to be told separately.
 */
function finish(pathname: string, decision: Route, response: Response): Response {
  const api = pathname === '/api' || pathname.startsWith('/api/')
  const markdown = response.headers.get('content-type')?.startsWith('text/markdown') ?? false

  const headers: [string, string][] = []
  if (!api && !markdown && !response.headers.has('link')) headers.push(['link', LLMS_LINK])
  /* Astro names the type of a rendered page without its charset; the
     <meta charset> covers browsers, the header covers everything else. */
  if (response.headers.get('content-type') === 'text/html') {
    headers.push(['content-type', 'text/html; charset=utf-8'])
  }
  if (decision.kind === 'page') {
    headers.push([
      'vary',
      decision.locale === rootLocale ? 'Accept, Accept-Language, Cookie' : 'Accept',
    ])
  }
  if (headers.length === 0) return response

  try {
    for (const [name, value] of headers) response.headers.set(name, value)
    return response
  } catch {
    /* A response with immutable headers, as Response.redirect makes. */
    const copy = new Response(response.body, response)
    for (const [name, value] of headers) copy.headers.set(name, value)
    return copy
  }
}

/**
 * The page a `.md` address is the markdown form of.
 *
 * `/audit.md` is `/audit`, and `/index.md` is the home page: agents probe
 * for the latter, and a bare `/.md` is the same request written differently.
 */
function pageOf(markdownPath: string): string {
  const base = markdownPath.slice(0, -MARKDOWN_SUFFIX.length)
  const trimmed = base.replace(/\/index$/, '')
  return trimmed === '' ? '/' : trimmed
}

/**
 * The markdown form of the page a path names, or null when the path is
 * not a page we render: a redirect stub, or nothing at all. The caller
 * decides what null means, because it differs between a negotiated
 * request and a `.md` address.
 */
function markdownFor(pathname: string): MarkdownRoute | null {
  const section = sectionMarkdownFor(pathname)
  if (section) return section

  const id = pageIdOf(pathname)
  if (id === null || !isPublicPage(id)) return null

  return { kind: 'markdown', locale: localeOf(pathname), page: id }
}

/**
 * The registry-backed sections — articles, location and industry pages —
 * matched on path shape alone: lib/markdown/serve owns the registries and
 * answers a slug they do not know with the markdown 404. `index` says
 * whether the base path itself has a markdown document.
 */
const CONTENT_SECTIONS: { bases: Record<string, string>; segment: string; index: boolean }[] = [
  { bases: ARTICLES_BASE, segment: 'articles', index: true },
  { bases: LOCATIONS_BASE, segment: 'logiciel-sur-mesure', index: true },
  { bases: SECTORS_BASE, segment: 'logiciel-metier', index: true },
  { bases: COMPARISONS_BASE, segment: 'comparer', index: true },
]

function sectionMarkdownFor(pathname: string): MarkdownRoute | null {
  for (const { bases, segment, index } of CONTENT_SECTIONS) {
    for (const [locale, base] of Object.entries(bases)) {
      if (!isLocale(locale)) continue
      if (pathname === base) {
        return index ? { kind: 'markdown', locale, page: segment } : null
      }
      if (pathname.startsWith(`${base}/`)) {
        const slug = pathname.slice(base.length + 1)
        if (slug && !slug.includes('/')) {
          return { kind: 'markdown', locale, page: `${segment}/${slug}` }
        }
      }
    }
  }
  return null
}

/** The markdown 404, in the language the path is written in. */
function markdownNotFound(pathname: string): MarkdownRoute {
  return { kind: 'markdown', locale: localeOf(pathname), page: MARKDOWN_MISSING }
}

/**
 * Sends `www` to the apex, which is the host every canonical URL, sitemap
 * entry and JSON-LD node names.
 *
 * On Vercel the domain settings already send `www` to the apex (with a
 * 308) before a request reaches the app, so this is the fallback: it keeps
 * the rule true on any host that attaches both names to the same app, and
 * in `astro dev`. DNS cannot redirect, and this middleware is the first
 * place the Host header is visible.
 *
 * Only the exact `www.` form of the canonical host is redirected. The
 * platform hostname, a preview domain and a missing header all pass
 * through, and since the target host is never itself a `www.` name, there
 * is no arrangement of headers that makes this loop.
 */
function canonicalHostRedirect(request: Request, url: URL): Route | null {
  /* Behind the platform's edge the original host arrives forwarded; the
     Host header is the one that survives a direct request. */
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  if (host !== `www.${SITE_HOST}`) return null

  /* 301 rather than the 308 used elsewhere: this is the permanent identity
     of the site rather than a route detail, and every crawler understands
     it. Nothing POSTs to a page, and /api is out of scope. */
  return {
    kind: 'redirect',
    status: 301,
    location: `https://${SITE_HOST}${url.pathname}${url.search}`,
  }
}

/**
 * Whether a person is loading a page, as opposed to a script fetching one.
 *
 * Only the former should be sent to another language: a fetch has no
 * address bar to show the result in, and a redirect it cached would replay
 * against the visitor's next choice. This is what once broke the language
 * switcher, when a client-side router prefetched `/` while the cookie still
 * said English and cached the redirect back.
 *
 * `Sec-Fetch-Dest` is the signal because it is a browser header rather than
 * a framework one. Clients that send no Fetch Metadata at all (curl, older
 * crawlers) are treated as page loads, which is what keeps the plain-HTTP
 * behaviour intact.
 */
function isPageLoad(request: Request): boolean {
  const dest = request.headers.get('sec-fetch-dest')
  return dest ? dest === 'document' : true
}

/**
 * A language the visitor chose in the navbar wins over their browser's.
 *
 * `negotiateLocale` returns null when no `Accept-Language` header was sent
 * at all, which is how crawlers and bare HTTP clients arrive: those are
 * left on the canonical French URL rather than guessed at.
 */
function preferredLocale(request: Request): Locale | null {
  const stored = cookieOf(request, LOCALE_COOKIE)
  if (stored && isLocale(stored)) return stored
  return negotiateLocale(request.headers.get('accept-language'))
}

function cookieOf(request: Request, name: string): string | null {
  const header = request.headers.get('cookie')
  if (!header) return null
  for (const part of header.split(';')) {
    const [key, ...value] = part.trim().split('=')
    if (key === name) {
      try {
        return decodeURIComponent(value.join('='))
      } catch {
        return value.join('=')
      }
    }
  }
  return null
}
