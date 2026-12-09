import { describe, expect, it } from 'vitest'
import { LOCATIONS } from '@/content/locations'
import { SECTORS, sectorLocales, sectorsFor } from '@/content/sectors'
import { lastModifiedOf } from '@/lib/articles'
import { renderDocument, sectorDocument } from '@/lib/markdown'
import type { Block, Section } from '@/lib/markdown/render'
import { sectorPath } from '@/lib/sectors'
import { absoluteUrl } from '@/lib/site'
import { sitemapEntries } from '@/lib/sitemap'

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/

function paragraphsOf(sections: readonly Section[]): string[] {
  return sections.flatMap((section) => [
    ...(section.intro ? [section.intro] : []),
    ...(section.blocks ?? []).flatMap((block: Block) =>
      block.kind === 'prose' ? [...block.paragraphs] : [],
    ),
    ...paragraphsOf(section.sections ?? []),
  ])
}

describe('the sector registry', () => {
  it('has métiers to answer for', () => {
    expect(SECTORS.length).toBeGreaterThan(0)
  })

  it.each(SECTORS)('describes $slug completely', (sector) => {
    expect(sector.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    expect(sector.name.length).toBeGreaterThan(0)
    expect(sector.forSector.startsWith('pour ')).toBe(true)
    expect(sector.title).toBe(`${sector.metaTitle}.`)
    expect(sector.description.length).toBeGreaterThanOrEqual(50)
    expect(sector.description.length).toBeLessThanOrEqual(180)
    expect(sector.published).toMatch(ISO_DAY)
    expect(sector.sections.length).toBeGreaterThan(0)
    /* The FAQ feeds FAQPage JSON-LD: enough questions to be worth it,
       few enough to stay answers rather than a second page. */
    expect(sector.faq.length).toBeGreaterThanOrEqual(4)
    expect(sector.faq.length).toBeLessThanOrEqual(6)
  })

  it('keeps slugs unique within a locale', () => {
    for (const locale of sectorLocales()) {
      const slugs = sectorsFor(locale).map((sector) => sector.slug)
      expect(new Set(slugs).size).toBe(slugs.length)
    }
  })

  /* The same doorway-page guard as the locations, and it spans both
     registries: a paragraph recycled from a place page onto a métier page
     is the same template smell. */
  it('never repeats a paragraph across landing pages', () => {
    const seen = new Map<string, string>()
    for (const landing of [...SECTORS, ...LOCATIONS]) {
      for (const paragraph of [landing.description, ...paragraphsOf(landing.sections)]) {
        const owner = seen.get(paragraph)
        expect(owner, `"${paragraph.slice(0, 60)}…" appears in both ${owner} and ${landing.slug}`)
          .toBeUndefined()
        seen.set(paragraph, landing.slug)
      }
    }
  })
})

describe('the sector markdown', () => {
  const rendered = (sector: (typeof SECTORS)[number]) => {
    const document = sectorDocument(sector)
    return renderDocument(document, absoluteUrl(document.path))
  }

  it.each(SECTORS)('never skips a heading level in $slug', (sector) => {
    const levels = rendered(sector)
      .split('\n')
      .flatMap((line) => {
        const match = /^(#{1,6}) /.exec(line)
        return match ? [match[1].length] : []
      })

    levels.forEach((level, i) => {
      if (i > 0) expect(level - levels[i - 1]).toBeLessThanOrEqual(1)
    })
  })

  it.each(SECTORS)('links $slug to its sibling métiers', (sector) => {
    const body = rendered(sector)
    for (const sibling of sectorsFor(sector.locale)) {
      if (sibling.slug === sector.slug) continue
      expect(body).toContain(absoluteUrl(sectorPath(sibling)))
    }
  })
})

describe('the sitemap', () => {
  it('lists every métier under its own date', () => {
    const entries = sitemapEntries()
    for (const sector of SECTORS) {
      const entry = entries.find((candidate) => candidate.url === absoluteUrl(sectorPath(sector)))
      expect(entry).toBeDefined()
      expect(entry?.lastModified).toEqual(new Date(`${lastModifiedOf(sector)}T00:00:00Z`))
    }
  })
})
