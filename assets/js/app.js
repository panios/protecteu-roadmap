/* ProtectEU Roadmap Explainer — shared application module.
 *
 * Responsibilities:
 *  - Decide which data set to load (real vs. dev fixture) via a ?data= switch.
 *  - Fetch + cache data/roadmap.json + data/sources.json (or the dev fixtures).
 *  - Hold the canonical status/theme/type label + colour mappings used everywhere.
 *  - Provide small shared render helpers (nav highlight, badges, escaping, dates).
 *
 * No framework, no build step. Plain ES modules loaded with <script type="module">.
 * Content lives in JSON; this file is presentation logic only.
 */

/* ----------------------------------------------------------------------------
 * Data source selection
 * Default path is the REAL curated data. `?data=dev` loads the throwaway fixture
 * under assets/dev/ so the rendering can be exercised before real data lands.
 * ------------------------------------------------------------------------- */
const DATA_PATHS = {
  real: { roadmap: "data/roadmap.json", sources: "data/sources.json" },
  dev: {
    roadmap: "assets/dev/sample-roadmap.json",
    sources: "assets/dev/sample-sources.json",
  },
};

export function dataMode() {
  const mode = new URLSearchParams(location.search).get("data");
  return mode === "dev" ? "dev" : "real";
}

/* Keep a query param (e.g. ?data=dev) on internal links so the dev switch
 * survives navigation between pages. */
export function withMode(href) {
  if (dataMode() !== "dev") return href;
  const sep = href.includes("?") ? "&" : "?";
  return `${href}${sep}data=dev`;
}

let _cache = null;

/** Fetch and cache both JSON files. Returns { initiatives, sources, sourceById, mode }. */
export async function loadData() {
  if (_cache) return _cache;
  const mode = dataMode();
  const paths = DATA_PATHS[mode];
  const [initiatives, sources] = await Promise.all([
    fetchJson(paths.roadmap),
    fetchJson(paths.sources),
  ]);
  const sourceById = new Map(sources.map((s) => [s.id, s]));
  _cache = { initiatives, sources, sourceById, mode };
  return _cache;
}

async function fetchJson(path) {
  const res = await fetch(path, { cache: "no-cache" });
  if (!res.ok) throw new Error(`Could not load ${path} (HTTP ${res.status})`);
  return res.json();
}

/* ----------------------------------------------------------------------------
 * Canonical mappings — status, theme, source type.
 * One source of truth; CSS mirrors the status/theme slugs as class suffixes.
 * ------------------------------------------------------------------------- */

/* Status drives the timeline node colour and the badge. Ordered announced -> done. */
export const STATUS = {
  announced: { label: "Announced", order: 0 },
  "in-preparation": { label: "In preparation", order: 1 },
  tabled: { label: "Tabled", order: 2 },
  published: { label: "Published", order: 3 },
  adopted: { label: "Adopted", order: 4 },
  withdrawn: { label: "Withdrawn", order: 5 },
};

export const THEME = {
  "anchor-strategy": { label: "Anchor strategy" },
  "operational-capabilities": { label: "Operational capabilities" },
  "eu-security-agencies": { label: "EU security agencies" },
  "counter-terrorism": { label: "Counter-terrorism" },
  "organised-crime-drugs-firearms": { label: "Organised crime, drugs & firearms" },
  "data-encryption": { label: "Data & encryption" },
  "resilience-hybrid-cyber": { label: "Resilience, hybrid & cyber" },
  "companion-context": { label: "Companion / context" },
};

/* Human labels for source registry types (sources.json `type`). */
export const SOURCE_TYPE = {
  "com-document": "COM document",
  "oj-act": "Official Journal act",
  "press-release": "Press release",
  qanda: "Q&A",
  memo: "Memo",
  factsheet: "Factsheet",
  "dg-page": "DG / policy page",
  "agency-page": "EU agency page",
  "council-doc": "Council document",
  "parliament-doc": "Parliament document",
  "eprs-briefing": "EPRS briefing",
  "have-your-say": "Have Your Say initiative",
};

export const VERIFIED = "verified";

/** A claim renders only if its verification status is exactly "verified". */
export function isVerified(claim) {
  return !!claim && !!claim.verification && claim.verification.status === VERIFIED;
}

/** Verified claims for an initiative, in document order. */
export function verifiedClaims(initiative) {
  return (initiative.claims || []).filter(isVerified);
}

/** True if the initiative has at least one verified claim (i.e. not a stub). */
export function hasVerified(initiative) {
  return verifiedClaims(initiative).length > 0;
}

/** Site-wide verification coverage: how many initiatives have any verified claim.
 *  Drives the honest "verification in progress" notices without ever exposing an
 *  unverified claim. */
export function coverage(initiatives) {
  const total = initiatives.length;
  const verified = initiatives.filter(hasVerified).length;
  return { total, verified, pending: total - verified };
}

/* ----------------------------------------------------------------------------
 * Formatting helpers
 * ------------------------------------------------------------------------- */

