import Link from 'next/link'
import { Reveal } from '@/components/reveal'

/**
 * The index of a family of landing pages — the places, or the métiers —
 * as the article index lays out its posts: ruled rows, the page's title
 * as the link, its description under it.
 */
export function LandingIndex({
  items,
}: {
  items: readonly { href: string; title: string; description: string }[]
}) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        {items.map((item, i) => (
          <Reveal
            key={item.href}
            delay={i * 80}
            as="article"
            className="border-b border-border py-10 first:pt-0 last:border-0"
          >
            <h2 className="text-balance font-serif text-2xl leading-tight tracking-tight sm:text-3xl">
              <Link
                href={item.href}
                className="transition-colors duration-300 ease-out hover:text-muted-foreground"
              >
                {item.title}
              </Link>
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
