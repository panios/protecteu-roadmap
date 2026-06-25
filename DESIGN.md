# DESIGN.md — ProtectEU Roadmap Explainer (UI)

Design rationale for the static site that maps the ProtectEU roadmap. Written for
the next reviewer (a UI critique agent): decisions, tradeoffs, and open questions
are stated explicitly.

## 1. Constraints that drove the design

- **Plain static HTML/CSS/JS. No framework, no build, no bundler, no remote anything.**
  ES modules loaded with `<script type="module">`. System font stack only. No CDN,
  no analytics, no remote fonts. Deploys from repo root to GitHub Pages as-is.
- **Content and markup are separate.** Every page is a thin HTML shell with empty
  mount points (`data-timeline`, `data-cards`, `data-initiative`, `data-sources`).
  All visible content is rendered by JS from `data/roadmap.json` + `data/sources.json`.
  The HTML files contain no initiative data — only structural copy and the sourced
  "what is ProtectEU" paragraph (flagged for citation wire-up).
- **The render contract is the product.** Trust is the whole point, so the verified-only
  rule is enforced in code (see §5), not by editorial habit.

## 2. Files

```
index.html            initiatives.html     initiative.html
sources.html          methodology.html     about.html
assets/css/style.css
assets/js/app.js                  # shared: data load, mappings, helpers, nav
assets/js/render-timeline.js      # index.html
assets/js/render-initiatives.js   # initiatives.html
assets/js/render-initiative.js    # initiative.html  (contract-critical)
assets/js/render-sources.js       # sources.html
assets/js/render-static.js        # methodology.html + about.html (nav only)
assets/dev/sample-roadmap.json    # DEV-ONLY fixture
assets/dev/sample-sources.json    # DEV-ONLY fixture
```

`app.js` is the single source of truth for status/theme/source-type labels and for
the `isVerified` / `verifiedClaims` gate. CSS mirrors the status and theme slugs as
class suffixes (`status-tabled`, etc.), so JS and CSS share the same vocabulary.

## 3. Layout decisions

- **Two container widths.** `container-wide` (72rem) for the data-dense roadmap and
  index pages; `container` (60rem) for reading-width prose (initiative detail,
  sources, methodology, about). Keeps line length comfortable where it matters.
- **Sticky top nav, flat IA.** Five items (Roadmap · Initiatives · Sources ·
  Methodology · About), no nesting. Active page is marked with `aria-current="page"`
  and a tinted pill.
- **Timeline = the centerpiece (index).** A single vertical, date-keyed timeline with
  a left spine, year subheadings, a coloured status dot per node, and a card linking
  to the initiative. Vertical (not horizontal) was chosen deliberately:
  - it is responsive for free (mobile gets the same layout, just narrower),
  - it is keyboard- and screen-reader-navigable as an ordered list (`<ol>`),
  - it prints cleanly,
  - it scales to ~40 initiatives without horizontal scrolling or zoom gymnastics.
  Filters (theme, status) are chip toggles above the timeline; the count line is an
  `aria-live` region so filtering is announced.
- **Index = card grid** with two `<select>` filters (theme, status). Selects rather
  than chips here because the index is a utilitarian "find one" surface, and native
  selects are the most accessible, zero-CSS-risk control.
- **Initiative detail = reading column.** Header (status + theme + title + meta), then
  the verified claims as a numbered list, then the de-duplicated primary documents,
  then related initiatives. Each claim is a short paragraph + a visible citation +
  an expandable `<details>` for the verbatim quote or locator.

## 4. Colour & status mapping

The palette is near-neutral by default; **status is the only place saturated colour
is used**, so the eye reads progress at a glance without the page feeling busy.

