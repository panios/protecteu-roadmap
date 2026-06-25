# CURATION NOTES — ProtectEU Roadmap data merge

Editorial/curation pass merging the ten research fragments (`research/R-00.json` …
`research/R-09.json`) into the two master data files.

- **`data/roadmap.json`** — 26 initiatives, 105 claims (all `verification.status = "unchecked"`).
- **`data/sources.json`** — 61 deduplicated source objects (57 primary, 4 official-secondary).

Validation run at finalisation:
- Both files parse (`python3 -m json.tool`).
- 0 dangling `source_id`s; every claim's `source_id` resolves in the registry.
- 0 denormalised mismatches (`source_url` / `source_title` / `source_date` all match the registry,
  allowing the EUR-Lex `/TXT/` vs `/TXT/HTML/` variant for full-text quotes).
- All claims `unchecked`; no claim is `verified` on a non-primary source.
- All `theme`, `status`, `ref_type`, `ref_status` values are within the schema enums.
- All quotes ≤ 40 words. All `related` ids resolve to existing initiatives.

Counts by theme: organised-crime-drugs-firearms 6 · resilience-hybrid-cyber 6 · companion-context 4 ·
eu-security-agencies 4 · data-encryption 3 · counter-terrorism 3.
Counts by status: published 10 · announced 7 · in-preparation 5 · tabled 3 · adopted 1.

---

## 1. Source deduplication

Several documents appeared in multiple fragments. One registry entry each, fullest verbatim title kept,
notes merged. Stable slug convention: `com-YYYY-NNN`, `ip-YY-NNNN`, `qanda-YY-NNNN`, `fs-YY-NNNN`,
`join-YYYY-NNN`, plus descriptive slugs for DG pages / Have-your-say / Legislative-Train.

| Canonical id | Appeared in | Resolution |
|---|---|---|
| `com-2025-148` | R-00, R-03, R-06, R-07, R-08, R-09 | One entry. Kept R-00/R-09's full Communication title; merged the per-fragment notes (R-06 reported the EUR-Lex HTML render unstable; R-07/R-08 quoted 'Key actions' clauses without per-clause locators). |
| `com-2025-349` | R-02, R-03 | One entry. Kept R-02's fuller 'Communication from the Commission – …' title and Wayback archive_url; folded R-03's action-list note. |
| `ip-25-920` | R-00, R-06 | One entry (identical). |
| `dghome-encryption-page` | R-02 (`dghome-encryption-policy-page`), R-03 (`dghome-encryption-page`) | Same URL → one entry under `dghome-encryption-page`; merged both notes (expert-group-by-2026 + Europol-after-2030 + HLG/Going-Dark tie-in). |
| `dghome-news-roadmap-2025-06-24` | R-02 (`dghome-news-lawful-access-2025-06-24`), R-03 (`dghome-news-roadmap-2025-06-24`) | Same URL → one entry under `dghome-news-roadmap-2025-06-24`; merged notes; kept R-02's Wayback archive_url. |
| `dghome-news-firearms-2026-02-26` | R-04 (`dghome-firearms-news-2026-02-26`), R-06 (`dghome-news-firearms-2026-02-26`) | Same URL → one entry under R-06's slug (R-06 owns the firearms initiative). |
| `com-2026-102` | R-04, R-06 | One entry. Kept R-06's full proposal title + procedure 2026/0059(COD) + CELEX note; archive_url is the DG Home proposal PDF (shared by both). |

The four official-secondary sources are flagged `is_primary: false`: `eprs-ata-775880`,
`eprs-bri-782621` (EPRS), `legtrain-frontex-mandate`, `legtrain-euccs` (Legislative Train).
A claim cannot reach `verified` on these alone.

21 registry sources are not the *primary* `source_id` of any claim. These are intentional
corroboration / lead / context documents referenced inside claim notes (factsheets whose bodies 404'd,
press releases / Q&As that mirror a COM, the Council cover note, the firearms procedure page, the 2008
Framework Decision, the explosives-precursors Regulation, the two Have-your-say initiatives, the CADA
context proposal, etc.). They stay in the registry for transparency and for the fact-check swarm.

---

## 2. Initiative deduplication & reconciliation

