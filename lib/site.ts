/**
 * The site's own address, in one place.
 *
 * The apex is the canonical host and `www` 301s to it. Which of the two
 * wins is mostly taste, but the apex is the one already wired to the app,
 * so it is the one that keeps working if the redirect is ever lost.
 *
 * A canonical, a sitemap entry and a JSON-LD `url` all have to name the
 * host that answers directly: pointing any of them at a redirect spends a
 * hop on every crawl. Override per environment with SITE_URL, no trailing
 * slash. NEXT_PUBLIC_SITE_URL is still read, so an environment configured
 * before the move to Astro keeps working.
 *
 * Read at runtime from process.env rather than import.meta.env, so the
 * value comes from the server's environment and this module stays plain
 * TypeScript that the tests can import.
 */
export const SITE_URL =
  process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? 'https://francaisedulogiciel.fr'

/** The canonical host on its own, which is what a Host header carries. */
export const SITE_HOST = new URL(SITE_URL).host

/**
 * A path from lib/routes as an absolute URL. Canonical and alternate
 * links, Open Graph, sitemaps, robots.txt and JSON-LD all name absolute
 * URLs, so they go through here.
 */
export function absoluteUrl(path: string): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`
}

/** Tensel, our own application hosting, which the footer and the
 * sovereignty page point at. */
export const TENSEL_URL = 'https://tensel.eu'

/** Where a first call is booked: a half-hour slot on Cal.com. Linked to,
 * never embedded, so the site still loads nothing from a third party. */
export const BOOKING_URL = 'https://cal.com/vincentwendling/30min'
