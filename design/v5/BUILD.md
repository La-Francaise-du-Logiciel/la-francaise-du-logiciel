# Round 4: the subscription offer, no AI slop, a real hero, smooth motion

Start from `.council/v4/site/` (a copy of round 3, `.council/v3/site/`, which the owner called "much better"). Keep what he liked: ink on paper, no blue, colour only from the paintings and the tiny flag, the Caillebotte stage with the living-painting shader, the realistic Menuiserie Morel app, the repository that changes owner, the frame light, the seal, the footer curtain. Read `.council/v3/BUILD.md`, `.council/insp/NOUS-TEARDOWN.md` and `.council/v2/BUILD.md` (facts, placeholders, French typography, image sourcing rules) for context.

## The owner's requests (verbatim)
> Now adapt the website so that the MAIN offer is the unlimited developer for 2000€, with pretty much the same conditions as figue.ai. Then review the UI to remove all the AI slop elements (including but not limited to): numbered lists, so many tags and badges, etc. Also, the animation on the paintings fading from black and white to color must be faster, the hero of the page is not good IMHO and there is a lot of animations to smooth out and double check.

## 1. The offer (main, everything else is secondary)

**L’abonnement : 2 000 € HT / mois.** Model it on figue.ai's "Unlimited" (terms copied from figue's FAQ on 8 Dec 2026, rewrite them in LFL's voice, don't paste):
- **Demandes illimitées, livrées une à une.** You add as many requests as you want to your queue; we do them in the order of your priorities, one active request at a time per slot. "Illimité" is about the queue; what gets delivered depends on each request's complexity.
- **Un créneau = une demande active à la fois.** Need two things moving in parallel? Add a second créneau: 2 000 € HT / mois, an independent production stream, no volume discount. Otherwise one is enough. (Use the French word « créneau », not "slot".)
- **Why a subscription rather than a quote:** a quote freezes a scope that your business doesn't freeze. Here you reorder your queue whenever you want without renegotiating: the order of the requests changes, not the contract. For a truly closed scope or a hard deadline, the fixed-price project is better (see secondary offer).
- **Included:** développement, design d’interface, automatisation et IA, intégrations et API, relecture et livraison, reprise d’un existant (we look at your repo and access in the first call and tell you straight away whether we take it on; no forced rewrite).
- **Who does the work:** the two founders frame each request, choose the approach, review and validate every delivery. AI speeds up production; it never decides and never ships alone. That's what makes the price possible: you pay for verified results, not days.
- **Delivery time:** depends on complexity, access and checks. We clarify scope and steps with you. (Any animation is illustrative, not a guaranteed duration; say so once, discreetly.)
- **Not included:** third-party costs (hosting, domains, licences, APIs) billed by your providers in your name. We can host for you on Tensel (separate service), and everything stays transferable to your name. No on-call: no nights, weekends or guaranteed incident response.
- **Commitment:** monthly, no minimum duration, stop whenever you want. Cancel without notice or exit fees; the month started is due.
- **Pause:** with several créneaux, pause one for a month (it works until the end of the paid month, isn't billed the next, restarts by itself). With one créneau there's no pause: stop and restart when you need it again.
- **Ownership (LFL's core promise, make it shine here):** everything produced is yours. Code, designs, documentation, data structures: rights transfer as deliveries are paid. When you leave, we hand over the code and the access. This is the difference with renting software, and with most agencies.
- **Rhythm:** exchanges every working day with the founder on your account, and two points a month to step back and reprioritise (same as figue's "deux points business par mois").
- **CTA:** « Réserver un appel » (premier échange offert, 1 h, au téléphone ou en visio, avec Vincent). Secondary: « Voir l’offre ».

**Secondary offers**, short, one block, after the main offer: *Projet au forfait* (closed scope, fixed price after scoping, for a new tool or a dated delivery) and *Audit de l’existant* (prices `[à confirmer]`). They must clearly read as alternatives, not equals.

Rework the page structure and copy around the subscription. A visual of **the queue** belongs here: a calm board for Menuiserie Morel with « À faire », « En cours », « Livré, à valider » and real-sounding requests (« Relier les devis au stock bois », « Export comptable mensuel », « Corriger l’affichage du planning sur tablette »…), where one card moves along slowly. It can live in the stage window (e.g. the queue first, then the delivered feature opens: the orders app from round 3) or as its own section. Your call; it must read in two seconds.

## 2. A new hero
The current one (giant « À VOUS. » filling the screen + typed question bar) says nothing about what we sell. The new hero, in the first viewport at 1440×900 and at 390×844, must give: what it is, the price, the main condition, one CTA. figue-style two-beat headline, e.g. « Une équipe de développement. Sans recruter. » or better; price line « 2 000 € HT / mois » with « Demandes illimitées, livrées une à une. Sans engagement. »; the tiny flag next to « deux fondateurs français ». Keep the display face (thin condensed caps are part of the brand) but use it with restraint. The stage (painting + app window) should start in or right under the first viewport, so the product is visible without scrolling far. No typed placeholder bar in the hero.

## 3. Remove the AI slop
Go through every section and remove, not restyle:
- **Numbered things:** « 01 », « 02 », « Étape 1 », numbered section eyebrows (« 02 CE QUE VOUS RÉCUPÉREZ »), numbered offer rows.
- **Tags, badges, chips, kickers:** mono uppercase eyebrows above headings, sub-labels under titles (« COMMANDES, PLANNING, SUIVI »), « QUESTIONS » chip, ⌘K / Ctrl K key caps, pills, square bullets, status dots outside the app mock, « main » branch badge. At most one small label on the whole page if it truly helps.
- **Stat strips and big-number grids** (« 1 · 24 h · 100 % · 2 »): fold the commitments into sentences where they matter.
- **The two-tone sentence trick** (grey first half, bold black second half).
- **Four-column feature grids** of equal boxes; mirrored "label left / text right" rows repeated down the page.
- **Decorative separators** (« · » chains), arrows in buttons (↓ ↗), fake window traffic-light dots, captions in mono caps everywhere.
- Repetition: if two sections say the same thing, keep one.
Keep: real sentences, a clear typographic hierarchy (display, text, one mono use inside the app/repo mocks), the paintings as small supporting images, the app/repo/queue mocks (inside a mock, product UI is allowed to have its own UI details).
The FAQ stays (it should now carry most of the subscription conditions above, figue-style: « Illimité, ça veut dire quoi ? », « Pourquoi un abonnement plutôt qu’un devis ? », « Faut-il un deuxième créneau ? », « Qui fait le travail, des humains ou l’IA ? », « Qu’est-ce qui n’est pas inclus ? », « L’abonnement m’engage-t-il ? », « Puis-je mettre en pause ? », « Si j’arrête, je récupère quoi ? », « Vous pouvez reprendre un logiciel existant ? »). The ⌘K palette can go; a plain FAQ is fine.

## 4. Motion
- **Painting colour reveal: much faster.** About 450 ms in, 300 ms out, ease-out. Same for touch (reveal when in view).
- Smooth out and double-check every animation; fix anything that jumps, stutters, loops visibly or shifts layout:
  - frame light: seamless loop, no seam or jump at the restart, low contrast;
  - scroll and click cues on the frame: soft in/out, no flicker on fast scroll;
  - section reveals: opacity + ≤ 8 px, decelerate ease, triggered once, no flash of hidden content on load, no stagger theatrics;
  - app / queue loop: cursor moves on eased curves, typing at a human pace, no layout shift inside the window, clean restart (fade, not snap), pauses off-screen;
  - repository: typing pace, owner switch transition;
  - seal tilt: damped (lerp), returns to rest, no jitter;
  - footer curtain: no gap or overlap at any viewport height;
  - WebGL shader: slow, subtle, pauses off-screen, DPR ≤ 2, static fallback.
- Animate only `transform` and `opacity`; use `requestAnimationFrame`, `IntersectionObserver`; honour `prefers-reduced-motion`.
- Verify with headless Chromium against a local http server (`python3 -m http.server` in `.council/v4/`, kill it after): screenshots at 1440 and 390, several mid-animation timestamps, reduced motion. Check the console for errors.

## Output
Edit only `.council/v4/site/`. Don't touch app code, don't commit. Final reply ≤ 150 words: what changed, what the owner must still supply (second founder's name, portraits, secondary offer prices…).
