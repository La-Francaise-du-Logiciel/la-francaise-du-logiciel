import { describe, expect, it } from 'vitest'
import { COMPARISONS, comparisonLocales, comparisonsFor } from '@/content/comparisons'
import { LOCATIONS } from '@/content/locations'
import { SECTORS } from '@/content/sectors'
import { lastModifiedOf } from '@/lib/articles'
import { comparisonPath, comparisonsIndexPath } from '@/lib/comparisons'
import { llmsTxt } from '@/lib/llms'
import { comparisonDocument, renderDocument } from '@/lib/markdown'
import type { Block, Section } from '@/lib/markdown/render'
import { resolvePage } from '@/lib/pages'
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

describe('the comparison registry', () => {
  it('has alternatives to compare with', () => {
    expect(COMPARISONS.length).toBeGreaterThan(0)
  })

  it.each(COMPARISONS)('describes $slug completely', (comparison) => {
    expect(comparison.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    expect(comparison.name.length).toBeGreaterThan(0)
    expect(comparison.title).toBe(`${comparison.metaTitle}.`)
    expect(comparison.description.length).toBeGreaterThanOrEqual(50)
    expect(comparison.description.length).toBeLessThanOrEqual(180)
    expect(comparison.published).toMatch(ISO_DAY)
    expect(comparison.sections.length).toBeGreaterThan(0)
    expect(comparison.faq.length).toBeGreaterThanOrEqual(4)
    expect(comparison.faq.length).toBeLessThanOrEqual(6)
  })

  it('keeps slugs unique within a locale', () => {
    for (const locale of comparisonLocales()) {
      const slugs = comparisonsFor(locale).map((comparison) => comparison.slug)
      expect(new Set(slugs).size).toBe(slugs.length)
    }
  })

  it('resolves every comparison and their index', () => {
    for (const comparison of COMPARISONS) {
      expect(resolvePage(comparisonPath(comparison))).toMatchObject({ kind: 'comparison', comparison })
    }
    expect(resolvePage(comparisonsIndexPath('fr'))?.kind).toBe('comparisons')
    expect(resolvePage(`${comparisonsIndexPath('fr')}/nope`)).toBeNull()
    /* French only: the English base stays a 404 until a page exists. */
    expect(resolvePage(comparisonsIndexPath('en'))).toBeNull()
  })

  /* The doorway-page guard of the other landing pages, across all three
     registries, answers included: four pages about the same offer must
     still each say their own thing. */
  it('never repeats a paragraph or an answer across landing pages', () => {
    const seen = new Map<string, string>()
    const claim = (text: string, slug: string) => {
      const owner = seen.get(text)
      expect(owner, `"${text.slice(0, 60)}…" appears in both ${owner} and ${slug}`).toBeUndefined()
      seen.set(text, slug)
    }

    for (const landing of [...COMPARISONS, ...SECTORS, ...LOCATIONS]) {
      for (const paragraph of [landing.description, ...paragraphsOf(landing.sections)]) {
        claim(paragraph, landing.slug)
      }
    }
    for (const comparison of COMPARISONS) {
      for (const item of comparison.faq) claim(item.answer, comparison.slug)
    }
  })

  /* The pages argue in plain sentences: no dash as punctuation. */
  it.each(COMPARISONS)('sets no em or en dash in $slug', (comparison) => {
    const copy = [
      comparison.title,
      comparison.description,
      ...paragraphsOf(comparison.sections),
      ...comparison.faq.flatMap((item) => [item.question, item.answer]),
    ].join('\n')
    expect(copy).not.toMatch(/[—–]/)
  })
})

describe('the comparison markdown', () => {
  const rendered = (comparison: (typeof COMPARISONS)[number]) => {
    const document = comparisonDocument(comparison)
    return renderDocument(document, absoluteUrl(document.path))
  }

  it.each(COMPARISONS)('never skips a heading level in $slug', (comparison) => {
    const levels = rendered(comparison)
      .split('\n')
      .flatMap((line) => {
        const match = /^(#{1,6}) /.exec(line)
        return match ? [match[1].length] : []
      })

    levels.forEach((level, i) => {
      if (i > 0) expect(level - levels[i - 1]).toBeLessThanOrEqual(1)
    })
  })

  it.each(COMPARISONS)('links $slug to the other comparisons', (comparison) => {
    const body = rendered(comparison)
    for (const sibling of comparisonsFor(comparison.locale)) {
      if (sibling.slug === comparison.slug) continue
      expect(body).toContain(absoluteUrl(comparisonPath(sibling)))
    }
  })
})

describe('the sitemap and llms.txt', () => {
  it('lists every comparison under its own date, and their index', () => {
    const entries = sitemapEntries()
    for (const comparison of COMPARISONS) {
      const entry = entries.find((candidate) => candidate.url === absoluteUrl(comparisonPath(comparison)))
      expect(entry).toBeDefined()
      expect(entry?.lastModified).toEqual(new Date(`${lastModifiedOf(comparison)}T00:00:00Z`))
    }
    expect(entries.some((entry) => entry.url === absoluteUrl(comparisonsIndexPath('fr')))).toBe(true)
  })

  it('names every comparison in llms.txt', () => {
    const text = llmsTxt()
    for (const comparison of COMPARISONS) {
      expect(text).toContain(absoluteUrl(comparisonPath(comparison)))
    }
  })
})
