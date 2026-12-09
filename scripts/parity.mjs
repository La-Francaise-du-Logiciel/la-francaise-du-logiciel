#!/usr/bin/env node
/**
 * SEO/GEO parity check for the platform switch.
 *
 *   node scripts/parity.mjs snapshot <origin> <out.json> [--include <snapshot.json>] [--site <url>]
 *   node scripts/parity.mjs compare <baseline.json> <candidate.json> [--ignore <regex>] [--verbose]
 *
 * `snapshot` crawls one origin the way a crawler, an agent and a browser
 * would, never following a redirect, and writes what it saw. `compare`
 * reads two snapshots and reports every difference that matters for
 * search engines and LLM agents, exiting 1 when one of them is a BLOCKER.
 *
 * Zero dependencies: node:http(s) is used rather than fetch so that the
 * Host header can be set, which is how a localhost build is asked for
 * `www.francaisedulogiciel.fr`. See scripts/parity.md for the details.
 */
import fs from 'node:fs/promises'
import http from 'node:http'
import https from 'node:https'
import path from 'node:path'
import zlib from 'node:zlib'

const TOOL = 'lfl-parity'
const VERSION = 1
const DEFAULT_SITE = 'https://francaisedulogiciel.fr'
const USER_AGENT = `${TOOL}/${VERSION} (SEO parity check; node)`
const CONCURRENCY = 6
const TIMEOUT_MS = 20_000
const MAX_BODY = 5 * 1024 * 1024
const MAX_TEXT = 400 * 1024
const MAX_DISCOVERED = 400

const HTML_ACCEPT = 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
const MARKDOWN_ACCEPT = 'text/markdown, text/plain;q=0.5'

/* Paths the sitemap does not list but whose behaviour is part of the site. */
const EXTRA_PAGES = [
  '/fr',
  '/fr/conseil',
  '/fr/logiciel-metier/btp',
  '/nope',
  '/en/nope',
  '/logiciel-metier/nope',
  '/audit/',
  '/en/consulting/',
  '/logiciel-metier/btp/',
]
const EXTRA_FILES = [
  '/index.md',
  '/en/index.md',
  '/nope.md',
  '/llms.txt',
  '/robots.txt',
  '/sitemap.xml',
  '/feed.xml',
  '/849204a6fb00590922939173abff7d42.txt',
]
const WWW_PATHS = ['/', '/audit']

/* Bodies whose every byte is a contract with crawlers. */
const STRICT_BODIES = new Set(['/robots.txt', '/llms.txt', '/849204a6fb00590922939173abff7d42.txt'])

/* ------------------------------------------------------------------ */
/* CLI                                                                 */
/* ------------------------------------------------------------------ */

function parseArgs(argv) {
  const positional = []
  const flags = {}
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg.startsWith('--')) {
      const [name, inline] = arg.slice(2).split(/=(.*)/s)
      if (inline !== undefined) flags[name] = inline
      else if (argv[i + 1] !== undefined && !argv[i + 1].startsWith('--')) flags[name] = argv[++i]
      else flags[name] = true
    } else positional.push(arg)
  }
  return { positional, flags }
}

const USAGE = `usage:
  node scripts/parity.mjs snapshot <origin> <out.json> [--include <snapshot.json>] [--site <url>]
  node scripts/parity.mjs compare <baseline.json> <candidate.json> [--ignore <regex>] [--verbose]`

async function main() {
  const [command, ...rest] = process.argv.slice(2)
  const { positional, flags } = parseArgs(rest)
  if (command === 'snapshot' && positional.length === 2) {
    await snapshot(positional[0], positional[1], flags)
    return 0
  }
  if (command === 'compare' && positional.length === 2) {
    return compare(positional[0], positional[1], flags)
  }
  console.error(USAGE)
  return 2
}

main().then(
  (code) => process.exit(code),
  (error) => {
    console.error(error?.stack ?? String(error))
    process.exit(2)
  },
)

/* ------------------------------------------------------------------ */
/* HTTP                                                                */
/* ------------------------------------------------------------------ */

const agents = {
  'http:': new http.Agent({ keepAlive: true, maxSockets: CONCURRENCY }),
  'https:': new https.Agent({ keepAlive: true, maxSockets: CONCURRENCY }),
}

function rawRequest(target, { host, headers = {} } = {}) {
  const url = new URL(target)
  const lib = url.protocol === 'https:' ? https : http
  return new Promise((resolve, reject) => {
    const req = lib.request(
      {
        protocol: url.protocol,
        hostname: url.hostname.replace(/^\[|\]$/g, ''),
        port: url.port || undefined,
        path: url.pathname + url.search,
        method: 'GET',
        agent: agents[url.protocol],
        servername: url.protocol === 'https:' ? url.hostname : undefined,
        headers: {
          host: host ?? url.host,
          'user-agent': USER_AGENT,
          'accept-encoding': 'gzip, deflate, br',
          /* A protected Vercel preview needs its bypass secret. */
          ...(process.env.PARITY_VERCEL_BYPASS
            ? { 'x-vercel-protection-bypass': process.env.PARITY_VERCEL_BYPASS }
            : {}),
          ...headers,
        },
      },
      (res) => {
        const chunks = []
        let size = 0
        res.on('data', (chunk) => {
          size += chunk.length
          if (size <= MAX_BODY) chunks.push(chunk)
        })
        res.on('end', () => {
          clearTimeout(timer)
          let body = Buffer.concat(chunks)
          try {
            const encoding = String(res.headers['content-encoding'] ?? '').toLowerCase()
            if (encoding === 'gzip') body = zlib.gunzipSync(body)
            else if (encoding === 'br') body = zlib.brotliDecompressSync(body)
            else if (encoding === 'deflate') body = zlib.inflateSync(body)
          } catch {
            /* Keep the raw bytes; a truncated body fails to inflate. */
          }
          resolve({ status: res.statusCode, headers: res.headers, body, truncated: size > MAX_BODY })
        })
        res.on('error', reject)
      },
    )
    const timer = setTimeout(() => req.destroy(new Error(`timeout after ${TIMEOUT_MS} ms`)), TIMEOUT_MS)
    req.on('error', (error) => {
      clearTimeout(timer)
      reject(error)
    })
    req.end()
  })
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** One retry on a network error or a transient upstream status. */
async function requestWithRetry(target, options) {
  try {
    const response = await rawRequest(target, options)
    if ([429, 502, 503, 504].includes(response.status)) {
      await sleep(2000)
      return await rawRequest(target, options)
    }
    return response
  } catch {
    await sleep(1000)
    return rawRequest(target, options)
  }
}

async function pool(items, size, fn) {
  let next = 0
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) {
        const item = items[next++]
        await fn(item)
      }
    }),
  )
}

