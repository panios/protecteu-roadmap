# R-01 Dossier — Europol/Eurojust strengthening package (24 June 2026)

**Agent:** R-01
**Date compiled:** 2026-06-24
**Anchor deliverable / site news hook.** Verification status of every claim: `unchecked` (left for the fact-check swarm).

This dossier is grounded in primary EU sources only: the presscorner print/API PDFs for the press release and Q&A, the DG Home (home-affairs.ec.europa.eu) news/document pages, and the actual legislative proposal PDFs (cover pages bearing the COM numbers). Each factual sentence below ends with its primary-source URL.

---

## 1. Communication / press materials — references confirmed

The Commission presented the package on **24 June 2026** under the title **"Commission strengthens Europol and Eurojust to step up the fight against cross-border crime and terrorism."** The press release carries the dateline "Brussels, 24 June 2026" and the reference **IP/26/1420** printed at the foot of the document (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1420/IP_26_1420_EN.pdf). The DG Home mirror page carries the same content under the slug `commission-strengthens-europol-step-fight-against-cross-border-crime-and-terrorism-2026-06-24` (https://home-affairs.ec.europa.eu/news/commission-strengthens-europol-step-fight-against-cross-border-crime-and-terrorism-2026-06-24_en).

The accompanying Q&A is titled **"Questions and answers on strengthening Europol and Eurojust"**, dateline "Brussels, 24 June 2026", reference **QANDA/26/1422** printed at the foot (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/qanda_26_1422/QANDA_26_1422_EN.pdf).

Two factsheets are referenced in the "For more information" section and as embedded hyperlinks in both the IP and Q&A print PDFs: **"Factsheet – Europol" (FS/26/1423)** and **"Factsheet – Eurojust" (FS/26/1437)** (https://ec.europa.eu/commission/presscorner/detail/en/fs_26_1423 and https://ec.europa.eu/commission/presscorner/detail/en/fs_26_1437). NOTE: the seed task expected a single Europol factsheet "FS/26/1423"; that is confirmed, and there is ALSO a separate Eurojust factsheet **FS/26/1437** (not FS/26/1423 as a combined sheet). Both presscorner detail pages resolve (HTTP 200), but the print/API endpoints `.../print/en/fs_26_1423/FS_26_1423_EN.pdf` and `.../print/en/fs_26_1437/FS_26_1437_EN.pdf` both returned HTTP 404 — so the factsheet bodies were NOT retrieved verbatim (same known pattern as FS/25/922 in R-00). The factsheet *references* are confirmed from the IP/QANDA print PDFs; their *contents* are not yet captured.

---

## 2. The four legislative instruments — COM numbers RESOLVED from primary cover pages

The press release states the package's composition verbatim: "The package includes two regulations to strengthen the mandates of Europol and Eurojust, a revision of the European Investigation Order, and amendments to the Data Protection Regulation for Union institutions and bodies." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1420/IP_26_1420_EN.pdf).

The actual proposal PDFs are hosted on the Commission/DG Home document stores (linked from the IP and Q&A print PDFs and from the DG Home proposal landing pages). The COM number on each cover page was read directly from the proposal PDF:

| Instrument | COM number | Procedure | Cover-page date | Legal base action |
|---|---|---|---|---|
| **Regulation on Europol** | **COM(2026) 580 final** | 2026/0165 (COD) | 24.6.2026 | on the EU Agency for Law Enforcement Cooperation (Europol), amending Reg (EU) 2018/1726 and Reg (EU) 2024/982, and repealing Reg (EU) 2016/794 |
| **Regulation on Eurojust** | **COM(2026) 570 final** | 2026/0164 (COD) | 24.6.2026 | on the EU Agency for Criminal Justice Cooperation (Eurojust) and repealing Reg (EU) 2018/1727 |
| **Directive — EIO + ERPO (recast)** | **COM(2026) 313 final** | 2026/0172 (COD) | 23.6.2026 | regarding the European Investigation Order in criminal matters and the European Remote Participation Order (recast) |
| **Regulation amending the EUDPR (Reg 2018/1725)** | **COM(2026) 314 final** | 2026/0173 (COD) | 23.6.2026 | amending Reg (EU) 2018/1725 on the protection of natural persons with regard to the processing of personal data by the Union institutions, bodies, offices and agencies and on the free movement of such data |

Source URLs (proposal PDFs, primary):
- Europol — title "Proposal for a REGULATION ... on the European Union Agency for Law Enforcement Cooperation (Europol), amending Regulation (EU) 2018/1726 and Regulation (EU) 2024/982, and repealing Regulation (EU) 2016/794", cover "Brussels, 24.6.2026 / COM(2026) 580 final / 2026/0165 (COD)" (https://home-affairs.ec.europa.eu/document/download/70698b35-392c-451a-adef-3d863386c8a8_en?filename=Europol%20Proposal.pdf). DG Home landing page: https://home-affairs.ec.europa.eu/proposal-regulation-european-parliament-and-council-european-union-agency-law-enforcement_en
- Eurojust — title "Proposal for a REGULATION ... on the European Union Agency for Criminal Justice Cooperation (Eurojust) and repealing Regulation (EU) 2018/1727", cover "Brussels, 24.6.2026 / COM(2026) 570 final / 2026/0164 (COD)" (https://commission.europa.eu/document/download/c661c625-201e-442b-9a7b-df7370bc9c95_en?filename=Proposal%20for%20a%20Regulation%20of%20the%20European%20Parliament%20and%20of%20the%20Council%20on%20the%20Establishment%20of%20the%20European%20Union%20Agency%20for%20Criminal%20Justice%20Cooperation.pdf).
- EIO/ERPO Directive — title "Proposal for a DIRECTIVE ... regarding the European Investigation Order in criminal matters and the European Remote Participation Order (recast)", cover "Brussels, 23.6.2026 / COM(2026) 313 final / 2026/0172 (COD)" (https://commission.europa.eu/document/download/f8bf258c-7fa2-4d0a-9921-1ba146a87242_en?filename=Proposal%20for%20a%20Directive%20regarding%20the%20European%20Investigation%20Order%20in%20criminal%20matters%20and%20the%20European%20Remote%20Participation%20Order%20%28recast%29.pdf).
- EUDPR amending Regulation — title "Proposal for a REGULATION ... amending Regulation (EU) 2018/1725 ... on the protection of natural persons with regard to the processing of personal data by the Union institutions, bodies, offices and agencies and on the free movement of such data", cover "Brussels, 23.6.2026 / COM(2026) 314 final / 2026/0173 (COD)" (https://commission.europa.eu/document/download/bc4e879d-36bf-4831-98a6-ac4fa2378752_en?filename=Proposal%20for%20a%20Regulation%20amending%20the%20Regulation%20on%20the%20protection%20of%20natural%20persons%20with%20regard%20to%20the%20processing%20of%20personal%20data%20by%20the%20Union%20institutions%2C%20bodies%2C%20offices.pdf).

**Two date facts to flag (genuine, do not "correct"):**
1. The Europol and Eurojust proposal cover pages are dated **24.6.2026**; the EIO/ERPO and EUDPR proposal cover pages are dated **23.6.2026** — one day before the package presentation. This is a real cover-date vs presentation-date difference, common when instruments are adopted in a college meeting and presented the next day. The press *presentation* date for the whole package is 24 June 2026 (IP/26/1420 dateline).
2. **EUR-Lex CELEX is not yet live** for any of the four. The predicted CELEX identifiers (52026PC0580, 52026PC0570, 52026PC0313, 52026PC0314) all returned HTTP 404 / "The requested document does not exist" on 2026-06-24 — proposals tabled the same day are not yet indexed. The COM numbers themselves are firmly confirmed from the proposal cover pages; the EUR-Lex CELEX URL is recorded as the predicted permanent home, but `ref_status` for the EUR-Lex *source entry* reflects that CELEX is not yet resolvable. The COM-number *facts* are CONFIRMED.

The IP and Q&A "For more information" sections also list two impact-assessment documents (one for the Europol revision, one for the Eurojust revision — "Impact assessment report accompanying the document - Proposal for the Revision of the Eurojust Regulation") and an Annexes document for the EIO/ERPO Directive (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/qanda_26_1422/QANDA_26_1422_EN.pdf). These are supporting docs, not separate package instruments.

---

## 3. Europol — verbatim key claims

The press release states Europol "will establish a secure, scalable and sovereign cloud infrastructure, and a Police Shared Data Space, so investigators can work jointly – virtually – on common cases." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1420/IP_26_1420_EN.pdf).

It states **Europol Support Offices** "will be set up in Member States and staffed by police officers who have previously worked at Europol." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1420/IP_26_1420_EN.pdf). The Q&A refers to the same concept as "Europol Support Officers" through whom Member States "will be able to access Europol's expertise and capabilities more directly" (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/qanda_26_1422/QANDA_26_1422_EN.pdf). NOTE: the IP says "Support Offices"; the Q&A says "Support Officers" — both terms appear in primary text; keep the distinction.

It describes "A technology and innovation hub, providing for the first time an EU-wide picture of capability needs for law enforcement" which "will also support Member States' investment in joint research and development." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1420/IP_26_1420_EN.pdf).

The Q&A details the **Police Shared Data Space** as "a secure collaborative environment built on the Europol Cloud Infrastructure and accessible through a trusted EU Police Digital Identity", with collaboration organised through "Joint Operational Analysis Cases", operating "in full compliance with the EU cloud sovereignty framework" (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/qanda_26_1422/QANDA_26_1422_EN.pdf). The Europol proposal body locates the Police Shared Data Space at **Articles 42–45** and the EU Police Digital Identity at **Article 51** (https://home-affairs.ec.europa.eu/document/download/70698b35-392c-451a-adef-3d863386c8a8_en?filename=Europol%20Proposal.pdf).

**Key figure — budget:** the Q&A states "The Commission proposed to double Europol's budget to €3 billion under the next Multiannual Financial Framework (2028–2034), subject to interinstitutional negotiations. This would allow Europol to double its staff and develop advanced technological capabilities, including the EU Police Shared Data Space." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/qanda_26_1422/QANDA_26_1422_EN.pdf).

**Key figure — international cooperation:** Europol is "currently cooperating with more than 40 countries." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/qanda_26_1422/QANDA_26_1422_EN.pdf).

---

## 4. Eurojust — verbatim key claims

The press release states Eurojust's "mandate will also be expanded to strengthen its involvement in emerging areas of crime, such as cybercrime, the violations of EU restrictive measures, or gender-based violence." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1420/IP_26_1420_EN.pdf). ("Violations of EU restrictive measures" = sanctions, per the seed task's phrasing.)

The Q&A states the Eurojust revision "follows the Commission's 2025 evaluation report and is the first comprehensive revision of the Eurojust Regulation since its entry into force in 2018." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/qanda_26_1422/QANDA_26_1422_EN.pdf).

