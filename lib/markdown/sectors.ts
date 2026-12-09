import { sectorsFor } from '@/content/sectors'
import { getMessages, type Locale } from '@/lib/i18n'
import { landingSections } from '@/lib/landing'
import type { MarkdownDocument } from '@/lib/markdown/render'
import { PAGES } from '@/lib/routes'
import { sectorPath, sectorsIndexPath, type Sector } from '@/lib/sectors'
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
    date: sector.published,
    updated: sector.updated,
    sections: landingSections(sector),
    links: [
      ...siblings.map((other) => ({
        label: other.metaTitle,
        href: absoluteUrl(sectorPath(other)),
      })),
      { label: t.sectors.index.metaTitle, href: absoluteUrl(sectorsIndexPath(sector.locale)) },
      { label: t.markdown.home, href: absoluteUrl(PAGES.home[sector.locale]) },
      { label: t.markdown.allPages, href: absoluteUrl('/sitemap.xml') },
    ],
    linksTitle: t.markdown.seeAlso,
  }
}

/** The index at the base path: every page of the family, with its description. */
export function sectorsIndexDocument(locale: Locale): MarkdownDocument {
  const t = getMessages(locale)

  return {
    title: t.sectors.index.title,
    description: t.sectors.index.description,
    path: sectorsIndexPath(locale),
    locale,
    intro: t.sectors.index.intro,
    sections: [
      {
        blocks: [
          {
            kind: 'entries',
            entries: sectorsFor(locale).map((sector) => ({
              label: `[${sector.metaTitle}](${absoluteUrl(sectorPath(sector))})`,
              value: sector.description,
            })),
          },
        ],
      },
    ],
    links: [
      { label: t.markdown.home, href: absoluteUrl(PAGES.home[locale]) },
      { label: t.markdown.allPages, href: absoluteUrl('/sitemap.xml') },
    ],
    linksTitle: t.markdown.seeAlso,
  }
}
