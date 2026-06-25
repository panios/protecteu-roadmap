# ProtectEU Roadmap Explainer — Project Blueprint

**Status:** Planning blueprint (no site code or final copy yet).
**Audience:** EU policymakers, parliamentary staff, member-state officials, accredited journalists.
**Goal:** A clean, navigable static website that maps the **ProtectEU — European Internal Security Strategy** and its full family of deliverables (timeline + per-initiative detail), where every published statement is traceable to a PRIMARY source.

---

## 1. Core constraint (non-negotiable)

**Every statement on the site must be grounded in and citable to a PRIMARY source.** A claim with no primary source is *cut*, not softened (see §7, Fact-Check Protocol). This drives the data model (§5), the page design (§4), and the research workflow (`RESEARCH-TASKS.md`).

Primary sources, in priority order:
1. **EUR-Lex** COM documents and OJ legal acts (`eur-lex.europa.eu`).
2. **Commission presscorner** press releases / Q&A (MEMO/QANDA) / factsheets (`ec.europa.eu/commission/presscorner`). NOTE: the presscorner detail pages are a JavaScript app; verbatim text must come from the presscorner **print/API** endpoint (`/api/files/document/print/en/<ref>/<REF>_EN.pdf`) or an official mirror (home-affairs.ec.europa.eu news pages).
3. **DG Home / home-affairs.ec.europa.eu** policy and news pages.
4. **Council** (`consilium.europa.eu`, `data.consilium.europa.eu`) and **Parliament** (`europarl.europa.eu`, incl. the Legislative Train Schedule and EPRS briefings) documents.
5. **EU agency** sites for agency-specific facts (Europol, Eurojust, EUDA, Frontex).

NOT primary (may be used only as leads, never as the basis of a published claim): law-firm notes, advocacy/NGO posts (EDRi, Statewatch, Global Encryption Coalition), trade press, `eucrim`, general news. These are useful for *finding* primary documents and for the "criticism/debate" framing, but a published statement of criticism must itself quote the critic's own primary statement.

---

## 2. Scope

**In scope:** the ProtectEU strategy (COM(2025) 148) and every deliverable it announces or that the Commission has since published under its banner — legislative proposals, roadmaps, action plans, strategies, and supporting initiatives. The roadmap centrepiece tracks each item's status from *announced* → *tabled/published* → *adopted*.

**Out of scope (for v1):** full legislative-procedure tracking (trilogues, amendments), member-state transposition, and analysis/opinion beyond what a primary source states. We link out to the Legislative Train Schedule for live procedure status rather than re-implementing it.

---

## 3. Build approach (static, GitHub Pages)

- **Plain static HTML/CSS/JS. No build step, no framework, no bundler.** Repo deploys directly from `main` (or `/docs`) via GitHub Pages.
- **Data-driven rendering:** site content (roadmap items, sources) lives in JSON under `data/`. Page JS fetches the JSON and renders the timeline, cards, and citations. This keeps content and presentation separate so the research/fact-check swarm edits JSON, not markup.
- **No backend, no analytics by default, no external runtime dependencies.** All assets vendored locally (no CDN) so the site is reproducible and survives link rot of third-party hosts.
- **Accessibility & print:** policymaker audience → semantic HTML, keyboard-navigable, printable initiative pages.

Proposed repository layout:

```
/ (repo root, served by GitHub Pages)
├── index.html              # landing + roadmap timeline (centerpiece)
├── initiatives.html        # filterable index of all initiatives
├── initiative.html         # detail template (reads ?id= from data/roadmap.json)
├── sources.html            # source registry, human-readable
├── methodology.html        # fact-check protocol + sourcing rules (public-facing)
├── about.html              # what ProtectEU is, scope, disclaimers
├── assets/
│   ├── css/style.css
│   └── js/                 # app.js, render-timeline.js, render-initiative.js
├── data/
│   ├── roadmap.json        # initiatives + claims (see data/schema.md)
│   ├── sources.json        # source registry (see data/schema.md)
│   └── schema.md           # data model documentation
├── PLAN.md
└── RESEARCH-TASKS.md
```