/* ------------------------------------------------------------------ */
/* Normalisation                                                       */
/* ------------------------------------------------------------------ */

/**
 * Everything is recorded as if it had been served from the canonical site,
 * so a localhost candidate and the live baseline speak the same URLs.
 */
function makeContext(origin, site) {
  const originUrl = new URL(origin)
  const siteUrl = new URL(site)
  const internalHosts = new Set([
    originUrl.host,
    siteUrl.host,
    `www.${siteUrl.host.replace(/^www\./, '')}`,
  ])
  const sameAsSite = originUrl.origin === siteUrl.origin
  return {
    origin: originUrl.origin,
    site: siteUrl.origin,
    siteHost: siteUrl.host.replace(/^www\./, ''),
    sameAsSite,
    internalHosts,
    /** A URL string, resolved against `base`, rewritten from origin to site. */
    toSite(value, base) {
      if (value == null || value === '') return value ?? null
      let url
      try {
        url = new URL(value, base ?? originUrl.origin)
      } catch {
        return value
      }
      if (url.origin === originUrl.origin) {
        const rewritten = new URL(url.pathname + url.search + url.hash, siteUrl.origin)
        return rewritten.href
      }
      return url.href
    },
    /** The path of an internal URL, or null for an external one. */
    internalPath(value, base) {
      let url
      try {
        url = new URL(value, base)
      } catch {
        return null
      }
      if (!/^https?:$/.test(url.protocol) || !internalHosts.has(url.host)) return null
      return url.pathname + url.search
    },
    /** Textual bodies name the origin they were served from; name the site. */
    rewriteText(text) {
      if (sameAsSite || !text) return text
      return text.split(originUrl.origin).join(siteUrl.origin)
    },
  }
}

function sortKeys(value) {
  if (Array.isArray(value)) return value.map(sortKeys)
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, sortKeys(value[key])]),
    )
  }
  return value
}

const NAMED_ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', rsquo: '’', lsquo: '‘',
  rdquo: '”', ldquo: '“', laquo: '«', raquo: '»', hellip: '…', ndash: '–', mdash: '—',
  middot: '·', eacute: 'é', egrave: 'è', ecirc: 'ê', agrave: 'à', acirc: 'â', ccedil: 'ç',
  ocirc: 'ô', ucirc: 'û', ugrave: 'ù', icirc: 'î', iuml: 'ï', euml: 'ë', Eacute: 'É',
  Agrave: 'À', Ccedil: 'Ç', euro: '€', copy: '©', reg: '®', trade: '™', times: '×', thinsp: '\u2009',
  nnbsp: '\u202f', shy: '',
}

function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === '#') {
      const n = code[1] === 'x' || code[1] === 'X' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)
      return Number.isFinite(n) ? String.fromCodePoint(n) : match
    }
    return NAMED_ENTITIES[code] ?? NAMED_ENTITIES[code.toLowerCase()] ?? match
  })
}

/** Whitespace of any kind, including the French narrow no-break space, counts as one space. */
const squash = (text) =>
  text == null ? null : text.normalize('NFC').replace(/[\s\u00a0\u202f\u2009\u200b]+/g, ' ').trim()

const mediaType = (contentType) => (contentType ? contentType.split(';')[0].trim().toLowerCase() : null)

/* ------------------------------------------------------------------ */
/* Parsers                                                             */
/* ------------------------------------------------------------------ */

function parseAttributes(source) {
  const attrs = {}
  const pattern = /([^\s=/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g
  let match
  while ((match = pattern.exec(source))) {
    const name = match[1].toLowerCase()
    if (name in attrs) continue
    attrs[name] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? '')
  }
  return attrs
}

function stripTags(html) {
  return squash(decodeEntities(html.replace(/<[^>]*>/g, ' ')))
}

/** RFC 8288 Link header, as a sorted list of `{ href, rel, type }`. */
function parseLinkHeader(value, ctx, base) {
  if (!value) return []
  const entries = []
  const pattern = /<([^>]*)>\s*((?:;\s*[^;,]+=?(?:"[^"]*"|[^;,]*))*)/g
  let match
  while ((match = pattern.exec(value))) {
    const params = {}
    for (const part of match[2].split(';')) {
      const [key, ...rest] = part.split('=')
      if (!key.trim()) continue
      params[key.trim().toLowerCase()] = rest.join('=').trim().replace(/^"|"$/g, '')
    }
    entries.push({ href: ctx.toSite(match[1], base), rel: params.rel ?? null, type: params.type ?? null })
  }
  return entries.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))
}

function parseHtml(rawHtml, pageUrl, ctx) {
  let html = rawHtml.replace(/<!--[\s\S]*?-->/g, '')
  const scripts = []
  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi, (_, attrs, content) => {
    scripts.push({ attrs: parseAttributes(attrs), content })
    return ' '
  })
  html = html
    .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, ' ')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript\s*>/gi, ' ')
    .replace(/<template\b[^>]*>[\s\S]*?<\/template\s*>/gi, ' ')
  const withoutSvg = html.replace(/<svg\b[^>]*>[\s\S]*?<\/svg\s*>/gi, ' ')

  const htmlTag = /<html\b([^>]*)>/i.exec(html)
  const lang = htmlTag ? (parseAttributes(htmlTag[1]).lang ?? null) : null

  const titles = [...withoutSvg.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/gi)].map((m) => stripTags(m[1]))

  const meta = []
  const links = []
  const anchors = []
  for (const match of withoutSvg.matchAll(/<(meta|link|a)\b([^>]*)>/gi)) {
    const attrs = parseAttributes(match[2])
    const tag = match[1].toLowerCase()
    if (tag === 'meta') meta.push(attrs)
    else if (tag === 'link') links.push(attrs)
    else if (attrs.href !== undefined) anchors.push(attrs.href)
  }

  const metaContent = (name) =>
    meta.filter((m) => (m.name ?? m.property ?? '').toLowerCase() === name).map((m) => m.content ?? '')
  const descriptions = metaContent('description')
  const robots = [...metaContent('robots'), ...metaContent('googlebot')].map((v) => v.toLowerCase())

  const social = {}
  for (const m of meta) {
    const key = (m.property ?? m.name ?? '').toLowerCase()
    if (!key.startsWith('og:') && !key.startsWith('twitter:')) continue
    let value = m.content ?? ''
    if (/(:url|:image|:image:url|:image:secure_url|:video|:audio)$/.test(key) || key === 'twitter:image') {
      value = ctx.toSite(value, pageUrl)
    }
    ;(social[key] ??= []).push(value)
  }

  const rels = (attrs) => (attrs.rel ?? '').toLowerCase().split(/\s+/).filter(Boolean)
  const canonical = links.filter((l) => rels(l).includes('canonical')).map((l) => ctx.toSite(l.href, pageUrl))
  const hreflang = {}
  const alternates = []
  for (const l of links) {
    if (!rels(l).includes('alternate')) continue
    if (l.hreflang) {
      const tag = l.hreflang.toLowerCase()
      hreflang[tag] = hreflang[tag] ? [].concat(hreflang[tag], ctx.toSite(l.href, pageUrl)) : ctx.toSite(l.href, pageUrl)
    } else {
      alternates.push({ type: (l.type ?? '').toLowerCase() || null, href: ctx.toSite(l.href, pageUrl) })
    }
  }
  const icons = links
    .filter((l) => rels(l).some((r) => /icon|manifest/.test(r)))
    .map((l) => ({ rel: rels(l).join(' '), href: ctx.toSite(l.href, pageUrl), type: l.type ?? null, sizes: l.sizes ?? null }))
    .sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))

  const headings = (level) =>
    [...withoutSvg.matchAll(new RegExp(`<h${level}\\b[^>]*>([\\s\\S]*?)<\\/h${level}\\s*>`, 'gi'))].map((m) =>
      stripTags(m[1]),
    )

  const jsonLd = scripts
    .filter((s) => (s.attrs.type ?? '').toLowerCase() === 'application/ld+json')
    .map((s) => {
      const raw = ctx.rewriteText(s.content.trim())
      try {
        return sortKeys(JSON.parse(raw))
      } catch (error) {
        return { '@parseError': String(error.message), '@raw': raw.slice(0, 2000) }
      }
    })

  const internal = new Set()
  const external = new Set()
  for (const href of anchors) {
    if (/^(mailto|tel|javascript|data):/i.test(href.trim())) continue
    const internalPath = ctx.internalPath(href.trim(), pageUrl)
    if (internalPath !== null) internal.add(internalPath)
    else {
      try {
        external.add(new URL(href.trim(), pageUrl).href)
      } catch {
        /* Not a URL at all; ignore. */
      }
    }
  }

  const bodyStart = withoutSvg.search(/<body\b/i)
  const visible = stripTags(bodyStart >= 0 ? withoutSvg.slice(bodyStart) : withoutSvg) ?? ''
  const wordCount = (visible.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? []).length

  return {
    lang,
    title: titles[0] ?? null,
    titleCount: titles.length,
    description: descriptions[0] ?? null,
    descriptionCount: descriptions.length,
    robots: robots.length ? robots.join(', ') : null,
    canonical,
    hreflang: sortKeys(hreflang),
    alternates: alternates.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b))),
    rss: alternates
      .filter((a) => a.type === 'application/rss+xml' || a.type === 'application/atom+xml')
      .map((a) => a.href),
    social: sortKeys(social),
    icons,
    h1: headings(1),
    h2: headings(2),
    links: [...internal].sort(),
    externalLinks: [...external].sort(),
    jsonLd,
    wordCount,
  }
}

