import type { APIRoute } from 'astro'
import { llmsTxt } from '@/lib/llms'

export const GET: APIRoute = () =>
  new Response(llmsTxt(), {
    headers: {
      /* Markdown, but served as plain text so a browser shows it instead of
         downloading it. */
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
    },
  })
