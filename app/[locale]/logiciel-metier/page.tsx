import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContactCta } from '@/components/contact-cta'
import { JsonLd } from '@/components/json-ld'
import { LandingIndex } from '@/components/landing-index'
import { PageHeader } from '@/components/page-header'
import { sectorLocales, sectorsFor } from '@/content/sectors'
import { getMessages, isLocale } from '@/lib/i18n'
import { sectorsIndexMetadata } from '@/lib/metadata'
import { sectorsIndexGraph } from '@/lib/schema'
import { sectorPath } from '@/lib/sectors'

/**
 * The index of the industry pages, at their base path. Like the article
 * index, only a locale with pages under it gets one.
 */
export const dynamicParams = false

export function generateStaticParams() {
  return sectorLocales().map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/logiciel-metier'>): Promise<Metadata> {
  const { locale } = await params
  return isLocale(locale) ? sectorsIndexMetadata(locale) : {}
}

export default async function SectorsIndexPage({ params }: PageProps<'/[locale]/logiciel-metier'>) {
  const { locale } = await params
  if (!isLocale(locale) || sectorsFor(locale).length === 0) notFound()

  const t = getMessages(locale).sectors.index

  return (
    <>
      <JsonLd graph={sectorsIndexGraph(locale)} />
      <PageHeader title={t.title} intro={t.intro} />
      <LandingIndex
        items={sectorsFor(locale).map((sector) => ({
          href: sectorPath(sector),
          title: sector.metaTitle,
          description: sector.description,
        }))}
      />
      <ContactCta locale={locale} />
    </>
  )
}
