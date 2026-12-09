import type { APIRoute } from 'astro'
import { markdownPage } from '@/lib/markdown/serve'

/**
 * The markdown documents at the address they have always had behind the
 * scenes. Nothing links here and robots.txt keeps crawlers out: the
 * middleware answers `.md` addresses and `Accept: text/markdown` itself.
 * This stays so that an address an agent may have seen keeps answering.
 */
export const GET: APIRoute = ({ params }) => markdownPage(params.locale ?? '', params.page ?? '')
