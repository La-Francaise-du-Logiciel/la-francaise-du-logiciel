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
    price: formatPrice(OFFER.essentiel, locale),
  })
}

export function homeFaq(locale: Locale): FaqItem[] {
  const prices = {
    essentiel: formatPrice(OFFER.essentiel, locale),
    intensif: formatPrice(OFFER.intensif, locale),
  }
  return getMessages(locale).home.faq.items.map(({ question, answer }) => ({
    question,
    answer: format(answer, prices),
  }))
}

export function subscriptionPlans(locale: Locale) {
  const t = getMessages(locale).home.offer
  return [
    { name: 'Essentiel', monthly: OFFER.essentiel, ...t.essentiel },
    { name: 'Intensif', monthly: OFFER.intensif, ...t.intensif },
  ]
}
