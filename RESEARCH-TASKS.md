# Research Dossiers — ProtectEU Roadmap Explainer

Turnkey assignments for the downstream research swarm. **One dossier per agent.**
Each agent produces `initiative` + `source` records (per `data/schema.md`) for its
scope, leaving `verification.status` as `unchecked` for the fact-check swarm.

## Rules every dossier inherits (from `PLAN.md`)
- **Primary sources only** back published claims (EUR-Lex, presscorner print/API,
  DG Home/agency pages, Council/Parliament docs). NGO/law-firm/trade-press are
  leads only.
- **Presscorner detail pages are JS apps** — for any verbatim quote use the print
  endpoint: `https://ec.europa.eu/commission/presscorner/api/files/document/print/en/<ref_lower>/<REF_UPPER>_EN.pdf`
  (e.g. `.../print/en/ip_26_1420/IP_26_1420_EN.pdf`), or a DG Home news mirror.
- **Do not invent reference numbers or dates.** If unconfirmed, mark `UNVERIFIED`
  / `ref_status: unverified` and say what you searched.
- Separate **"the Commission will…" (announcement)** claims from **"the Commission
  has…" (delivery)** claims — they are different claims with different sources.
- Capture an `archive_url` (Wayback or presscorner print PDF) for each source.

Deliver per dossier: (a) the `source` entries, (b) the `initiative` + `claim`
entries, (c) a short note on any item you could not pin to a primary source.

---

## R-00 — Anchor strategy: ProtectEU Internal Security Strategy
**Scope:** The founding Communication and its launch comms. The backbone every
other dossier links to.
**Key questions:**
- Exact title, COM number, date, and the strategy's three guiding principles.
- The full list of deliverables it announces (with the year attached to each).
- The launch press release reference (IP/25/920) and any MEMO/Q&A.
**Seed primary sources:**
- https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0148
- https://home-affairs.ec.europa.eu/news/commission-presents-protecteu-internal-security-strategy-2025-04-01_en
- https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_25_920/IP_25_920_EN.pdf
- https://www.europarl.europa.eu/legislative-train/theme-promoting-our-european-way-of-life/file-internal-security-strategy

---

## R-01 — Anchor deliverable: Europol/Eurojust strengthening package (24 Jun 2026)
**Scope:** The site's news hook. The full June 2026 package and each legislative
instrument in it.
**Key questions:**
- Confirm the press release (IP/26/1420), Q&A (QANDA/26/1422), and factsheet
  (FS/26/1423) references and titles.
- Enumerate the four instruments and **resolve each COM number from EUR-Lex**:
  Europol Regulation, Eurojust Regulation, European Investigation Order revision,
  amendment to Reg. (EU) 2018/1725 (data protection for EU institutions/bodies).
