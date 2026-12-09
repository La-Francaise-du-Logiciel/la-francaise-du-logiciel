# SEO/GEO parity check

`scripts/parity.mjs` shows whether a new build serves every URL the way the live site
does. Run it before production moves to another platform. It needs Node 22 or later
and has no dependencies.

```sh
# 1. Baseline: the live site.
node scripts/parity.mjs snapshot https://francaisedulogiciel.fr /tmp/lfl-parity/baseline.json

# 2. Candidate: the new build. --include makes it request every URL the baseline
#    requested, so a page that drops out of the new sitemap still gets checked.
node scripts/parity.mjs snapshot http://localhost:4321 /tmp/lfl-parity/candidate.json \
  --include /tmp/lfl-parity/baseline.json

# 3. Compare. Exit code 1 if anything is a BLOCKER.
node scripts/parity.mjs compare /tmp/lfl-parity/baseline.json /tmp/lfl-parity/candidate.json \
  [--ignore '^/(en)?$'] [--verbose]
```

## What a snapshot requests

Redirects are never followed. Each response is recorded as it arrives.

- Every `<loc>` in the origin's `/sitemap.xml`, requested from the origin being
  snapshotted. Each one also gets its `.md` address (`/` becomes `/index.md`).
- `/fr`, `/fr/conseil` and `/fr/logiciel-metier/btp`, the unknown paths `/nope`,
  `/en/nope`, `/nope.md` and `/logiciel-metier/nope`, and the trailing-slash variants
  `/audit/`, `/en/consulting/` and `/logiciel-metier/btp/`.
- The files `/index.md`, `/en/index.md`, `/llms.txt`, `/robots.txt`, `/sitemap.xml`,
  `/feed.xml` and the IndexNow key.
- Every internal target the pages point at but that is not in the list yet: `<a>`
  links, canonical, hreflang, alternates, icons, og:image, Link header targets and
  links inside markdown. This repeats until no new targets turn up (at most 400).

Page paths are requested in several modes:

| mode         | headers                                                               | where               |
| ------------ | --------------------------------------------------------------------- | ------------------- |
| `plain`      | browser `Accept`, no `Accept-Language` (what a crawler sends)         | every path          |
| `markdown`   | `Accept: text/markdown`                                               | page paths          |
| `browser-en` | `Accept-Language: en`, `Sec-Fetch-Dest: document`                     | French page paths   |
| `fetch`      | `Accept: */*`, `Accept-Language: *` (Node's `fetch` defaults; many agents send these) | French page paths   |
| `cookie-fr`  | `Cookie: locale=fr`, `Accept-Language: en`, `Sec-Fetch-Dest: document` | English page paths  |
| `www`        | the `www.` host, for `/` and `/audit`                                 | once                |

The `www` mode connects to `https://www.francaisedulogiciel.fr` when the snapshot is
of the live site. For any other origin it connects to that origin and sends
`Host: www.francaisedulogiciel.fr`.

The tool records these headers: status, `Location`, `Content-Type`, `Link`, `Vary`,
`Cache-Control` and `X-Robots-Tag`.

- **HTML:** `<html lang>`, title, meta description, robots meta, canonical, hreflang,
  other alternates (markdown, RSS), `og:*` and `twitter:*`, icons, h1, h2, internal
  and external links, JSON-LD (parsed, keys sorted) and a visible word count.
- **Markdown and text:** the full body. Markdown front matter is also parsed
  separately. The sitemap is also parsed into its entries.

Every URL in a snapshot is rewritten from the snapshotted origin to
`https://francaisedulogiciel.fr` (change it with `--site`). That way a localhost
candidate and the live baseline use the same URLs.

## Severity

- **BLOCKER**:
  - status changes (except within the same redirect class, see WARN)
  - `Location`, canonical, hreflang, robots meta, `X-Robots-Tag` and media type
  - the Link `rel=canonical`
  - sitemap entries lost or their alternates changed
  - robots rules, the `llms.txt` body and the IndexNow key
  - JSON-LD nodes lost, or a change to their `@type`, `@id`, `url`, `item` or any
    breadcrumb
  - title, description or h1 missing
  - front matter `url` or `language`
  - a URL the baseline got from its sitemap that the candidate never requested
  - an internal link, canonical, hreflang or Link target that answers 4xx/5xx on the
    candidate, unless it was already broken on the baseline (then WARN)
- **WARN**:
  - title, description or h1 text
  - other JSON-LD values
  - og/twitter image
  - `<html lang>`
  - a removed alternate link
  - markdown and feed bodies, other front matter
  - word count down by more than 30%
  - sitemap lastmod or priority, or a sitemap entry added
  - charset differences
  - 301↔308 or 302↔307 swaps, which crawlers treat the same way
- **INFO**: everything else (`Vary`, `Cache-Control`, icons, other og/twitter tags,
  h2, links added or removed). It is hidden unless you pass `--verbose`.

`--ignore <regex>` downgrades text-level differences to INFO on matching paths:
title, description, h1, JSON-LD values, og text, markdown and `llms.txt` bodies,
word count. It never downgrades status, location, canonical, hreflang, robots,
content type, structural JSON-LD or broken links.