---

## 4. Information architecture

Six pages. The roadmap is the centerpiece; everything else supports it.

| Page | Purpose | Content |
|---|---|---|
| **Home / Roadmap** (`index.html`) | The centerpiece. One-screen orientation + the visual roadmap. | One-paragraph "what is ProtectEU" (sourced). A **timeline** of all initiatives keyed by date, colour-coded by status (announced / tabled / adopted) and grouped by theme (operational capabilities; EU security agencies; counter-terrorism; organised crime/drugs/firearms; data & encryption; resilience/hybrid/cyber). Each node links to its initiative page. |
| **Initiatives index** (`initiatives.html`) | Browse/filter the full set. | Card grid of every initiative with title, ref number, date, status, theme. Filters by theme and status. Each card → initiative page. |
| **Initiative detail** (`initiative.html?id=…`) | The substance. One page per initiative. | Official name, ref (COM/IP/MEMO), date, status, summary (every sentence a sourced claim), the list of sub-claims each with its citation + verification badge, links to the canonical primary document(s), and related initiatives. Unverified claims do not appear here. |
| **Sources** (`sources.html`) | Transparency / the citation backbone. | Human-readable render of `sources.json`: every primary document with title, issuer, date, type, canonical URL, and archive/mirror URL. |
| **Methodology** (`methodology.html`) | Trust. Public statement of how the site is built. | The sourcing rules (§1) and the fact-check protocol (§7) in plain language, plus the "unverifiable claims are cut" rule. |
| **About** (`about.html`) | Framing + disclaimers. | What ProtectEU is, the site's scope and limits, last-updated date, that the site is unofficial and not a Commission product. |

Navigation: persistent top nav across all pages (Roadmap · Initiatives · Sources · Methodology · About). No nesting deeper than two levels.

---

## 5. Data model

Full schema with example records is documented in **`data/schema.md`**. Summary:

- **`data/roadmap.json`** — array of `initiative` objects. Each initiative has identity fields (id, name, short_name, ref_number, ref_type, date, status, theme) and an array of **`claim`** objects. Each claim is one assertable statement and carries its own citation block (`source_id`, `source_url`, `source_title`, `source_date`, and `quote` OR `locator`) plus a `verification` block the fact-check swarm fills in (`status`, `checked_by`, `checked_date`, `note`). A claim with no usable citation cannot be `verified` and is therefore not rendered.
- **`data/sources.json`** — source registry: array of `source` objects (id, title, issuer, type, date, url, archive_url, is_primary). `roadmap.json` claims reference sources by `source_id`; the duplicated `source_url`/`source_title` on each claim are a denormalised convenience for rendering and a cross-check against the registry.

The decoupling lets the fact-check swarm attach a verdict per claim without touching markup, and lets the renderer hide any claim whose `verification.status` is not `verified`.

---

## 6. The ProtectEU roadmap map (research output, Task 1)

Mapped from primary and official sources. **Sourcing confidence column:** `FIRM` = confirmed against an official EU page/document in this research; `NEEDS-DIG` = the item exists and is announced in an official source, but its exact ref number / date / final text still needs a dossier to pin down. No reference number below is invented; where a number is not yet confirmed it is marked `UNVERIFIED`.

### 6.1 Anchor strategy

| Item | Ref | Date | Status | Canonical primary source | Confidence |
|---|---|---|---|---|---|
| **ProtectEU: a European Internal Security Strategy** (Communication) | COM(2025) 148 final | 1 Apr 2025 | Adopted/published | EUR-Lex CELEX 52025DC0148; DG Home news 2025-04-01; presscorner IP/25/920 | FIRM |

### 6.2 The anchor deliverable (the site's news hook)

