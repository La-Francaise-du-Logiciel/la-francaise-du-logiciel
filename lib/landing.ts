import { COMPANY } from '@/lib/company'
import { format, getMessages, type Locale } from '@/lib/i18n'
import type { FaqItem, Section } from '@/lib/markdown/render'
import { formatPrice, OFFER } from '@/lib/offer'

type LandingPage = {
  locale: Locale
  sections: readonly Section[]
  faq: readonly FaqItem[]
}

/**
 * The body of a landing page — place or métier — as both the HTML and the
 * markdown render it: the facts first, so a reader or an engine gets who,
 * what and how much before the argument, then the page's own sections,
 * then its FAQ.
 *
 * The facts and the FAQ are built by their own functions so the HTML can
 * give each its own component; the markdown takes the three in one list.
 */
export function landingSections(page: LandingPage): Section[] {
  const faq = landingFaq(page)
  return [landingFacts(page.locale), ...page.sections, ...(faq ? [faq] : [])]
}

/** Who, what and how much, as label/value pairs. */
export function landingFacts(locale: Locale): Section {
  const t = getMessages(locale).landing
  const price = (amount: number) => formatPrice(amount, locale)
  const f = t.facts

  return {
    title: t.factsTitle,
    blocks: [
      {
        kind: 'entries',
        entries: [
          {
            label: f.who.label,
            value: format(f.who.value, { company: COMPANY.tradingName, city: COMPANY.address.city }),
          },
          {
            label: f.subscription.label,
            value: format(f.subscription.value, { price: price(OFFER.subscriptionMonthly) }),
          },
          { label: f.project.label, value: format(f.project.value, { price: price(OFFER.projectFrom) }) },
          { label: f.audit.label, value: format(f.audit.value, { price: price(OFFER.auditFrom) }) },
          { label: f.code.label, value: f.code.value },
        ],
      },
    ],
  }
}

/**
 * The same facts, shaped for the page rather than for a list: the
 * subscription's price set apart, the rest as short entries. The words are
 * the catalogue's, the ones the markdown prints: the subscription's
 * sentence is split after its first full stop, `{price} HT par mois` on
 * one side, its terms on the other.
 */
export function landingBrief(locale: Locale) {
  const t = getMessages(locale).landing
  const f = t.facts
  const price = (amount: number) => formatPrice(amount, locale)
  const [lead, ...terms] = f.subscription.value.split('. ')

  return {
    title: t.factsTitle,
    subscription: {
      label: f.subscription.label,
      price: price(OFFER.subscriptionMonthly),
      per: lead.replace('{price}', '').trim(),
      terms: terms.join('. '),
    },
    entries: [
      { label: f.project.label, value: format(f.project.value, { price: price(OFFER.projectFrom) }) },
      { label: f.audit.label, value: format(f.audit.value, { price: price(OFFER.auditFrom) }) },
      { label: f.code.label, value: f.code.value },
      {
        label: f.who.label,
        value: format(f.who.value, { company: COMPANY.tradingName, city: COMPANY.address.city }),
      },
    ],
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
