import { LOCATIONS, locationBySlug } from '@/content/locations'
import { isLocale, rootLocale, type Locale } from '@/lib/i18n'
import { locationDocument, notFoundDocument, renderDocument } from '@/lib/markdown'
import { absoluteUrl } from '@/lib/site'

/**
 * The markdown form of a location page. The proxy rewrites here on an
 * Accept: text/markdown or a `.md` address; an unknown zone gets the
 * markdown 404, which lists the site.
 */

export function generateStaticParams() {
  return LOCATIONS.map((location) => ({ locale: location.locale, zone: location.slug }))
}

function markdown(body: string, status: number): Response {
  return new Response(body, {
    status,
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      vary: 'Accept, Accept-Encoding',
      'cache-control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
    },
  })
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; zone: string }> },
): Promise<Response> {
  const { locale: requested, zone } = await params
  const locale: Locale = isLocale(requested) ? requested : rootLocale

  const location = locationBySlug(locale, zone)
  if (!location) {
    return markdown(renderDocument(notFoundDocument(locale), absoluteUrl('/')), 404)
  }

  const document = locationDocument(location)
  return markdown(renderDocument(document, absoluteUrl(document.path)), 200)
}
