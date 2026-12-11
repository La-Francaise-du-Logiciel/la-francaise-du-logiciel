import { ARTICLES, articleLocales, articlesFor } from '@/content/articles'
import { COMPARISONS, comparisonLocales, comparisonsFor } from '@/content/comparisons'
import { LOCATIONS, locationLocales, locationsFor } from '@/content/locations'
import { SECTORS, sectorLocales, sectorsFor } from '@/content/sectors'
import { articlePath, articlesIndexPath, lastModifiedOf } from '@/lib/articles'
import { comparisonPath, comparisonsIndexPath } from '@/lib/comparisons'
import { locationPath, locationsIndexPath } from '@/lib/locations'
import { sectorPath, sectorsIndexPath } from '@/lib/sectors'
import { alternateLanguages, publicPaths, type PublicPageId } from '@/lib/routes'
import { absoluteUrl } from '@/lib/site'

/**
 * The sitemap, generated from the route map and the registries.
 *
 * Both languages are listed as their own entries, each carrying the full
 * hreflang set, which is what tells a crawler the two are translations
 * rather than duplicates. The REDIRECTS stubs are excluded by publicPaths.
 */
export type SitemapEntry = {
  url: string
  lastModified?: Date
  priority: number
  alternates?: { languages: Record<string, string> }
}

/** Home is the entry point; the legal pages are not what anyone came for. */
const PRIORITY: Partial<Record<PublicPageId, number>> = {
  home: 1,
  mentionsLegales: 0.3,
  confidentialite: 0.3,
}

/** An ISO day as a Date, pinned to midnight UTC. */
function day(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`)
}

export function sitemapEntries(): SitemapEntry[] {
  /* The catalogue pages carry no date of their own, so they go out without
     a lastModified. Stamping them with the build time would announce every
     page as changed on every deploy, and a crawler that catches the date
     lying stops trusting it for the pages whose dates are real. */
  const pages: SitemapEntry[] = publicPaths().map(({ id, path }) => ({
    url: absoluteUrl(path),
    priority: PRIORITY[id] ?? 0.7,
    alternates: {
      languages: Object.fromEntries(
        Object.entries(alternateLanguages(id)).map(([tag, target]) => [tag, absoluteUrl(target)]),
      ),
    },
  }))

  /* The articles carry their own dates, so their lastModified means it. */
  const indexes: SitemapEntry[] = articleLocales().map((locale) => ({
    url: absoluteUrl(articlesIndexPath(locale)),
    lastModified: day(lastModifiedOf(articlesFor(locale)[0])),
    priority: 0.7,
  }))

  const articles: SitemapEntry[] = ARTICLES.map((article) => ({
    url: absoluteUrl(articlePath(article)),
    lastModified: day(lastModifiedOf(article)),
    priority: 0.6,
  }))

  const locations: SitemapEntry[] = LOCATIONS.map((location) => ({
    url: absoluteUrl(locationPath(location)),
    lastModified: day(lastModifiedOf(location)),
    priority: 0.6,
  }))

  const sectors: SitemapEntry[] = SECTORS.map((sector) => ({
    url: absoluteUrl(sectorPath(sector)),
    lastModified: day(lastModifiedOf(sector)),
    priority: 0.6,
  }))

  const comparisons: SitemapEntry[] = COMPARISONS.map((comparison) => ({
    url: absoluteUrl(comparisonPath(comparison)),
    lastModified: day(lastModifiedOf(comparison)),
    priority: 0.6,
  }))

  /* An index moves when the newest page under it does. */
  const newest = (dated: readonly { published: string; updated?: string }[]) =>
    day(dated.map(lastModifiedOf).sort().at(-1)!)

  const landingIndexes: SitemapEntry[] = [
    ...locationLocales().map((locale) => ({
      url: absoluteUrl(locationsIndexPath(locale)),
      lastModified: newest(locationsFor(locale)),
      priority: 0.6,
    })),
    ...sectorLocales().map((locale) => ({
      url: absoluteUrl(sectorsIndexPath(locale)),
      lastModified: newest(sectorsFor(locale)),
      priority: 0.6,
    })),
    ...comparisonLocales().map((locale) => ({
      url: absoluteUrl(comparisonsIndexPath(locale)),
      lastModified: newest(comparisonsFor(locale)),
      priority: 0.6,
    })),
  ]

  return [...pages, ...indexes, ...articles, ...landingIndexes, ...locations, ...sectors, ...comparisons]
}

/**
 * The entries as XML, byte for byte the serialisation the site has always
 * served: one element per line, no indentation, the xhtml namespace only
 * when an entry carries alternates, and dates as full ISO timestamps.
 */
export function sitemapXml(entries: SitemapEntry[] = sitemapEntries()): string {
  const hasAlternates = entries.some(
    (entry) => Object.keys(entry.alternates?.languages ?? {}).length > 0,
  )

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'
  xml += hasAlternates ? ' xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' : '>\n'

  for (const entry of entries) {
    xml += '<url>\n'
    xml += `<loc>${entry.url}</loc>\n`
    for (const [language, href] of Object.entries(entry.alternates?.languages ?? {})) {
      xml += `<xhtml:link rel="alternate" hreflang="${language}" href="${href}" />\n`
    }
    if (entry.lastModified) xml += `<lastmod>${entry.lastModified.toISOString()}</lastmod>\n`
    xml += `<priority>${entry.priority}</priority>\n`
    xml += '</url>\n'
  }

  xml += '</urlset>\n'
  return xml
}