/** A deliberately small YAML subset: what the markdown handlers emit. */
function parseFrontMatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text)
  if (!match) return { frontMatter: null, body: text }
  const frontMatter = {}
  let lastKey = null
  for (const line of match[1].split(/\r?\n/)) {
    const item = /^\s+-\s+(.*)$/.exec(line)
    if (item && lastKey) {
      if (!Array.isArray(frontMatter[lastKey])) frontMatter[lastKey] = []
      frontMatter[lastKey].push(yamlScalar(item[1]))
      continue
    }
    const pair = /^([^:#\s][^:]*):\s*(.*)$/.exec(line)
    if (!pair) continue
    lastKey = pair[1].trim()
    frontMatter[lastKey] = pair[2] === '' ? null : yamlScalar(pair[2])
  }
  return { frontMatter: sortKeys(frontMatter), body: text.slice(match[0].length) }
}

function yamlScalar(value) {
  const trimmed = value.trim()
  if (/^(".*"|\[.*\]|\{.*\}|-?\d+(\.\d+)?|true|false|null)$/.test(trimmed)) {
    try {
      return JSON.parse(trimmed)
    } catch {
      /* fall through */
    }
  }
  return trimmed.replace(/^'(.*)'$/, '$1')
}

/** Internal links in a markdown or llms.txt body. */
function markdownLinks(text, pageUrl, ctx) {
  const found = new Set()
  const patterns = [/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g, /<(https?:\/\/[^>\s]+)>/g, /^\[[^\]]+\]:\s*(\S+)/gm]
  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) {
      const p = ctx.internalPath(match[1], pageUrl)
      if (p !== null) found.add(p)
    }
  }
  return [...found].sort()
}

function parseSitemap(xml, ctx) {
  const entries = []
  for (const block of xml.matchAll(/<url>([\s\S]*?)<\/url>/gi)) {
    const pick = (tag) => {
      const m = new RegExp(`<${tag}>\\s*([\\s\\S]*?)\\s*</${tag}>`, 'i').exec(block[1])
      return m ? decodeEntities(m[1]) : null
    }
    const alternates = {}
    for (const link of block[1].matchAll(/<xhtml:link\b([^>]*)\/?>/gi)) {
      const attrs = parseAttributes(link[1])
      if (attrs.hreflang) alternates[attrs.hreflang.toLowerCase()] = ctx.toSite(attrs.href)
    }
    entries.push({
      loc: ctx.toSite(pick('loc')),
      lastmod: pick('lastmod'),
      changefreq: pick('changefreq'),
      priority: pick('priority'),
      alternates: sortKeys(alternates),
    })
  }
  return entries.sort((a, b) => a.loc.localeCompare(b.loc))
}

function textKind(contentType) {
  const type = mediaType(contentType)
  if (!type) return 'other'
  if (type === 'text/html' || type === 'application/xhtml+xml') return 'html'
  if (type === 'text/markdown' || type === 'text/x-markdown') return 'markdown'
  if (type.startsWith('text/') || /(xml|json)$/.test(type)) return 'text'
  return 'other'
}

/* ------------------------------------------------------------------ */
/* Snapshot                                                            */
/* ------------------------------------------------------------------ */

const isEnglish = (p) => p === '/en' || p.startsWith('/en/')
const markdownAddress = (p) => (p === '/' ? '/index.md' : `${p.replace(/\/$/, '')}.md`)

function requestFor(mode, p, sources) {
  return { key: `${mode} ${p}`, mode, path: p, sources: new Set(sources) }
}

/** The request modes a page path is probed with. */
function pageRequests(p, source) {
  const requests = [requestFor('plain', p, [source]), requestFor('markdown', p, [source])]
  if (isEnglish(p)) requests.push(requestFor('cookie-fr', p, [source]))
  else requests.push(requestFor('browser-en', p, [source]), requestFor('fetch', p, [source]))
  return requests
}

