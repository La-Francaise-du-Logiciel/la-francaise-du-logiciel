---
name: lfl-seo-weekly
description: Weekly SEO run for francaisedulogiciel.fr. Reads Search Console, index status and a few live rankings through the OpenSEO connector, makes up to three fixes on the site's pages, checks them, pushes a seo/weekly-<date> branch and opens a pull request with a Vercel preview, then reports. Use for the scheduled Monday run, or when asked for an SEO check-up or the weekly SEO report.
---

# Weekly SEO run

The site is young and small: about 1,000 impressions a month in December 2026, almost no clicks. A week with no fix is a normal result. Say so and stop there.

## Limits

- Never merge to `master`: merging deploys to production, and Vincent does it.
- At most three fixes a week.
- Leave a page alone for four weeks after its copy changed, unless something on it is broken. Google took two to six weeks to come back to these pages in the autumn, so earlier numbers describe the old text. `git log --since='4 weeks ago' origin/master -- <file>` tells you.
- Don't redo a fix that waits in an open `seo/weekly-*` pull request, or edit a page another open branch changes.
- Never invent a client, a result, a price, a delay or a capability. A fix that needs a new fact goes under "Needs you".
- Spend at most 60 OpenSEO credits a run. Search Console, `inspect_urls`, reports and project context are free.
- Don't create accounts, contact anyone or make a report public.

## 1. Set up

Call `mcp__claude_ai_OpenSEO__whoami`. It must show `vincent@francaisedulogiciel.fr`. If the connector is missing or shows another account, stop and report that: don't use another project's data.

- OpenSEO project: `f6d84753-b62d-4a25-823d-dd0d0b35bba4`
- Search Console property: `sc-domain:francaisedulogiciel.fr`

```sh
git status --short        # must be clean; if it isn't, stop and say what is there
git fetch origin
gh pr list --state open
git switch -C seo/weekly-$(date +%F) origin/master
pnpm install --frozen-lockfile
```

Read the project context (`get_project_context`) and the last "Weekly SEO run" report's summary (`list_reports`, `get_report`). They hold last week's numbers and what was being watched.

## 2. Collect

1. **Search Console**, ending three days ago because later days are incomplete: the last 7 days against the 7 before, and the last 28 against the 28 before. By date, by page, by query, and by query and page.
2. **Index status** of every URL in `https://francaisedulogiciel.fr/sitemap.xml`, ten at a time with `inspect_urls`. Note the last crawl date of the pages changed recently.
3. **Live rankings**, France, desktop, depth 50, for these queries only: "développement logiciel sur mesure strasbourg", "développement logiciel sur mesure alsace", "logiciel sur mesure alsace". A keyword that is still running costs nothing to ask for again.
4. **The live site**: every sitemap URL answers 200 with one H1, a title, a description and a canonical to itself. Run the requests in parallel.

Averages at this volume jump around. Don't call a change a trend on fewer than about 30 impressions, and give the impressions next to every position.

## 3. Choose

In this order, stopping at three:

1. Something broken on a live page. Several small ones count as one fix.
2. A page at positions 4 to 30 whose title, H1 or headings don't say what the query says. Write for the query with the most impressions.
3. A page on Google's first page that gets no clicks: rewrite the title and description to say what the page gives, such as the price or the place.
4. A question people type that a ranking page doesn't answer, when the answer is already a fact on the site.
5. A page Google hasn't indexed, or one at positions 8 to 30: one or two links from related pages, in a sentence where the link helps the reader.

New pages are proposals for the report, at most two, with the impressions behind them. Don't write them.

## 4. Fix

Copy lives in `content/locations`, `content/sectors`, `content/comparisons`, `content/articles` and `messages/fr.ts` (English twin in `messages/en.ts`). Bump `updated` in a content file when its text changes: it sets the sitemap date.

Follow the `unslop` skill, and Vincent's rules for this site:

- Write « nous », « l'équipe », « nos ingénieurs ». Nothing that makes the company sound new, small or cheap.
- Lead with the subscription. Fixed price comes second. Prices come from `lib/offer.ts`, never typed by hand.
- Don't push sovereignty or European hosting.
- A headline is one plain sentence with one idea.
- Keep paragraphs short, and never repeat one between two place pages.

## 5. Check

Run these together, then look at each changed page in a browser at desktop and phone width:

```sh
pnpm test & pnpm lint & pnpm typecheck & pnpm build & wait
```

Read each result: `wait` hides a failure. Revert a fix you can't get to pass, and report it.

## 6. Push

One commit, saying what changed on which page and which query it is for. Push the branch and open a pull request to `master`. Vercel builds a preview from it and comments with the link. The preview needs a Vercel login, so a plain fetch gets a redirect: check that the Vercel check passed, and rely on the pages you looked at in step 5. If there is no fix, there is no branch to push.

## 7. Report

Save it in OpenSEO with `save_report` (format from `get_report_format`), titled "Weekly SEO run, <date>", and add one line to the research log. Keep the report private. Then end with the same thing as a short message:

1. **Numbers**: clicks, impressions and average position for the week and the 28 days, each against the period before, and pages indexed out of the sitemap's total. The three live rankings against last week.
2. **Changed**: each fix with its preview link, the query, its impressions and position. The pull request link. Or "nothing this week", and why.
3. **Needs you**: pull requests still waiting, pages to submit by hand in Search Console (Google has no tool for this that you can call), new-page proposals, missing facts, a low credit balance.
4. **Watching**: what moved but isn't worth acting on yet.
