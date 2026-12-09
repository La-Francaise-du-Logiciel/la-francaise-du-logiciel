import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContactCta } from '@/components/contact-cta'
import { JsonLd } from '@/components/json-ld'
import { LandingIndex } from '@/components/landing-index'
import { PageHeader } from '@/components/page-header'
import { locationLocales, locationsFor } from '@/content/locations'
import { getMessages, isLocale } from '@/lib/i18n'
import { locationsIndexMetadata } from '@/lib/metadata'
import { locationsIndexGraph } from '@/lib/schema'
import { locationPath } from '@/lib/locations'

/**
 * The index of the location pages, at their base path. Like the article
 * index, only a locale with pages under it gets one.
 */
export const dynamicParams = false

export function generateStaticParams() {
  return locationLocales().map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/logiciel-sur-mesure'>): Promise<Metadata> {
  const { locale } = await params
  return isLocale(locale) ? locationsIndexMetadata(locale) : {}
}

export default async function LocationsIndexPage({ params }: PageProps<'/[locale]/logiciel-sur-mesure'>) {
  const { locale } = await params
  if (!isLocale(locale) || locationsFor(locale).length === 0) notFound()

  const t = getMessages(locale).locations.index

  return (
    <>
      <JsonLd graph={locationsIndexGraph(locale)} />
      <PageHeader title={t.title} intro={t.intro} />
      <LandingIndex
        items={locationsFor(locale).map((location) => ({
          href: locationPath(location),
          title: location.metaTitle,
          description: location.description,
        }))}
      />
      <ContactCta locale={locale} />
    </>
  )
}