function headersFor(mode) {
  switch (mode) {
    case 'markdown':
      return { accept: MARKDOWN_ACCEPT }
    case 'browser-en':
      return { accept: HTML_ACCEPT, 'accept-language': 'en', 'sec-fetch-dest': 'document', 'sec-fetch-mode': 'navigate' }
    case 'cookie-fr':
      return { accept: HTML_ACCEPT, 'accept-language': 'en', cookie: 'locale=fr', 'sec-fetch-dest': 'document', 'sec-fetch-mode': 'navigate' }
    case 'fetch':
      /* What Node's fetch (undici) sends when told nothing, which is how a
         good share of agents and LLM tools arrive: Accept-Language `*`. */
      return { accept: '*/*', 'accept-language': '*', 'sec-fetch-mode': 'cors' }
    default:
      return { accept: HTML_ACCEPT }
  }
}

async function fetchRecord(req, ctx) {
  let target = ctx.origin + req.path
  let host
  if (req.mode === 'www') {
    const wwwHost = `www.${ctx.siteHost}`
    if (ctx.sameAsSite) target = `${new URL(ctx.site).protocol}//${wwwHost}${req.path}`
    else host = wwwHost
  }
  const record = {
    key: req.key,
    mode: req.mode,
    path: req.path,
    url: ctx.toSite(req.path),
    sources: [...req.sources].sort(),
  }
  let response
  try {
    response = await requestWithRetry(target, { host, headers: headersFor(req.mode) })
  } catch (error) {
    record.error = String(error?.message ?? error)
    return record
  }
  const h = response.headers
  const pick = (name) => (h[name] === undefined ? null : Array.isArray(h[name]) ? h[name].join(', ') : String(h[name]))
  record.status = response.status
  record.headers = {
    'content-type': pick('content-type'),
    location: pick('location'),
    link: pick('link'),
    vary: pick('vary'),
    'cache-control': pick('cache-control'),
    'x-robots-tag': pick('x-robots-tag'),
  }
  record.location = record.headers.location ? ctx.toSite(record.headers.location, target) : null
  record.linkHeader = parseLinkHeader(ctx.rewriteText(record.headers.link ?? ''), ctx, ctx.site + req.path)
  if (response.truncated) record.truncated = true

  const isRedirect = response.status >= 300 && response.status < 400
  const kind = textKind(record.headers['content-type'])
  record.kind = kind
  if (isRedirect) return record

  const pageUrl = ctx.origin + req.path
  if (kind === 'html') {
    record.html = parseHtml(response.body.toString('utf8'), pageUrl, ctx)
  } else if (kind === 'markdown' || kind === 'text') {
    const text = ctx.rewriteText(response.body.toString('utf8'))
    record.body = text.length > MAX_TEXT ? text.slice(0, MAX_TEXT) : text
    if (text.length > MAX_TEXT) record.bodyTruncated = true
    if (kind === 'markdown' || req.path.endsWith('.md')) {
      const { frontMatter } = parseFrontMatter(text)
      record.frontMatter = frontMatter
    }
    if (kind === 'markdown' || req.path === '/llms.txt') record.links = markdownLinks(text, pageUrl, ctx)
    if (req.path === '/sitemap.xml' && response.status === 200) record.sitemap = parseSitemap(text, ctx)
  } else {
    record.bytes = response.body.length
  }
  return record
}

/** Every internal path a record points at, with what kind of reference it is. */
function referencesOf(record) {
  const refs = []
  const add = (kind, value) => {
    if (!value) return
    try {
      const url = new URL(value, record.url)
      refs.push({ kind, path: url.pathname + url.search, href: url.href })
    } catch {
      /* ignore */
    }
  }
  if (record.html) {
    for (const p of record.html.links) refs.push({ kind: 'link', path: p })
    for (const c of record.html.canonical) add('canonical', c)
    for (const v of Object.values(record.html.hreflang)) for (const href of [].concat(v)) add('hreflang', href)
    for (const a of record.html.alternates) add(`alternate ${a.type ?? ''}`.trim(), a.href)
    for (const i of record.html.icons) add('icon', i.href)
    for (const img of [...(record.html.social['og:image'] ?? []), ...(record.html.social['twitter:image'] ?? [])]) {
      add('og:image', img)
    }
  }
  for (const p of record.links ?? []) refs.push({ kind: 'link', path: p })
  for (const l of record.linkHeader ?? []) add(`Link ${l.rel}`, l.href)
  return refs
}

async function snapshot(origin, outFile, flags) {
  const site = typeof flags.site === 'string' ? flags.site : DEFAULT_SITE
  const ctx = makeContext(origin, site)
  const started = Date.now()
  const requests = new Map()
  const add = (req) => {
    const existing = requests.get(req.key)
    if (existing) for (const s of req.sources) existing.sources.add(s)
    else requests.set(req.key, req)
  }

  /* The sitemap first: its locs are the URL set, rewritten to this origin. */
  const sitemapRecord = await fetchRecord(requestFor('plain', '/sitemap.xml', ['file']), ctx)
  const sitemapPaths = []
  if (sitemapRecord.sitemap) {
    for (const { loc } of sitemapRecord.sitemap) {
      try {
        sitemapPaths.push(new URL(loc).pathname)
      } catch {
        /* a broken loc shows up in the compare */
      }
    }
  } else {
    console.error(`warning: no sitemap at ${origin}/sitemap.xml (status ${sitemapRecord.status ?? sitemapRecord.error})`)
  }

  for (const p of sitemapPaths) {
    for (const req of pageRequests(p, 'sitemap')) add(req)
    add(requestFor('plain', markdownAddress(p), ['sitemap-md']))
  }
  for (const p of EXTRA_PAGES) for (const req of pageRequests(p, 'extra')) add(req)
  for (const p of EXTRA_FILES) add(requestFor('plain', p, ['file']))
  for (const p of WWW_PATHS) add(requestFor('www', p, ['www']))

  if (typeof flags.include === 'string') {
    const other = JSON.parse(await fs.readFile(flags.include, 'utf8'))
    for (const rec of Object.values(other.results)) add(requestFor(rec.mode, rec.path, ['include']))
  }

  const results = new Map()
  let done = 0
  const run = async (list) => {
    await pool(list, CONCURRENCY, async (req) => {
      const record =
        req.key === sitemapRecord.key ? { ...sitemapRecord, sources: [...req.sources].sort() } : await fetchRecord(req, ctx)
      results.set(req.key, record)
      if (++done % 25 === 0) process.stderr.write(`  ${done} requests\n`)
    })
  }
  process.stderr.write(`snapshot ${ctx.origin} (as ${ctx.site}): ${sitemapPaths.length} sitemap URLs\n`)
  await run([...requests.values()])

  /* Then whatever the pages point at that is not yet known, until closure. */
  let discovered = 0
  for (;;) {
    const fresh = new Map()
    for (const record of results.values()) {
      for (const ref of referencesOf(record)) {
        const p = ref.path.split('#')[0]
        const key = `plain ${p}`
        if (!p || requests.has(key) || fresh.has(key)) continue
        fresh.set(key, requestFor('plain', p, ['discovered']))
      }
    }
    if (fresh.size === 0 || discovered >= MAX_DISCOVERED) break
    const batch = [...fresh.values()].slice(0, MAX_DISCOVERED - discovered)
    discovered += batch.length
    for (const req of batch) requests.set(req.key, req)
    await run(batch)
  }

  const ordered = Object.fromEntries([...results.entries()].sort(([a], [b]) => compareKeys(a, b)))
  const snapshotData = {
    meta: {
      tool: TOOL,
      version: VERSION,
      origin: ctx.origin,
      site: ctx.site,
      takenAt: new Date().toISOString(),
      node: process.version,
      sitemapUrls: sitemapPaths.length,
      requests: results.size,
      discovered,
      durationMs: Date.now() - started,
    },
    results: ordered,
  }
  await fs.mkdir(path.dirname(path.resolve(outFile)), { recursive: true })
  await fs.writeFile(outFile, `${JSON.stringify(snapshotData, null, 2)}\n`)
  for (const agent of Object.values(agents)) agent.destroy()

  console.log(
    `wrote ${outFile}: ${results.size} requests (${sitemapPaths.length} sitemap URLs, ${discovered} discovered) in ${(
      (Date.now() - started) /
      1000
    ).toFixed(1)} s`,
  )
  printObservations(snapshotData)
}

