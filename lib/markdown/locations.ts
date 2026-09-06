import { locationsFor } from '@/content/locations'
import { getMessages } from '@/lib/i18n'
import { locationPath, type Location } from '@/lib/locations'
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
    sections: location.sections,
    links: [
      ...siblings.map((other) => ({
        label: other.metaTitle,
        href: absoluteUrl(locationPath(other)),
      })),
      { label: t.markdown.home, href: absoluteUrl(PAGES.home[location.locale]) },
      { label: t.markdown.allPages, href: absoluteUrl('/sitemap.xml') },
    ],
    linksTitle: t.markdown.seeAlso,
  }
}