| Item | Ref | Date | Status | Canonical primary source | Confidence |
|---|---|---|---|---|---|
| **Europol/Eurojust strengthening package** (press release) | IP/26/1420 | 24 Jun 2026 | Tabled | presscorner IP/26/1420 (print/API for verbatim); DG Home news 2026-06-24 | FIRM |
| — Q&A accompanying the package | QANDA/26/1422 | 24 Jun 2026 | Published | presscorner QANDA/26/1422 | FIRM (ref seen on DG Home page; fetch to confirm) |
| — Europol factsheet | FS/26/1423 | 24 Jun 2026 | Published | presscorner FS/26/1423 | FIRM (ref seen; fetch to confirm) |
| — Regulation strengthening Europol | COM ref UNVERIFIED | 24 Jun 2026 | Proposal | EUR-Lex (COM number to confirm) | NEEDS-DIG |
| — Regulation strengthening Eurojust | COM ref UNVERIFIED | 24 Jun 2026 | Proposal | EUR-Lex (COM number to confirm) | NEEDS-DIG |
| — Revision of the European Investigation Order | COM ref UNVERIFIED | 24 Jun 2026 | Proposal | EUR-Lex (COM number to confirm) | NEEDS-DIG |
| — Amendments to Data Protection Regulation for EU institutions/bodies (Reg. (EU) 2018/1725) | COM ref UNVERIFIED | 24 Jun 2026 | Proposal | EUR-Lex (COM number to confirm) | NEEDS-DIG |

### 6.3 Data, encryption & lawful access cluster

| Item | Ref | Date | Status | Canonical primary source | Confidence |
|---|---|---|---|---|---|
| **Roadmap for lawful and effective access to data for law enforcement** | COM(2025) 349 final | 24 Jun 2025 | Published | EUR-Lex CELEX 52025DC0349; DG Home news 2025-06-24; EPRS ATA(2025)775880 | FIRM |
| **Technology Roadmap on encryption** | ref UNVERIFIED | 2026 (announced) | Announced / pending | ProtectEU strategy COM(2025) 148; DG Home "Encryption" policy page | NEEDS-DIG |
| **Data retention — impact assessment & legislative proposal** | "Have your say" ref 14680 (impact assessment) | IA launched May 2025; proposal expected H1 2026 | In preparation | Commission "Have your say" initiative 14680; DG Home "Data retention" policy page | NEEDS-DIG |

### 6.4 EU security agencies & capabilities

| Item | Ref | Date | Status | Canonical primary source | Confidence |
|---|---|---|---|---|---|
| Strengthen Europol (operational agency) | see 6.2 | 2026 | Tabled (6.2) | as 6.2 | FIRM (via 6.2) |
| Strengthen Eurojust | see 6.2 | 2026 | Tabled (6.2) | as 6.2 | FIRM (via 6.2) |
| Reinforce Frontex role and tasks | ref UNVERIFIED | 2026 (announced) | Announced | ProtectEU strategy COM(2025) 148; Legislative Train | NEEDS-DIG |
| European Critical Communications System | ref UNVERIFIED | 2026 (announced) | Announced | ProtectEU strategy COM(2025) 148 | NEEDS-DIG |
| Security Research & Innovation Campus (at JRC) | n/a | 2026 (announced) | Announced | ProtectEU strategy COM(2025) 148 | NEEDS-DIG |

### 6.5 Counter-terrorism cluster

| Item | Ref | Date | Status | Canonical primary source | Confidence |
|---|---|---|---|---|---|
| **ProtectEU: Agenda to prevent and counter terrorism** | COM(2026) 101 final | 26 Feb 2026 | Published | EUR-Lex / DG Home doc download; DG Home news 2026-02-26; Council ST 6763/2026; EESC opinion | FIRM |
| Joint Action Plan on terrorism with Western Balkans | n/a | 2025 (announced) | Announced | ProtectEU strategy COM(2025) 148 | NEEDS-DIG |
| Revision of Regulation on marketing/use of explosives precursors | ref UNVERIFIED | 2026 (announced) | Announced | ProtectEU strategy COM(2025) 148 | NEEDS-DIG |

### 6.6 Organised crime, drugs & firearms cluster

