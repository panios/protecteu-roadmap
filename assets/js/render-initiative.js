/* Initiative detail page: reads ?id= and renders one initiative.
 *
 * RENDER CONTRACT (enforced here — see PLAN.md §7, schema.md §3):
 *  - A claim is shown ONLY if claim.verification.status === "verified".
 *  - An initiative with zero verified claims renders as a STUB: name + status,
 *    no descriptive text, no claim list.
 *  - ref_status "unverified" -> show name/status but no reference link.
 *  - date null -> rely on target_year + "announced" treatment (no key date line).
 *  - Each rendered claim shows a visible, clickable citation (source title + date
 *    -> source_url) and an expandable quote OR locator.
 */
import {
  loadData, renderNav, el, withMode, extLink,
  statusLabel, themeLabel, formatDate, sourceTypeLabel,
  verifiedClaims, showError,
} from "./app.js";

renderNav("initiative.html");

// Preserve the dev switch on the page's static back/footer links.
for (const a of document.querySelectorAll("a[data-internal]")) {
  const href = a.getAttribute("href");
  if (href && !href.startsWith("http")) a.setAttribute("href", withMode(href));
}

init();

async function init() {
  const id = new URLSearchParams(location.search).get("id");
  const mount = document.querySelector("[data-initiative]");
  if (!mount) return;

  if (!id) {
    mount.append(notFound("No initiative id was given. Add ?id=… to the URL."));
    return;
  }
  try {
    const { initiatives, sourceById } = await loadData();
    const item = initiatives.find((i) => i.id === id);
    if (!item) {
      mount.append(notFound(`No initiative found with id "${id}".`));
      return;
    }
    render(item, initiatives, sourceById, mount);
  } catch (err) {
    showError(err.message);
  }
}

function render(item, initiatives, sourceById, mount) {
  document.title = `${item.name} — ProtectEU Roadmap`;

  const claims = verifiedClaims(item);
  const isStub = claims.length === 0;

  mount.append(header(item));

  if (isStub) {
    mount.append(
      el("p", { class: "stub-note" }, [
        "This initiative currently has no independently ",
        el("strong", { text: "verified" }),
        " claim, so only its name and status are shown. ",
        "Statements appear here once a primary source is confirmed (see ",
        el("a", { href: withMode("methodology.html"), text: "Methodology" }),
        ").",
      ])
    );
  } else {
    mount.append(claimsSection(claims, sourceById));
  }

  mount.append(primaryDocsSection(claims, sourceById));
  mount.append(relatedSection(item, initiatives));
}

function header(item) {
  const announced = !item.date;
  const head = el("header", { class: "initiative-header" });

  head.append(
    el("div", { class: "initiative-eyebrow" }, [
      el("span", { class: `badge status-${item.status}`, text: statusLabel(item.status) }),
      el("span", { class: "theme-tag", text: themeLabel(item.theme) }),
    ])
  );

  head.append(el("h1", { class: "initiative-title", text: item.name }));

  const meta = el("dl", { class: "initiative-meta" });

  // Reference: only a confirmed ref number is presented as a formal reference.
  if (item.ref_number && item.ref_status === "confirmed") {
    meta.append(
      el("dt", { text: "Reference" }),
      el("dd", { text: item.ref_number })
    );
  } else if (item.ref_status === "unverified" || item.ref_status === "pending") {
    meta.append(
      el("dt", { text: "Reference" }),
      el("dd", { class: "muted", text: "Not yet confirmed" })
    );
  }

  if (item.date) {
    meta.append(el("dt", { text: "Date" }), el("dd", { text: formatDate(item.date) }));
  } else if (item.target_year) {
    meta.append(
      el("dt", { text: "Timing" }),
      el("dd", { class: "muted" }, [el("span", { class: "announced-flag", text: "Announced" }), ` — target ${item.target_year}`])
    );
  }

  head.append(meta);
  if (announced) head.classList.add("is-announced");
  return head;
}

function claimsSection(claims, sourceById) {
  const section = el("section", { class: "claims", "aria-labelledby": "claims-h" });
  section.append(el("h2", { id: "claims-h", text: "What we can state, with sources" }));
  const list = el("ol", { class: "claim-list" });
  claims.forEach((c) => list.append(claimItem(c, sourceById)));
  section.append(list);
  return section;
}