| Status            | Meaning                        | Hue (text / fill)        |
|-------------------|--------------------------------|--------------------------|
| `announced`       | named in strategy, not delivered | slate `#5b6472` / `#eceef2` |
| `in-preparation`  | work underway, not tabled      | amber `#8a5a00` / `#fbeccd` |
| `tabled`          | proposal presented             | blue `#1b4f9c` / `#dce8fa`  |
| `published`       | document published             | teal `#0a6b6b` / `#d2eeee`  |
| `adopted`         | adopted / in force             | green `#1d6b3a` / `#d6efdf`  |
| `withdrawn`       | withdrawn                      | maroon `#8a2230` / `#f6dcdf` |

Rationale: the sequence slate → amber → blue → teal → green tracks the lifecycle
from "just words" to "done", broadly cool-to-confident. The hues are distinguishable
without relying on red/green alone, and status is **always** paired with a text label
(badge text, dot `title`, legend) so colour is never the sole signal — important for
colour-blind users. Maroon `withdrawn` is the only "alarm" colour and is rare.

**Themes** are categorical, not sequential, so they are deliberately *not* colour-coded
on equal footing with status — that would create two competing colour systems. Themes
render as neutral text chips (`.theme-tag`). The seven themes from the schema each get
a human label in `app.js` (`THEME`); they drive filtering and grouping, not hue.

Contrast: every badge text/fill pair and all body/secondary text were chosen for
≥ 4.5:1 against their background (WCAG AA for normal text). The neutral inks are
`#1a1f2b` (~14:1), `#4a5160` (~7:1), `#6b7280` (~4.8:1).

## 5. The verified-only render contract (how it is enforced)

Single gate in `app.js`:

```js
export function isVerified(claim) {
  return !!claim && !!claim.verification && claim.verification.status === "verified";
}
export function verifiedClaims(initiative) {
  return (initiative.claims || []).filter(isVerified);
}
```

`render-initiative.js` consumes only `verifiedClaims(item)`:

- **Hidden claims:** any claim whose `verification.status !== "verified"` is filtered
  out before render. There is no code path that displays a non-verified claim — not
  greyed out, not "pending", simply absent.
- **Stub initiatives:** if `verifiedClaims(item).length === 0`, the page renders the
  header (name + status + theme) and a short stub note pointing to the methodology —
  **no summary, no claim text.** The `summary` field is never displayed raw; the page
  is built from verified claims, exactly as the schema's renderer contract requires.
- **`ref_status: "unverified"` / `"pending"`:** the reference line shows
  "Not yet confirmed" with no link. Only `ref_status === "confirmed"` prints the
  formal `ref_number`.
- **`date: null`:** the item is placed on the timeline by `target_year` with an
  "announced" treatment (hollow ringed dot + dashed card on the timeline; an
  "Announced — target YYYY" meta line and an `is-announced` header on the detail page).
- **Citations are first-class:** every rendered claim shows `source_title` + type +
  date as a visible link to `source_url` (opens in a new tab, marked with ↗), plus an
  expandable `<details>` revealing the verbatim `quote` (preferred) or the `locator`.
- **Source resolution:** the renderer looks each claim's `source_id` up in the
  sources registry for type/ref display; the dev harness also asserts there are no
  dangling `source_id`s and no verified claim resting on an `is_primary: false`
  source (schema §3.5). A real build-time check should enforce the same — see Open
  Questions.

This contract is covered by automated tests (below), not just inspection.

## 6. Dev fixture & data switch

- Default data path is the **real** `data/roadmap.json` + `data/sources.json`.
- `?data=dev` (any page) loads `assets/dev/sample-roadmap.json` +
  `assets/dev/sample-sources.json` instead. A red "DEV DATA" flag appears in the nav,
  and the switch is preserved across internal links (`withMode`).
- The fixture has 4 initiatives spanning the edge cases on purpose: a verified item
  with one hidden `unchecked` claim, a zero-verified **stub**, an **announced**
  item with `date: null` + `ref_status: "unverified"`, and a verified + non-primary
  (EPRS) source in the registry. Fixtures are clearly marked DEV-ONLY in their notes.
- I did **not** touch anything under `data/` — that is the curation agent's territory.
  The site will render the moment real JSON lands at those paths, with no code change.

## 7. Accessibility

