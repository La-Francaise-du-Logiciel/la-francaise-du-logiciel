import { COMPANY } from '@/lib/company'
import { format, getMessages, type Locale } from '@/lib/i18n'
import type { FaqItem, Section } from '@/lib/markdown/render'
import { formatPrice, OFFER } from '@/lib/offer'

/**
 * The body of a landing page — place or métier — as both the HTML and the
 * markdown render it: the facts first, so a reader or an engine gets who,
 * what and how much before the argument, then the page's own sections,
 * then its FAQ.
 */
export function landingSections(page: {
  locale: Locale
  sections: readonly Section[]
  faq: readonly FaqItem[]
}): Section[] {
  const t = getMessages(page.locale).landing
  const price = (amount: number) => formatPrice(amount, page.locale)
  const f = t.facts

  const facts: Section = {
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

  const faq: Section[] = page.faq.length
    ? [
        {
          title: t.faqTitle,
          sections: page.faq.map((item) => ({
            title: item.question,
            blocks: [{ kind: 'prose', paragraphs: [item.answer] }],
          })),
        },
      ]
    : []

  return [facts, ...page.sections, ...faq]
}
