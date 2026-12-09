import { describe, expect, it } from 'vitest'
import { SITE_HOST, SITE_URL } from '@/lib/site'
import { AGENT_FILES, inScope, LLMS_LINK, onRequest, route, type Route } from '@/src/middleware'

const BROWSER = 'text/html,application/xml;q=0.9,*/*;q=0.8'

function request(path: string, headers: Record<string, string> = {}) {
  const host = headers.host ?? SITE_HOST
  return new Request(new URL(path, `https://${host}`), {
    headers: { host, 'sec-fetch-dest': 'document', ...headers },
  })
}

/**
 * Runs the middleware the way Astro does, with `next` standing in for the
 * page: whatever the middleware does not answer itself reaches it.
 */
async function respond(path: string, headers: Record<string, string> = {}, page?: Response) {
  const req = request(path, headers)
  const context = { request: req, url: new URL(req.url) } as unknown as Parameters<typeof onRequest>[0]
  const next = async () => page ?? new Response('<!doctype html>', { headers: { 'content-type': 'text/html' } })
  return (await onRequest(context, next)) as Response
}

/**
 * robots.txt, sitemap.xml, llms.txt and feed.xml are endpoints rather than
 * files in public/, and the middleware has to let them through untouched.
 * They are in scope only so the canonical-host redirect reaches them.
 */
describe('the middleware', () => {
  it.each(AGENT_FILES)('is asked to handle %s', (path) => {
    expect(inScope(path)).toBe(true)
  })

  it.each(AGENT_FILES)('serves %s without routing it as a page', async (path) => {
    expect(route(request(path))).toEqual({ kind: 'pass' })
    expect((await respond(path)).status).toBe(200)
  })

  it.each([...AGENT_FILES, '/', '/audit', '/en/consulting'])(
    'sends www to the canonical host for %s',
    async (path) => {
      const response = await respond(path, { host: `www.${SITE_HOST}` })
      expect(response.status).toBe(301)
      /* A Location header keeps the root's slash, which absoluteUrl drops
         because a canonical URL reads better without it. Same resource. */
      expect(response.headers.get('location')).toBe(`${SITE_URL}${path}`)
    },
  )

  it('keeps the query string when it sends www to the apex', async () => {
    const response = await respond('/contact?utm_source=agent', { host: `www.${SITE_HOST}` })
    expect(response.headers.get('location')).toBe(`${SITE_URL}/contact?utm_source=agent`)
  })

  it('reads the forwarded host the platform edge passes on', () => {
    const decision = route(request('/audit', { 'x-forwarded-host': `www.${SITE_HOST}` }))
    expect(decision).toMatchObject({ kind: 'redirect', status: 301 })
  })

  /* The redirect targets a host that is never itself a www name, so no
     header can make it fire twice. */
  it.each([SITE_HOST, 'la-francaise-du-logiciel.tensel.cloud', 'localhost:3000'])(
    'leaves %s alone',
    async (host) => {
      expect((await respond('/audit', { host })).status).not.toBe(301)
    },
  )

  it('leaves /api alone, www included', () => {
    expect(route(request('/api/contact', { host: `www.${SITE_HOST}` }))).toEqual({ kind: 'pass' })
  })

  it.each([
    ['/fr', '/'],
    ['/fr/conseil', '/conseil'],
    ['/fr/conseil?x=1', '/conseil?x=1'],
  ])('sends the internal French form %s to %s', async (path, location) => {
    const response = await respond(path)
    expect(response.status).toBe(308)
    expect(response.headers.get('location')).toBe(location)
  })

  it.each([
    ['/conseil/', '/conseil'],
    ['/en/', '/en'],
    ['/audit/?x=1', '/audit?x=1'],
  ])('drops the trailing slash of %s', async (path, location) => {
    const response = await respond(path)
    expect(response.status).toBe(308)
    expect(response.headers.get('location')).toBe(location)
  })

  it.each(['//evil.example/', '/fr//evil.example'])('never redirects %s off the site', (path) => {
    const decision = route(request(path))
    if (decision.kind === 'redirect') expect(decision.location.startsWith('//')).toBe(false)
  })
})

