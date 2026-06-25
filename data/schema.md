# Data Model — ProtectEU Roadmap Explainer

Two JSON files drive the entire site. The renderer reads them; the research and
fact-check swarms write them. Presentation lives in HTML/CSS/JS, content lives here.

- **`data/sources.json`** — the source registry. One entry per primary document.
- **`data/roadmap.json`** — the initiatives and their claims. Claims reference
  sources by `source_id`.

**Hard rule enforced by the model:** a claim renders on the site **only** if
`verification.status === "verified"`. Anything else is retained for transparency
but hidden. There is no "softened" display path (see `PLAN.md` §7).

---

## 1. `data/sources.json`

A JSON array of `source` objects. Each is one citable document.

### Fields

| Field | Type | Req | Description |
|---|---|---|---|
| `id` | string | yes | Stable slug, unique. e.g. `"com-2025-148"`, `"ip-26-1420"`. Referenced by claims. |
| `title` | string | yes | Official document/page title, verbatim. |
| `issuer` | string | yes | Issuing body. e.g. `"European Commission"`, `"Council of the EU"`, `"Europol"`. |
| `type` | enum | yes | One of: `com-document`, `oj-act`, `press-release`, `qanda`, `memo`, `factsheet`, `dg-page`, `agency-page`, `council-doc`, `parliament-doc`, `eprs-briefing`, `have-your-say`. |
| `ref_number` | string\|null | yes | Formal reference if any: `"COM(2025) 148 final"`, `"IP/26/1420"`, `"ST 6763/2026"`. `null` if the source is a plain web page. |
| `date` | string (ISO 8601) | yes | Publication date, `YYYY-MM-DD`. If only a year is known, use `YYYY` and set `date_precision`. |
| `date_precision` | enum | no | `day` (default) \| `month` \| `year`. Set when the exact day is unknown. |
| `url` | string (URL) | yes | Canonical primary-source URL. Prefer EUR-Lex CELEX / presscorner print PDF. |
| `archive_url` | string (URL)\|null | yes | Wayback capture or presscorner print PDF, to survive link rot. `null` until captured. |
| `is_primary` | boolean | yes | `true` for issuing-institution sources. EPRS/Legislative-Train = `false` (official secondary). A claim cannot be `verified` on a `false` source alone. |
| `note` | string | no | e.g. `"presscorner detail page is a JS app; verbatim text from print PDF only"`. |

### Example

```json
[
  {
    "id": "com-2025-148",
    "title": "Communication on ProtectEU: a European Internal Security Strategy",
    "issuer": "European Commission",
    "type": "com-document",
    "ref_number": "COM(2025) 148 final",
    "date": "2025-04-01",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0148",
    "archive_url": null,
    "is_primary": true,
    "note": "Anchor strategy. Forward-looking 'the Commission will...' language; treat announcements as separate claims from deliveries."
  },
  {
    "id": "ip-26-1420",
    "title": "Commission strengthens Europol and Eurojust to step up the fight against cross-border crime and terrorism",
    "issuer": "European Commission",
    "type": "press-release",
    "ref_number": "IP/26/1420",
    "date": "2026-06-24",
    "url": "https://ec.europa.eu/commission/presscorner/detail/en/ip_26_1420",
    "archive_url": "https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1420/IP_26_1420_EN.pdf",
    "is_primary": true,
    "note": "Detail page is a JS app. Use the print/API PDF (archive_url) for any verbatim quote."
  },
  {
    "id": "com-2025-349",
    "title": "Roadmap for lawful and effective access to data for law enforcement",
    "issuer": "European Commission",
    "type": "com-document",
    "ref_number": "COM(2025) 349 final",
    "date": "2025-06-24",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0349",
    "archive_url": null,
    "is_primary": true
  },
  {
    "id": "eprs-ata-775880",
    "title": "Roadmap for access to data for law enforcement (At a Glance)",
    "issuer": "European Parliamentary Research Service",
    "type": "eprs-briefing",
    "ref_number": "EPRS_ATA(2025)775880",
    "date": "2025-07-01",
    "date_precision": "month",
    "url": "https://www.europarl.europa.eu/RegData/etudes/ATAG/2025/775880/EPRS_ATA(2025)775880_EN.pdf",
    "archive_url": null,
    "is_primary": false,
    "note": "Official secondary. Use to corroborate; do not base a verified claim on this alone."
  }
]
```

