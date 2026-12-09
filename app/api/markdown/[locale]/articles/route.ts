import { articleLocales, articlesFor } from '@/content/articles'
import { isLocale, rootLocale, type Locale } from '@/lib/i18n'
import { articlesIndexDocument, markdownResponse, notFoundDocument, renderDocument } from '@/lib/markdown'
import { absoluteUrl } from '@/lib/site'

/**
 * The markdown form of the article index. Same arrangement as the page
 * documents one segment up: the proxy rewrites here, the static `articles`
 * segment wins over the `[page]` sibling, and a locale with nothing to
 * read gets the markdown 404 rather than an empty list.
 */

export function generateStaticParams() {
  return articleLocales().map((locale) => ({ locale }))
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
): Promise<Response> {
  const { locale: requested } = await params
  const locale: Locale = isLocale(requested) ? requested : rootLocale

  if (articlesFor(locale).length === 0) {
    return markdownResponse(renderDocument(notFoundDocument(locale), absoluteUrl('/')), 404)
  }

  const document = articlesIndexDocument(locale)
  const url = absoluteUrl(document.path)
  return markdownResponse(renderDocument(document, url), 200, url)
}
