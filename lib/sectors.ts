import type { Locale } from '@/lib/locale'
import type { FaqItem, Section } from '@/lib/markdown/render'

/**
 * The industry landing pages, one per métier we want to be found from —
 * the sibling system to lib/locations.ts, at its own base path. Content
 * in content/sectors/, one module per métier, outside the catalogues;
 * route, metadata, sitemap, llms.txt and markdown variant derive from
 * the registry.
 *
 * No catalogue imports here either, so the middleware can read SECTORS_BASE
 * without dragging copy into the middleware.
 */

export const SECTORS_BASE = {
  fr: '/logiciel-metier',
  en: '/en/logiciel-metier',
} as const satisfies Record<Locale, string>

export type Sector = {
  /** The last path segment, kebab-case, stable once published. */
  slug: string
  locale: Locale
  /** The métier as a short noun: `BTP`, `Industrie`. */
  name: string
  /** The métier with its preposition: `pour le BTP`, `pour l’industrie`. */
  forSector: string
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

export function sectorsIndexPath(locale: Locale): string {
  return SECTORS_BASE[locale]
}

export function sectorPath(sector: Sector): string {
  return `${SECTORS_BASE[sector.locale]}/${sector.slug}`
}
