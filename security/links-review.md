# Outbound Links Security Review

> ✅ **RESOLVED — all actionable findings fixed in commit `6f3c2d8` (2026-06-25).** This is the
> point-in-time review, kept as-is for transparency; report files are not rewritten after
> remediation. The `http://web.archive.org` URLs were upgraded to HTTPS and external links now
> carry `rel="noopener noreferrer"` plus a site-wide referrer policy. See
> [`../SECURITY.md`](../SECURITY.md).

**Scope:** Every external URL a visitor of the ProtectEU Roadmap static site can be sent to.
**Date:** 2026-06-25
**Reviewer note:** Audit only — no files were edited. Fixes are for the lead.

## Summary

All **12** distinct outbound domains are official EU / primary-source domains
(`*.europa.eu`) plus the Internet Archive (`web.archive.org`, used only to wrap
already-listed `*.europa.eu` snapshots). **No non-official, look-alike, typosquat,
URL-shortener, IP-literal, or alternate-scheme (`javascript:`/`data:`/`file:`) link
was found.**

Two real issues, both LOW/MEDIUM and easy to fix:
1. **6 archive URLs use plain `http://`** (web.archive.org) instead of `https://`.
2. **`extLink()` sets `rel="noopener"` but omits `noreferrer`** — every external
   source link leaks the full referrer URL. (Tabnabbing itself is already blocked
   by `noopener`; this is a referrer-leak gap.)

---

## 1. Distinct outbound domains (with counts)

Counts are occurrences of each host across `data/*.json`, all `*.html`, and
`assets/js/*.js`. (`web.archive.org` URLs embed a second `*.europa.eu` URL in their
path; that nested host is the same institution being archived, not a separate
destination.)

| # | Domain | Count | Scheme(s) | Institution / Role | Status |
|---|--------|------:|-----------|--------------------|--------|
| 1 | `eur-lex.europa.eu` | 80 | https | EU law portal (Official Journal, CELEX) | OK — official |
| 2 | `ec.europa.eu` | 71 | https | European Commission | OK — official |
| 3 | `home-affairs.ec.europa.eu` | 37 | https | EC DG Migration & Home Affairs (verified live) | OK — official |
| 4 | `www.europarl.europa.eu` | 6 | https | European Parliament | OK — official |
| 5 | `web.archive.org` | 6 | **http** | Internet Archive (wrapping `*.europa.eu` snapshots) | OK destination, **insecure scheme** |
| 6 | `taxation-customs.ec.europa.eu` | 3 | https | EC DG Taxation & Customs Union | OK — official |
| 7 | `commission.europa.eu` | 3 | https | European Commission (corporate site) | OK — official |
| 8 | `transport.ec.europa.eu` | 2 | https | EC DG Mobility & Transport | OK — official |
| 9 | `joint-research-centre.ec.europa.eu` | 2 | https | EC Joint Research Centre | OK — official |
| 10 | `digital-strategy.ec.europa.eu` | 2 | https | EC DG CONNECT / Digital Strategy | OK — official |
| 11 | `defence-industry-space.ec.europa.eu` | 2 | https | EC DG Defence Industry & Space | OK — official |
| 12 | `data.consilium.europa.eu` | 1 | https | Council of the EU (document register) | OK — official |

All HTML `href`/`src` attributes are **relative paths** (`assets/...`, `*.html`,
`#main`) — no external links are hard-coded in markup. External links are produced
only at runtime by JS (see §4).

URL inventory by source:
- `data/sources.json` — 66 `url` values, 25 non-null `archive_url` values.
- `data/roadmap.json` — 116 `source_url` values.
- `data/access-roadmap.json`, `data/roadmap-counter-terrorism.json`,
  `data/roadmap-organised-crime.json`, `data/roadmaps.json` — **no external URLs**
  (they reference sources by ID).

---

## 2. Flagged items

### Allowlist
Expected legitimate destinations for this project:
`eur-lex.europa.eu`, `ec.europa.eu` and its DG subdomains
(`home-affairs.`, `taxation-customs.`, `transport.`, `joint-research-centre.`,
`digital-strategy.`, `defence-industry-space.`), `commission.europa.eu`,
`www.europarl.europa.eu`, `data.consilium.europa.eu`, and `web.archive.org`
(archive of the above). **Every observed domain is on this allowlist.**

### Not on allowlist / look-alike / typosquat / shortener / IP / alt-scheme
**None.** No domain outside `*.europa.eu` / `web.archive.org` was found. No
URL shorteners, no IP-literal hosts, no `javascript:`/`data:`/`file:`/`mailto:`/`ftp:`
schemes anywhere in data, HTML, or JS.

