/**
 * A markdown document as the route handlers serve it.
 *
 * The markdown form is a second address for the same page, so it names
 * the HTML as canonical (RFC 6596, in a Link header since there is no
 * <head>): a crawler that finds `/audit.md` indexes `/audit`. The header
 * also repeats the llms.txt pointer that the middleware sets on everything
 * else, since the middleware leaves a markdown response's Link alone.
 */
export function markdownResponse(body: string, status: number, canonical?: string): Response {
  const link = [
    ...(canonical ? [`<${canonical}>; rel="canonical"`] : []),
    '</llms.txt>; rel="describedby"; type="text/plain"',
  ].join(', ')

  return new Response(body, {
    status,
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      /* The same page answers in two media types, so a shared cache has to
         key on Accept or it hands an agent the HTML a browser warmed. */
      vary: 'Accept, Accept-Encoding',
      'cache-control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
      link,
    },
  })
}