export function statusLabel(status) {
  return (STATUS[status] && STATUS[status].label) || status || "Unknown";
}

export function themeLabel(theme) {
  return (THEME[theme] && THEME[theme].label) || theme || "Uncategorised";
}

export function sourceTypeLabel(type) {
  return SOURCE_TYPE[type] || type || "Document";
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Format an ISO date string respecting an optional precision (day|month|year). */
export function formatDate(iso, precision = "day") {
  if (!iso) return null;
  const parts = String(iso).split("-");
  const y = parts[0];
  if (precision === "year" || parts.length === 1) return y;
  const m = MONTHS[parseInt(parts[1], 10) - 1] || "";
  if (precision === "month" || parts.length === 2) return `${m} ${y}`;
  return `${parseInt(parts[2], 10)} ${m} ${y}`;
}

/** Sort key for an initiative: dated items by date; announced items by target_year. */
export function timeKey(initiative) {
  if (initiative.date) return initiative.date;
  if (initiative.target_year) return `${initiative.target_year}-12-31`;
  return "9999-12-31";
}

export function sortByTime(a, b) {
  return timeKey(a).localeCompare(timeKey(b));
}

/* ----------------------------------------------------------------------------
 * DOM helpers
 * ------------------------------------------------------------------------- */

/** Minimal element factory. attrs may include text, html, class, dataset, on*. */
export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null) continue;
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k === "dataset") Object.assign(node.dataset, v);
    else if (k.startsWith("on") && typeof v === "function") {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else node.setAttribute(k, v);
  }
  for (const child of [].concat(children)) {
    if (child == null) continue;
    node.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
  return node;
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** A status badge element. */
export function statusBadge(status) {
  return el("span", {
    class: `badge status-${status}`,
    text: statusLabel(status),
    "data-status": status,
  });
}

/** True only for absolute http(s) URLs. Rejects javascript:, data:, file:,
 *  protocol-relative and malformed URLs — the defence that stops a tampered data
 *  file from producing a clickable code-execution link. */
export function isSafeHttpUrl(href) {
  try {
    const p = new URL(href).protocol;
    return p === "http:" || p === "https:";
  } catch {
    return false;
  }
}

/** An external link to a primary source. Opens in a new tab with
 *  rel="noopener noreferrer" (no tabnabbing, no referrer leak), shows a visible ↗
 *  glyph, and a screen-reader-only "(opens in new tab)". If the URL is not a valid
 *  http(s) address it is rendered as plain text — never a clickable href — so a
 *  malicious value injected via the JSON data can never be activated by a visitor. */
export function extLink(href, label, extraClass = "") {
  if (!isSafeHttpUrl(href)) {
    return el("span", {
      class: `ext-link-blocked${extraClass ? " " + extraClass : ""}`,
      title: "Link omitted: source URL is not a valid http(s) address",
    }, el("span", { text: label }));
  }
  return el("a", {
    class: `ext-link${extraClass ? " " + extraClass : ""}`,
    href,
    rel: "noopener noreferrer",
    target: "_blank",
  }, [
    el("span", { text: label }),
    el("span", { class: "ext", "aria-hidden": "true", text: " ↗" }),
    el("span", { class: "visually-hidden", text: " (opens in new tab)" }),
  ]);
}

/** Render the shared site header/nav, highlighting the active page. */
export function renderNav(activePage) {
  const links = [
    { href: "index.html", label: "Roadmap" },
    { href: "initiatives.html", label: "Initiatives" },
    { href: "sources.html", label: "Sources" },
    { href: "methodology.html", label: "Methodology" },
    { href: "about.html", label: "About" },
  ];
  const mount = document.querySelector("[data-site-nav]");
  if (!mount) return;
  const list = el("ul", { class: "nav-list" });
  for (const link of links) {
    const isActive = link.href === activePage;
    const a = el("a", {
      href: withMode(link.href),
      text: link.label,
      class: isActive ? "is-active" : null,
      "aria-current": isActive ? "page" : null,
    });
    list.append(el("li", {}, a));
  }
  const curTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  mount.append(
    el("a", { href: withMode("index.html"), class: "brand", text: "ProtectEU Roadmap" }),
    el("nav", { "aria-label": "Primary" }, list),
    el("button", {
      type: "button",
      class: "theme-toggle",
      "data-theme-toggle": "",
      "aria-pressed": String(curTheme === "dark"),
      title: "Toggle light / dark theme",
      text: curTheme === "dark" ? "☀ Light" : "☾ Dark",
      onclick: () => window.__toggleTheme && window.__toggleTheme(),
    })
  );
  if (dataMode() === "dev") {
    mount.append(el("span", { class: "dev-flag", text: "DEV DATA", title: "Loaded from assets/dev fixtures, not data/" }));
  }
}

/** Show a friendly error in the main content region. */
export function showError(message) {
  const main = document.querySelector("main") || document.body;
  main.prepend(
    el("div", { class: "load-error", role: "alert" }, [
      el("strong", { text: "Could not load roadmap data. " }),
      el("span", { text: message }),
    ])
  );
}