**Key figure — Eurojust third-country agreements:** "Currently, Eurojust has agreements with 16 countries: Armenia, Albania, Bosnia & Herzegovina, Georgia, Iceland, Lebanon, Liechtenstein, Moldova, Montenegro, North Macedonia, Norway, Serbia, Switzerland, Ukraine, the United Kingdom and the United States." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/qanda_26_1422/QANDA_26_1422_EN.pdf). NOTE: the Q&A says "16 countries" but the enumerated list contains 16 names — the count and the list are internally consistent. It adds: "the Commission has a mandate from the Council to negotiate cooperation agreements with 10 other third countries."

---

## 5. European Investigation Order + European Remote Participation Order — verbatim

The press release states the Commission "is also proposing to update the European Investigation Order ... The new rules will make it easier to apply the European Investigation Order by clarifying procedures and removing operational challenges." and "It also introduces a new European Remote Participation Order to allow suspects, accused persons and victims to participate remotely in criminal court hearings from a different Member State." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1420/IP_26_1420_EN.pdf).

The Q&A confirms the ERPO acronym and adds safeguards language: "It also introduces a new European Remote Participation Order (ERPO) ... The proposed rules set clear and strict conditions for issuing and executing an ERPO, as well as related procedural safeguards and remedies." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/qanda_26_1422/QANDA_26_1422_EN.pdf). The instrument carrying both is the recast EIO Directive, COM(2026) 313 final (cover page, primary).

