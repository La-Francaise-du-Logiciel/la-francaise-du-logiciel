import { agenceWeb } from '@/content/comparisons/agence-web'
import { esn } from '@/content/comparisons/esn'
import { freelance } from '@/content/comparisons/freelance'
import { recruterUnDeveloppeur } from '@/content/comparisons/recruter-un-developpeur'
import type { Comparison } from '@/lib/comparisons'
import { locales, type Locale } from '@/lib/locale'

/**
 * Every alternative the site compares the subscription with. A new one is
 * a module in this directory plus a line here; the route, the sitemap,
 * llms.txt and the markdown variant all derive from this list.
 */
export const COMPARISONS: readonly Comparison[] = [agenceWeb, freelance, esn, recruterUnDeveloppeur]

export function comparisonsFor(locale: Locale): readonly Comparison[] {
  return COMPARISONS.filter((comparison) => comparison.locale === locale)
}

export function comparisonBySlug(locale: Locale, slug: string): Comparison | null {
  return comparisonsFor(locale).find((comparison) => comparison.slug === slug) ?? null
}

export function comparisonLocales(): Locale[] {
  return locales.filter((locale) => comparisonsFor(locale).length > 0)
}
