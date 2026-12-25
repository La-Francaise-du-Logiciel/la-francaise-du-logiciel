/**
 * The companies we have worked with, in the order the home page shows them.
 * Their names are proper nouns, so they live here rather than in messages/.
 *
 * The files are printed in the site's ink on a transparent ground, at about
 * twice their displayed size. `shown` is the displayed height in pixels,
 * set by eye so that no logo outweighs the others.
 */
export const CLIENTS = [
  { name: 'Elior Group', src: '/images/clients/elior.webp', width: 494, height: 56, shown: 22 },
  { name: 'Schmidt Groupe', src: '/images/clients/schmidt.webp', width: 244, height: 80, shown: 40 },
  { name: 'The 0.1% Group', src: '/images/clients/the-01-group.webp', width: 242, height: 137, shown: 52 },
  { name: 'Affluence', src: '/images/clients/affluence.webp', width: 403, height: 96, shown: 44 },
  { name: 'Mévolution Consulting', src: '/images/clients/mevolution.webp', width: 330, height: 112, shown: 56 },
] as const
