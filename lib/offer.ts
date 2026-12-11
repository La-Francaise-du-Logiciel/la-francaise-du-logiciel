import { getIntlTag, type Locale } from '@/lib/i18n'

/**
 * The three offers and their prices, in one place: the landing pages'
 * « En bref », the Service nodes' `offers` and llms.txt all read them
 * from here, so a price change is one edit. Amounts are euros, before VAT.
 */
export const OFFER = {
  /** Unlimited requests, delivered one at a time, per créneau, monthly. */
  subscriptionMonthly: 2000,
  /** Fixed-price business tool, one process end to end, firm price: from. */
  projectFrom: 5000,
  /** Audit of an existing system: from. */
  auditFrom: 500,
  currency: 'EUR',
} as const

/** `2 000 €`, in the locale's own grouping and symbol placement. */
export function formatPrice(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(getIntlTag(locale), {
    style: 'currency',
    currency: OFFER.currency,
    maximumFractionDigits: 0,
  }).format(amount)
}
