import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlockSections } from '@/components/article'
import { ContactCta } from '@/components/contact-cta'
import { ArrowLink } from '@/components/hover-arrow'
import { JsonLd } from '@/components/json-ld'
import { PageHeader } from '@/components/page-header'
import { Section } from '@/components/section'
import { LOCATIONS, locationBySlug, locationsFor } from '@/content/locations'
import { format, getMessages, isLocale } from '@/lib/i18n'
import { locationPath } from '@/lib/locations'
import { landingSections } from '@/lib/landing'
import { locationMetadata } from '@/lib/metadata'
import { locationGraph } from '@/lib/schema'

/**
 * The local landing pages. Deliberately absent from the navbar: they are
 * for the visitor who searched for the work in their own place, and they
 * link to each other and to the service pages.
 *
 * Only the places in the registry exist — an unknown zone matches no
 * route and lands on the global 404, like the articles one branch over.
 */
export const dynamicParams = false

export function generateStaticParams() {
  return LOCATIONS.map((location) => ({ locale: location.locale, zone: location.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/logiciel-sur-mesure/[zone]'>): Promise<Metadata> {
  const { locale, zone } = await params
  if (!isLocale(locale)) return {}

  const location = locationBySlug(locale, zone)
  return location ? locationMetadata(location) : {}
}

export default async function LocationPage({
  params,
}: PageProps<'/[locale]/logiciel-sur-mesure/[zone]'>) {
  const { locale, zone } = await params
  if (!isLocale(locale)) notFound()

  const location = locationBySlug(locale, zone)
  if (!location) notFound()

  const t = getMessages(locale).locations
  const siblings = locationsFor(locale).filter((other) => other.slug !== location.slug)

  return (
    <>
      <JsonLd graph={locationGraph(location)} />
      <PageHeader title={location.title} intro={location.description} />
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <BlockSections sections={landingSections(location)} />
        </div>
      </div>
      {siblings.length > 0 ? (
        <Section title={t.also} className="border-t border-border">
          <div className="flex flex-col items-start gap-4">
            {siblings.map((other) => (
              <ArrowLink key={other.slug} href={locationPath(other)}>
                {format(t.link, { place: other.inPlace })}
              </ArrowLink>
            ))}
          </div>
        </Section>
      ) : null}
      <ContactCta locale={locale} />
    </>
  )
}
