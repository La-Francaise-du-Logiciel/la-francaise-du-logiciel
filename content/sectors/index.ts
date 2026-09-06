import { avocatsNotaires } from '@/content/sectors/avocats-notaires'
import { btp } from '@/content/sectors/btp'
import { expertsComptables } from '@/content/sectors/experts-comptables'
import { immobilier } from '@/content/sectors/immobilier'
import { industrie } from '@/content/sectors/industrie'
import { negoceDistribution } from '@/content/sectors/negoce-distribution'
import { organismesDeFormation } from '@/content/sectors/organismes-de-formation'
import { locales, type Locale } from '@/lib/locale'
import type { Sector } from '@/lib/sectors'

/**
 * Every métier the site answers for. A new one is a module in this
 * directory plus a line here; the route, the sitemap, llms.txt and the
 * markdown variant all derive from this list.
 */
export const SECTORS: readonly Sector[] = [
  btp,
  industrie,
  negoceDistribution,
  organismesDeFormation,
  expertsComptables,
  avocatsNotaires,
  immobilier,
]

export function sectorsFor(locale: Locale): readonly Sector[] {
  return SECTORS.filter((sector) => sector.locale === locale)
}

export function sectorBySlug(locale: Locale, slug: string): Sector | null {
  return sectorsFor(locale).find((sector) => sector.slug === slug) ?? null
}

export function sectorLocales(): Locale[] {
  return locales.filter((locale) => sectorsFor(locale).length > 0)
}