---

## 6. EUDPR (Regulation (EU) 2018/1725) amendment — verbatim

The press release states the Commission "is also proposing to update the Data Protection Regulation for Union institutions and bodies (EUDPR). The revised Regulation will allow for more effective cooperation across the EU criminal justice institutions and bodies, including by extending it to the EPPO." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1420/IP_26_1420_EN.pdf). The amending instrument is COM(2026) 314 final, which on its cover page amends Regulation (EU) 2018/1725 (proposal cover page, primary).

---

## 7. Attributable quotes (College members) — verbatim, for optional use

- Henna Virkkunen, Executive Vice-President for Tech Sovereignty, Security and Democracy: "With today's proposals, we are strengthening both Europol and Eurojust so that Europe can respond faster ... share information more effectively, and bring criminals to justice more efficiently." (https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1420/IP_26_1420_EN.pdf).
- Magnus Brunner, Commissioner for Internal Affairs and Migration: "By strengthening Europol's mandate we send a clear message: the European Union is serious about staying ahead of evolving criminal threats." (same source).
- Michael McGrath, Commissioner for Democracy, Justice, the Rule of Law and Consumer Protection: "By modernising Eurojust's mandate, we are reinforcing the rule of law ..." (same source).

(Quotes trimmed to ≤40 words where used as claim `quote` fields.)

---

## Could not pin to a primary source

- **Factsheet contents (FS/26/1423 Europol, FS/26/1437 Eurojust).** References confirmed (embedded hyperlinks in the IP and QANDA print PDFs; both presscorner detail pages return HTTP 200), but the print/API PDF endpoints for both factsheets returned HTTP 404 on 2026-06-24, so no verbatim factsheet text was captured. No claim should rest on the factsheets until a clean PDF/body is retrieved. Same known limitation as FS/25/922 in R-00.
- **EUR-Lex CELEX entries for all four proposals.** Predicted CELEX (52026PC0580 / 52026PC0570 / 52026PC0313 / 52026PC0314) all 404 on EUR-Lex as of 2026-06-24 (same-day tabling; not yet indexed). The COM *numbers* are confirmed from proposal cover pages; the EUR-Lex *URLs* are predicted, not yet live. Re-check EUR-Lex in the coming days to flip the source `url`/`archive_url` to a resolvable CELEX.
- **Exact impact-assessment reference numbers.** The IA documents (Europol IA, Eurojust IA "Part 1") and the SEC/SWD service-document numbers appear on cover pages ({SEC(2026) 580 final}, {SWD(2026) 580–582 final} for Europol; {SEC(2026) 570 final}, {SWD(2026) 570–573 final} for Eurojust) but were not independently verified beyond the cover-page printout; treat as supporting, not core package instruments.
- **"Europol Support Offices" vs "Support Officers".** Both terms appear in primary text (IP says "Offices"; Q&A says "Officers"). Not a contradiction to resolve here — flagged so the fact-check swarm quotes the exact term used by each source.
