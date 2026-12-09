import type { Locale } from '@/lib/locale'
import type { FaqItem, Section } from '@/lib/markdown/render'

/**
 * The local landing pages, one per place we want to be found from. Same
 * arrangement as the articles: the content lives in content/locations/,
 * one module per place, outside the catalogues, and everything else —
 * route, metadata, sitemap, llms.txt, markdown variant — derives from the
 * registry.
 *
 * The pages are deliberately absent from the navbar: they exist for the
 * visitor who searched « logiciel sur mesure à <ville> », and they are
 * linked from the conseil page and from each other.
 *
 * Like lib/articles.ts, this module imports no catalogues, so the middleware
 * can read LOCATIONS_BASE without dragging copy into the middleware.
 */

export const LOCATIONS_BASE = {
  fr: '/logiciel-sur-mesure',
  en: '/en/logiciel-sur-mesure',
} as const satisfies Record<Locale, string>

export type Location = {
  /** The last path segment, kebab-case, stable once published. */
  slug: string
  locale: Locale
  /** The place as a proper noun: `Paris`, `Alsace`. */
  name: string
  /** The place with its preposition: `à Paris`, `en Alsace`. */
  inPlace: string
  /** The schema.org type of the place, for the page's `areaServed`. */
  areaType: 'City' | 'AdministrativeArea'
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
  /** The questions a buyer asks before calling, answered plainly. Rendered
      after the body and emitted as FAQPage JSON-LD. */
  faq: readonly FaqItem[]
}

export function locationsIndexPath(locale: Locale): string {
  return LOCATIONS_BASE[locale]
}

export function locationPath(location: Location): string {
  return `${LOCATIONS_BASE[location.locale]}/${location.slug}`
}
