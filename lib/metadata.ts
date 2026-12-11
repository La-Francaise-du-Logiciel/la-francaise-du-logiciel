import { siteDescription } from '@/lib/home'
import {
  ARTICLES_BASE,
  articlePath,
  articlesIndexPath,
  authorOf,
  lastModifiedOf,
  type Article,
} from '@/lib/articles'
import { getIntlTag, getMessages, locales, rootLocale, type Locale } from '@/lib/i18n'
import { locationPath, locationsIndexPath, type Location } from '@/lib/locations'
import { comparisonPath, comparisonsIndexPath, type Comparison } from '@/lib/comparisons'
import { sectorPath, sectorsIndexPath, type Sector } from '@/lib/sectors'
import { alternateLanguages, PAGES, type CataloguePageId, type PublicPageId } from '@/lib/routes'

/**
 * What a page says about itself in its <head>: src/components/Head.astro
 * turns one of these into tags. Paths are site-relative here; the head
 * makes them absolute, so a canonical, an hreflang and og:url always name
 * the configured origin.
 */
export type Metadata = {
  title: string
  description: string
  /** The byline of an article, as `<meta name="author">`. */
  authors?: { name: string }[]
  alternates: {
    canonical: string
    /** hreflang → path, x-default included when the page has one. */
    languages?: Record<string, string>
    /** MIME type → path: the markdown form, the RSS feed. */
    types?: Record<string, string>
  }
  openGraph: {
    type: 'website' | 'article'
    url: string
    siteName: string
    title: string
    description: string
    locale: string
    alternateLocale?: string[]
    publishedTime?: string
    modifiedTime?: string
    authors?: string[]
    images: (typeof OG_IMAGE)[]
  }
  twitter: {
    card: 'summary_large_image'
    title: string
    description: string
    images: string[]
  }
}

/**
 * The card a link to the site unfurls into: the brand banner on its own
 * background. One image serves both languages, because it carries the
 * company's name and that is a proper noun.
 */
const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  type: 'image/png',
} as const

/** Open Graph writes a locale as fr_FR; Intl writes the same tag fr-FR. */
function openGraphLocale(locale: Locale): string {
  return getIntlTag(locale).replace('-', '_')
}

/**
 * Everything a page shares with the card that represents it, plus the
 * markdown address of the same page so a client can find it without
 * negotiating on Accept.
 */
function sharedMetadata(
  id: PublicPageId,
  locale: Locale,
  title: string,
  description: string,
): Metadata {
  const t = getMessages(locale)
  const canonical = PAGES[id][locale]

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: alternateLanguages(id),
      types: {
        /* `/audit.md` renders the same page as markdown. */
        'text/markdown': markdownPath(canonical),
      },
    },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: t.brand.name,
      title,
      description,
      locale: openGraphLocale(locale),
      alternateLocale: locales.filter((code) => code !== locale).map(openGraphLocale),
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  }
}

/**
 * The hreflang set of a page that exists in one language only: itself,
 * and itself again as x-default. No other language is claimed, since none
 * exists, but the pair still tells a search engine which language the page
 * is in and that it is the version to show by default.
 */
function soleLanguage(locale: Locale, canonical: string): Record<string, string> {
  return { [locale]: canonical, 'x-default': canonical }
}

/** The home page is `/index.md`, since `/.md` reads as a hidden file. */
function markdownPath(canonical: string): string {
  const base = canonical === '/' ? '/index' : canonical
  return `${base}.md`
}

/**
 * Everything that does not vary per page, rendered in every <head>.
 * The 404 has no theme colour: it never had one, and the head of the 404
 * stays as it was.
 */
