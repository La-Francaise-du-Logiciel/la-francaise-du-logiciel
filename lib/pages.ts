import { articleBySlug, articlesFor } from '@/content/articles'
import { comparisonBySlug, comparisonsFor } from '@/content/comparisons'
import { locationBySlug, locationsFor } from '@/content/locations'
import { sectorBySlug, sectorsFor } from '@/content/sectors'
import { ARTICLES_BASE, type Article } from '@/lib/articles'
import { COMPARISONS_BASE, type Comparison } from '@/lib/comparisons'
import { locales, type Locale } from '@/lib/locale'
import { LOCATIONS_BASE, type Location } from '@/lib/locations'
import { isCataloguePage, pageIdOf, path, redirectTargetOf, type CataloguePageId } from '@/lib/routes'
import { SECTORS_BASE, type Sector } from '@/lib/sectors'

/**
 * Which page a public path is, or null when it is none.
 *
 * One function rather than one route file per language: French paths are
 * unprefixed, English ones sit under /en with translated slugs, so the
 * folder names cannot carry the structure. src/pages/[...path].astro asks
 * here and renders the matching view; null renders the 404.
 *
 * Only what exists resolves: a page in the route map, an article, place,
 * métier or comparison in its registry, and a section index only in a locale with
 * something under it — `/en/articles` stays a 404 until the first English
 * article exists, since announcing an empty section would be worse than
 * announcing nothing.
 */
export type PageRoute =
  | { kind: 'home'; locale: Locale }
  | { kind: 'catalogue'; locale: Locale; id: CataloguePageId }
  | { kind: 'articles'; locale: Locale }
  | { kind: 'article'; locale: Locale; article: Article }
  | { kind: 'locations'; locale: Locale }
  | { kind: 'location'; locale: Locale; location: Location }
  | { kind: 'sectors'; locale: Locale }
  | { kind: 'sector'; locale: Locale; sector: Sector }
  | { kind: 'comparisons'; locale: Locale }
  | { kind: 'comparison'; locale: Locale; comparison: Comparison }
  /** A REDIRECTS stub: the page moved, permanently. */
  | { kind: 'redirect'; location: string }

export function resolvePage(pathname: string): PageRoute | null {
  for (const locale of locales) {
    const section = sectionPage(pathname, locale)
    if (section !== undefined) return section
  }

  const id = pageIdOf(pathname)
  if (id === null) return null

  /* pageIdOf ignores which language the path is written in; this does not. */
  const locale = locales.find((code) => path(id, code) === pathname)
  if (!locale) return null

  if (id === 'home') return { kind: 'home', locale }

  const redirect = redirectTargetOf(id)
  if (redirect) {
    const target = path(redirect.to, locale)
    return { kind: 'redirect', location: redirect.anchor ? `${target}#${redirect.anchor}` : target }
  }

  return isCataloguePage(id) ? { kind: 'catalogue', locale, id } : null
}

/**
 * A path under one of the registry-backed sections: the PageRoute, null
 * for a path in the section that names nothing, or undefined when the path
 * is not in the section at all.
 */
function sectionPage(pathname: string, locale: Locale): PageRoute | null | undefined {
  const slugIn = (base: string) => {
    if (pathname === base) return ''
    if (!pathname.startsWith(`${base}/`)) return undefined
    const slug = pathname.slice(base.length + 1)
    return slug && !slug.includes('/') ? slug : null
  }

  const article = slugIn(ARTICLES_BASE[locale])
  if (article === '') return articlesFor(locale).length ? { kind: 'articles', locale } : null
  if (article) {
    const found = articleBySlug(locale, article)
    return found ? { kind: 'article', locale, article: found } : null
  }
  if (article === null) return null

  const location = slugIn(LOCATIONS_BASE[locale])
  if (location === '') return locationsFor(locale).length ? { kind: 'locations', locale } : null
  if (location) {
    const found = locationBySlug(locale, location)
    return found ? { kind: 'location', locale, location: found } : null
  }
  if (location === null) return null

  const sector = slugIn(SECTORS_BASE[locale])
  if (sector === '') return sectorsFor(locale).length ? { kind: 'sectors', locale } : null
  if (sector) {
    const found = sectorBySlug(locale, sector)
    return found ? { kind: 'sector', locale, sector: found } : null
  }
  if (sector === null) return null

  const comparison = slugIn(COMPARISONS_BASE[locale])
  if (comparison === '') return comparisonsFor(locale).length ? { kind: 'comparisons', locale } : null
  if (comparison) {
    const found = comparisonBySlug(locale, comparison)
    return found ? { kind: 'comparison', locale, comparison: found } : null
  }
  if (comparison === null) return null

  return undefined
}
