import { SECTORS, sectorBySlug } from '@/content/sectors'
import { isLocale, rootLocale, type Locale } from '@/lib/i18n'
import { markdownResponse, notFoundDocument, renderDocument, sectorDocument } from '@/lib/markdown'
import { absoluteUrl } from '@/lib/site'

/**
 * The markdown form of an industry page. The proxy rewrites here on an
 * Accept: text/markdown or a `.md` address; an unknown métier gets the
 * markdown 404, which lists the site.
 */

export function generateStaticParams() {
  return SECTORS.map((sector) => ({ locale: sector.locale, secteur: sector.slug }))
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; secteur: string }> },
): Promise<Response> {
  const { locale: requested, secteur } = await params
  const locale: Locale = isLocale(requested) ? requested : rootLocale

  const sector = sectorBySlug(locale, secteur)
  if (!sector) {
    return markdownResponse(renderDocument(notFoundDocument(locale), absoluteUrl('/')), 404)
  }

  const document = sectorDocument(sector)
  const url = absoluteUrl(document.path)
  return markdownResponse(renderDocument(document, url), 200, url)
}