export const ICONS = {
  shortcut: '/icon.svg',
  icon: [
    { url: '/icon-light-32x32.png', type: 'image/png', sizes: '32x32' },
    { url: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
  ],
  apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
} as const

export const VIEWPORT = {
  colorScheme: 'light',
  themeColor: '#f7f5f0',
} as const

/**
 * Title, description and the hreflang set for a page. Every page declares
 * both languages so search engines pair the two versions rather than
 * treating them as duplicates.
 */
export function pageMetadata(id: CataloguePageId, locale: Locale): Metadata {
  const t = getMessages(locale)
  const page = t.pages[id]

  return sharedMetadata(id, locale, page.metaTitle + t.metadata.titleSuffix, page.metaDescription)
}

/** The home page takes its title from the catalogue root, unsuffixed. */
export function homeMetadata(locale: Locale): Metadata {
  const t = getMessages(locale)

  return sharedMetadata('home', locale, t.metadata.title, siteDescription(locale))
}

/**
 * The head of the 404: a title, so a tab and a history entry say what the
 * page is, and noindex, so no engine keeps a missed address. Nothing else:
 * no canonical, no hreflang, no card, since there is no page to point at.
 */
export type NotFoundHead = { title: string; robots: 'noindex' }

export function notFoundHead(locale: Locale): NotFoundHead {
  const t = getMessages(locale)
  return { title: t.markdown.notFoundTitle + t.metadata.titleSuffix, robots: 'noindex' }
}

/** The RSS feed, announced wherever the articles are. */
const FEED_PATH = '/feed.xml'

/**
 * The article index. Not a catalogue page, so it does not go through
 * sharedMetadata: only the locales with articles have an index, so its
 * hreflang names itself alone, and it announces the feed.
 */
export function articlesIndexMetadata(locale: Locale): Metadata {
  const t = getMessages(locale)
  const title = t.articles.metaTitle + t.metadata.titleSuffix
  const description = t.articles.metaDescription
  const canonical = articlesIndexPath(locale)

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: soleLanguage(locale, canonical),
      types: {
        'text/markdown': `${canonical}.md`,
        'application/rss+xml': FEED_PATH,
      },
    },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: t.brand.name,
      title,
      description,
      locale: openGraphLocale(locale),
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  }
}

/**
 * A landing page — a place, a métier or a comparison: canonical, unique description,
 * the `.md` variant, and an hreflang set that names the page alone, since
 * it exists only in the language of what it names.
 *
 * The title goes out without the brand suffix. These pages exist to be
 * found on a search term, the suffix would push that term past the ~60
 * characters a result shows, and the site name travels in og:site_name.
 */
export function locationMetadata(location: Location): Metadata {
  return landingMetadata(location.locale, location.metaTitle, location.description, locationPath(location))
}

export function sectorMetadata(sector: Sector): Metadata {
  return landingMetadata(sector.locale, sector.metaTitle, sector.description, sectorPath(sector))
}

export function comparisonMetadata(comparison: Comparison): Metadata {
  return landingMetadata(
    comparison.locale,
    comparison.metaTitle,
    comparison.description,
    comparisonPath(comparison),
  )
}

/** The indexes of the landing pages, under the same rules. */
export function locationsIndexMetadata(locale: Locale): Metadata {
  const t = getMessages(locale).locations.index
  return landingMetadata(locale, t.metaTitle, t.description, locationsIndexPath(locale))
}

export function sectorsIndexMetadata(locale: Locale): Metadata {
  const t = getMessages(locale).sectors.index
  return landingMetadata(locale, t.metaTitle, t.description, sectorsIndexPath(locale))
}

export function comparisonsIndexMetadata(locale: Locale): Metadata {
  const t = getMessages(locale).comparisons.index
  return landingMetadata(locale, t.metaTitle, t.description, comparisonsIndexPath(locale))
}

function landingMetadata(
  locale: Locale,
  metaTitle: string,
  description: string,
  canonical: string,
): Metadata {
  const t = getMessages(locale)
  const title = metaTitle

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: soleLanguage(locale, canonical),
      types: { 'text/markdown': `${canonical}.md` },
    },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: t.brand.name,
      title,
      description,
      locale: openGraphLocale(locale),
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  }
}

/**
 * One article. Its hreflang set names the article itself, plus the
 * translations listed in its own `alternates`; a page that exists in one
 * language claims no other. x-default is the version in the root
 * language when there is one, the article itself otherwise.
 */
export function articleMetadata(article: Article): Metadata {
  const t = getMessages(article.locale)
  const title = article.title + t.metadata.titleSuffix
  const canonical = articlePath(article)

  const translations: Record<string, string> = Object.fromEntries(
    Object.entries(article.alternates ?? {}).map(
      ([code, slug]) => [code, `${ARTICLES_BASE[code as Locale]}/${slug}`] as const,
    ),
  )
  const languages = { [article.locale]: canonical, ...translations }

  return {
    title,
    description: article.description,
    authors: [{ name: authorOf(article) }],
    alternates: {
      canonical,
      languages: { ...languages, 'x-default': languages[rootLocale] ?? canonical },
      types: {
        'text/markdown': `${canonical}.md`,
        'application/rss+xml': FEED_PATH,
      },
    },
    openGraph: {
      type: 'article',
      url: canonical,
      siteName: t.brand.name,
      title,
      description: article.description,
      locale: openGraphLocale(article.locale),
      publishedTime: article.published,
      modifiedTime: lastModifiedOf(article),
      authors: [authorOf(article)],
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: article.description,
      images: [OG_IMAGE.url],
    },
  }
}
