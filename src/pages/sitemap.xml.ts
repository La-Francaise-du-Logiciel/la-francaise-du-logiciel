import type { APIRoute } from 'astro'
import { sitemapXml } from '@/lib/sitemap'

export const GET: APIRoute = () =>
  new Response(sitemapXml(), {
    headers: {
      'content-type': 'application/xml',
      'cache-control': 'public, max-age=0, must-revalidate',
    },
  })