---

## 2. `data/roadmap.json`

A JSON array of `initiative` objects. Each holds identity fields plus an array of
`claim` objects.

### `initiative` fields

| Field | Type | Req | Description |
|---|---|---|---|
| `id` | string | yes | Stable slug, unique. e.g. `"europol-eurojust-package-2026"`. Used in `initiative.html?id=`. |
| `name` | string | yes | Official name, verbatim. |
| `short_name` | string | yes | Display label for cards/timeline. |
| `ref_type` | enum\|null | yes | `com` \| `ip` \| `memo` \| `qanda` \| `factsheet` \| `oj` \| `none`. Drives reference formatting/linking. |
| `ref_number` | string\|null | yes | e.g. `"COM(2026) 101 final"`, `"IP/26/1420"`. `null` if not yet known — then set `ref_status`. |
| `ref_status` | enum | yes | `confirmed` \| `unverified` \| `pending`. `unverified` = announced but ref not yet pinned (renders without a ref link). |
| `date` | string (ISO 8601)\|null | yes | Key date (publication/proposal). `null` if only "announced for YYYY"; then use `target_year`. |
| `target_year` | integer\|null | no | Announced target year when no exact date exists. |
| `status` | enum | yes | `announced` \| `tabled` \| `published` \| `adopted` \| `in-preparation` \| `withdrawn`. Drives timeline colour. |
| `theme` | enum | yes | `anchor-strategy` (the ProtectEU strategy itself) \| `operational-capabilities` \| `eu-security-agencies` \| `counter-terrorism` \| `organised-crime-drugs-firearms` \| `data-encryption` \| `resilience-hybrid-cyber` \| `companion-context`. |
| `summary` | string | yes | 1–3 sentence neutral summary. Every sentence must correspond to a `verified` claim below; the renderer may build the summary from verified claims rather than display this raw. |
| `related` | string[] | no | `id`s of related initiatives. |
| `claims` | claim[] | yes | The assertable statements. See below. |

### `claim` fields

Each claim is one independently-verifiable statement.

| Field | Type | Req | Description |
|---|---|---|---|
| `id` | string | yes | Unique within the initiative. e.g. `"c1"`. |
| `text` | string | yes | The statement, as it would read on the site. One assertion per claim. |
| `source_id` | string | yes | FK into `sources.json`. Must resolve to an `is_primary: true` source to be verifiable. |
| `source_url` | string (URL) | yes | Denormalised copy of the source URL (render convenience + cross-check). Must match the registry entry. |
| `source_title` | string | yes | Denormalised copy of the source title. |
| `source_date` | string (ISO 8601) | yes | Denormalised copy of the source date. |
| `quote` | string\|null | cond | Verbatim excerpt (≤40 words) from the source supporting the claim. Provide `quote` OR `locator`. |
| `locator` | string\|null | cond | Precise in-document locator when no short quote fits, e.g. `"COM(2025) 148 final, §3.1, p.9"`. Provide `quote` OR `locator`. |
| `verification` | object | yes | Filled by the fact-check swarm. See below. |

### `claim.verification` object

| Field | Type | Req | Description |
|---|---|---|---|
| `status` | enum | yes | `unchecked` (initial) \| `verified` \| `partially-verified` \| `unverified` \| `contradicted`. Only `verified` renders. |
| `checked_by` | string\|null | yes | Fact-check agent id. `null` until checked. |
| `checked_date` | string (ISO 8601)\|null | yes | When checked. |
| `note` | string\|null | yes | What was checked / where in the source / any caveat / contradicting source if `contradicted`. |

### Example record

