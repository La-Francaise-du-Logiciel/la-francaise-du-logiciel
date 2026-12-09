import type { APIRoute } from 'astro'
import { feedXml } from '@/lib/feed'

export const GET: APIRoute = () =>
  new Response(feedXml(), {
    headers: {
      'content-type': 'application/rss+xml; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
    },
  })