describe('language negotiation', () => {
  it('sends an English reader of the French home page to /en, uncached', async () => {
    const response = await respond('/', { 'accept-language': 'en-GB,en;q=0.9' })
    expect(response.status).toBe(307)
    expect(response.headers.get('location')).toBe('/en')
    expect(response.headers.get('vary')).toBe('Accept-Language, Cookie')
    expect(response.headers.get('cache-control')).toBe('no-store')
  })

  it('sends the same page, not the home page', () => {
    expect(route(request('/audit', { 'accept-language': 'de' }))).toMatchObject({
      kind: 'redirect',
      status: 307,
      location: '/en/audit',
    })
  })

  it('lets the cookie win over the browser', () => {
    const decision = route(request('/', { 'accept-language': 'en', cookie: 'a=b; locale=fr' }))
    expect(decision).toEqual({ kind: 'page', locale: 'fr' })
  })

  it('negotiates only page loads, never a fetch', () => {
    const decision = route(request('/', { 'accept-language': 'en', 'sec-fetch-dest': 'empty' }))
    expect(decision).toEqual({ kind: 'page', locale: 'fr' })
  })

  it('leaves a client without Accept-Language on the French URL', () => {
    expect(route(request('/'))).toEqual({ kind: 'page', locale: 'fr' })
  })

  /* Vercel's function runtime hands a request that came without the header
     on with `Accept-Language: *`, so this is also what Googlebot looks like
     by the time the middleware sees it. */
  it.each(['*', '*;q=0.5'])('treats Accept-Language %s as no preference', (header) => {
    expect(route(request('/audit', { accept: BROWSER, 'accept-language': header }))).toEqual({
      kind: 'page',
      locale: 'fr',
    })
  })

  it('still sends a reader of a language we lack to English when the wildcard trails', () => {
    expect(route(request('/audit', { 'accept-language': 'de, *;q=0.5' }))).toMatchObject({
      kind: 'redirect',
      location: '/en/audit',
    })
  })

  it('never renegotiates a prefixed URL', () => {
    expect(route(request('/en/audit', { 'accept-language': 'fr' }))).toEqual({ kind: 'page', locale: 'en' })
  })
})

describe('the headers a page leaves with', () => {
  it('points every page at llms.txt and names its charset', async () => {
    const response = await respond('/audit')
    expect(response.headers.get('link')).toBe(LLMS_LINK)
    expect(response.headers.get('content-type')).toBe('text/html; charset=utf-8')
  })

  it('says what a French page was negotiated on', async () => {
    expect((await respond('/audit')).headers.get('vary')).toBe('Accept, Accept-Language, Cookie')
    expect((await respond('/en/audit')).headers.get('vary')).toBe('Accept')
  })

  it('leaves /api without the llms.txt pointer', async () => {
    const json = Response.json({ error: 'invalid_json' }, { status: 400 })
    const response = await respond('/api/contact', {}, json)
    expect(response.status).toBe(400)
    expect(response.headers.get('link')).toBeNull()
  })
})

/**
 * Negotiation. The point of each case is which representation a client
 * gets, so they assert the markdown document the middleware picks, written
 * as the address of the markdown handler; lib/markdown has its own tests
 * for what the document says.
 */
