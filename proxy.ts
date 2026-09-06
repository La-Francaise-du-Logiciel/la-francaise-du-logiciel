import { NextResponse, type NextRequest } from 'next/server'
import { prefersMarkdown } from '@/lib/accept'
import { ARTICLES_BASE } from '@/lib/articles'
import { LOCATIONS_BASE } from '@/lib/locations'
import { SECTORS_BASE } from '@/lib/sectors'
import {
  isLocale,
  LOCALE_COOKIE,
  LOCALE_HEADER,
  localeOf,
  negotiateLocale,
  rootLocale,
} from '@/lib/locale'
import { alternatePath, isPublicPage, pageIdOf } from '@/lib/routes'
import { SITE_HOST } from '@/lib/site'

/**
 * Canonical host and locale routing. Four jobs, in order:
 *
 *  1. `www` is attached to the same container as the apex, so send it to
 *     the apex, which is the host every canonical URL names.
 *  2. `/fr/...` is the internal form of a French URL, never a public one:
 *     redirect it to the unprefixed path so each page has one address.
 *  3. Answer a client that asks for text/markdown, or for a `.md` address,
 *     with the markdown form of the page rather than the HTML.
 *  4. Send a visitor who does not read French to the English version of the
 *     page they asked for, once, before they have chosen a language.
 *  5. Serve the unprefixed French URLs from the `/fr` branch of the route
 *     tree, as a rewrite, so the address bar keeps showing `/conseil`.
 *
 * Everything stays prerendered: a rewrite picks a static page, it does not
 * make one dynamic.
 */
export const config = {
  /* The pattern skips anything with a dot in it, which is how static files
     reach the route tree untouched. robots.txt, sitemap.xml and llms.txt
     are then named back in so that job 1 covers them too; the guard at the
     top of the proxy keeps the locale rewrite off them. Next reads this
     array at build time, so the paths have to be written out rather than
     spread from a constant. */
  matcher: [
    '/((?!api|_next|.*\\..*).*)',
    '/robots.txt',
    '/sitemap.xml',
    '/llms.txt',
    '/feed.xml',
    /* Every `.md` address, which the pattern above also skips for its dot. */
    '/((?!api|_next).*\\.md)',
  ],
}

const ROOT_PREFIX = `/${rootLocale}`
const MARKDOWN_ROUTE = '/api/markdown'
/* Matches MISSING_PAGE in the markdown route. */
const MARKDOWN_MISSING = '_missing'

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const canonical = canonicalHostRedirect(request)
  if (canonical) return canonical

  /* `/audit.md` is the same page as `/audit`, addressed so an agent can
     reach the markdown without negotiating for it. There is no HTML at
     this address to fall back to, so an unknown one takes the route
     handler's 404, which is itself markdown. */
  if (pathname.endsWith(MARKDOWN_SUFFIX)) {
    return markdownFor(request, pageOf(pathname)) ?? markdownNotFound(request)
  }

  /* A dot means a file rather than a page. Those are in the matcher only
     for the redirect above; rewriting /robots.txt to /fr/robots.txt would
     404 it. */
  if (pathname.includes('.')) return NextResponse.next()

  if (pathname === ROOT_PREFIX || pathname.startsWith(`${ROOT_PREFIX}/`)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(ROOT_PREFIX.length) || '/'
    return NextResponse.redirect(url, 308)
  }

  /* Ahead of language negotiation on purpose: a client that named a URL
     and asked for markdown gets that URL's markdown, rather than a
     redirect to whichever translation its Accept-Language prefers.
     A path we do not know at all gets the markdown 404, which lists the
     site; a redirect stub is left alone, since forwarding it is more use
     than telling an agent it does not exist. */
  if (prefersMarkdown(request.headers.get('accept'))) {
    const markdown = markdownFor(request, pathname)
    if (markdown) return markdown
    if (pageIdOf(pathname) === null) return markdownNotFound(request)
  }

  /* Prefixed locales are an explicit request; only the unprefixed French
     URLs are open to negotiation. */
  if (localeOf(pathname) !== rootLocale) {
    return NextResponse.next(carryingLocale(request, pathname))
  }

  const preferred = isPageLoad(request) ? preferredLocale(request) : null
  if (preferred && preferred !== rootLocale) {
    const target = alternatePath(pathname, preferred)
    if (target) {
      const url = request.nextUrl.clone()
      url.pathname = target
      return vary(NextResponse.redirect(url, 307))
    }
  }

  /* Next writes its own Vary over anything a rewritten page response
     carries — set here, or in next.config's headers(), it is replaced
     either way; both were tried against 16.2.12. So the HTML side cannot
     announce that it varies on Accept, Accept-Language or Cookie, and a
     shared cache in front of this app has to be told separately. The
     markdown route is a route handler rather than a page precisely because
     a route handler keeps the headers it sets. */
  const url = request.nextUrl.clone()
  url.pathname = pathname === '/' ? ROOT_PREFIX : `${ROOT_PREFIX}${pathname}`
  return NextResponse.rewrite(url, carryingLocale(request, pathname))
}

/**
 * Adds the locale to the request headers on its way into the route tree.
 *
 * The pages read their locale from the route segment; this is for the
 * not-found boundary, which is handed no params and would otherwise answer
 * an English URL in French. The incoming headers are copied rather than
 * replaced, since passing a bare Headers object drops the rest.
 */
function carryingLocale(request: NextRequest, pathname: string) {
  const headers = new Headers(request.headers)
  headers.set(LOCALE_HEADER, localeOf(pathname))
  return { request: { headers } }
}