- Pull verbatim the key claims (e.g. "Police Shared Data Space", "secure,
  scalable and sovereign cloud infrastructure", any figures) from the print PDF.
**Seed primary sources:**
- https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1420/IP_26_1420_EN.pdf
- https://home-affairs.ec.europa.eu/news/commission-strengthens-europol-step-fight-against-cross-border-crime-and-terrorism-2026-06-24_en
- https://ec.europa.eu/commission/presscorner/api/files/document/print/en/qanda_26_1422/QANDA_26_1422_EN.pdf
- EUR-Lex search for the four COM proposals dated 24.6.2026 (https://eur-lex.europa.eu/)

---

## R-02 — Lawful & effective access to data (Roadmap, COM(2025) 349)
**Scope:** The June 2025 Roadmap and its six focus areas.
**Key questions:**
- Confirm COM(2025) 349 final, 24 Jun 2025, exact title.
- List the six focus areas verbatim (data retention, lawful interception, digital
  forensics, decryption, standardisation, AI) and any dated milestones (e.g.
  "next-generation decryption capability from 2030").
- Link to the Going Dark High-Level Group final report (Mar 2025) as cited basis.
**Seed primary sources:**
- https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0349
- https://home-affairs.ec.europa.eu/news/commission-presents-roadmap-effective-and-lawful-access-data-law-enforcement-2025-06-24_en
- https://home-affairs.ec.europa.eu/policies/internal-security/lawful-access-data/encryption_en
- https://www.europarl.europa.eu/RegData/etudes/ATAG/2025/775880/EPRS_ATA(2025)775880_EN.pdf

---

## R-03 — Technology Roadmap on encryption + Data retention initiative
**Scope:** The two contested data items announced under ProtectEU.
**Key questions:**
- Has the **Technology Roadmap on encryption** (announced for 2026) been published?
  If so, capture ref/date/title; if not, record it as `announced` with the
  strategy/roadmap as source.
- **Data retention:** status of the impact assessment ("Have your say" initiative
  14680) and the expected legislative proposal (reportedly H1 2026). Confirm via
  the Commission's own pages only.
**Seed primary sources:**
- https://home-affairs.ec.europa.eu/policies/internal-security/lawful-access-data/data-retention_en
- https://ec.europa.eu/info/law/better-regulation/have-your-say/initiatives/14680-Impact-assessment-on-retention-of-data-by-service-providers-for-criminal-proceedings-_en
- https://home-affairs.ec.europa.eu/policies/internal-security/lawful-access-data/encryption_en
- https://eur-lex.europa.eu/ (search "Technology Roadmap encryption")

---

## R-04 — Counter-terrorism Agenda (COM(2026) 101)
**Scope:** The Feb 2026 CT Agenda and the related explosives-precursors revision
and Western Balkans Joint Action Plan.
**Key questions:**
- Confirm COM(2026) 101 final, 26 Feb 2026, exact title ("ProtectEU: Agenda to
  prevent and counter terrorism"); key pillars verbatim.
- Status of the **revision of the Regulation on marketing/use of explosives
  precursors** (announced 2026) — find COM ref if tabled.
- Status of the **Joint Action Plan on terrorism with the Western Balkans**
  (announced 2025) — find the signed document.
**Seed primary sources:**
- https://home-affairs.ec.europa.eu/document/download/d8cee954-5df6-4566-a520-6d59cfef347e_en?filename=ProtectEU+-+Agenda+to+prevent+and+counter+terrorism.pdf
- https://home-affairs.ec.europa.eu/news/protecteu-commission-presents-new-counterterrorism-agenda-2026-02-26_en
- https://data.consilium.europa.eu/doc/document/ST-6763-2026-INIT/en/pdf
- https://commission.europa.eu/news-and-media/news/commission-proposes-new-measures-prevent-and-counter-terrorism-2026-02-26_en

---

## R-05 — Drugs: EU Drugs Strategy + Action Plan against drug trafficking
**Scope:** The 4 Dec 2025 drugs package and drug-precursor rules.
**Key questions:**
- Confirm COM(2025) 743 final (Drugs Strategy 2026–2030) and COM(2025) 744 final
  (Action Plan against drug trafficking 2026–2030), 4 Dec 2025, exact titles.
- Confirm the press release (IP/25/2923) and the updated **drug-precursors** rules
  (find the proposal ref).
- Capture the "19 operational actions" claim verbatim and its source location.
**Seed primary sources:**
- https://www.euda.europa.eu/system/files/documents/2025-12/european-commission-04122025-communication-eu-drugs-strategy-2026-30.pdf
- https://www.euda.europa.eu/system/files/documents/2025-12/european-commission-04122025-communication-eu-action-plan-against-drug-trafficking-2026-on.pdf
- https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_25_2923/IP_25_2923_EN.pdf
- https://home-affairs.ec.europa.eu/news/commission-presents-new-eu-drugs-strategy-and-action-plan-against-drug-trafficking-2025-12-04_en

---

## R-06 — Organised crime, firearms & child protection
**Scope:** Three announced ProtectEU items not yet (confirmed) delivered.
**Key questions:**
- **Modernised rules on organised crime** / evaluation of the Framework Decision
  (announced by 2026): status and any COM ref.
- **Common criminal-law standards on illicit firearms trafficking** (announced
  2025): status and ref.
- **EU Action Plan on the Protection of Children against Crime** (announced by
  2027): status and ref.
For each, if not delivered, record as `announced` citing the strategy.
**Seed primary sources:**
- https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0148 (announcements)
- https://home-affairs.ec.europa.eu/policies/internal-security/organised-crime_en
- https://www.europarl.europa.eu/legislative-train/theme-promoting-our-european-way-of-life/file-internal-security-strategy
- EUR-Lex search per item

---

## R-07 — EU security agencies & capabilities (Frontex, Critical Communications, JRC Campus)
**Scope:** The non-Europol/Eurojust capability items.
**Key questions:**
- **Reinforce Frontex role and tasks** (announced 2026): has a proposal been
  tabled? COM ref/date.
- **European Critical Communications System** (announced 2026): status/ref.
- **Security Research & Innovation Campus at the JRC** (announced 2026): status.
**Seed primary sources:**
- https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0148
- https://home-affairs.ec.europa.eu/policies_en
- https://www.europarl.europa.eu/legislative-train/theme-promoting-our-european-way-of-life/file-internal-security-strategy
- https://joint-research-centre.ec.europa.eu/ (for the Campus)

---

## R-08 — Resilience, hybrid threats, cyber & critical infrastructure
**Scope:** The resilience cluster of announced items.
**Key questions:** For each, confirm status and any ref number:
- Cybersecurity Act review and revision (announced 2025).
- Measures for cybersecure use of cloud services.
- EU Ports Strategy (announced 2025).
- Revision of EU procurement rules for defence and security (announced 2026).
- New CBRN Preparedness and Response Action Plan (announced 2026).
- Action Plan on Online Fraud.
Record undelivered items as `announced` citing the strategy.
**Seed primary sources:**
- https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0148
- https://digital-strategy.ec.europa.eu/en/library/proposal-regulation-eu-cybersecurity-act
- https://home-affairs.ec.europa.eu/policies_en
- EUR-Lex / presscorner search per item

---

## R-09 — Companion-context items (label clearly as NOT ProtectEU deliverables)
**Scope:** Adjacent strategies the Communication cites as complementary.
**Key questions:** Confirm exact name/ref/date for each, for use as labelled
context links only (`theme: companion-context`):
- Preparedness Union Strategy.
- White Paper for European Defence Readiness 2030.
- European Democracy Shield.
**Seed primary sources:**
- https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0148 (citations)
- https://commission.europa.eu/ (search each title)
- EUR-Lex search per item

---

### Coverage note
R-00 through R-09 = **10 dossiers** covering every item in `PLAN.md` §6.
R-00/R-01/R-02/R-04/R-05 are `FIRM`-grounded (confirm + extract). R-03/R-06/R-07/
R-08/R-09 are `NEEDS-DIG` (establish current status, resolve refs, or mark
`UNVERIFIED`).
