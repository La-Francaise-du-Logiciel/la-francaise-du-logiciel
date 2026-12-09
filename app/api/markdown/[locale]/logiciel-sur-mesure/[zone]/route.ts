import { LOCATIONS, locationBySlug } from '@/content/locations'
import { isLocale, rootLocale, type Locale } from '@/lib/i18n'
import { locationDocument, markdownResponse, notFoundDocument, renderDocument } from '@/lib/markdown'
import { absoluteUrl } from '@/lib/site'

/**
 * The markdown form of a location page. The proxy rewrites here on an
 * Accept: text/markdown or a `.md` address; an unknown zone gets the
 * markdown 404, which lists the site.
 */

export function generateStaticParams() {
  return LOCATIONS.map((location) => ({ locale: location.locale, zone: location.slug }))
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; zone: string }> },
): Promise<Response> {
  const { locale: requested, zone } = await params
  const locale: Locale = isLocale(requested) ? requested : rootLocale

  const location = locationBySlug(locale, zone)
  if (!location) {
    return markdownResponse(renderDocument(notFoundDocument(locale), absoluteUrl('/')), 404)
  }

  const document = locationDocument(location)
  const url = absoluteUrl(document.path)
  return markdownResponse(renderDocument(document, url), 200, url)
}