| Item | Ref | Date | Status | Canonical primary source | Confidence |
|---|---|---|---|---|---|
| **EU Drugs Strategy 2026–2030** | COM(2025) 743 final | 4 Dec 2025 | Adopted | EUDA mirror of COM(2025) 743; DG Home news 2025-12-04; presscorner IP/25/2923 | FIRM |
| **EU Action Plan against drug trafficking (2026–2030)** | COM(2025) 744 final | 4 Dec 2025 | Adopted | EUDA mirror of COM(2025) 744; presscorner IP/25/2923 | FIRM |
| Updated rules on drug precursors | ref UNVERIFIED | 4 Dec 2025 | Tabled | DG Home news 2025-12-04 | NEEDS-DIG |
| Modernised rules on organised crime (Framework Decision evaluation) | ref UNVERIFIED | by 2026 (announced) | Announced | ProtectEU strategy; Drugs Action Plan COM(2025) 744 | NEEDS-DIG |
| Common criminal-law standards on illicit firearms trafficking | ref UNVERIFIED | 2025 (announced) | Announced | ProtectEU strategy COM(2025) 148 | NEEDS-DIG |
| EU Action Plan on the Protection of Children against Crime | ref UNVERIFIED | by 2027 (announced) | Announced | ProtectEU strategy COM(2025) 148 | NEEDS-DIG |

### 6.7 Resilience, hybrid threats, cyber & critical infrastructure cluster

| Item | Ref | Date | Status | Canonical primary source | Confidence |
|---|---|---|---|---|---|
| Cybersecurity Act review and revision | ref UNVERIFIED | 2025 (announced) | Announced | ProtectEU strategy COM(2025) 148; "Shaping Europe's digital future" | NEEDS-DIG |
| Measures for cybersecure use of cloud services | ref UNVERIFIED | announced | Announced | ProtectEU strategy COM(2025) 148 | NEEDS-DIG |
| EU Ports Strategy | ref UNVERIFIED | 2025 (announced) | Announced | ProtectEU strategy COM(2025) 148 | NEEDS-DIG |
| Revise EU procurement rules for defence and security | ref UNVERIFIED | 2026 (announced) | Announced | ProtectEU strategy COM(2025) 148 | NEEDS-DIG |
| New CBRN Preparedness and Response Action Plan | ref UNVERIFIED | 2026 (announced) | Announced | ProtectEU strategy COM(2025) 148 | NEEDS-DIG |
| Action Plan on Online Fraud | ref UNVERIFIED | announced | Announced | ProtectEU strategy COM(2025) 148 | NEEDS-DIG |

### 6.8 Companion strategies (context, not ProtectEU deliverables themselves)

These are cited by the strategy as complementary; include on the site only as context links, clearly labelled "companion / not a ProtectEU deliverable": Preparedness Union Strategy; White Paper for European Defence Readiness 2030; European Democracy Shield. `NEEDS-DIG` to confirm exact references if surfaced.

> **Note on dates:** the lawful-access Roadmap (COM(2025) 349) and the anchor Europol package (IP/26/1420) share the same calendar day — **24 June** — one year apart (2025 vs 2026). This is a genuine coincidence of Commission scheduling, not a data-entry error; flagged so the research swarm doesn't "correct" one to the other.

---

## 7. Fact-check protocol (full spec)

This governs the downstream fact-check swarm. It is also surfaced publicly on `methodology.html`.

### 7.1 What counts as a primary source
A source is **primary** if it is the issuing institution's own publication of the act, decision, or statement: EUR-Lex COM/OJ texts; presscorner press releases/Q&A/factsheets (retrieved via the print/API endpoint or an official `*.europa.eu` mirror); official DG/agency pages; Council and Parliament official documents. EPRS briefings and the Legislative Train are treated as **official secondary** — usable to corroborate dates/status and to locate the primary doc, but a claim must ultimately point at the issuing institution's own text. Everything else (NGO, law firm, trade press, `eucrim`, Wikipedia) is **non-primary** and may not be the sole support for any published claim.

### 7.2 The unit of verification
The **claim**, not the initiative. Each `claim` object in `data/roadmap.json` is checked independently and gets its own verdict.

