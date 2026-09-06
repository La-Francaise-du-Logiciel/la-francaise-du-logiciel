import { alsace } from '@/content/locations/alsace'
import { ileDeFrance } from '@/content/locations/ile-de-france'
import { paris } from '@/content/locations/paris'
import { strasbourg } from '@/content/locations/strasbourg'
import { locales, type Locale } from '@/lib/locale'
import type { Location } from '@/lib/locations'

/**
 * Every place the site answers for, home ground first. A new place is a
 * module in this directory plus a line here; the route, the sitemap,
 * llms.txt and the markdown variant all derive from this list.
 */
export const LOCATIONS: readonly Location[] = [strasbourg, alsace, paris, ileDeFrance]

export function locationsFor(locale: Locale): readonly Location[] {
  return LOCATIONS.filter((location) => location.locale === locale)
}

export function locationBySlug(locale: Locale, slug: string): Location | null {
  return locationsFor(locale).find((location) => location.slug === slug) ?? null
}

export function locationLocales(): Locale[] {
  return locales.filter((locale) => locationsFor(locale).length > 0)
}
