import { comparisonsFor } from '@/content/comparisons'
import { comparisonPath, comparisonsIndexPath, type Comparison } from '@/lib/comparisons'
import { getMessages, type Locale } from '@/lib/i18n'
import { landingSections } from '@/lib/landing'
import type { MarkdownDocument } from '@/lib/markdown/render'
import { PAGES } from '@/lib/routes'
import { absoluteUrl } from '@/lib/site'

/**
 * The markdown form of the comparison pages, from the same modules the
 * HTML renders. The foot links carry the other comparisons, so an agent
 * that found one can reach the rest without guessing at slugs.
 */
export function comparisonDocument(comparison: Comparison): MarkdownDocument {
  const t = getMessages(comparison.locale)
  const siblings = comparisonsFor(comparison.locale).filter((other) => other.slug !== comparison.slug)

  return {
    title: comparison.title,
    description: comparison.description,
    path: comparisonPath(comparison),
    locale: comparison.locale,
    date: comparison.published,
    updated: comparison.updated,
    sections: landingSections(comparison),
    links: [
      ...siblings.map((other) => ({
        label: other.metaTitle,
        href: absoluteUrl(comparisonPath(other)),
      })),
      {
        label: t.comparisons.index.metaTitle,
        href: absoluteUrl(comparisonsIndexPath(comparison.locale)),
      },
      { label: t.markdown.home, href: absoluteUrl(PAGES.home[comparison.locale]) },
      { label: t.markdown.allPages, href: absoluteUrl('/sitemap.xml') },
    ],
    linksTitle: t.markdown.seeAlso,
  }
}

/** The index at the base path: every comparison, with its description. */
export function comparisonsIndexDocument(locale: Locale): MarkdownDocument {
  const t = getMessages(locale)

  return {
    title: t.comparisons.index.title,
    description: t.comparisons.index.description,
    path: comparisonsIndexPath(locale),
    locale,
    intro: t.comparisons.index.intro,
    sections: [
      {
        blocks: [
          {
            kind: 'entries',
            entries: comparisonsFor(locale).map((comparison) => ({
              label: `[${comparison.metaTitle}](${absoluteUrl(comparisonPath(comparison))})`,
              value: comparison.description,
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