```json
[
  {
    "id": "europol-eurojust-package-2026",
    "name": "Commission package strengthening Europol and Eurojust",
    "short_name": "Europol/Eurojust package",
    "ref_type": "ip",
    "ref_number": "IP/26/1420",
    "ref_status": "confirmed",
    "date": "2026-06-24",
    "target_year": null,
    "status": "tabled",
    "theme": "eu-security-agencies",
    "summary": "On 24 June 2026 the Commission tabled a package to strengthen Europol and Eurojust as part of ProtectEU.",
    "related": ["protecteu-strategy", "lawful-access-roadmap"],
    "claims": [
      {
        "id": "c1",
        "text": "On 24 June 2026 the Commission presented a package to strengthen Europol and Eurojust to step up the fight against cross-border crime and terrorism.",
        "source_id": "ip-26-1420",
        "source_url": "https://ec.europa.eu/commission/presscorner/detail/en/ip_26_1420",
        "source_title": "Commission strengthens Europol and Eurojust to step up the fight against cross-border crime and terrorism",
        "source_date": "2026-06-24",
        "quote": "Commission strengthens Europol and Eurojust to step up the fight against cross-border crime and terrorism",
        "locator": null,
        "verification": {
          "status": "unchecked",
          "checked_by": null,
          "checked_date": null,
          "note": null
        }
      },
      {
        "id": "c2",
        "text": "The package includes two regulations strengthening Europol and Eurojust, a revision of the European Investigation Order, and amendments to the Data Protection Regulation for Union institutions and bodies.",
        "source_id": "ip-26-1420",
        "source_url": "https://ec.europa.eu/commission/presscorner/detail/en/ip_26_1420",
        "source_title": "Commission strengthens Europol and Eurojust to step up the fight against cross-border crime and terrorism",
        "source_date": "2026-06-24",
        "quote": null,
        "locator": "IP/26/1420 print PDF, section listing the package components",
        "verification": {
          "status": "unchecked",
          "checked_by": null,
          "checked_date": null,
          "note": "Confirm the four components verbatim from the print PDF; resolve each COM number from EUR-Lex before any per-instrument claim is marked verified."
        }
      }
    ]
  },
  {
    "id": "counter-terrorism-agenda-2026",
    "name": "ProtectEU: Agenda to prevent and counter terrorism",
    "short_name": "Counter-terrorism Agenda",
    "ref_type": "com",
    "ref_number": "COM(2026) 101 final",
    "ref_status": "confirmed",
    "date": "2026-02-26",
    "target_year": null,
    "status": "published",
    "theme": "counter-terrorism",
    "summary": "On 26 February 2026 the Commission presented the ProtectEU Agenda to prevent and counter terrorism.",
    "related": ["protecteu-strategy"],
    "claims": [
      {
        "id": "c1",
        "text": "On 26 February 2026 the Commission presented the ProtectEU Agenda to prevent and counter terrorism.",
        "source_id": "com-2026-101",
        "source_url": "https://home-affairs.ec.europa.eu/news/protecteu-commission-presents-new-counterterrorism-agenda-2026-02-26_en",
        "source_title": "ProtectEU: Commission presents new counterterrorism agenda",
        "source_date": "2026-02-26",
        "quote": null,
        "locator": "COM(2026) 101 final, cover page (Brussels, 26.2.2026)",
        "verification": {
          "status": "unchecked",
          "checked_by": null,
          "checked_date": null,
          "note": null
        }
      }
    ]
  }
]
```

---

## 3. Renderer contract (so the model is enforceable)

1. For each initiative, the renderer displays only claims with
   `verification.status === "verified"`. If an initiative has zero verified
   claims, it is shown as a stub with status only — no descriptive text.
2. `ref_status: "unverified"` → display the name/status but no reference link.
3. `date: null` → place on the timeline by `target_year` with a visual
   "announced" treatment distinct from dated items.
4. Each rendered claim shows its citation (source title + date, linking to
   `source_url`) and, on hover/expand, its `quote` or `locator`.
5. Every `claim.source_id` must resolve in `sources.json`; a build-time check
   should fail the build on a dangling reference or on a `verified` claim whose
   source has `is_primary: false`.
