# R-03 — Technology Roadmap on encryption + Data retention initiative

**Researcher:** R-03 · **Date:** 2026-06-24 · **Status of dossier:** largely NEEDS-DIG, resolved as far as primary sources allow.

Two ProtectEU data/encryption-cluster items:
1. **Technology Roadmap on encryption** — announced for 2026 (Q2-2026). **Not published** as of the cutoff of the primary sources consulted.
2. **Data retention** — Commission impact assessment (Have-your-say initiative **14680**), launched May 2025; the impact-assessment SWD is planned for **Q1 2026** per the Commission's own Better Regulation system. **No primary EU source commits to a dated legislative proposal.**

All claims below carry `verification.status = "unchecked"` for the downstream fact-check swarm.

---

## 1. Technology Roadmap on encryption

### Finding: ANNOUNCED, NOT PUBLISHED

Every primary source describes the Technology Roadmap on encryption in the **future tense**. No primary source shows it as a published or presented standalone document. The site should record it as `status: "announced"`, citing the lawful-access roadmap and/or the strategy.

**Primary sources and verbatim support:**

- **DG Home — Encryption policy page** (`.../lawful-access-data/encryption_en`):
  > "The Commission will prepare a Technology Roadmap on encryption, to identify and assess technological solutions that would enable law enforcement authorities to access encrypted data in a lawful manner, safeguarding cybersecurity and fundamental rights. The expert group tasked to support the Commission in this endeavour will include experts in law enforcement, cybersecurity, encryption, communication technologies, standardisation and fundamental rights to deliver its conclusions by 2026."

  On the direct question "has it been published?": the page uses "will prepare" (future) and contains no statement that the roadmap has been presented. **Answer: No.**

- **Roadmap for lawful and effective access to data for law enforcement — COM(2025) 349 final, 24.6.2025** (EUR-Lex CELEX 52025DC0349 + DG Home news mirror): the action list states the Commission will
  > "deliver a technology roadmap on encryption (in Q2-2026)"

  and the DG Home news mirror restates:
  > "In 2026, the Commission will present a Technology Roadmap on encryption to identify and evaluate solutions that enable lawful access to encrypted data by law enforcement, while safeguarding cybersecurity and fundamental rights."

- **ProtectEU strategy — COM(2025) 148 final, Strasbourg 1.4.2025** (EUR-Lex CELEX 52025DC0148): the original announcement —
  > "The Commission will prioritise an assessment of the impact of data retention rules at EU level and the preparation of a Technology Roadmap on encryption, to identify and assess technological solutions that would enable law enforcement authorities to access encrypted data in a lawful manner, safeguarding cybersecurity and fundamental rights."

**Reference number:** none. No standalone COM/IP/document reference exists for the Technology Roadmap on encryption — it is a forthcoming deliverable, not yet issued. `ref_status: "unverified"`, `target_year: 2026`.

**Related (corroborating, official secondary — not a claim basis):** EPRS at-a-glance EPRS_ATA(2025)775880 and EPRS briefing EPRS_BRI(2025)775879 (digital forensics) cover the same roadmap; do not base verified claims on them alone.

---

## 2. Data retention — impact assessment (initiative 14680) and proposal

### Finding: IMPACT ASSESSMENT IN PREPARATION (planned Q1 2026); NO PRIMARY-SOURCED LEGISLATIVE-PROPOSAL DATE

**Primary sources and verbatim support:**

- **DG Home — Data retention policy page** (`.../lawful-access-data/data-retention_en`):
  > "In May 2025, the Commission launched the process to prepare an Impact Assessment on Retention of data by service providers for criminal proceedings."

  The page describes only the impact assessment. It does **not** state a date for any legislative proposal. (Verified directly: asked whether a proposal date appears — it does not.)

- **Commission Better Regulation / Have-your-say — initiative 14680**, queried via the Commission's own Better Regulation API (`brpapi/groupInitiatives/14680`):
  - Title: "Impact assessment on retention of data by service providers for criminal proceedings"
  - Lead DG: **HOME**
  - Type of act: **SWD (Staff Working Document / impact assessment)**
  - Current stage: **PLANNING_WORKFLOW**, status **ACTIVE**
  - **Commission adoption of the impact assessment planned: Q1 2026** (2026-01-01 to 2026-03-31)
  - Call for Evidence / IA consultation: 2025-05-21 → 2025-06-18 (5,024 feedback)
  - Open Public Consultation: 2025-06-20 → 2025-09-12 (5,226 feedback)

- **Roadmap COM(2025) 349 final** (action list):
  > "In 2025, the Commission will prepare an impact assessment with a view to updating EU rules on data retention as appropriate."

- **Strategy COM(2025) 148 final**: announces "an assessment of the impact of data retention rules at EU level" (the impact-assessment limb of the sentence quoted in §1).

**On the reported "H1 2026 legislative proposal":** the only sources giving a dated *legislative proposal* (heise: "proposal by mid-2026"; eucrim; reclaimthenet) are **trade press / NGO = leads only**, and are NOT usable as a claim basis. The Commission's own system frames the Q1-2026 milestone as the **impact assessment SWD**, not a legislative proposal. The site must therefore NOT assert a dated legislative proposal; only the impact assessment (Q1 2026) is primary-sourced. `status: "in-preparation"`, `target_year: 2026`, `ref_status: "unverified"` (no COM proposal number exists).

---

## Could not pin to a primary source

- **A standalone reference/date/title for the Technology Roadmap on encryption as a *published* document.** It does not appear to exist yet (consistent future-tense framing across all primary sources, and no EUR-Lex/presscorner hit for it as an issued document as of June 2026). Recorded as "announced", target 2026 / Q2-2026, citing COM(2025) 349 and COM(2025) 148. Searched: EUR-Lex "Technology Roadmap encryption", DG Home encryption page, DG Home news index, presscorner. If/when published, capture its COM or IP number then.
- **A dated *legislative proposal* on data retention from a primary EU source.** Not found. Primary sources commit only to an impact assessment (Q1 2026 per the Better Regulation API; "in 2025" per COM(2025) 349). The "mid-2026 / H1 2026 proposal" figure is trade-press only (heise/eucrim) and is excluded per the grounding rules. Searched: DG Home data-retention page, initiative 14680 (API + portal), Legislative Train.
- **Verbatim text from the Have-your-say HTML page for 14680.** The portal detail page is a JS app and returned only "Have your say". Substantive data obtained instead from the Commission's Better Regulation API (`brpapi/groupInitiatives/14680`), which is the Commission's own backing system and is treated as primary for status/dates. The human-readable portal URL is retained as the canonical `url`; the API as the locator. Wayback was unreachable from this environment for an archive_url.

---

## Source-quality notes for fact-check swarm

- COM(2025) 349 and COM(2025) 148 are the load-bearing primary sources; both verbatim-confirmed on EUR-Lex.
- The DG Home encryption and data-retention policy pages are official DG mirrors and corroborate; use them for the plain-language framing.
- The Better Regulation API is the authority for initiative 14680's stage/dates; the JS portal page cannot be quoted.
- EPRS items (775880, 775879) are official secondary — corroboration only.
- Excluded as leads only (NGO/trade press): EFF, CDT, EDRi, Statewatch, heise, eucrim, reclaimthenet, twobirds, insideprivacy, globalpolicywatch, technadu, computing.co.uk.