const MODE_ORDER = ['plain', 'markdown', 'browser-en', 'fetch', 'cookie-fr', 'www', 'ref']
function compareKeys(a, b) {
  const [ma, ...pa] = a.split(' ')
  const [mb, ...pb] = b.split(' ')
  const byPath = pa.join(' ').localeCompare(pb.join(' '))
  return byPath || MODE_ORDER.indexOf(ma) - MODE_ORDER.indexOf(mb)
}

/** A short lint of one snapshot: things worth knowing before comparing. */
function printObservations(snap) {
  const results = snap.results
  const statusCounts = {}
  for (const r of Object.values(results)) {
    const k = `${r.mode} ${r.status ?? 'ERR'}`
    statusCounts[k] = (statusCounts[k] ?? 0) + 1
  }
  const notes = []
  const sitemapLocs = new Set((results['plain /sitemap.xml']?.sitemap ?? []).map((e) => e.loc))
  for (const r of Object.values(results)) {
    if (r.error) notes.push(`${r.key}: network error ${r.error}`)
    if (r.mode !== 'plain' || r.status !== 200) continue
    if (r.html) {
      const h = r.html
      if (r.sources.includes('sitemap')) {
        if (!h.canonical.length) notes.push(`${r.path}: no canonical`)
        else if (h.canonical[0] !== r.url) notes.push(`${r.path}: canonical points elsewhere (${h.canonical[0]})`)
        if (!Object.keys(h.hreflang).length) notes.push(`${r.path}: no hreflang alternates`)
        if (!h.description) notes.push(`${r.path}: no meta description`)
        if (h.h1.length !== 1) notes.push(`${r.path}: ${h.h1.length} h1`)
        if (h.titleCount !== 1) notes.push(`${r.path}: ${h.titleCount} <title>`)
        if (!h.jsonLd.length) notes.push(`${r.path}: no JSON-LD`)
        if (!h.alternates.some((a) => a.type === 'text/markdown')) notes.push(`${r.path}: no text/markdown alternate`)
        if (h.robots && /noindex/.test(h.robots)) notes.push(`${r.path}: robots meta ${h.robots}`)
      }
      for (const c of h.canonical) {
        if (!sitemapLocs.has(c) && r.sources.includes('sitemap')) notes.push(`${r.path}: canonical ${c} not in sitemap`)
      }
    }
    for (const ref of referencesOf(r)) {
      const target = results[`plain ${ref.path.split('#')[0]}`]
      if (!target) continue
      if (target.status >= 400) notes.push(`${r.path}: ${ref.kind} -> ${ref.path} answers ${target.status}`)
      else if (target.status >= 300 && ref.kind === 'link') {
        notes.push(`${r.path}: link -> ${ref.path} redirects (${target.status} ${target.location})`)
      }
    }
  }
  for (const r of Object.values(results)) {
    if (r.mode === 'browser-en' && r.sources.includes('sitemap') && r.status !== 307) {
      const fr = results[`plain ${r.path}`]
      if (fr?.html?.hreflang?.en) notes.push(`${r.path}: has an English alternate but Accept-Language: en gave ${r.status}`)
    }
    if (r.sources.includes('sitemap-md') && r.status === 200 && !r.linkHeader?.some((l) => l.rel === 'canonical')) {
      notes.push(`${r.path}: markdown without a Link canonical`)
    }
    if (r.sources.includes('sitemap-md') && r.status !== 200) notes.push(`${r.path}: markdown address answers ${r.status}`)
  }
  console.log('\nstatus by mode:')
  for (const [k, n] of Object.entries(statusCounts).sort()) console.log(`  ${k.padEnd(18)} ${n}`)
  const unique = [...new Set(notes)]
  console.log(`\nobservations (${unique.length}):`)
  for (const n of unique.slice(0, 200)) console.log(`  - ${n}`)
  if (unique.length > 200) console.log(`  ... and ${unique.length - 200} more`)
}

/* ------------------------------------------------------------------ */
/* Compare                                                             */
/* ------------------------------------------------------------------ */

const SEVERITIES = ['BLOCKER', 'WARN', 'INFO']

const short = (value, max = 160) => {
  if (value === undefined) return '(absent)'
  const text = typeof value === 'string' ? JSON.stringify(value) : JSON.stringify(value)
  if (text === undefined) return String(value)
  return text.length > max ? `${text.slice(0, max - 1)}…` : text
}
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null)

/** Line-level multiset difference, enough to show what moved. */
function lineDiff(a, b, limit = 6) {
  const count = (lines) => {
    const map = new Map()
    for (const line of lines) map.set(line, (map.get(line) ?? 0) + 1)
    return map
  }
  const la = (a ?? '').split('\n').map((l) => l.trimEnd())
  const lb = (b ?? '').split('\n').map((l) => l.trimEnd())
  const ca = count(lb)
  const cb = count(la)
  const removed = la.filter((l) => {
    const n = ca.get(l) ?? 0
    if (n > 0) {
      ca.set(l, n - 1)
      return false
    }
    return l.trim() !== ''
  })
  const added = lb.filter((l) => {
    const n = cb.get(l) ?? 0
    if (n > 0) {
      cb.set(l, n - 1)
      return false
    }
    return l.trim() !== ''
  })
  const out = []
  for (const l of removed.slice(0, limit)) out.push(`      - ${l.slice(0, 150)}`)
  if (removed.length > limit) out.push(`      - ... ${removed.length - limit} more removed`)
  for (const l of added.slice(0, limit)) out.push(`      + ${l.slice(0, 150)}`)
  if (added.length > limit) out.push(`      + ... ${added.length - limit} more added`)
  return { removed: removed.length, added: added.length, detail: out.join('\n') }
}