describe('markdown negotiation', () => {
  const MARKDOWN = 'text/markdown'

  const get = (path: string, accept: string) => route(request(path, { accept }))

  /** The handler address of a markdown answer, or null for anything else. */
  const rewriteOf = (decision: Route) =>
    decision.kind === 'markdown' ? `/api/markdown/${decision.locale}/${decision.page}` : null

  it.each([
    ['/', 'fr', 'home'],
    ['/audit', 'fr', 'audit'],
    ['/en/consulting', 'en', 'conseil'],
    ['/mentions-legales', 'fr', 'mentionsLegales'],
  ])('serves %s as markdown when asked', (path, locale, page) => {
    expect(rewriteOf(get(path, MARKDOWN))).toContain(`/api/markdown/${locale}/${page}`)
  })

  it.each(['/', '/audit', '/en/consulting'])('leaves %s as HTML for a browser', (path) => {
    expect(rewriteOf(get(path, BROWSER)) ?? '').not.toContain('/api/markdown')
  })

  it.each([
    ['/audit.md', 'fr', 'audit'],
    ['/index.md', 'fr', 'home'],
    ['/.md', 'fr', 'home'],
    ['/en/consulting.md', 'en', 'conseil'],
  ])('answers %s from the markdown route', (path, locale, page) => {
    expect(rewriteOf(get(path, BROWSER))).toContain(`/api/markdown/${locale}/${page}`)
  })

  it('sends an unknown .md address to the markdown 404', () => {
    expect(rewriteOf(get('/nope.md', BROWSER))).toContain('/api/markdown/fr/_missing')
  })

  it('sends an unknown path to the markdown 404 when markdown was asked for', () => {
    expect(rewriteOf(get('/nope', MARKDOWN))).toContain('/api/markdown/fr/_missing')
    expect(rewriteOf(get('/en/nope', MARKDOWN))).toContain('/api/markdown/en/_missing')
  })

  /* Once a redirect stub, now a page of its own: the negotiation treats it
     like any other public page. */
  it.each([
    ['/souverainete', 'fr'],
    ['/en/sovereignty', 'en'],
  ])('serves the sovereignty page %s as markdown when asked', (path, locale) => {
    expect(rewriteOf(get(path, MARKDOWN))).toContain(`/api/markdown/${locale}/souverainete`)
  })

  /* The articles are matched on path shape alone; lib/markdown/serve owns
     the registry and answers unknown slugs with the markdown 404. */
  it.each([
    ['/articles', 'fr/articles'],
    ['/articles/pourquoi-nous-lancons-la-francaise-du-logiciel', 'fr/articles/pourquoi-nous-lancons-la-francaise-du-logiciel'],
    ['/en/articles/some-future-piece', 'en/articles/some-future-piece'],
  ])('routes %s to the article markdown when asked', (path, target) => {
    expect(rewriteOf(get(path, MARKDOWN))).toContain(`/api/markdown/${target}`)
  })

  it.each([
    ['/logiciel-sur-mesure/strasbourg', 'fr/logiciel-sur-mesure/strasbourg'],
    ['/logiciel-sur-mesure/paris', 'fr/logiciel-sur-mesure/paris'],
  ])('routes the location page %s to its markdown when asked', (path, target) => {
    expect(rewriteOf(get(path, MARKDOWN))).toContain(`/api/markdown/${target}`)
  })

  /* Both landing families have an index at their base path, with a
     markdown form like the article index. */
  it('routes the bare location base to the index markdown', () => {
    expect(rewriteOf(get('/logiciel-sur-mesure', MARKDOWN))).toMatch(
      /\/api\/markdown\/fr\/logiciel-sur-mesure$/,
    )
  })

  it('answers the industry index .md address from its markdown route', () => {
    expect(rewriteOf(get('/logiciel-metier.md', BROWSER))).toMatch(
      /\/api\/markdown\/fr\/logiciel-metier$/,
    )
  })

  it('answers a location .md address from the location markdown route', () => {
    expect(rewriteOf(get('/logiciel-sur-mesure/alsace.md', BROWSER))).toContain(
      '/api/markdown/fr/logiciel-sur-mesure/alsace',
    )
  })

  it('routes an industry page to its markdown when asked', () => {
    expect(rewriteOf(get('/logiciel-metier/btp', MARKDOWN))).toContain(
      '/api/markdown/fr/logiciel-metier/btp',
    )
    expect(rewriteOf(get('/logiciel-metier/industrie.md', BROWSER))).toContain(
      '/api/markdown/fr/logiciel-metier/industrie',
    )
  })

  it('answers an article .md address from the article markdown route', () => {
    expect(rewriteOf(get('/articles/pourquoi-nous-lancons-la-francaise-du-logiciel.md', BROWSER))).toContain(
      '/api/markdown/fr/articles/pourquoi-nous-lancons-la-francaise-du-logiciel',
    )
  })

  it('leaves the articles as HTML for a browser', () => {
    expect(rewriteOf(get('/articles', BROWSER)) ?? '').not.toContain('/api/markdown')
  })

  it('leaves the agent files alone even when markdown is asked for', () => {
    for (const path of AGENT_FILES) {
      expect(rewriteOf(get(path, MARKDOWN)) ?? '').not.toContain('/api/markdown')
    }
  })

  it('answers with the markdown itself, carrying its own Link', async () => {
    const response = await respond('/audit', { accept: MARKDOWN })
    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toBe('text/markdown; charset=utf-8')
    expect(response.headers.get('vary')).toBe('Accept, Accept-Encoding')
    expect(response.headers.get('link')).toBe(
      `<${SITE_URL}/audit>; rel="canonical", </llms.txt>; rel="describedby"; type="text/plain"`,
    )
  })

  it('keeps negotiated markdown out of shared caches, but not the .md address', async () => {
    const negotiated = await respond('/audit', { accept: MARKDOWN })
    expect(negotiated.headers.get('cache-control')).not.toContain('s-maxage')
    const addressed = await respond('/audit.md')
    expect(addressed.headers.get('cache-control')).toContain('s-maxage=86400')
  })

  it('answers an unknown .md address with a markdown 404', async () => {
    const response = await respond('/en/nope.md')
    expect(response.status).toBe(404)
    expect(response.headers.get('content-type')).toBe('text/markdown; charset=utf-8')
    expect(await response.text()).toContain('# Page not found')
  })

  it('does not point the markdown 404 at the home page', async () => {
    const response = await respond('/nope.md')
    expect(response.status).toBe(404)
    expect(response.headers.get('link')).not.toContain('rel="canonical"')
    expect(await response.text()).not.toMatch(/^url:/m)
  })
})
