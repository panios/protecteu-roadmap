# UI-CRITIQUE.md — ProtectEU Roadmap Explainer

Critical review by the UI critique agent, plus the fixes applied. The site was
built well: dependency-free, the verified-only render contract is real and enforced
in code, contrast is genuinely AA, and the vertical-timeline-as-centrepiece decision
is sound for this audience. What follows is where it fell short and what I changed.

Reviewed against the **real** data (`data/roadmap.json`: 26 initiatives, 105 claims,
all currently `unchecked`; `data/sources.json`: 61 sources, 57 primary) and the dev
fixture. Every fix was verified with a no-dependency DOM harness exercising the real
modules against both data sets (40 assertions, all passing).

---

## The headline problem

**Right now 0 of 105 claims are `verified`, so all 26 initiative detail pages render
as identical stubs.** That is correct per the contract — but the original UI gave a
policymaker *no explanation*. You land on a rich timeline, click any node, and hit a
near-empty page with a generic note. The site looked broken, not "mid-fact-check".

The whole design rests on trust; an unexplained wall of stubs erodes exactly that.
The fix had to add honest context **without** ever exposing an unverified claim. I did
this by *counting* verification state (never rendering it): see "Verification coverage"
below.

---

## Findings by dimension (severity: High / Med / Low)

### 1. Clarity for the audience — **Med**
- **[High→fixed]** No orientation for the all-stubs state (above).
- **[Med→fixed]** The hero carried a visible build-time TODO (`.cite-todo`:
  "Citation to wire up…") — internal scaffolding leaking into the most-viewed page.
  The opening "what is ProtectEU" paragraph was also unsourced prose on a site whose
  entire premise is provenance.
- The timeline-as-centrepiece is genuinely the centrepiece. Good. Hero → filters →
  legend → timeline is the right order.

### 2. Citation prominence — **Med**
- **[Med→fixed]** Citations were present and clickable, but a claim never *stated that
  it was verified*. A reader saw "Source: …" but not the guarantee that the statement
  passed a primary-source check. Provenance is the product; it should be explicit per
  claim. Added a per-claim "✓ Verified against primary source" marker (always truthful
  — only verified claims reach that code path) and tinted the claim's left rule green.
- **[Med→fixed]** New-tab links announced nothing to screen readers: the `↗` was
  `aria-hidden` and `target="_blank"` is silent. Added a visually-hidden
  "(opens in new tab)" to every external link via a shared `extLink()` helper.

### 3. Timeline usability — **Low/Med**
- **[Med→fixed]** Year sub-headings were `<span>`s inside `<li>`s — not navigable as
  headings by screen-reader/keyboard users. With ~26 items over 3 years plus a large
  "announced" block, year navigation matters. They are now real `<h2>` headings.
- **[Med→fixed]** The undated bucket header read "Undated"; the 12 null-date items now
  group under clearer "Announced for 2026 / 2027" and "Announced — date to be
  confirmed" headings (one item, `cloud-cybersecure-measures`, has neither date nor
  target_year and was silently dumped under "Undated" at the bottom).
- Density is acceptable; I did **not** add a collapse/density toggle (see Decisions §1).

### 4. Information scent & navigation — **Med**
- **[Med→fixed]** The index card grid gave no signal which cards lead to a stub vs. a
  full page — a policymaker would click hopefully and bounce. Cards whose detail is not
  yet verified now carry a quiet "○ Detail being fact-checked" line and a tinted
  background. Self-clearing as claims get verified.
- **[Low→fixed]** `initiative.html` put its "← All initiatives" back-link inside a
  `.result-count` paragraph (a class meant for live-region counts). Moved to a proper
  `<nav aria-label="Breadcrumb">`.

### 5. Accessibility (WCAG AA) — **Med**, mostly already good
- Contrast: **verified by computation**, not assumption. All six status badge text/fill
  pairs land 5.08–6.90:1; `ink-faint` 4.83:1; focus ring 4.77:1; accent links 11:1.
  All pass AA for normal text. The only sub-4.5 element was the `.cite-todo` build note
  (4.14:1) — now deleted.
- **[fixed]** New-tab announcement (above).
- **[fixed]** Year heading semantics (above).
- Already solid and left as-is: skip link, `:focus-visible` 3px ring, `aria-pressed`
  chips, real `<label>`s on selects, `aria-live` count regions, `prefers-reduced-motion`,
  semantic landmarks. No regressions introduced.

### 6. Visual restraint & hierarchy — **Low**
- Calm, credible, gov-appropriate. Status is the only saturated colour — correct
  discipline. My additions (coverage note, verified marker, pending card cue) reuse the
  existing token palette and the established status-green; no new colour system.

