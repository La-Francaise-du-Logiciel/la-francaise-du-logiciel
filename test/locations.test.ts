import { describe, expect, it } from 'vitest'
import { LOCATIONS, locationLocales, locationsFor } from '@/content/locations'
import { lastModifiedOf } from '@/lib/articles'
import { locationPath } from '@/lib/locations'
import { locationDocument, renderDocument } from '@/lib/markdown'
import type { Block, Section } from '@/lib/markdown/render'
import { absoluteUrl } from '@/lib/site'
import { sitemapEntries } from '@/lib/sitemap'

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/

/** Every prose paragraph of a location, wherever its sections nest it. */
function paragraphsOf(sections: readonly Section[]): string[] {
  return sections.flatMap((section) => [
    ...(section.intro ? [section.intro] : []),
    ...(section.blocks ?? []).flatMap((block: Block) =>
      block.kind === 'prose' ? [...block.paragraphs] : [],
    ),
    ...paragraphsOf(section.sections ?? []),
  ])
}

describe('the location registry', () => {
  it('has places to answer for', () => {
    expect(LOCATIONS.length).toBeGreaterThan(0)
  })

  it.each(LOCATIONS)('describes $slug completely', (location) => {
    expect(location.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    expect(location.name.length).toBeGreaterThan(0)
    expect(location.inPlace).toContain(location.name)
    expect(location.metaTitle).toContain(location.name)
    expect(location.title).toBe(`${location.metaTitle}.`)
    expect(location.description.length).toBeGreaterThanOrEqual(50)
    expect(location.description.length).toBeLessThanOrEqual(180)
    expect(location.published).toMatch(ISO_DAY)
    expect(location.sections.length).toBeGreaterThan(0)
    /* The FAQ feeds FAQPage JSON-LD: enough questions to be worth it,
       few enough to stay answers rather than a second page. */
    expect(location.faq.length).toBeGreaterThanOrEqual(4)
    expect(location.faq.length).toBeLessThanOrEqual(6)
  })

  it('keeps slugs unique within a locale', () => {
    for (const locale of locationLocales()) {
      const slugs = locationsFor(locale).map((location) => location.slug)
      expect(new Set(slugs).size).toBe(slugs.length)
    }
  })

  /* The doorway-page guard: a city page that shares copy with its
     neighbours is the template search engines demote. Every paragraph and
     every description must exist on exactly one page. */
  it('never repeats a paragraph between two places', () => {
    const seen = new Map<string, string>()
    for (const location of LOCATIONS) {
      for (const paragraph of [location.description, ...paragraphsOf(location.sections)]) {
        const owner = seen.get(paragraph)
        expect(owner, `"${paragraph.slice(0, 60)}…" appears in both ${owner} and ${location.slug}`)
          .toBeUndefined()
        seen.set(paragraph, location.slug)
      }
    }
  })
})

describe('the location markdown', () => {
  const rendered = (location: (typeof LOCATIONS)[number]) => {
    const document = locationDocument(location)
    return renderDocument(document, absoluteUrl(document.path))
  }

  it.each(LOCATIONS)('never skips a heading level in $slug', (location) => {
    const levels = rendered(location)
      .split('\n')
      .flatMap((line) => {
        const match = /^(#{1,6}) /.exec(line)
        return match ? [match[1].length] : []
      })

    levels.forEach((level, i) => {
      if (i > 0) expect(level - levels[i - 1]).toBeLessThanOrEqual(1)
    })
  })

  it.each(LOCATIONS)('links $slug to its sibling places', (location) => {
    const body = rendered(location)
    for (const sibling of locationsFor(location.locale)) {
      if (sibling.slug === location.slug) continue
      expect(body).toContain(absoluteUrl(locationPath(sibling)))
    }
  })
})

describe('the sitemap', () => {
  it('lists every place under its own date', () => {
    const entries = sitemapEntries()
    for (const location of LOCATIONS) {
      const entry = entries.find(
        (candidate) => candidate.url === absoluteUrl(locationPath(location)),
      )
      expect(entry).toBeDefined()
      expect(entry?.lastModified).toEqual(new Date(`${lastModifiedOf(location)}T00:00:00Z`))
    }
  })
})
