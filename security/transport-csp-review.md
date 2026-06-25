# Transport / HTTP-Header / CSP / Hosting / Supply-Chain Review

> ✅ **RESOLVED — recommendations applied in commit `6f3c2d8` (2026-06-25).** This is the
> point-in-time review, kept as-is for transparency; report files are not rewritten after
> remediation. The Content-Security-Policy and referrer-policy `<meta>` tags are live on all
> pages. Header-only controls that GitHub Pages cannot deliver (e.g. `frame-ancestors`/
> `X-Frame-Options`) remain documented as residual risk in [`../SECURITY.md`](../SECURITY.md).

**Target:** https://panios.github.io/protecteu-roadmap/
**Repo:** panios/protecteu-roadmap (branch `main`, source `/`)
**Date:** 2026-06-25
**Scope:** transport security, response headers, CSP, GitHub Pages config, supply chain. No files were edited; exact strings to apply are provided for the lead.

---

## 1. Live response headers

`curl -sI https://panios.github.io/protecteu-roadmap/`

| Header | Present? | Value (live) | Notes |
|---|---|---|---|
| `Strict-Transport-Security` (HSTS) | **Absent** | — | github.io is on the **HSTS preload list** (browsers force HTTPS regardless). GitHub Pages will not emit this header on a custom path; you cannot add it. Header-only — **not** settable via `<meta>`. |
| `Content-Security-Policy` | **Absent** | — | Deliverable via `<meta http-equiv>` (see §3). Cannot be set as a response header on Pages. |
| `X-Frame-Options` | **Absent** | — | Header-only. **Cannot** be set on Pages and **cannot** be set via `<meta>` (browsers ignore `X-Frame-Options` in meta). Use CSP `frame-ancestors` instead — but that is also header-only (see residual risk §6). |
| `X-Content-Type-Options` | **Absent** | — | Header-only; not settable via meta. Low impact here (assets served with correct `content-type`). |
| `Referrer-Policy` | **Absent** | — | Deliverable via `<meta name="referrer">` (see §3). |
| `Permissions-Policy` | **Absent** | — | Header-only; not settable via meta. Low impact (no powerful features used). |

GitHub Pages does **not** allow custom response headers (no `_headers` file, no config). So of the six, only **CSP** and **Referrer-Policy** can be delivered — and only via `<meta>` tags. The rest are header-only and out of reach on Pages.

What can / cannot be delivered on GitHub Pages:

- **Deliverable via `<meta>`:** Content-Security-Policy, Referrer-Policy.
- **NOT deliverable at all on Pages:** X-Frame-Options / CSP `frame-ancestors` (header-only — `frame-ancestors` is **ignored** in a meta tag), Strict-Transport-Security, X-Content-Type-Options, Permissions-Policy.

---

## 2. Supply-chain confirmation — CLEAN

- **Zero third-party / remote resources.** Grep for `https?://` across all `*.html`, `*.css`, `*.js` returned **nothing**. No CDN scripts, no remote fonts, no `@import`, no `@font-face`, no analytics, no `<iframe>`, no `<img>` with remote src.
- **All assets same-origin (relative paths):**
  - Scripts: `assets/js/theme.js`, `assets/js/render-*.js` (all `src="assets/js/..."`).
  - Styles: `assets/css/style.css` (relative `<link>` on every page).
  - Fonts: CSS uses only system font stacks (`var(--font)`, `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`) — no downloaded fonts.
- **`fetch()` targets are all same-origin relative paths:** `data/roadmaps.json`, `data/*-roadmap.json` (manifest `file` fields are relative `data/*.json`), and `app.js` fetches a relative `path`. No absolute or protocol-relative URLs. `connect-src 'self'` covers them.
- **No build pipeline / dependency risk:** no `package.json`, `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`, `node_modules/`, `vite/webpack` config, `requirements.txt`, or `Pipfile`. The only tooling is `scripts/validate.py` (local validator, not shipped to the page). `.nojekyll` present; static files served as-is. **No third-party dependency surface.**

---

## 3. Tailored CSP + Referrer meta

Verification of what the site actually needs:

- **No inline `<script>` code:** every `<script>` has a `src=` (either `assets/js/theme.js` or `type="module" src="assets/js/render-*.js"`). No src-less inline script blocks. → `script-src 'self'` is sufficient; **no** `'unsafe-inline'` needed.
- **No inline `on*=` event-handler attributes** in any HTML (grep returned none). Handlers are attached in JS via `addEventListener` (the `el()` helper's `on*` keys, e.g. `onclick:` callbacks). That is DOM API, not inline HTML — no CSP impact.
- **No inline `style="..."` attributes and no `<style>` blocks** in any HTML (grep returned none). JS sets `.style.left`, `.style.width`, `.style.setProperty(...)` via the CSSOM, which is **allowed without** `'unsafe-inline'`. → `style-src 'self'` is sufficient; **no** `'unsafe-inline'` needed for styles.
- **No images** referenced (no `<img>`, no CSS `url()`), but `img-src 'self'` is kept as a safe baseline / future-proofing.
- **No `<base>`, no `<form>`** → `base-uri 'self'` and `form-action 'self'` are harmless hardening.

### CSP to add (identical on every page; place in `<head>`)

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'">
```

**No `'unsafe-inline'` was required** — neither for `script-src` nor `style-src`. The site is fully CSP-strict-compatible as written. This is a strong result; do not relax it.

Caveat on `frame-ancestors 'none'`: it is included for completeness, but **`frame-ancestors` is ignored when delivered via a `<meta>` tag** (spec requires it be an HTTP header). It does no harm in the meta tag, but it provides **no real clickjacking protection** on GitHub Pages. See §6.

### Referrer meta to add

```html
<meta name="referrer" content="strict-origin-when-cross-origin">
```

Rationale: `strict-origin-when-cross-origin` (also the modern browser default) sends only the origin on cross-origin navigations and nothing when downgrading HTTPS→HTTP. Because all outbound links on this site go to external primary-source documents, this avoids leaking full referrer paths to third parties while keeping same-origin navigation intact. (If you want zero referrer leakage to any external site, use `no-referrer` — but `strict-origin-when-cross-origin` is the recommended balance.)

---

## 4. GitHub Pages config

`gh api repos/panios/protecteu-roadmap/pages`:

```json
{ "status": "built", "cname": null, "build_type": "legacy",
  "source": { "branch": "main", "path": "/" },
  "public": true, "https_enforced": true }
```

- **`https_enforced`: `true`** — HTTPS is enforced. HTTP requests are redirected to HTTPS. No action needed.
- Source: branch `main`, path `/`. No custom domain (`cname: null`), so the github.io HSTS-preload protection applies automatically.

---

## 5. Repo hygiene

- **No secrets/tokens committed.** Spot-check grep for `ghp_`, `github_pat_`, `sk-`, AWS `AKIA…`, `-----BEGIN`, `bearer …`, `api_key`/`secret`/`password` across HTML/JS/CSS/JSON/PY returned **no matches** (exit 1).
- **`.gitignore` covers `.claude/` and `.DS_Store`.** Confirmed `git ls-files` lists **no** `.claude/` paths and **no** `.DS_Store` — both untracked. Good.
- Tracked web surface is exactly the 6 HTML pages, `assets/css/style.css`, 7 `assets/js/*.js`, `data/*.json`, and `scripts/validate.py`. No stray credentials or build artifacts.

---

## 6. Residual risks GitHub Pages cannot mitigate

| Risk | Severity | Why Pages can't fix it | Workaround |
|---|---|---|---|
| **Clickjacking** — no `X-Frame-Options` and `frame-ancestors` is ignored in `<meta>`. The page can be framed by any origin. | **Medium** | Both controls are HTTP-header-only; Pages emits no custom headers. | Front the site with **Cloudflare (free)** or **Netlify** and set a `_headers`/Transform Rule adding `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`). Lightweight stopgap: a JS frame-buster (`if (top !== self) top.location = self.location`) — but it is bypassable and adds inline-script pressure, so prefer the proxy. For a read-only public roadmap with no auth/forms, framing impact is limited (no clickjackable actions), hence Medium not High. |
| **No HSTS header on the path response** | **Low** | Header-only on Pages. | Mitigated already: `*.github.io` is on the **HSTS preload list**, so browsers force HTTPS. A fronting proxy can add an explicit `Strict-Transport-Security` header if desired. |
| **No `X-Content-Type-Options: nosniff`** | **Low** | Header-only. | Pages already serves correct `content-type` for each asset; low real risk. A fronting proxy can add it. |
| **No `Permissions-Policy`** | **Low** | Header-only. | No powerful browser features used; negligible. Proxy can add a restrictive policy if desired. |

**Note (DOM safety, not a header/CSP issue):** `assets/js/app.js`'s `el()` helper supports an `html:` key that assigns `innerHTML`. Grep of all call sites shows **every** caller uses `text:` (textContent) — the `innerHTML` branch is currently unused, so there is no live injection sink. If a future change starts passing `html:` with untrusted data, CSP `script-src 'self'` would still block injected `<script>` execution but **not** other DOM-XSS vectors. Flagging for the XSS reviewer (`security/xss-review.md`); out of scope for transport/header review.

---

## Summary for the lead

**Add these two `<meta>` tags to the `<head>` of every page (index, about, methodology, initiatives, initiative, sources):**

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
```

- **No `'unsafe-inline'` needed** — site is fully strict-CSP compatible.
- **Pages HTTPS enforcement:** `https_enforced: true` (enforced). github.io is HSTS-preloaded.
- **Supply chain:** zero third-party resources, all same-origin, no build pipeline, no committed secrets, `.claude/` + `.DS_Store` gitignored.
- **Residual risk — Medium:** clickjacking (no enforceable `X-Frame-Options`/`frame-ancestors` on Pages). Workaround: front with Cloudflare/Netlify to inject real headers, or accept it given the site is read-only with no clickjackable actions.