/** JSON-LD flattened into nodes, keyed by @id or by @type and ordinal. */
function jsonLdNodes(blocks) {
  const nodes = new Map()
  const ordinals = {}
  const visit = (node) => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) return node.forEach(visit)
    if (node['@graph']) return visit(node['@graph'])
    const type = [].concat(node['@type'] ?? '?').join(',')
    let id = node['@id']
    if (!id) {
      ordinals[type] = (ordinals[type] ?? 0) + 1
      id = `${type}#${ordinals[type]}`
    }
    nodes.set(id, node)
  }
  for (const block of blocks ?? []) visit(block)
  return nodes
}

function flatten(value, prefix = '', out = {}) {
  if (Array.isArray(value)) {
    if (!value.length) out[prefix] = []
    value.forEach((v, i) => flatten(v, `${prefix}[${i}]`, out))
  } else if (value && typeof value === 'object') {
    const keys = Object.keys(value)
    if (!keys.length) out[prefix] = {}
    for (const key of keys) flatten(value[key], prefix ? `${prefix}.${key}` : key, out)
  } else out[prefix] = value
  return out
}

/** A JSON-LD property whose change moves an identity rather than a value. */
const STRUCTURAL_JSONLD = /(^|\.)(@type|@id|url|item|@context)(\[\d+\])?$/

function compareJsonLd(b, c, report) {
  const nb = jsonLdNodes(b)
  const nc = jsonLdNodes(c)
  for (const [id, node] of nb) {
    if (node['@parseError']) continue
    if (!nc.has(id)) {
      report('BLOCKER', `JSON-LD node ${id} (${short(node['@type'])}) missing`)
      continue
    }
    const other = nc.get(id)
    if (other['@parseError']) {
      report('BLOCKER', `JSON-LD does not parse: ${other['@parseError']}`)
      continue
    }
    const types = [node['@type'], other['@type']]
    if (!same(types[0], types[1])) report('BLOCKER', `JSON-LD ${id} @type ${short(types[0])} -> ${short(types[1])}`)
    const isBreadcrumb = [].concat(node['@type']).includes('BreadcrumbList')
    const fb = flatten(node)
    const fc = flatten(other)
    const changed = []
    for (const key of new Set([...Object.keys(fb), ...Object.keys(fc)])) {
      if (key === '@type' || same(fb[key], fc[key])) continue
      const structural = isBreadcrumb || STRUCTURAL_JSONLD.test(key) || /(^|\.)breadcrumb(\.|$)/.test(key)
      changed.push({ key, structural })
    }
    for (const { key } of changed.filter((x) => x.structural)) {
      report('BLOCKER', `JSON-LD ${id} ${key}: ${short(fb[key], 100)} -> ${short(fc[key], 100)}`)
    }
    const values = changed.filter((x) => !x.structural)
    for (const { key } of values.slice(0, 8)) {
      report('WARN', `JSON-LD ${id} ${key}: ${short(fb[key], 100)} -> ${short(fc[key], 100)}`, { text: true })
    }
    if (values.length > 8) report('WARN', `JSON-LD ${id}: ${values.length - 8} more value changes`, { text: true })
  }
  for (const [id, node] of nc) {
    if (node['@parseError']) {
      if (!nb.has(id)) report('BLOCKER', `JSON-LD does not parse: ${node['@parseError']}`)
      continue
    }
    if (!nb.has(id)) report('INFO', `JSON-LD node ${id} (${short(node['@type'])}) added`)
  }
}

function compareSitemap(b, c, report) {
  const mb = new Map((b ?? []).map((e) => [e.loc, e]))
  const mc = new Map((c ?? []).map((e) => [e.loc, e]))
  for (const [loc, entry] of mb) {
    const other = mc.get(loc)
    if (!other) {
      report('BLOCKER', `sitemap loses ${loc}`)
      continue
    }
    if (!same(entry.alternates, other.alternates)) {
      report('BLOCKER', `sitemap ${loc} alternates ${short(entry.alternates, 220)} -> ${short(other.alternates, 220)}`)
    }
    for (const field of ['lastmod', 'priority', 'changefreq']) {
      if (!same(entry[field], other[field])) report('WARN', `sitemap ${loc} ${field} ${short(entry[field])} -> ${short(other[field])}`)
    }
  }
  for (const loc of mc.keys()) if (!mb.has(loc)) report('WARN', `sitemap gains ${loc}`)
}

