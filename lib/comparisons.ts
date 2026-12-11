import type { Locale } from '@/lib/locale'
import type { FaqItem, Section } from '@/lib/markdown/render'

/**
 * The comparison pages, one per other way of getting software built: an
 * agency, a freelancer, a consultancy on day rates, a hire. The third
 * landing-page family, beside lib/locations.ts and lib/sectors.ts, at its
 * own base path. Content in content/comparisons/, one module per
 * alternative, outside the catalogues; route, metadata, sitemap, llms.txt
 * and markdown variant derive from the registry.
 *
 * No catalogue imports here either, so the middleware can read
 * COMPARISONS_BASE without dragging copy into the middleware.
 */

export const COMPARISONS_BASE = {
  fr: '/comparer',
  en: '/en/comparer',
} as const satisfies Record<Locale, string>

export type Comparison = {
  /** The last path segment, kebab-case, stable once published. */
  slug: string
  locale: Locale
  /** The alternative as a short noun: `Agence web`, `Freelance`. The
      footer and the sibling links print it. */
  name: string
  /** The search-result title, without the H1's closing period. */
  metaTitle: string
  /** The H1. */
  title: string
  /** Meta description, doubling as the standfirst under the H1. */
  description: string
  /** ISO dates for the sitemap; bump `updated` when the copy changes. */
  published: string
  updated?: string
  /** The body, in the same section vocabulary as the markdown documents. */
  sections: readonly Section[]
  /** The questions a buyer asks when weighing the two, answered plainly.
      Rendered after the body and emitted as FAQPage JSON-LD. */
  faq: readonly FaqItem[]
}

export function comparisonsIndexPath(locale: Locale): string {
  return COMPARISONS_BASE[locale]
}

export function comparisonPath(comparison: Comparison): string {
  return `${COMPARISONS_BASE[comparison.locale]}/${comparison.slug}`
}
