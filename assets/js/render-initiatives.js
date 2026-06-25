/* Initiatives index: a filterable card grid of every initiative.
 * Filters by theme and status (independent <select> controls). */
import {
  loadData, renderNav, el, withMode, sortByTime,
  statusLabel, themeLabel, formatDate, STATUS, THEME,
  coverage, hasVerified, showError,
} from "./app.js";

renderNav("initiatives.html");

const state = { theme: "all", status: "all" };
let allInitiatives = [];

init();

async function init() {
  try {
    const { initiatives } = await loadData();
    allInitiatives = initiatives.slice().sort(sortByTime);
    renderCoverage(initiatives);
    buildSelects();
    render();
  } catch (err) {
    showError(err.message);
  }
}

function renderCoverage(initiatives) {
  const note = document.querySelector("[data-coverage]");
  if (!note) return;
  const { total, verified, pending } = coverage(initiatives);
  if (verified === total) return; // nothing to caveat once everything is sourced
  note.replaceChildren();
  if (verified === 0) {
    note.append(
      `All ${total} initiatives are listed; their source-traced detail is still being fact-checked and appears once confirmed against a primary source.`
    );
  } else {
    note.append(
      `${verified} of ${total} initiatives currently carry source-traced detail; ${pending} are listed but still being fact-checked.`
    );
  }
  note.hidden = false;
}

function buildSelects() {
  const themeSel = document.querySelector("[data-select-theme]");
  const statusSel = document.querySelector("[data-select-status]");
  if (!themeSel || !statusSel) return;

  const themesPresent = new Set(allInitiatives.map((i) => i.theme));
  const statusesPresent = new Set(allInitiatives.map((i) => i.status));

  themeSel.append(option("all", "All themes"));
  Object.keys(THEME)
    .filter((k) => themesPresent.has(k))
    .forEach((k) => themeSel.append(option(k, THEME[k].label)));

  statusSel.append(option("all", "All statuses"));
  Object.keys(STATUS)
    .filter((k) => statusesPresent.has(k))
    .sort((a, b) => STATUS[a].order - STATUS[b].order)
    .forEach((k) => statusSel.append(option(k, STATUS[k].label)));

  themeSel.addEventListener("change", (e) => {
    state.theme = e.target.value;
    render();
  });
  statusSel.addEventListener("change", (e) => {
    state.status = e.target.value;
    render();
  });
}

function option(value, label) {
  return el("option", { value, text: label });
}

function visible() {
  return allInitiatives.filter(
    (i) =>
      (state.theme === "all" || i.theme === state.theme) &&
      (state.status === "all" || i.status === state.status)
  );
}

function render() {
  const mount = document.querySelector("[data-cards]");
  const count = document.querySelector("[data-cards-count]");
  if (!mount) return;
  mount.replaceChildren();

  const items = visible();
  if (count) {
    count.textContent = `${items.length} of ${allInitiatives.length} initiatives`;
  }
  if (items.length === 0) {
    mount.append(el("p", { class: "empty", text: "No initiatives match the current filters." }));
    return;
  }
  for (const item of items) mount.append(card(item));
}

function card(item) {
  const dateText = item.date
    ? formatDate(item.date)
    : item.target_year
    ? `Announced for ${item.target_year}`
    : "Date to be confirmed";

  // ref_status unverified -> show ref text but no link affordance.
  let refNode = null;
  if (item.ref_number && item.ref_status !== "unverified") {
    refNode = el("span", { class: "card-ref", text: item.ref_number });
  } else if (item.ref_number) {
    refNode = el("span", { class: "card-ref is-unverified", text: `${item.ref_number} (ref unverified)` });
  } else if (item.ref_status === "unverified" || item.ref_status === "pending") {
    refNode = el("span", { class: "card-ref is-unverified", text: "Reference not yet confirmed" });
  }

  const head = el("div", { class: "card-head" }, [
    el("span", { class: `badge status-${item.status}`, text: statusLabel(item.status) }),
    el("span", { class: "card-date", text: dateText }),
  ]);

  const body = el("a", {
    class: "card-link",
    href: withMode(`initiative.html?id=${encodeURIComponent(item.id)}`),
  }, [
    el("h2", { class: "card-title", text: item.name }),
  ]);

  const foot = el("div", { class: "card-foot" }, [
    el("span", { class: "theme-tag", text: themeLabel(item.theme) }),
    refNode,
  ]);

  // Honest signal: cards whose detail page is still a stub (no verified claim yet).
  const verified = hasVerified(item);
  const children = [head, body, foot];
  if (!verified) {
    children.push(
      el("p", { class: "card-pending" }, [
        el("span", { "aria-hidden": "true", text: "○ " }),
        "Detail being fact-checked",
      ])
    );
  }

  return el("article", {
    class: `card${verified ? "" : " is-pending"}`,
    "data-theme": item.theme,
    "data-status": item.status,
  }, children);
}