### Firearms-trafficking Directive COM(2026) 102 — MERGED (R-04 + R-06)
R-04's `firearms-trafficking-directive-2026` (2 claims) and R-06's `firearms-trafficking-directive`
(5 claims) are the same instrument. Merged into one initiative, id **`firearms-trafficking-directive`**
(R-06's id; R-06 is the richer firearms-theme dossier). Kept R-06's five claims (presentation, COM ref +
procedure, "first ProtectEU legislative initiative", penalty tiers, National Firearms Focal Point) and
added R-04's distinct DG-Home-sourced 3D-printing-blueprint claim as **c6**. Theme:
`organised-crime-drugs-firearms`. Cross-linked to `counter-terrorism-agenda-2026` (which announced it in
s.2.4.2 and tabled it the same day, 26 Feb 2026).

### CBRN — folded, not double-counted
The Counter-terrorism Agenda (COM(2026) 101) carries the richer CBRN framing, but per R-08 there is no
standalone CBRN Action Plan document. Kept **one** CBRN initiative
(`cbrn-preparedness-response-action-plan`, status `announced`, grounded only on the COM(2025) 148
*announcement*). Its claim note explicitly says the CBRN content also appears embedded in COM(2026) 101 and
must NOT be re-counted as a delivery. The CT Agenda initiative does not assert a CBRN delivery claim.

### Europol/Eurojust package (R-01) vs agency items (R-07) — kept distinct
The 24 June 2026 package (`europol-eurojust-package-2026`, 15 claims) is the delivered deliverable.
R-07's Frontex (`frontex-reinforcement-2026`), EUCCS (`euccs-2026`) and JRC Campus
(`jrc-security-campus-2026`) are separate announced items still pending — kept as their own initiatives.
The package is cross-linked to the CT Agenda (which announced the Europol/Eurojust mandate revisions in
s.2.5) and to `frontex-reinforcement-2026`.

### Companion items (R-09) — kept `companion-context`
Preparedness Union Strategy (JOIN(2025) 130), Defence White Paper (JOIN(2025) 120), European Democracy
Shield (JOIN(2025) 791) retained as `theme: companion-context`, clearly labelled "not a ProtectEU
deliverable" in each summary and claim note.

### The 24-June date coincidence — preserved
`lawful-access-roadmap` (COM(2025) 349, 24 Jun 2025) and `europol-eurojust-package-2026`
(IP/26/1420, 24 Jun 2026) share the calendar day one year apart. Flagged in both initiatives' claim notes
as a genuine scheduling coincidence — not normalised.

### Cover-date anomalies — preserved (not "corrected")
- EIO/ERPO Directive COM(2026) 313 and EUDPR amendment COM(2026) 314 carry cover date **23.6.2026**
  (one day before the 24 June package presentation). `source_date` = 2026-06-23 for those two claims;
  matches the registry. Faithful, not an error.
- Drug-precursors Regulation COM(2025) 747 cover date **3.12.2025** (one day before the 4 Dec package).
  `source_date` = 2025-12-03. Faithful.
- Firearms Directive: presentation 26 Feb 2026, EUR-Lex procedure registration 27/02/2026. Both retained
  in the note; presentation date used for the initiative.

---

## 3. Claim atomisation (one assertion per claim)

R-00 flagged its c7–c10 as bundled. Atomised in `protecteu-strategy`:
- **R-00 c7** (Cybersecurity Act + cloud/telecom + procurement + Ports + CBRN) → split into **c7**
  (Cybersecurity Act + cloud/telecom) and **c8** (procurement + Ports + CBRN), each keeping its verbatim
  quote limb.
- **R-00 c8** (organised-crime bundle) → split into **c9** (legal framework on organised crime + Drugs
  Strategy/Action Plan + Children Action Plan + firearms legislation) and **c10** (Follow-the-Money /
  asset recovery + Trafficking-in-Human-Beings Strategy + Victims' Rights Strategy).
- **R-00 c10** (85% figure + EU-SOCTA date) → split into **c12** (85% of investigations rely on digital
  information) and **c13** (EU-SOCTA presented 18 March 2025).

Also split in `lawful-access-roadmap`: R-03 c10 carried both the formal HLG name (in the COM text) and the
informal "Going Dark" label (which the COM does **not** use). Split into **c10** (HLG + 42 recommendations,
sourced to COM(2025) 349) and **c11** ("Going Dark" label, sourced to the DG Home HLG network page),
per R-03's explicit instruction.

Announcement-vs-delivery separation preserved throughout: every "the Commission will…" announcement
sourced to COM(2025) 148 / IP/25/920 is a distinct claim from the "the Commission has…" delivery sourced
to the delivered instrument (e.g. Cybersecurity Act c1 announcement vs c2 delivery; Ports c1 vs c2; CT
Agenda announcement in the strategy vs delivery as COM(2026) 101).

---

## 4. Newly-discovered items — inclusion decisions

Included as standalone initiatives (each has ≥1 claim backed by a primary source with a real quote/locator):

| Initiative | Ref | Status | Why included |
|---|---|---|---|
| `drug-precursors-regulation-2025` | COM(2025) 747 final | tabled | EUR-Lex CELEX 52025PC0747 title + IP/25/2923 measures. |
| `cybersecurity-act-revision` | COM(2026) 11 final | published | EUR-Lex CELEX 52026PC0011 (+ NIS2 COM(2026) 13). |
| `eu-ports-strategy` | COM(2026) 112 final | published | EUR-Lex CELEX 52026DC0112 + DG MOVE news. |
| `firearms-trafficking-directive` | COM(2026) 102 final | tabled | COM cover page + IP/26/421. |
| `defence-security-procurement-revision` | — | in-preparation | DG DEFIS consultation page (24 Nov 2025). |
| `online-fraud-action-plan` | — | in-preparation | COM(2025) 148 clause + DG Home Brunner 16 Mar 2026 news. |
| `organised-crime-modernised-rules` | — | in-preparation | IP/25/920 announcement + DG Home consultation 22 Jan 2026. |
| `explosives-precursors-revision` | — | in-preparation | COM(2026) 101 s.2.4.2 review announcement. |
| `cbrn-preparedness-response-action-plan` | — | announced | COM(2025) 148 clause. |

Items folded as CLAIMS under the anchor (`protecteu-strategy`) rather than spun out, because the only
primary support is the strategy's own announcement language and no separate deliverable was captured:
- **SIAC** intelligence-sharing (anchor c16).
- **Age-verification solution + guidelines to protect minors, 2025** (anchor c15, from QANDA/25/921).
- **Follow-the-Money / asset recovery & confiscation**, **EU Strategy on Trafficking in Human Beings**,
  **EU Strategy on Victims' Rights** (anchor c10).
- **Toolbox to prevent radicalisation** and **feasibility study for an EU-wide terrorist-financing
  tracking system** (anchor c11; the latter is also delivered in the CT Agenda as c6).

### Gap list — discovered but EXCLUDED (no dossier captured a primary-sourced atomic claim)
These exist in official sources but no fragment pinned a quote/locator strong enough to seed an
initiative. Listed so the fact-check swarm / a future research pass can fill them — **claims were NOT
invented to fill them**:

- **EU Strategy on Trafficking in Human Beings** — only the strategy's announcement bullet captured
  (anchor c10); no standalone strategy document dossiered. No separate initiative.
- **EU Strategy on Victims' Rights** — same; announcement only (anchor c10). No separate initiative.
- **"Follow the Money" / asset recovery & confiscation transposition** — announcement only (anchor c10);
  no delivered instrument dossiered. No separate initiative.
- **Toolbox to prevent radicalisation** (standalone) — announcement only; the CT Agenda's Prevention
  Toolbox for Minors (CT c5) is the nearest delivered-side claim. No separate initiative.
- **Revision of the Visa Suspension Mechanism / security in the Visa Strategy** (R-00 §6) — announcement
  surfaced in IP/25/920 but not dossiered into a claim. Excluded entirely.
- **Joint operational teams / international agreements by Europol & Eurojust; partnerships with Latin
  America & the Mediterranean** (R-00 'global player' section) — announcement bullets only, not dossiered.
  Excluded.
- **CADA — Cloud and AI Development Act (COM(2026) 502)** — in the registry as context only; R-08 was
  explicit it is NOT the named ProtectEU "cybersecure cloud measures" deliverable. No initiative; the
  cloud item stays `announced`.
- **EU Action Plan on drone / counter-drone security** (COM(2026) 101 s.2.4.3) — mentioned in CT c7's note
  but no dedicated claim/initiative. Candidate for a future pass.
- **CT Agenda press materials FS/26/424, FS/26/422** and **age-verification guidelines** — references seen
  but bodies not retrieved; no claim rests on them.

---

## 5. Edge cases / known data notes

- **`cloud-cybersecure-measures` has `date: null` AND `target_year: null`.** This is intentional and
  faithful: R-08 confirmed the strategy clause "develop measures to ensure cybersecure use of Cloud
  services" carries **no** stated year, and no deliverable was found. Schema permits this (`target_year`
  optional). The renderer should treat it as an undated "announced" stub. Do NOT fabricate a year.
- **Same-day-tabling EUR-Lex 404s.** The four 24 June 2026 package COM numbers (580/570/313/314) and the
  CELEX URLs are predicted permanent homes; on 2026-06-24 the CELEX pages were not yet live. COM *numbers*
  are confirmed from proposal cover pages; `archive_url` points to the working DG Home / commission.europa.eu
  document downloads. Re-check EUR-Lex to flip `url` to a resolvable CELEX.

---

## 6. Weak-sourcing WATCH LIST for the fact-check swarm

Highest-risk claims (where the primary text was not cleanly retrieved, rests on a 404'd body, an absence,
or an official-secondary source). Check these hardest:

1. **Europol/Eurojust package per-instrument COM claims** (`europol-eurojust-package-2026` c3–c6).
   EUR-Lex CELEX 52026PC0580/0570/0313/0314 all 404'd on tabling day; COM numbers confirmed from proposal
   **cover pages** only (`archive_url` PDFs). Re-verify each from EUR-Lex once indexed.
2. **All four launch / package factsheets** (`fs-25-922`, `fs-26-1423`, `fs-26-1437`, and CT `FS/26/424`,
   `FS/26/422`). Print/API PDF endpoints returned **HTTP 404**; bodies never captured. No claim is *based*
   on a factsheet, but anchor c14 *asserts FS/25/922 exists* — confirm via the presscorner detail page /
   IP "For More Information" list. Retrieve the real factsheet PDFs before any factsheet-sourced claim.
3. **IP/26/105 cybersecurity press release** (`cybersecurity-act-revision` c4). Presscorner print PDF
   returned **undecodable binary**; title corroborated only from the DG CNECT mirror. Re-fetch the print
   PDF with a binary-capable tool for a verbatim IP/26/105 quote.
4. **EIO/ERPO recast COM(2026) 313 & EUDPR COM(2026) 314** — cover date 23.6.2026 (genuine, do not
   normalise); CELEX 404 on 24 June. Confirm the recast Directive carries BOTH the EIO revision and the
   new ERPO from the proposal body.
5. **CT Agenda press release IP/26/423** (`ip-26-423`, registry-only) — on first fetch the print PDF
   rendered only a thin summary; full body not captured. CT claims are sourced to the COM(2026) 101 PDF
   (clean) and Council cover note ST 6763/2026, not to IP/26/423.
6. **Frontex 'not yet tabled' status** (`frontex-reinforcement-2026` c2) — rests on the **Legislative
   Train** (`is_primary:false`). Cannot reach `verified` on that source alone; corroborate the absence on
   EUR-Lex.
7. **EUCCS '24 June 2026 not tabled' / 'this summer'** (`euccs-2026` c3) — DG Home news is primary but
   announces a FUTURE proposal; the "not tabled" part is an absence-of-evidence. c4 (COM(2026) 16 DNA)
   is a corroborating-timeline source only — confirm the EUCCS sentence exists verbatim in the DNA text.
8. **Drug-precursors Regulation body** (`drug-precursors-regulation-2025` c1) — EUR-Lex full text exceeded
   the fetch size limit; only title/CELEX confirmed. Open the PDF before any per-measure claim renders.
9. **Explosives-precursors 'no revision tabled'** (`explosives-precursors-revision` c1) — review
   announcement is solid (COM(2026) 101 s.2.4.2); the absence clause needs an EUR-Lex/Have-your-say check.
10. **'Going Dark' label** (`lawful-access-roadmap` c11) — deliberately NOT tied to the COM text; sourced
    to the DG Home HLG network page (mailbox slug). Verify it is the DG Home page, not the COM, that carries
    the informal name.
11. **COM(2025) 148 'Key actions' clauses** (Frontex, EUCCS, JRC Campus, Cybersecurity Act, cloud, ports,
    procurement, CBRN, online fraud) — quoted verbatim from a full-text fetch but **no per-clause
    section/page locator** was recorded. Add §/p. locators from the HTML full text when verifying.
12. **EU Drugs Strategy 'five pillars' vs press 'five key areas'** (`eu-drugs-strategy-2025` c3) — same
    five, different noun; quote is the COM 'based on five pillars' wording. Don't transfer the Action
    Plan's '2026–2030' period to the Strategy.
