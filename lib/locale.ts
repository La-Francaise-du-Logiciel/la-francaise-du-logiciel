/**
 * Locale primitives, kept free of any catalogue import so the route map and
 * the middleware can use them without pulling in the message files.
 */

export const locales = ['fr', 'en'] as const
export type Locale = (typeof locales)[number]

/**
 * The locale served without a URL prefix. French pages keep the paths they
 * were indexed under (`/conseil`), English pages live under `/en`.
 */
export const rootLocale: Locale = 'fr'

/**
 * Where language negotiation lands when the visitor asks for something we
 * do not speak. A German browser gets English, not French.
 */
export const fallbackLocale: Locale = 'en'

/** Remembers a switch made from the navbar, so the choice survives a visit. */
export const LOCALE_COOKIE = 'locale'
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

/**
 * Locale tags for Intl formatting, kept separate from our locale keys so
 * a key like 'en' can map to 'en-GB' without renaming anything.
 */
const INTL_TAGS: Record<Locale, string> = {
  fr: 'fr-FR',
  en: 'en-GB',
}

/**
 * The English name of each language. schema.org's `availableLanguage` and
 * llms.txt both want this one rather than the endonym below, because both
 * are read in English whatever the page they describe.
 */
export const LOCALE_ENGLISH_NAMES: Record<Locale, string> = {
  fr: 'French',
  en: 'English',
}

/** What the language switcher shows for each locale. */
export const LOCALE_LABELS: Record<Locale, { short: string; full: string }> = {
  fr: { short: 'FR', full: 'Français' },
  en: { short: 'EN', full: 'English' },
}

export function getIntlTag(locale: Locale): string {
  return INTL_TAGS[locale]
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

/** The locale a pathname is written in, inferred from its prefix. */
export function localeOf(pathname: string): Locale {
  const segment = pathname.split('/')[1] ?? ''
  return isLocale(segment) && segment !== rootLocale ? segment : rootLocale
}

/**
 * Picks a locale from an `Accept-Language` header, honouring q-values.
 *
 * Returns `null` when the header is absent, which is how we tell a real
 * browser from a crawler or a bare `curl`: with no signal we leave the
 * visitor on the URL they asked for rather than guessing, so the canonical
 * French pages stay crawlable.
 */
export function negotiateLocale(acceptLanguage: string | null | undefined): Locale | null {
  if (!acceptLanguage) return null

  const ranked = acceptLanguage
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';')
      const quality = params.find((p) => p.trim().startsWith('q='))
      const q = quality ? Number.parseFloat(quality.split('=')[1]) : 1
      return { tag: tag.trim().toLowerCase(), q: Number.isFinite(q) ? q : 0 }
    })
    .filter((entry) => entry.tag && entry.q > 0)
    .sort((a, b) => b.q - a.q)

  /* A bare `*` says "anything will do", which is no preference at all. It
     is also what Node's fetch sends when told nothing, and Vercel's
     function runtime fills it in for a request that arrived without the
     header: Googlebot sends no Accept-Language, and must stay on the
     canonical French page. So the wildcard is skipped, never mapped to
     the fallback. */
  const named = ranked.filter(({ tag }) => tag !== '*')

  for (const { tag } of named) {
    const base = tag.split('-')[0]
    if (isLocale(base)) return base
  }

  /* The header names languages, but none we have. */
  return named.length > 0 ? fallbackLocale : null
}
