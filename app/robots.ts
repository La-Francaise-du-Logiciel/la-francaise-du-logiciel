import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/site'

/**
 * Nothing here is private. Two things are kept out of the crawl because
 * they are second addresses for pages that already have one:
 *
 *  - `/fr` and `/fr/...`, the internal form of every French URL, which the
 *    proxy 308s away. Written as two rules because a bare `/fr` is a
 *    prefix match and would also block any future `/fr…` slug.
 *  - `/api/`, where the markdown handlers live. Agents reach the markdown
 *    through `.md` addresses or Accept negotiation, which stay open; the
 *    handler paths behind the rewrite are not meant to be addresses.
 *
 * AI crawlers are welcome and fall under `*` like everyone else.
 */
export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/fr$', '/fr/', '/api/'],
    },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
