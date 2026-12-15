import { getIntlTag, type Locale } from '@/lib/locale'

/** One subscription, billed monthly in euros before VAT. */
export const OFFER = {
  essentiel: 2000,
  intensif: 3900,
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

/** Shared by the French comparison, industry and location FAQs. */
export const monthlyRatesFr = `Essentiel coûte ${formatPrice(OFFER.essentiel, 'fr')} HT par mois pour une demande à la fois. Intensif coûte ${formatPrice(OFFER.intensif, 'fr')} HT par mois pour deux demandes en parallèle.`