### 7.3 Verdicts (written to `claim.verification.status`)
- **`verified`** — the cited primary source, at the given URL, directly supports the claim. The `quote` (verbatim ≤40 words) or `locator` (e.g. "COM(2025) 148, §2.3, p.7") must actually exist in the source. Only `verified` claims render on the site.
- **`partially-verified`** — the primary source supports the gist but a specific detail (a number, a date, a name) could not be confirmed. The claim must be rewritten to drop the unconfirmable detail and re-checked, OR demoted to a separate weaker claim. Does not render until it reaches `verified`.
- **`unverified`** — no primary source found that supports the claim. **The claim is cut from the site.** It may be retained in the JSON with `status: "unverified"` and a note for transparency, but the renderer must not display it.
- **`contradicted`** — a primary source contradicts the claim. The claim is cut, and the contradicting source is recorded in `verification.note`. If the contradiction is itself newsworthy and sourced, it may be re-expressed as a new, separately-verified claim.

### 7.4 The cut rule (non-negotiable)
**Unverifiable claims are removed, not softened.** No "reportedly", "it is believed", "according to some sources". If it cannot be tied to a primary source, it does not appear. The renderer enforces this by displaying only `verification.status === "verified"`.

### 7.5 Recording a verdict
The checker fills `claim.verification`: `status`, `checked_by` (agent id), `checked_date`, and `note` (what was checked, where in the source, any caveat). For `verified`, the `quote` or `locator` field on the claim must be present and accurate. A second-pass spot check re-verifies a random sample.

### 7.6 Source-registry hygiene
Every `source_id` referenced by a claim must exist in `sources.json` with `is_primary: true` (or, if `false`, the claim cannot be `verified`). Each source should have an `archive_url` (e.g. a Wayback capture or the presscorner print PDF) to survive link rot.

---

## 8. Risks & open questions

1. **Presscorner is a JS app.** Verbatim text for IP/QANDA/FS references must come from the print/API endpoint (`/api/files/document/print/en/<ref>/<REF>_EN.pdf`) or DG Home mirrors. Build this into the research seeds; never scrape the JS detail page for quotes.
2. **Unconfirmed COM numbers for the 24 Jun 2026 package.** The four legislative instruments (Europol, Eurojust, EIO, Reg. 2018/1725 amendment) are confirmed to exist but their individual COM document numbers are not yet pinned. Dossier R-01 must resolve these from EUR-Lex before any claim about them is `verified`.
3. **"Announced" vs "delivered" drift.** Many §6 items were *announced* in the April 2025 strategy with target years; some have since been delivered (drugs, CT agenda, lawful-access roadmap), others not. Status must be re-checked at build time, not copied from the strategy's forward-looking language. Treat the strategy's "the Commission will…" as an *announcement* claim, separate from any "the Commission has…" delivery claim.
4. **Date coincidence (24 June).** See note in §6 — do not normalise.
5. **Scope creep into companion strategies.** Preparedness Union, Defence White Paper, Democracy Shield are adjacent, not ProtectEU deliverables. Keep them as labelled context only, or the roadmap loses focus.
6. **Criticism/debate framing.** Encryption/data-retention items attract heavy NGO criticism (EDRi, Statewatch, Global Encryption Coalition). Per §1 these are non-primary; if the site mentions criticism it must quote the critic's *own* primary statement and label it as advocacy, not present it as fact. Decide in v1 whether to include a sourced "debate" element at all (recommendation: a minimal, clearly-labelled "positions" note per contested initiative, or defer to v2).
7. **Reference-format consistency.** COM documents use `COM(YYYY) NNN final`; presscorner uses `IP/YY/NNNN`, `MEMO/YY/NNNN`, `QANDA/YY/NNNN`, `FS/YY/NNNN`. The data model stores `ref_type` + `ref_number` so the renderer can format and link correctly.
8. **Link rot / mirror reliability.** EUDA, EESC, and representation-office mirrors host copies that may move. Prefer EUR-Lex CELEX and presscorner print PDFs as canonical; record archive URLs.