const MARKDOWN_SUFFIX = '.md'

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
 * Points a request at the markdown form of the page a path names, or null
 * when the path is not a page we render: a redirect stub, or nothing at
 * all. The caller decides what null means, because it differs between a
 * negotiated request and a `.md` address.
 */
function markdownFor(request: NextRequest, pathname: string): NextResponse | null {
  const section = sectionMarkdownFor(request, pathname)
  if (section) return section

  const id = pageIdOf(pathname)
  if (id === null || !isPublicPage(id)) return null

  return rewriteToMarkdown(request, localeOf(pathname), id)
}

/**
 * The registry-backed sections — articles, location pages — matched on
 * path shape alone: the registries stay out of the middleware bundle, and
 * a slug they do not know 404s at the route handler, which owns the
 * registry anyway. `index` says whether the base path itself has a
 * markdown document; the locations do not.
 */
const CONTENT_SECTIONS: { bases: Record<string, string>; segment: string; index: boolean }[] = [
  { bases: ARTICLES_BASE, segment: 'articles', index: true },
  { bases: LOCATIONS_BASE, segment: 'logiciel-sur-mesure', index: false },
  { bases: SECTORS_BASE, segment: 'logiciel-metier', index: false },
]

function sectionMarkdownFor(request: NextRequest, pathname: string): NextResponse | null {
  for (const { bases, segment, index } of CONTENT_SECTIONS) {
    for (const [locale, base] of Object.entries(bases)) {
      if (pathname === base) {
        return index ? rewriteToMarkdown(request, locale, segment) : null
      }
      if (pathname.startsWith(`${base}/`)) {
        const slug = pathname.slice(base.length + 1)
        if (slug && !slug.includes('/')) {
          return rewriteToMarkdown(request, locale, `${segment}/${slug}`)
        }
      }
    }
  }
  return null
}

/** The route handler answers an unknown page with a markdown 404. */
function markdownNotFound(request: NextRequest): NextResponse {
  return rewriteToMarkdown(request, localeOf(request.nextUrl.pathname), MARKDOWN_MISSING)
}

/**
 * The page and locale travel as path segments. A rewrite does not carry a
 * query string through to the handler — `request.nextUrl` there still
 * describes the address the client asked for — so a query would arrive
 * empty.
 */
function rewriteToMarkdown(request: NextRequest, locale: string, page: string): NextResponse {
  const url = request.nextUrl.clone()
  url.pathname = `${MARKDOWN_ROUTE}/${locale}/${page}`
  url.search = ''
  return NextResponse.rewrite(url)
}

/**
 * Sends `www` to the apex, which is the host every canonical URL, sitemap
 * entry and JSON-LD node names.
 *
 * It has to happen here rather than in front of the app: Tensel attaches
 * every custom domain to the same container and has no canonical-host
 * setting, and DNS cannot redirect. This proxy is the first place the Host
 * header is visible.
 *
 * Only the exact `www.` form of the canonical host is redirected. The
 * platform hostname, a preview domain and a missing header all pass
 * through, and since the target host is never itself a `www.` name, there
 * is no arrangement of headers that makes this loop.
 */
function canonicalHostRedirect(request: NextRequest): NextResponse | null {
  /* Behind the platform's edge the original host arrives forwarded; the
     Host header is the one that survives a direct request. */
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  if (host !== `www.${SITE_HOST}`) return null

  const url = request.nextUrl.clone()
  url.protocol = 'https'
  url.host = SITE_HOST
  url.port = ''
  /* 301 rather than the 308 used above: this is the permanent identity of
     the site rather than a route detail, and every crawler understands it.
     Nothing POSTs to a page, and /api is outside the matcher. */
  return NextResponse.redirect(url, 301)
}

/**
 * Whether a person is loading a page, as opposed to the router fetching
 * data behind one.
 *
 * Only the former should be sent to another language. Negotiating a router
 * fetch is what broke the switcher: sitting on `/en`, the router prefetches
 * `/` while the cookie still says English, caches the redirect back to
 * `/en` as the answer, and the click then replays it.
 *
 * `Sec-Fetch-Dest` is the signal because it is a browser header rather than
 * a framework one: Next strips its own `RSC` and `Next-Router-*` headers,
 * and the `_rsc` query parameter, before a proxy ever sees them. Clients
 * that send no Fetch Metadata at all (curl, older crawlers) are treated as
 * page loads, which is what keeps the plain-HTTP behaviour intact.
 */
function isPageLoad(request: NextRequest): boolean {
  const dest = request.headers.get('sec-fetch-dest')
  return dest ? dest === 'document' : !request.headers.has('next-url')
}

/**
 * A language the visitor chose in the navbar wins over their browser's.
 *
 * `negotiateLocale` returns null when no `Accept-Language` header was sent
 * at all, which is how crawlers and bare HTTP clients arrive: those are
 * left on the canonical French URL rather than guessed at.
 */
function preferredLocale(request: NextRequest) {
  const stored = request.cookies.get(LOCALE_COOKIE)?.value
  if (stored && isLocale(stored)) return stored
  return negotiateLocale(request.headers.get('accept-language'))
}

/**
 * A negotiated redirect depends on who is asking, so no cache may reuse it:
 * one shared copy of `/ -> /en` would drag French readers into English. Vary
 * states the inputs; no-store keeps intermediaries that ignore Vary out of it
 * altogether. It costs nothing, the response carries no content.
 */
function vary(response: NextResponse) {
  response.headers.set('Vary', 'Accept-Language, Cookie')
  response.headers.set('Cache-Control', 'no-store')
  return response
}
