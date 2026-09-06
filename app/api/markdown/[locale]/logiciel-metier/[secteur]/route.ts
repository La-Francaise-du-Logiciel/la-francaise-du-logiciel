import { SECTORS, sectorBySlug } from '@/content/sectors'
import { isLocale, rootLocale, type Locale } from '@/lib/i18n'
import { notFoundDocument, renderDocument, sectorDocument } from '@/lib/markdown'
import { absoluteUrl } from '@/lib/site'

/**
 * The markdown form of an industry page. The proxy rewrites here on an
 * Accept: text/markdown or a `.md` address; an unknown métier gets the
 * markdown 404, which lists the site.
 */

export function generateStaticParams() {
  return SECTORS.map((sector) => ({ locale: sector.locale, secteur: sector.slug }))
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
  { params }: { params: Promise<{ locale: string; secteur: string }> },
): Promise<Response> {
  const { locale: requested, secteur } = await params
  const locale: Locale = isLocale(requested) ? requested : rootLocale

  const sector = sectorBySlug(locale, secteur)
  if (!sector) {
    return markdown(renderDocument(notFoundDocument(locale), absoluteUrl('/')), 404)
  }

  const document = sectorDocument(sector)
  return markdown(renderDocument(document, absoluteUrl(document.path)), 200)
}
