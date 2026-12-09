import { format, getMessages, type Locale } from '@/lib/i18n'
import type { FaqItem } from '@/lib/markdown/render'
import { formatPrice, OFFER } from '@/lib/offer'

/**
 * The home page's copy that carries a price, filled in from lib/offer so
 * the HTML, the markdown and the JSON-LD state the same figures.
 */

/**
 * The site's own description, which names the monthly price: the home
 * page's meta description, the Organization, WebSite and home WebPage
 * nodes, and llms.txt all read it from here.
 */
export function siteDescription(locale: Locale): string {
  return format(getMessages(locale).metadata.description, {
    price: formatPrice(OFFER.subscriptionMonthly, locale),
  })
}

/** The terms of the subscription, as questions and answers. */
export function homeFaq(locale: Locale): FaqItem[] {
  const price = formatPrice(OFFER.subscriptionMonthly, locale)
  return getMessages(locale).home.faq.items.map((item) => ({
    question: item.question,
    answer: format(item.answer, { price }),
  }))
}

/** The two alternatives to the subscription, each with its floor price. */
export function homeAlternatives(locale: Locale) {
  const t = getMessages(locale).home.offer.alternatives
  const from = (amount: number) => format(t.from, { price: formatPrice(amount, locale) })
  return [
    { ...t.project, from: from(OFFER.projectFrom) },
    { ...t.audit, from: from(OFFER.auditFrom) },
  ]
}
