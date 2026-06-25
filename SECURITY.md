# Security posture

This is a **static, read-only** website (plain HTML/CSS/vanilla JS on GitHub Pages). It has
no backend, no authentication, no forms, no cookies, and collects **no visitor data**. The notes
below describe the defensive review and the controls in place so it can be shared safely.

## Review

An adversarial review covered three surfaces (reports in [`security/`](security/)):
- **Client-side XSS / DOM injection** — taint-tracing from URL params (`?id`, `?roadmap`, `?data`)
  and the JSON data files to every dangerous sink.
- **Outbound links** — every external URL classified; tabnabbing and referrer leakage.
- **Transport / headers / CSP / hosting config / supply chain.**

## Controls in place

- **No third-party resources.** Zero CDNs, remote fonts, analytics, trackers or iframes — every
  asset is same-origin. The site makes no external network requests (it only `fetch()`es its own
  local JSON), so it cannot leak visitor data to any third party.
- **Content-Security-Policy** (via `<meta>` on every page):
  `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self';
  font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';
  frame-ancestors 'none'`. `script-src 'self'` is strict (no `unsafe-inline`/`unsafe-eval`) — the
  primary XSS control. `style-src` includes `'unsafe-inline'` only because the chart positions
  elements via the CSSOM; with no HTML-injection sink there is no way to inject a style anyway.
- **URL-scheme validation.** External links are built only through `extLink()`, which renders a
  non-clickable plain-text span for anything that isn't a valid `http(s)` URL — so a `javascript:`
  or `data:` value injected via a tampered data file can never become an activatable link.
- **No reverse-tabnabbing / no referrer leak.** All external links carry
  `rel="noopener noreferrer"`, reinforced by a site-wide `referrer` policy
  (`strict-origin-when-cross-origin`).
- **HTTPS enforced** by GitHub Pages (`https_enforced: true`); `*.github.io` is in the browser
  HSTS preload list.
- **No XSS sinks.** All DOM is built with `textContent`/text nodes; the one `innerHTML` capability
  was removed. `?roadmap` is whitelisted against the manifest; `?id`/`?data` only drive lookups.
- **No secrets, no PII.** No credentials/keys/`.env` committed; commit identity uses the GitHub
  no-reply address. The only email on the site is an official EU functional mailbox from a primary
  source. All 12 outbound domains are official EU / primary-source domains.

## Residual risks (GitHub Pages limitations)

GitHub Pages cannot send custom HTTP response headers, so a few header-only controls are not
enforceable here. Impact is bounded because the site is static and read-only (nothing to hijack).

| Control | Status | Note / workaround |
|---|---|---|
| `X-Frame-Options` / CSP `frame-ancestors` (clickjacking) | **Not enforced** | `frame-ancestors` is ignored in a `<meta>` tag (header-only). The page can be framed. No clickable actions exist to hijack. To enforce, front the site with Cloudflare/Netlify and add `X-Frame-Options: DENY`. |
| HSTS | Not set as a header | Mitigated by the `github.io` HSTS preload entry. |
| `X-Content-Type-Options: nosniff`, `Permissions-Policy` | Not set | Header-only; unreachable on Pages. Low impact for static content. |

For a hardened deployment, serve the same files behind a reverse proxy/CDN that injects
`Content-Security-Policy` (as a header), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`,
`Referrer-Policy`, and `Strict-Transport-Security`.

## Verifying

```bash
python3 scripts/validate.py     # data-contract checks (no broken citations)
# header check on the live site:
curl -sI https://panios.github.io/protecteu-roadmap/
```