- Semantic landmarks: `<header>`/`<nav>`/`<main>`/`<footer>`, one `<h1>` per page,
  ordered/unordered lists for the timeline and claim/source lists, `<dl>` for meta.
- Skip-link to `#main` on every page. Visible 3px focus ring (`:focus-visible`)
  everywhere. Filter chips expose `aria-pressed`; selects have real `<label>`s.
- Colour is never the only signal (status always has a text label). Live regions
  (`aria-live="polite"`) announce result counts when filters change.
- `prefers-reduced-motion` disables the (already minimal) transitions.
- Responsive from ~320px up: single fluid column timeline, auto-fill card grid,
  full-width selects on small screens.

## 8. Print

`@media print` hides nav/footer/filters/dev-flag, expands all `<details>` so quotes
and locators print, prints the destination URL after every citation/source link so a
printed initiative page is self-sourcing, and avoids breaking claims/sources across
pages. Initiative and sources pages are the print targets.

## 9. Testing done

Local `python3 -m http.server`, then automated render checks (Node 22 + jsdom in a
throwaway scratchpad, importing the real modules):

- **Logic (14 checks):** dev-switch resolves, default path is real, `isVerified`
  true/false, `verifiedClaims` filtering, stub detection, announced sort key,
  no dangling sources, no verified-on-secondary, date/label formatting.
- **Initiative DOM (18 checks):** 1 verified rendered + 1 unchecked hidden, clickable
  citation → `source_url`, evidence expander, primary-docs + related sections, stub
  path (no claim text, stub note, name + badge still shown), announced/no-ref
  treatment, unknown-id alert.
- **Timeline + sources DOM (17 checks)** and **index DOM (8 checks):** node/year/
  announced rendering, status colour classes, filters built, links carry the dev
  switch, active nav, DEV flag; source primary/secondary badges, canonical + archive
  links, count summaries; card grid, selects, unverified-ref card copy.

All 57 assertions pass. (Harness lives in the session scratchpad, not the repo.)

## 10. Tradeoffs & open questions for the critique agent

1. **Vertical timeline only.** Chosen for accessibility/print/scale over a flashier
   horizontal Gantt. With ~40 initiatives it is a long scroll; year subheadings and
   filters mitigate this. Open question: do we want a compact "collapse to year"
   density toggle, or is the simple scroll preferable for a policymaker audience?
2. **Theme is not colour-coded.** Deliberate (one colour system, not two). If the
   critique wants theme colour, my recommendation is a thin left-border accent on
   cards only — never competing with the status dot. Flagging rather than building it.
3. **Summary field is intentionally never shown raw.** The schema allows building the
   summary from verified claims; I show the verified claims directly and use `summary`
   for nothing visible. This is the safest reading of the contract but means the
   `summary` text the curation agent writes is currently unused by the UI. Confirm
   that is intended, or we wire `summary` in *only* when it is itself a verified claim.
4. **No build-time validation script shipped.** The renderer tolerates dangling
   sources gracefully (falls back to denormalised claim fields) but does not fail.
   Schema §3.5 asks for a build-time check that fails on dangling refs / verified-on-
   secondary. That belongs to the data/CI pipeline, not the client renderer; I assert
   it in the dev harness but did not add a repo-level validator. Should one be added
   here (e.g. a `tools/validate.mjs`), or does the curation/CI side own it?
5. **"Positions / debate" framing is absent** (PLAN.md §8.6 left this to a v1/v2
   decision). No UI affordance for criticism exists yet. If wanted, it needs its own
   clearly-labelled, separately-sourced block — recommend deferring to v2.
6. **External links open in a new tab** (`target="_blank" rel="noopener"`). Standard
   for citations, but some accessibility guidelines prefer same-tab. Easy to change.
7. **"Last updated" on About is a placeholder** pointing readers to source dates;
   there is no machine-generated build date. If wanted, a tiny generated `data/meta.json`
   (built_at) is the clean way — flagging, not adding, to avoid a build step.
```