### Insecure scheme — `http://` (LOW severity)
6 `archive_url` values use plain HTTP for `web.archive.org`. The inner archived URL
is HTTPS, but the outer request is not, so it is downgradeable / MITM-observable.
web.archive.org serves HTTPS, so changing the prefix to `https://` is sufficient.

| File:line | Offending value (truncated) |
|-----------|------------------------------|
| `data/sources.json:167` | `http://web.archive.org/web/20260228093946/https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex%3A52025DC0349` |
| `data/sources.json:180` | `http://web.archive.org/web/20260521071231/https://home-affairs.ec.europa.eu/news/commission-presents-roadmap-...2025-06-24_en` |
| `data/sources.json:414` | `http://web.archive.org/web/20260217093600/https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A52025DC0743` |
| `data/sources.json:427` | `http://web.archive.org/web/20260210145908/https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A52025DC0744` |
| `data/sources.json:440` | `http://web.archive.org/web/20260419174647/https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex%3A52025PC0747` |
| `data/sources.json:492` | `http://web.archive.org/web/20251231153748/https://home-affairs.ec.europa.eu/news/commission-presents-new-eu-drugs-strategy-...2025-12-04_en` |

---

## 3. Scheme check

- Every external link used as a destination is `https://`, **except** the 6
  `http://web.archive.org` archive URLs listed in §2.
- All in-markup `href`/`src` are safe relative paths.
- No protocol-relative (`//host`) links, no bare-domain links.

**Action:** change the 6 `archive_url` prefixes from `http://` to `https://`.

---

## 4. Tabnabbing / referrer findings

### How external links are rendered
External anchors are created **only** by `extLink()` in
`assets/js/app.js:214-225`. Its callers (all passing curated `*.europa.eu` /
archive URLs):
- `assets/js/render-sources.js:57` — `s.url` (canonical source)
- `assets/js/render-sources.js:59` — `s.archive_url` (archive copy)
- `assets/js/render-initiative.js:147` — `claim.source_url`
- `assets/js/render-initiative.js:186` — `c.source_url`

Every other `el("a", …)` in the codebase points to an internal relative page
(`initiative.html`, `sources.html`, `methodology.html`, etc.) via `withMode()` —
no `target="_blank"`, so not externally exploitable.

### Finding: `noreferrer` missing (MEDIUM severity)
`extLink()` renders:

```js
return el("a", {
  class: `ext-link${extraClass ? " " + extraClass : ""}`,
  href,
  rel: "noopener",     // app.js:218  -> should be "noopener noreferrer"
  target: "_blank",    // app.js:219
}, [ ... ]);
```

- `target="_blank"` + `rel="noopener"` **does** block reverse-tabnabbing (the new
  tab cannot reach `window.opener`). Good.
- `rel` **omits `noreferrer`**, so the browser sends a `Referer` header containing
  the full originating URL (including any `?id=…` / `?data=…` query string) to every
  external site. The JSDoc at `app.js:211-213` claims the link "carries
  rel=noopener" but the task standard is `rel="noopener noreferrer"`.

**Affected anchors:** 100% of external links on the site (Sources page +
every claim citation on Initiative pages). Counting distinct destinations, this is
all 66 canonical-source links + 25 archive links + the 116 in-claim source links.

**Fix:** set `rel: "noopener noreferrer"` in `extLink()` (single line, app.js:218).
That one change covers every external anchor since they all flow through this helper.

### Site-wide referrer policy — recommended (defence in depth)
Because all external links are concentrated in one helper, fixing `extLink()` is the
primary control. A site-wide `Referrer-Policy` is a useful belt-and-suspenders layer
and is currently **absent** (no `<meta name="referrer">` and no `Referrer-Policy`
header in any HTML head — confirmed across all 6 `*.html` files).

Recommendation: add to each page `<head>` (or as an HTTP header if the host allows):

```html
<meta name="referrer" content="strict-origin-when-cross-origin">
```

`strict-origin-when-cross-origin` (a sensible modern default) sends only the origin
(not path/query) cross-site and nothing when downgrading HTTPS→HTTP. This protects
even if a future hand-rolled anchor forgets `noreferrer`. `no-referrer` is stricter
but would also blank the referrer on internal navigation analytics, if any.

---

## Recommended fixes (for the lead)

1. **`assets/js/app.js:218`** — `rel: "noopener"` → `rel: "noopener noreferrer"`.
   (Update the JSDoc at lines 211-213 to match.)
2. **`data/sources.json`** lines 167, 180, 414, 427, 440, 492 — change the
   `archive_url` prefix `http://web.archive.org` → `https://web.archive.org`.
3. **All 6 `*.html` `<head>`s** — add
   `<meta name="referrer" content="strict-origin-when-cross-origin">` (defence in depth).
