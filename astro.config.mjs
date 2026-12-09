import { existsSync, readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import vercel from '@astrojs/vercel'
import { defineConfig } from 'astro/config'

/**
 * The server code reads its settings from process.env (lib/site, lib/email,
 * the contact endpoint), which in production is the host's environment.
 * In `astro dev` the values live in `.env.local` or `.env`, and Vite only
 * hands those to import.meta.env, so they are copied into process.env
 * here. A variable already set in the environment wins.
 */
for (const file of ['.env.local', '.env']) {
  if (!existsSync(file)) continue
  for (const [key, value] of Object.entries(parseEnv(readFileSync(file, 'utf8')))) {
    process.env[key] ??= value
  }
}

/**
 * Every page renders on demand, in one Vercel function. The site would
 * prerender happily, but a prerendered page is served from Vercel's file
 * system without running the middleware, and src/middleware.ts has to see
 * every page request: the `/fr` redirect, markdown negotiation and language
 * negotiation all happen there. The pages are cheap to render, and there is
 * no data to wait on.
 *
 * The middleware runs inside the function (the adapter's default
 * middleware mode) rather than as a separate edge function, so `astro dev`
 * and production run the same code in the same order.
 */
export default defineConfig({
  output: 'server',
  adapter: vercel(),
  server: {
    host: '0.0.0.0',
    /* The dev server refuses unknown Host headers. The site's own names are
       let through, so the www redirect can be tried in `astro dev` too. */
    allowedHosts: ['.francaisedulogiciel.fr'],
  },
  /* The middleware owns trailing slashes: it answers `/conseil/` with a 308
     to `/conseil`, which is what the site has always done. Astro's own
     redirect would use 301 and would run before the middleware. */
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
})
