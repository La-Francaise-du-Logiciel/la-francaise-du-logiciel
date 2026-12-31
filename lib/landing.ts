import { CLIENTS } from '@/lib/clients'
import { COMPANY } from '@/lib/company'
import { format, getMessages, type Locale } from '@/lib/i18n'
import type { FaqItem, Section } from '@/lib/markdown/render'
import { subscriptionPlans } from '@/lib/home'
import { formatPrice } from '@/lib/offer'

type LandingPage = {
  locale: Locale
  sections: readonly Section[]
  faq: readonly FaqItem[]
}

/**
 * The body of a landing page — place or métier — as both the HTML and the
 * markdown render it: the facts first, so a reader or an engine gets who,
 * what and how much before the argument, then who we have worked with, the
 * page's own sections and its FAQ.
 *
 * The facts and the FAQ are built by their own functions so the HTML can
 * give each its own component; the markdown takes the three in one list.
 */
export function landingSections(page: LandingPage): Section[] {
  const faq = landingFaq(page)
  /* The opening has no heading of its own: after the client list it would
     read as part of it, so here it keeps its place under the facts. */
  const opening = page.sections.filter((section) => !section.title)
  const titled = page.sections.filter((section) => section.title)
  return [landingFacts(page.locale), ...opening, landingClients(page.locale), ...titled, ...(faq ? [faq] : [])]
}

export function landingFacts(locale: Locale): Section {
  const { title, subscription, entries } = landingBrief(locale)
  return {
    title,
    blocks: [
      {
        kind: 'entries',
        entries: [
          { label: subscription.label, value: `${subscription.price} ${subscription.per}. ${subscription.terms}` },
          ...entries,
        ],
      },
    ],
  }
}

export function landingBrief(locale: Locale) {
  const { landing, home } = getMessages(locale)
  const { who, shared, code } = landing.facts
  const [first, second] = subscriptionPlans(locale)
  const per = home.hero.per
  return {
    title: landing.factsTitle,
    subscription: {
      label: first.name,
      price: formatPrice(first.monthly, locale),
      per,
      terms: `${first.capacity}. ${first.scope}`,
    },
    entries: [
      { label: second.name, value: `${formatPrice(second.monthly, locale)} ${per}. ${second.capacity}. ${second.scope}` },
      shared,
      code,
      { label: who.label, value: format(who.value, { company: COMPANY.tradingName, city: COMPANY.address.city }) },
    ],
  }
}

/** The logos of the HTML, by name. */
export function landingClients(locale: Locale): Section {
  return {
    title: getMessages(locale).home.clients.title,
    blocks: [{ kind: 'bullets', items: CLIENTS.map((client) => client.name) }],
  }
}

/** The questions, one subsection each; null when the page has none. */
export function landingFaq(page: Pick<LandingPage, 'locale' | 'faq'>): Section | null {
  if (!page.faq.length) return null

  return {
    title: getMessages(page.locale).landing.faqTitle,
    sections: page.faq.map((item) => ({
      title: item.question,
      blocks: [{ kind: 'prose', paragraphs: [item.answer] }],
    })),
  }
}
