import { sectorsFor } from '@/content/sectors'
import { getMessages } from '@/lib/i18n'
import type { MarkdownDocument } from '@/lib/markdown/render'
import { PAGES } from '@/lib/routes'
import { sectorPath, type Sector } from '@/lib/sectors'
import { absoluteUrl } from '@/lib/site'

/**
 * The markdown form of the industry pages, from the same modules the HTML
 * renders. The foot links carry the sibling métiers, so an agent that
 * found one can reach the others without guessing at slugs.
 */
export function sectorDocument(sector: Sector): MarkdownDocument {
  const t = getMessages(sector.locale)
  const siblings = sectorsFor(sector.locale).filter((other) => other.slug !== sector.slug)

  return {
    title: sector.title,
    description: sector.description,
    path: sectorPath(sector),
    locale: sector.locale,
    sections: sector.sections,
    links: [
      ...siblings.map((other) => ({
        label: other.metaTitle,
        href: absoluteUrl(sectorPath(other)),
      })),
      { label: t.markdown.home, href: absoluteUrl(PAGES.home[sector.locale]) },
      { label: t.markdown.allPages, href: absoluteUrl('/sitemap.xml') },
    ],
    linksTitle: t.markdown.seeAlso,
  }
}
