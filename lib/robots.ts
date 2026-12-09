import { absoluteUrl } from '@/lib/site'

/**
 * robots.txt.
 *
 * Nothing here is private. Two things are kept out of the crawl because
 * they are second addresses for pages that already have one:
 *
 *  - `/fr` and `/fr/...`, the internal form of every French URL, which the
 *    middleware 308s away. Written as two rules because a bare `/fr` is a
 *    prefix match and would also block any future `/fr…` slug.
 *  - `/api/`, where the markdown handler is also reachable. Agents reach the
 *    markdown through `.md` addresses or Accept negotiation, which stay
 *    open; the handler paths are not meant to be addresses.
 *
 * AI crawlers are welcome and fall under `*` like everyone else.
 *
 * The layout — a blank line closing the group, the Sitemap line last — is
 * the one the site has always served.
 */
export function robotsTxt(): string {
  return [
    'User-Agent: *',
    'Allow: /',
    'Disallow: /fr$',
    'Disallow: /fr/',
    'Disallow: /api/',
    '',
    `Sitemap: ${absoluteUrl('/sitemap.xml')}`,
    '',
  ].join('\n')
}
