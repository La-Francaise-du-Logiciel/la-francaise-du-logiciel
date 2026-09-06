import { Code, Cpu, Layers, Wrench } from 'lucide-react'
import { ContactCta } from '@/components/contact-cta'
import { RailSection, RowList, StepList } from '@/components/editorial'
import { ArrowLink } from '@/components/hover-arrow'
import { PageHeader } from '@/components/page-header'
import { CardGrid } from '@/components/section'
import { locationsFor } from '@/content/locations'
import { sectorsFor } from '@/content/sectors'
import { format, getMessages, type Locale } from '@/lib/i18n'
import { locationPath } from '@/lib/locations'
import { sectorPath } from '@/lib/sectors'

/* Custom development is the blue axis, as on the home page's pair of
   cards. The icons repeat the home card's, in the same order as its
   four offers. */
const ACCENT = 'var(--blue)'
const BUILD_ICONS = [Code, Layers, Cpu, Wrench]

export function ConseilView({ locale }: { locale: Locale }) {
  const messages = getMessages(locale)
  const t = messages.pages.conseil
  const areas = locationsFor(locale)
  const trades = sectorsFor(locale)

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      <RailSection num="01" accent={ACCENT} title={t.build.title}>
        <CardGrid items={t.build.items} columns={2} icons={BUILD_ICONS} accent={ACCENT} />
      </RailSection>
      <RailSection num="02" accent={ACCENT} title={t.how.title} tint>
        <StepList items={t.how.items} accent={ACCENT} />
      </RailSection>
      <RailSection num="03" accent={ACCENT} title={t.deliver.title} intro={t.deliver.intro}>
        <RowList items={t.deliver.items} />
      </RailSection>
      {/* The local pages exist for search; this is their one contextual
          home on the site, so a locale without any skips the section. */}
      {trades.length > 0 ? (
        <RailSection num="04" accent={ACCENT} title={t.sectors.title} intro={t.sectors.intro} tint>
          <div className="flex flex-col items-start gap-4">
            {trades.map((sector) => (
              <ArrowLink key={sector.slug} href={sectorPath(sector)}>
                {format(messages.sectors.link, { sector: sector.forSector })}
              </ArrowLink>
            ))}
          </div>
        </RailSection>
      ) : null}
      {areas.length > 0 ? (
        <RailSection
          num={trades.length > 0 ? '05' : '04'}
          accent={ACCENT}
          title={t.areas.title}
          intro={t.areas.intro}
          tint={trades.length === 0}
        >
          <div className="flex flex-col items-start gap-4">
            {areas.map((location) => (
              <ArrowLink key={location.slug} href={locationPath(location)}>
                {format(messages.locations.link, { place: location.inPlace })}
              </ArrowLink>
            ))}
          </div>
        </RailSection>
      ) : null}
      <ContactCta locale={locale} />
    </>
  )
}
