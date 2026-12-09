import { locationsFor } from '@/content/locations'
import { getMessages, type Locale } from '@/lib/i18n'
import { landingSections } from '@/lib/landing'
import { locationPath, locationsIndexPath, type Location } from '@/lib/locations'
import type { MarkdownDocument } from '@/lib/markdown/render'
import { PAGES } from '@/lib/routes'
import { absoluteUrl } from '@/lib/site'

/**
 * The markdown form of the location pages, from the same modules the HTML
 * renders. The foot links carry the sibling zones, so an agent that found
 * one place can reach the others without guessing at slugs.
 */
export function locationDocument(location: Location): MarkdownDocument {
  const t = getMessages(location.locale)
  const siblings = locationsFor(location.locale).filter((other) => other.slug !== location.slug)

  return {
    title: location.title,
    description: location.description,
    path: locationPath(location),
    locale: location.locale,
    date: location.published,
    updated: location.updated,
    sections: landingSections(location),
    links: [
      ...siblings.map((other) => ({
        label: other.metaTitle,
        href: absoluteUrl(locationPath(other)),
      })),
      { label: t.locations.index.metaTitle, href: absoluteUrl(locationsIndexPath(location.locale)) },
      { label: t.markdown.home, href: absoluteUrl(PAGES.home[location.locale]) },
      { label: t.markdown.allPages, href: absoluteUrl('/sitemap.xml') },
    ],
    linksTitle: t.markdown.seeAlso,
  }
}

/** The index at the base path: every page of the family, with its description. */
export function locationsIndexDocument(locale: Locale): MarkdownDocument {
  const t = getMessages(locale)

  return {
    title: t.locations.index.title,
    description: t.locations.index.description,
    path: locationsIndexPath(locale),
    locale,
    intro: t.locations.index.intro,
    sections: [
      {
        blocks: [
          {
            kind: 'entries',
            entries: locationsFor(locale).map((location) => ({
              label: `[${location.metaTitle}](${absoluteUrl(locationPath(location))})`,
              value: location.description,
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
