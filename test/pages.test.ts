import { describe, expect, it } from 'vitest'
import { ARTICLES } from '@/content/articles'
import { LOCATIONS } from '@/content/locations'
import { COMPARISONS } from '@/content/comparisons'
import { SECTORS } from '@/content/sectors'
import { articlePath } from '@/lib/articles'
import { locationPath } from '@/lib/locations'
import { resolvePage } from '@/lib/pages'
import { publicPaths } from '@/lib/routes'
import { comparisonPath } from '@/lib/comparisons'
import { sectorPath } from '@/lib/sectors'

/**
 * The catch-all route renders whatever resolvePage names, and a 404 for
 * null, so this is the list of addresses the site answers.
 */
describe('resolvePage', () => {
  it.each(publicPaths().map(({ id, locale, path }) => [path, id, locale]))(
    'resolves %s to %s in %s',
    (path, id, locale) => {
      const page = resolvePage(path)
      expect(page).toMatchObject(id === 'home' ? { kind: 'home', locale } : { kind: 'catalogue', id, locale })
    },
  )

  it('resolves every article, place and métier from its registry', () => {
    for (const article of ARTICLES) expect(resolvePage(articlePath(article))?.kind).toBe('article')
    for (const location of LOCATIONS) expect(resolvePage(locationPath(location))?.kind).toBe('location')
    for (const sector of SECTORS) expect(resolvePage(sectorPath(sector))?.kind).toBe('sector')
    for (const comparison of COMPARISONS) {
      expect(resolvePage(comparisonPath(comparison))?.kind).toBe('comparison')
    }
  })

  it('resolves the indexes of the sections that have pages', () => {
    expect(resolvePage('/articles')?.kind).toBe('articles')
    expect(resolvePage('/logiciel-sur-mesure')?.kind).toBe('locations')
    expect(resolvePage('/logiciel-metier')?.kind).toBe('sectors')
    expect(resolvePage('/comparer')?.kind).toBe('comparisons')
  })

  it.each([
    '/nope',
    '/en/nope',
    '/en/conseil',
    '/consulting',
    '/fr/conseil',
    '/en/articles',
    '/articles/nope',
    '/articles/a/b',
    '/logiciel-metier/nope',
    '/logiciel-sur-mesure/nope',
  ])('resolves %s to nothing', (path) => {
    expect(resolvePage(path)).toBeNull()
  })
})
