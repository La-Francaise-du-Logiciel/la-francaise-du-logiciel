import { locationLocales, locationsFor } from '@/content/locations'
import { isLocale, rootLocale, type Locale } from '@/lib/i18n'
import { locationsIndexDocument, markdownResponse, notFoundDocument, renderDocument } from '@/lib/markdown'
import { absoluteUrl } from '@/lib/site'

/**
 * The markdown form of the /logiciel-sur-mesure index, on the same terms as the
 * article index: a locale with no pages under it gets the markdown 404.
 */

export function generateStaticParams() {
  return locationLocales().map((locale) => ({ locale }))
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
): Promise<Response> {
  const { locale: requested } = await params
  const locale: Locale = isLocale(requested) ? requested : rootLocale

  if (locationsFor(locale).length === 0) {
    return markdownResponse(renderDocument(notFoundDocument(locale), absoluteUrl('/')), 404)
  }

  const document = locationsIndexDocument(locale)
  const url = absoluteUrl(document.path)
  return markdownResponse(renderDocument(document, url), 200, url)
}