### 7. Print — **Low**
- Print rules were already strong (expands `<details>`, prints destination URLs after
  citations, avoids breaking claims). The new `extLink()` keeps the `.claim-cite-link`/
  `.source-link` classes so the URL-printing `::after` still fires. Added `.back-nav` to
  the print-hidden set (navigation noise on a brief). Verified marker prints in black,
  reinforcing provenance on paper.

### 8. Robustness — **Low**, verified
- Stub state, announced/no-date, no-target_year, `ref_status` unverified/pending, long
  titles (one initiative name is 132 chars; `max-width: 32ch` + wrapping handles it),
  dangling-source fallback, unknown `?id=` → all exercised. `extLink()` sets the label
  via `textContent` (never `innerHTML`), which is **safer** than the previous
  `escapeForCite` + `innerHTML` path it replaced.

---

## What I changed (files)

**`assets/js/app.js`**
- `extLink(href, label, extraClass)` — one accessible external-link factory (new tab +
  `rel=noopener` + visible `↗` + SR-only "(opens in new tab)"). XSS-safe.
- `hasVerified(initiative)` and `coverage(initiatives)` → `{total, verified, pending}`.
  Counts verification state; never renders an unverified claim.

**`assets/js/render-initiative.js`**
- Per-claim "✓ Verified against primary source" marker.
- Citations and primary-doc links now use `extLink()`.
- Removed the now-orphaned `escapeForCite` (its only caller is gone).

**`assets/js/render-sources.js`** — canonical/archive links use `extLink()`.

**`assets/js/render-timeline.js`**
- Data-driven coverage note (explains the all-stubs state; links to Methodology).
- Year markers are `<h2>` headings; clearer "Announced for YYYY" / "date to be
  confirmed" buckets.

**`assets/js/render-initiatives.js`** — coverage note + "Detail being fact-checked"
markers on stub cards.

**`index.html`** — removed leaking `.cite-todo`; added a real sourced hero line
(`Source: COM(2025) 148 final` → `sources.html#src-com-2025-148`, anchor confirmed to
resolve) and a `[data-coverage]` mount.

**`initiatives.html`** — `[data-coverage]` mount.

**`initiative.html`** — back-link moved to `<nav class="back-nav">`.

**`assets/css/style.css`** — styles for `.coverage-note`, `.hero-source`,
`.claim-verified`, `.ext-link`, `.card-pending`/`.card.is-pending`, `.back-nav`;
green verified accent on `.claim`; `<h2>` year-label reset; `.cite-todo` removed;
`.back-nav` added to print-hidden set.

---

## Decisions on DESIGN.md §10 open questions

1. **Density toggle for the timeline?** **No.** A single calm scroll with year `<h2>`s
   suits a policymaker brief and keeps the keyboard/print/SR story simple. 26 items is
   not enough to justify a collapse control and its state-management complexity. Revisit
   only if the set grows past ~50.
2. **Theme colour-coding?** **No.** One colour system (status) is the right call;
   a second would muddy the at-a-glance progress read. Themes stay neutral text chips.
3. **Show the `summary` field?** **No — keep it unused by the UI.** Building the page
   from verified claims is the safe, contract-faithful reading. `summary` stays an
   editorial artefact in the data. (The new per-claim verified marker makes the
   claims-only approach read more deliberately, not impoverished.)
4. **Build-time validator?** **Owned by the data/CI side, not the client.** The renderer
   degrades gracefully on dangling refs; failing the build belongs with the swarm that
   writes `data/`. I did not add `tools/validate.mjs` (would also risk implying a build
   step). Flag for the assembly owner.
5. **Positions / debate framing?** **Defer to v2.** Agreed. It needs its own separately
   sourced, clearly-labelled block; not worth the contract risk now.
6. **External links new-tab vs same-tab?** **Keep new-tab**, now made accessible with
   the SR cue + `rel=noopener`. Citations to external PDFs are exactly the case where
   new-tab is justified.
7. **"Last updated" / build date?** **Left as-is.** A generated `data/meta.json` is the
   clean fix but introduces a build step; out of scope for a surgical pass. Flag.

---

## Deliberately left for later (assembly risks)

- **All pages are stubs until the fact-check swarm runs.** Nothing to fix in the UI —
  the coverage notes now explain it — but reviewers eyeballing the live site before
  verification lands will see mostly stubs *by design*. The notes self-correct as
  `verified` claims appear (proven against the dev fixture: 3 of 4 there render full).
- **Hero source anchor is hardcoded** to `com-2025-148`. Verified it exists in
  `data/sources.json` today. If that source id is ever renamed, the hero link breaks —
  a candidate for the CI validator (Decision §4).
- **No repo-level data validator** (Decision §4) — dangling refs / verified-on-secondary
  are caught only by the swarm/CI, not at the boundary the renderer sits behind.
- **One initiative** (`cloud-cybersecure-measures`) has neither `date` nor
  `target_year`; it now groups under "Announced — date to be confirmed" rather than a
  bare "Undated". Fine, but worth a `target_year` in the data when known.
