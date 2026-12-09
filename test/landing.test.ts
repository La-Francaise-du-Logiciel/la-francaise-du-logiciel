import { describe, expect, it } from 'vitest'
import { locales } from '@/lib/i18n'
import { landingBrief, landingFacts } from '@/lib/landing'

describe('the landing brief', () => {
  it.each(locales)('says what the facts say, in the same words, in %s', (locale) => {
    const brief = landingBrief(locale)
    const block = landingFacts(locale).blocks![0]
    if (block.kind !== 'entries') throw new Error('the facts are entries')
    const facts = block
    const subscription = facts.entries.find((entry) => entry.label === brief.subscription.label)!

    expect(`${brief.subscription.price} ${brief.subscription.per}. ${brief.subscription.terms}`).toBe(subscription.value)
    for (const entry of brief.entries) expect(facts.entries).toContainEqual(entry)
    expect(brief.entries).toHaveLength(facts.entries.length - 1)
  })
})
