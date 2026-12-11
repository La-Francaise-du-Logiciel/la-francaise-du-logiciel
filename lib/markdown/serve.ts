import { articleBySlug, articlesFor } from '@/content/articles'
import { comparisonBySlug, comparisonsFor } from '@/content/comparisons'
import { locationBySlug, locationsFor } from '@/content/locations'
import { sectorBySlug, sectorsFor } from '@/content/sectors'
import { isLocale, rootLocale, type Locale } from '@/lib/i18n'
import { articleDocument, articlesIndexDocument } from '@/lib/markdown/articles'
import { comparisonDocument, comparisonsIndexDocument } from '@/lib/markdown/comparisons'
import { documentFor, notFoundDocument } from '@/lib/markdown/documents'
import { locationDocument, locationsIndexDocument } from '@/lib/markdown/locations'
import { renderDocument, type MarkdownDocument } from '@/lib/markdown/render'
import { markdownResponse } from '@/lib/markdown/response'
import { sectorDocument, sectorsIndexDocument } from '@/lib/markdown/sectors'
import { isPublicPage, type PageId } from '@/lib/routes'
import { absoluteUrl } from '@/lib/site'

/**
 * The page the middleware asks for when it decides an answer is markdown,
 * named the way the old route handlers were addressed: a public page id
 * (`audit`), a section index (`articles`, `logiciel-metier`,
 * `logiciel-sur-mesure`, `comparer`), or a section index plus a slug
 * (`articles/<slug>`). Anything else — `_missing`, an unknown slug, an
 * index in a locale with nothing under it — is the markdown 404, which
 * lists the site.
 */
export const MARKDOWN_MISSING = '_missing'

export function markdownPage(requested: string, page: string): Response {
  const locale: Locale = isLocale(requested) ? requested : rootLocale
  const document = documentOf(locale, page)

  if (!document) {
    /* The 404 stands for no page: no url in its front matter, and no
       canonical Link that would send a crawler to the home page. */
    return markdownResponse(renderDocument(notFoundDocument(locale)), 404)
  }

  const url = absoluteUrl(document.path)
  return markdownResponse(renderDocument(document, url), 200, url)
}

function documentOf(locale: Locale, page: string): MarkdownDocument | null {
  const [segment, slug, ...rest] = page.split('/')
  if (rest.length > 0) return null

  switch (segment) {
    case 'articles': {
      if (slug === undefined) {
        /* A locale with nothing to read gets the 404 rather than an empty list. */
        return articlesFor(locale).length ? articlesIndexDocument(locale) : null
      }
      const article = articleBySlug(locale, slug)
      return article ? articleDocument(article) : null
    }
    case 'logiciel-sur-mesure': {
      if (slug === undefined) {
        return locationsFor(locale).length ? locationsIndexDocument(locale) : null
      }
      const location = locationBySlug(locale, slug)
      return location ? locationDocument(location) : null
    }
    case 'logiciel-metier': {
      if (slug === undefined) {
        return sectorsFor(locale).length ? sectorsIndexDocument(locale) : null
      }
      const sector = sectorBySlug(locale, slug)
      return sector ? sectorDocument(sector) : null
    }
    case 'comparer': {
      if (slug === undefined) {
        return comparisonsFor(locale).length ? comparisonsIndexDocument(locale) : null
      }
      const comparison = comparisonBySlug(locale, slug)
      return comparison ? comparisonDocument(comparison) : null
    }
    default: {
      if (slug !== undefined) return null
      const id = segment as PageId
      return isPublicPage(id) ? documentFor(id, locale) : null
    }
  }
}
