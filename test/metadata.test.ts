import sharp from 'sharp'
import { describe, expect, it } from 'vitest'
import { ARTICLES } from '@/content/articles'
import { LOCATIONS } from '@/content/locations'
import { COMPARISONS } from '@/content/comparisons'
import { SECTORS } from '@/content/sectors'
import { articlePath, articlesIndexPath } from '@/lib/articles'
import { locales } from '@/lib/i18n'
import { locationPath, locationsIndexPath } from '@/lib/locations'
import {
  articleMetadata,
  articlesIndexMetadata,
  homeMetadata,
  locationMetadata,
  locationsIndexMetadata,
  notFoundHead,
  pageMetadata,
  comparisonMetadata,
  comparisonsIndexMetadata,
  sectorMetadata,
  sectorsIndexMetadata,
  type Metadata,
} from '@/lib/metadata'
import { comparisonPath, comparisonsIndexPath } from '@/lib/comparisons'
import { sectorPath, sectorsIndexPath } from '@/lib/sectors'

/** Every page that exists in French only, with the path it lives at. */
const frenchOnly: { name: string; metadata: Metadata; path: string }[] = [
  { name: 'articles', metadata: articlesIndexMetadata('fr'), path: articlesIndexPath('fr') },
  { name: 'logiciel-sur-mesure', metadata: locationsIndexMetadata('fr'), path: locationsIndexPath('fr') },
  { name: 'logiciel-metier', metadata: sectorsIndexMetadata('fr'), path: sectorsIndexPath('fr') },
  { name: 'comparer', metadata: comparisonsIndexMetadata('fr'), path: comparisonsIndexPath('fr') },
  ...ARTICLES.filter((article) => !article.alternates).map((article) => ({
    name: article.slug,
    metadata: articleMetadata(article),
    path: articlePath(article),
  })),
  ...LOCATIONS.map((location) => ({ name: location.slug, metadata: locationMetadata(location), path: locationPath(location) })),
  ...SECTORS.map((sector) => ({ name: sector.slug, metadata: sectorMetadata(sector), path: sectorPath(sector) })),
  ...COMPARISONS.map((comparison) => ({
    name: comparison.slug,
    metadata: comparisonMetadata(comparison),
    path: comparisonPath(comparison),
  })),
]

describe('social previews', () => {
  it('describes the published painting at its actual dimensions', async () => {
    const image = homeMetadata('fr').socialImage
    const file = await sharp(`public${image.url}`).metadata()
    expect(image.type).toBe(`image/${file.format}`)
    expect([file.width, file.height]).toEqual([image.width, image.height])
    expect(image.alt).toContain('Degas')
    for (const { metadata } of frenchOnly) expect(metadata.socialImage).toEqual(image)
  })

  it('shares the same artwork with localised descriptions', () => {
    const fr = homeMetadata('fr').socialImage
    const en = homeMetadata('en').socialImage
    expect(en.url).toBe(fr.url)
    expect(en.alt).toContain('Degas')
    expect(en.alt).not.toBe(fr.alt)
  })
})

describe('hreflang on the pages that exist in one language', () => {
  it('covers the twenty French-only pages', () => {
    expect(frenchOnly).toHaveLength(20)
  })

  it.each(frenchOnly)('names $name itself, as fr and as x-default, and no other language', ({ metadata, path }) => {
    expect(metadata.alternates.canonical).toBe(path)
    expect(metadata.alternates.languages).toEqual({ fr: path, 'x-default': path })
  })
})

describe('hreflang on the catalogue pages', () => {
  it('still pairs both languages', () => {
    expect(pageMetadata('audit', 'fr').alternates.languages).toEqual({
      fr: '/audit',
      en: '/en/audit',
      'x-default': '/audit',
    })
  })
})

describe('the head of the 404', () => {
  it.each(locales)('has a title and noindex in %s', (locale) => {
    const head = notFoundHead(locale)
    expect(head.robots).toBe('noindex')
    expect(head.title).toBe(
      locale === 'fr' ? 'Page introuvable · La Française du Logiciel' : 'Page not found · La Française du Logiciel',
    )
  })
})
