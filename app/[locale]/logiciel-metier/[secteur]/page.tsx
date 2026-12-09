import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlockSections } from '@/components/article'
import { ContactCta } from '@/components/contact-cta'
import { ArrowLink } from '@/components/hover-arrow'
import { JsonLd } from '@/components/json-ld'
import { PageHeader } from '@/components/page-header'
import { Section } from '@/components/section'
import { SECTORS, sectorBySlug, sectorsFor } from '@/content/sectors'
import { format, getMessages, isLocale } from '@/lib/i18n'
import { landingSections } from '@/lib/landing'
import { sectorMetadata } from '@/lib/metadata'
import { sectorGraph } from '@/lib/schema'
import { sectorPath } from '@/lib/sectors'

/**
 * The industry landing pages: the sibling system to the location pages,
 * one branch over. Absent from the navbar, linked from the conseil page
 * and from each other; an unknown métier matches no route.
 */
export const dynamicParams = false

export function generateStaticParams() {
  return SECTORS.map((sector) => ({ locale: sector.locale, secteur: sector.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/logiciel-metier/[secteur]'>): Promise<Metadata> {
  const { locale, secteur } = await params
  if (!isLocale(locale)) return {}

  const sector = sectorBySlug(locale, secteur)
  return sector ? sectorMetadata(sector) : {}
}

export default async function SectorPage({
  params,
}: PageProps<'/[locale]/logiciel-metier/[secteur]'>) {
  const { locale, secteur } = await params
  if (!isLocale(locale)) notFound()

  const sector = sectorBySlug(locale, secteur)
  if (!sector) notFound()

  const t = getMessages(locale).sectors
  const siblings = sectorsFor(locale).filter((other) => other.slug !== sector.slug)

  return (
    <>
      <JsonLd graph={sectorGraph(sector)} />
      <PageHeader title={sector.title} intro={sector.description} />
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <BlockSections sections={landingSections(sector)} />
        </div>
      </div>
      {siblings.length > 0 ? (
        <Section title={t.also} className="border-t border-border">
          <div className="flex flex-col items-start gap-4">
            {siblings.map((other) => (
              <ArrowLink key={other.slug} href={sectorPath(other)}>
                {format(t.link, { sector: other.forSector })}
              </ArrowLink>
            ))}
          </div>
        </Section>
      ) : null}
      <ContactCta locale={locale} />
    </>
  )
}
