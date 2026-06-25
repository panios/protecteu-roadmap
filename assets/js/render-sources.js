/* Sources page: human-readable render of the source registry (sources.json).
 * The citation backbone — every primary document with title, issuer, date, type,
 * canonical URL and archive/mirror URL. Primary vs. official-secondary is flagged. */
import {
  loadData, renderNav, el, extLink, formatDate, sourceTypeLabel, showError,
} from "./app.js";

renderNav("sources.html");

init();

async function init() {
  const mount = document.querySelector("[data-sources]");
  const count = document.querySelector("[data-sources-count]");
  if (!mount) return;
  try {
    const { sources } = await loadData();
    const sorted = sources
      .slice()
      .sort((a, b) => String(b.date).localeCompare(String(a.date)));
    if (count) {
      const primary = sorted.filter((s) => s.is_primary).length;
      count.textContent = `${sorted.length} sources — ${primary} primary, ${sorted.length - primary} official secondary`;
    }
    sorted.forEach((s) => mount.append(sourceRow(s)));
  } catch (err) {
    showError(err.message);
  }
}

function sourceRow(s) {
  const row = el("article", { class: "source", id: `src-${s.id}` });

  const head = el("div", { class: "source-head" }, [
    el("span", {
      class: `badge ${s.is_primary ? "src-primary" : "src-secondary"}`,
      text: s.is_primary ? "Primary" : "Official secondary",
    }),
    el("span", { class: "source-type", text: sourceTypeLabel(s.type) }),
  ]);
  row.append(head);

  row.append(el("h2", { class: "source-title", text: s.title }));

  const meta = el("dl", { class: "source-meta" });
  meta.append(el("dt", { text: "Issuer" }), el("dd", { text: s.issuer }));
  if (s.ref_number) {
    meta.append(el("dt", { text: "Reference" }), el("dd", { text: s.ref_number }));
  }
  meta.append(
    el("dt", { text: "Date" }),
    el("dd", { text: formatDate(s.date, s.date_precision || "day") || "—" })
  );
  row.append(meta);

  const links = el("p", { class: "source-links" });
  links.append(extLink(s.url, "Canonical source", "source-link"));
  if (s.archive_url) {
    links.append(extLink(s.archive_url, "Archive / print copy", "source-link"));
  } else {
    links.append(el("span", { class: "muted source-link", text: "No archive captured yet" }));
  }
  row.append(links);

  if (s.note) row.append(el("p", { class: "source-note", text: s.note }));
  return row;
}