function claimItem(claim, sourceById) {
  const li = el("li", { class: "claim" });

  // Verified marker: only verified claims reach this code path, so the marker is
  // always truthful. It makes the provenance guarantee visible at the claim level.
  li.append(
    el("p", { class: "claim-verified" }, [
      el("span", { class: "claim-verified-mark", "aria-hidden": "true", text: "✓ " }),
      el("span", { text: "Verified against primary source" }),
    ])
  );

  li.append(el("p", { class: "claim-text", text: claim.text }));

  // Citation: source title + date linking to source_url. First-class, always visible.
  const src = sourceById.get(claim.source_id);
  const srcDate = formatDate(claim.source_date) || "";
  const cite = el("p", { class: "claim-cite" });
  cite.append(el("span", { class: "claim-cite-label", text: "Source: " }));
  cite.append(extLink(claim.source_url, claim.source_title, "claim-cite-link"));
  const detailBits = [src ? sourceTypeLabel(src.type) : null, srcDate].filter(Boolean);
  if (detailBits.length) {
    cite.append(el("span", { class: "claim-cite-meta", text: ` — ${detailBits.join(", ")}` }));
  }
  li.append(cite);

  // Expandable verbatim evidence: quote (preferred) or locator.
  if (claim.quote || claim.locator) {
    const details = el("details", { class: "claim-evidence" });
    const isQuote = !!claim.quote;
    details.append(
      el("summary", { text: isQuote ? "Show supporting quote" : "Show in-document locator" })
    );
    if (isQuote) {
      details.append(el("blockquote", { class: "claim-quote", text: `“${claim.quote}”` }));
    } else {
      details.append(el("p", { class: "claim-locator", text: claim.locator }));
    }
    li.append(details);
  }
  return li;
}

/* Distinct, de-duplicated list of primary documents cited by the verified claims. */
function primaryDocsSection(claims, sourceById) {
  const section = el("section", { class: "primary-docs", "aria-labelledby": "docs-h" });
  section.append(el("h2", { id: "docs-h", text: "Primary documents" }));

  const seen = new Set();
  const list = el("ul", { class: "doc-list" });
  for (const c of claims) {
    if (seen.has(c.source_id)) continue;
    seen.add(c.source_id);
    const src = sourceById.get(c.source_id);
    const title = (src && src.title) || c.source_title;
    const refNum = src && src.ref_number ? ` (${src.ref_number})` : "";
    list.append(
      el("li", {}, [
        extLink(c.source_url, title),
        refNum ? el("span", { class: "muted", text: refNum }) : null,
      ])
    );
  }
  if (seen.size === 0) {
    section.append(el("p", { class: "muted", text: "No verified primary document is attached yet." }));
  } else {
    section.append(list);
    section.append(
      el("p", { class: "doc-note" }, [
        "Full provenance for every document is on the ",
        el("a", { href: withMode("sources.html"), text: "Sources" }),
        " page.",
      ])
    );
  }
  return section;
}

function relatedSection(item, initiatives) {
  const ids = (item.related || []).filter((id) => initiatives.some((i) => i.id === id));
  if (ids.length === 0) return el("div");
  const section = el("section", { class: "related", "aria-labelledby": "rel-h" });
  section.append(el("h2", { id: "rel-h", text: "Related initiatives" }));
  const list = el("ul", { class: "related-list" });
  for (const id of ids) {
    const rel = initiatives.find((i) => i.id === id);
    list.append(
      el("li", {}, [
        el("a", {
          href: withMode(`initiative.html?id=${encodeURIComponent(rel.id)}`),
          text: rel.short_name || rel.name,
        }),
        el("span", { class: "muted", text: ` — ${statusLabel(rel.status)}` }),
      ])
    );
  }
  section.append(list);
  return section;
}

function notFound(message) {
  return el("div", { class: "load-error", role: "alert" }, [
    el("h1", { text: "Initiative not found" }),
    el("p", { text: message }),
    el("p", {}, el("a", { href: withMode("initiatives.html"), text: "Back to all initiatives" })),
  ]);
}
