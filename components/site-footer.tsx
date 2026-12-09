import { Fragment } from 'react'
import Link from 'next/link'
import { BrandBanner } from '@/components/logo'
import { locationsFor } from '@/content/locations'
import { sectorsFor } from '@/content/sectors'
import { format, getMessages, type Locale } from '@/lib/i18n'
import { locationPath, locationsIndexPath } from '@/lib/locations'
import { path } from '@/lib/routes'
import { sectorPath, sectorsIndexPath } from '@/lib/sectors'

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getMessages(locale).footer
  const areas = locationsFor(locale)
  const trades = sectorsFor(locale)

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <BrandBanner className="max-w-sm" locale={locale} />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{t.tagline}</p>
            <div className="flex flex-col gap-2.5">
              <span className="font-serif text-lg italic leading-none text-foreground">
                {t.madeIn}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-24 bg-[linear-gradient(90deg,var(--blue),oklch(0.75_0.02_264)_50%,var(--red))]"
              />
            </div>
          </div>

          {t.columns.map((col) => (
            <div key={col.key} className="flex flex-col gap-4">
              <h3 className="text-xs font-medium text-foreground">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* The landing pages, as two quiet rows rather than more columns:
            short anchors, site-wide reach, and no city-links wall. */}
        {areas.length > 0 || trades.length > 0 ? (
          <div className="mt-14 flex flex-col gap-2.5">
            {areas.length > 0 ? (
              <InlineLinkRow
                label={t.byRegion}
                labelHref={locationsIndexPath(locale)}
                links={areas.map((location) => ({
                  label: location.name,
                  href: locationPath(location),
                }))}
              />
            ) : null}
            {trades.length > 0 ? (
              <InlineLinkRow
                label={t.byTrade}
                labelHref={sectorsIndexPath(locale)}
                links={trades.map((sector) => ({ label: sector.name, href: sectorPath(sector) }))}
              />
            ) : null}
          </div>
        ) : null}

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            {format(t.copyright, { year: new Date().getFullYear() })}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href={path('mentionsLegales', locale)}
              className="text-xs text-muted-foreground transition-colors duration-300 ease-out hover:text-foreground"
            >
              {t.legal}
            </Link>
            <Link
              href={path('confidentialite', locale)}
              className="text-xs text-muted-foreground transition-colors duration-300 ease-out hover:text-foreground"
            >
              {t.privacy}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

/** A label then its links on one wrapping line, separated by middots. */
function InlineLinkRow({
  label,
  labelHref,
  links,
}: {
  label: string
  /** The index of the row's pages, which the label links to. */
  labelHref: string
  links: readonly { label: string; href: string }[]
}) {
  return (
    <p className="text-xs leading-relaxed text-muted-foreground">
      <Link
        href={labelHref}
        className="text-foreground transition-colors duration-300 ease-out hover:text-muted-foreground"
      >
        {label}
      </Link>{' '}
      {links.map((link, i) => (
        <Fragment key={link.href}>
          {i > 0 ? <span aria-hidden="true"> · </span> : null}
          <Link
            href={link.href}
            className="transition-colors duration-300 ease-out hover:text-foreground"
          >
            {link.label}
          </Link>
        </Fragment>
      ))}
    </p>
  )
}

/** mailto and hash targets stay plain anchors; routes use the router. */
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className =
    'text-sm text-muted-foreground transition-colors duration-300 ease-out hover:text-foreground'
  if (href.startsWith('/') && !href.includes('#')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  )
}