const normaliseRobots = (text) =>
  (text ?? '')
    .split('\n')
    .map((l) => l.replace(/#.*/, '').trim())
    .filter(Boolean)
    .map((l) => l.replace(/^([^:]+):\s*/, (_, k) => `${k.toLowerCase()}: `))
    .join('\n')

function compareRecords(b, c, report) {
  if (b.error || c.error) {
    if (c.error && !b.error) report('BLOCKER', `request failed: ${c.error}`)
    else if (b.error && !c.error) report('INFO', `baseline request had failed (${b.error}); candidate ${c.status}`)
    return
  }

  if (b.status !== c.status) {
    const permanent = [301, 308]
    const temporary = [302, 303, 307]
    const sameClass =
      (permanent.includes(b.status) && permanent.includes(c.status)) ||
      (temporary.includes(b.status) && temporary.includes(c.status))
    if (sameClass) report('WARN', `status ${b.status} -> ${c.status} (same redirect class, equivalent for crawlers)`)
    else report('BLOCKER', `status ${b.status} -> ${c.status}`)
  }
  if ((b.location || c.location) && !same(b.location, c.location)) {
    report('BLOCKER', `location ${short(b.location)} -> ${short(c.location)}`)
  }

  const tb = mediaType(b.headers['content-type'])
  const tc = mediaType(c.headers['content-type'])
  const isRedirect = (r) => r.status >= 300 && r.status < 400
  if (tb !== tc) {
    /* A redirect's own body type is not something anyone reads. */
    report(isRedirect(b) && isRedirect(c) ? 'INFO' : 'BLOCKER', `content-type ${short(b.headers['content-type'])} -> ${short(c.headers['content-type'])}`)
  } else if (squash(b.headers['content-type']?.toLowerCase().replace(/\s/g, '')) !== squash(c.headers['content-type']?.toLowerCase().replace(/\s/g, ''))) {
    report('WARN', `content-type ${short(b.headers['content-type'])} -> ${short(c.headers['content-type'])}`)
  }

  const canonicalOf = (r) => (r.linkHeader ?? []).filter((l) => l.rel === 'canonical').map((l) => l.href)
  if (!same(canonicalOf(b), canonicalOf(c))) {
    report('BLOCKER', `Link canonical ${short(canonicalOf(b))} -> ${short(canonicalOf(c))}`)
  }
  const otherLinks = (r) => (r.linkHeader ?? []).filter((l) => l.rel !== 'canonical')
  if (!same(otherLinks(b), otherLinks(c))) report('INFO', `Link header ${short(b.headers.link)} -> ${short(c.headers.link)}`)
  if (!same(b.headers['x-robots-tag'], c.headers['x-robots-tag'])) {
    report('BLOCKER', `X-Robots-Tag ${short(b.headers['x-robots-tag'])} -> ${short(c.headers['x-robots-tag'])}`)
  }
  for (const name of ['vary', 'cache-control']) {
    if (!same(b.headers[name], c.headers[name])) report('INFO', `${name} ${short(b.headers[name])} -> ${short(c.headers[name])}`)
  }

  if (b.html && c.html) compareHtml(b.html, c.html, report)
  else if (b.html && !c.html && !isRedirect(c)) report('BLOCKER', `HTML page is no longer HTML (${c.kind})`)

  if (b.body !== undefined && c.body !== undefined) compareBodies(b, c, report)
}

function compareHtml(b, c, report) {
  if (!same(b.lang, c.lang)) report('WARN', `<html lang> ${short(b.lang)} -> ${short(c.lang)}`)

  for (const [field, label] of [
    ['title', 'title'],
    ['description', 'meta description'],
  ]) {
    if (b[field] && !c[field]) report('BLOCKER', `${label} missing (was ${short(b[field])})`)
    else if (!same(squash(b[field]), squash(c[field]))) report('WARN', `${label} ${short(b[field])} -> ${short(c[field])}`, { text: true })
    else if (!same(b[field], c[field])) report('INFO', `${label} whitespace differs`)
  }
  if (b.titleCount !== c.titleCount) report('WARN', `<title> count ${b.titleCount} -> ${c.titleCount}`)
  if (b.descriptionCount !== c.descriptionCount) report('WARN', `meta description count ${b.descriptionCount} -> ${c.descriptionCount}`)

  if (!same(b.robots, c.robots)) report('BLOCKER', `robots meta ${short(b.robots)} -> ${short(c.robots)}`)
  if (!same(b.canonical, c.canonical)) report('BLOCKER', `canonical ${short(b.canonical)} -> ${short(c.canonical)}`)

  for (const tag of new Set([...Object.keys(b.hreflang), ...Object.keys(c.hreflang)])) {
    if (!same(b.hreflang[tag], c.hreflang[tag])) {
      report('BLOCKER', `hreflang ${tag} ${short(b.hreflang[tag])} -> ${short(c.hreflang[tag])}`)
    }
  }

  const alternatesOf = (h) => h.alternates.map((a) => `${a.type} ${a.href}`)
  for (const a of alternatesOf(b)) if (!alternatesOf(c).includes(a)) report('WARN', `alternate link removed: ${a}`)
  for (const a of alternatesOf(c)) if (!alternatesOf(b).includes(a)) report('INFO', `alternate link added: ${a}`)

  for (const key of new Set([...Object.keys(b.social), ...Object.keys(c.social)])) {
    if (same(b.social[key], c.social[key])) continue
    const imageKey = /^(og|twitter):image(:url|:secure_url)?$/.test(key)
    report(imageKey ? 'WARN' : 'INFO', `${key} ${short(b.social[key])} -> ${short(c.social[key])}`, { text: !imageKey })
  }
  if (!same(b.icons, c.icons)) report('INFO', `icons ${short(b.icons, 200)} -> ${short(c.icons, 200)}`)

  const h1b = b.h1.map(squash)
  const h1c = c.h1.map(squash)
  if (h1b.length && !h1c.length) report('BLOCKER', `h1 missing (was ${short(b.h1[0])})`)
  else if (!same(h1b, h1c)) report('WARN', `h1 ${short(b.h1)} -> ${short(c.h1)}`, { text: true })
  if (!same(b.h2.map(squash), c.h2.map(squash))) {
    const removed = b.h2.filter((h) => !c.h2.includes(h))
    const added = c.h2.filter((h) => !b.h2.includes(h))
    report('INFO', `h2 changed: -${removed.length} +${added.length}${removed.length ? ` (removed ${short(removed.slice(0, 3), 200)})` : ''}`, { text: true })
  }

  const lostLinks = b.links.filter((l) => !c.links.includes(l))
  const newLinks = c.links.filter((l) => !b.links.includes(l))
  if (lostLinks.length) report('INFO', `internal links removed (${lostLinks.length}): ${lostLinks.slice(0, 12).join(' ')}`)
  if (newLinks.length) report('INFO', `internal links added (${newLinks.length}): ${newLinks.slice(0, 12).join(' ')}`)
  const lostExternal = b.externalLinks.filter((l) => !c.externalLinks.includes(l))
  if (lostExternal.length) report('INFO', `external links removed: ${lostExternal.slice(0, 8).join(' ')}`)

  if (!same(b.jsonLd, c.jsonLd)) compareJsonLd(b.jsonLd, c.jsonLd, report)

  if (b.wordCount > 0) {
    const ratio = (c.wordCount - b.wordCount) / b.wordCount
    if (ratio < -0.3) report('WARN', `word count ${b.wordCount} -> ${c.wordCount} (${Math.round(ratio * 100)}%)`, { text: true })
    else if (Math.abs(ratio) > 0.1) report('INFO', `word count ${b.wordCount} -> ${c.wordCount} (${Math.round(ratio * 100)}%)`)
  }
}

function compareBodies(b, c, report) {
  const p = b.path
  if (p === '/sitemap.xml' && b.sitemap) {
    compareSitemap(b.sitemap, c.sitemap, report)
    if (b.body !== c.body && same(b.sitemap, c.sitemap)) report('INFO', 'sitemap formatting differs, entries identical')
    return
  }
  if (p === '/robots.txt') {
    if (normaliseRobots(b.body) !== normaliseRobots(c.body)) {
      report('BLOCKER', `robots.txt rules differ\n${lineDiff(normaliseRobots(b.body), normaliseRobots(c.body)).detail}`)
    } else if (b.body !== c.body) report('INFO', 'robots.txt formatting differs')
    return
  }
  if (b.body === c.body) return
  const diff = lineDiff(b.body, c.body)
  if (STRICT_BODIES.has(p)) {
    report('BLOCKER', `${p} body differs (-${diff.removed} +${diff.added} lines)\n${diff.detail}`, { text: p === '/llms.txt' })
    return
  }
  if (b.frontMatter || c.frontMatter) {
    const fb = b.frontMatter ?? {}
    const fc = c.frontMatter ?? {}
    for (const key of new Set([...Object.keys(fb), ...Object.keys(fc)])) {
      if (same(fb[key], fc[key])) continue
      const identity = ['url', 'canonical', 'language', 'lang'].includes(key)
      report(identity ? 'BLOCKER' : 'WARN', `front matter ${key} ${short(fb[key])} -> ${short(fc[key])}`, { text: !identity })
    }
    const bodyB = parseFrontMatter(b.body).body
    const bodyC = parseFrontMatter(c.body).body
    if (bodyB === bodyC) return
    const bodyDiff = lineDiff(bodyB, bodyC)
    if (squash(bodyB) === squash(bodyC)) report('INFO', 'markdown body whitespace differs')
    else report('WARN', `markdown body differs (-${bodyDiff.removed} +${bodyDiff.added} lines)\n${bodyDiff.detail}`, { text: true })
    return
  }
  const label = b.kind === 'markdown' ? 'markdown body' : 'body'
  report('WARN', `${label} differs (-${diff.removed} +${diff.added} lines)\n${diff.detail}`, { text: true })
}

/** References on candidate pages that the candidate itself answers with an error. */
function brokenReferences(baseline, candidate, report) {
  const B = baseline.results
  const C = candidate.results
  const statusIn = (snap, p) => snap[`plain ${p.split('#')[0]}`]?.status
  /* One finding per broken target and severity, filed under the target,
     listing who points at it: a removed page is linked from every footer. */
  const broken = new Map()
  for (const record of Object.values(C)) {
    if (record.mode !== 'plain' || record.status !== 200) continue
    const baselineRefs = new Set(B[record.key] ? referencesOf(B[record.key]).map((r) => `${r.kind} ${r.path}`) : [])
    for (const ref of referencesOf(record)) {
      const target = ref.path.split('#')[0]
      const status = statusIn(C, target)
      if (status !== undefined && status < 400) continue
      let severity = 'INFO'
      let note = ''
      if (status !== undefined) {
        const alreadyBroken = baselineRefs.has(`${ref.kind} ${ref.path}`) && statusIn(B, target) >= 400
        const critical = ['link', 'canonical', 'hreflang'].includes(ref.kind) || ref.kind.startsWith('Link ')
        severity = alreadyBroken || !critical ? 'WARN' : 'BLOCKER'
        if (alreadyBroken) note = ' (already broken on the baseline)'
      }
      const id = `${target}\u0000${severity}\u0000${note}`
      if (!broken.has(id)) broken.set(id, { target, severity, status, note, from: new Map() })
      const entry = broken.get(id)
      if (!entry.from.has(ref.kind)) entry.from.set(ref.kind, new Set())
      entry.from.get(ref.kind).add(record.path)
    }
  }
  for (const { target, severity, status, note, from } of broken.values()) {
    const sources = [...from]
      .map(([kind, pages]) => {
        const list = [...pages].sort()
        return `${kind} from ${list.slice(0, 6).join(' ')}${list.length > 6 ? ` +${list.length - 6} more` : ''}`
      })
      .join('; ')
    const what =
      status === undefined
        ? 'not checked (not in the candidate snapshot)'
        : `answers ${status} on the candidate${note}`
    report(target, 'ref', severity, `referenced but ${what}: ${sources}`)
  }
}

async function compare(baselineFile, candidateFile, flags) {
  const baseline = JSON.parse(await fs.readFile(baselineFile, 'utf8'))
  const candidate = JSON.parse(await fs.readFile(candidateFile, 'utf8'))
  const ignore = typeof flags.ignore === 'string' ? new RegExp(flags.ignore) : null
  const verbose = Boolean(flags.verbose)

  const groups = new Map()
  const add = (p, mode, severity, message, options = {}) => {
    let level = severity
    let note = ''
    if (ignore && options.text && level !== 'INFO' && ignore.test(p)) {
      level = 'INFO'
      note = ' [ignored]'
    }
    if (!groups.has(p)) groups.set(p, [])
    groups.get(p).push({ severity: level, mode, message: message + note })
  }

  const keys = new Set([...Object.keys(baseline.results), ...Object.keys(candidate.results)])
  for (const key of [...keys].sort(compareKeys)) {
    const b = baseline.results[key]
    const c = candidate.results[key]
    const ref = b ?? c
    if (!c) {
      const onlyDiscovered = b.sources.every((s) => s === 'discovered' || s === 'include')
      add(b.path, b.mode, onlyDiscovered ? 'INFO' : 'BLOCKER', `not in the candidate snapshot (baseline: ${b.status ?? b.error}; sources ${b.sources.join(',')})`)
      continue
    }
    if (!b) {
      add(c.path, c.mode, 'INFO', `new on the candidate (${c.status ?? c.error})`)
      continue
    }
    compareRecords(b, c, (severity, message, options) => add(ref.path, ref.mode, severity, message, options))
  }
  brokenReferences(baseline, candidate, add)

  const totals = { BLOCKER: 0, WARN: 0, INFO: 0 }
  const lines = []
  for (const p of [...groups.keys()].sort()) {
    const findings = groups.get(p)
    for (const f of findings) totals[f.severity]++
    const shown = findings
      .filter((f) => verbose || f.severity !== 'INFO')
      .sort((x, y) => SEVERITIES.indexOf(x.severity) - SEVERITIES.indexOf(y.severity) || MODE_ORDER.indexOf(x.mode) - MODE_ORDER.indexOf(y.mode))
    if (!shown.length) continue
    lines.push(`\n${p}`)
    for (const f of shown) lines.push(`  ${f.severity.padEnd(7)} ${f.mode.padEnd(10)} ${f.message}`)
  }

  console.log(`parity: ${baseline.meta.origin} (${baseline.meta.takenAt}) vs ${candidate.meta.origin} (${candidate.meta.takenAt})`)
  console.log(`requests: baseline ${Object.keys(baseline.results).length}, candidate ${Object.keys(candidate.results).length}`)
  if (ignore) console.log(`text-level differences downgraded to INFO for paths matching /${ignore.source}/`)
  console.log(lines.join('\n') || '\nno differences above INFO')
  console.log(`\n${totals.BLOCKER} BLOCKER, ${totals.WARN} WARN, ${totals.INFO} INFO${verbose ? '' : ' (INFO hidden, pass --verbose)'}`)
  return totals.BLOCKER > 0 ? 1 : 0
}
