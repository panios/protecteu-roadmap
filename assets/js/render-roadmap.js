/* Home page: the focused, milestone-level ProtectEU roadmaps (multiple strands).
 *
 * A roadmap selector (tabs) chooses one strand; each is a horizontal swimlane with one
 * lane per capability TRACK and a sequence of dated MILESTONES across the years.
 *
 * Grounding: every milestone in a roadmap file references an already-verified claim in
 * roadmap.json by {initiative, claim} and renders ONLY if that claim is verified; its
 * citation is the claim's primary source. The roadmap files are projections over the
 * verified claims, never a second source of truth. The full initiative set is on the
 * Initiatives page.
 */
import {
  loadData, renderNav, el, withMode, isVerified,
  statusLabel, formatDate, STATUS, showError,
} from "./app.js";

/* Layout constants (px). */
const PX_PER_YEAR = 168;
const LANE_W = 192;
const PILL_H = 28;
const ROW_H = PILL_H + 8;
const LANE_PAD = 8;
const RIGHT_PAD = 220;
const PACK_GAP = 8;

const NOW = yearValue(2026, 6); // 2026-06-25

renderNav("index.html");

let DATA = null;            // { initiatives, sourceById }
let MANIFEST = null;
const fileCache = new Map(); // roadmap id -> parsed roadmap file
const state = { roadmap: null, track: "all", status: "all" };
let model = null;           // built model for the active roadmap

init();

async function init() {
  try {
    DATA = await loadData();
    MANIFEST = await (await fetch("data/roadmaps.json", { cache: "no-cache" })).json();
    const fromUrl = new URLSearchParams(location.search).get("roadmap");
    const initial = MANIFEST.roadmaps.some((r) => r.id === fromUrl) ? fromUrl : MANIFEST.default;
    renderTabs();
    await selectRoadmap(initial);
  } catch (err) {
    showError(err.message);
  }
}

function yearValue(year, month = 6) {
  return year + (month - 1) / 12;
}

function renderTabs() {
  const mount = document.querySelector("[data-roadmap-tabs]");
  if (!mount) return;
  mount.replaceChildren();
  for (const r of MANIFEST.roadmaps) {
    mount.append(el("button", {
      type: "button",
      class: "roadmap-tab",
      role: "tab",
      "data-roadmap-id": r.id,
      "aria-selected": "false",
      text: r.label,
      onclick: () => selectRoadmap(r.id),
    }));
  }
}

async function selectRoadmap(id) {
  state.roadmap = id;
  state.track = "all";
  state.status = "all";

  const entry = MANIFEST.roadmaps.find((r) => r.id === id);
  if (!fileCache.has(id)) {
    fileCache.set(id, await (await fetch(entry.file, { cache: "no-cache" })).json());
  }
  const rdata = fileCache.get(id);
  model = buildModel(rdata, DATA.initiatives, DATA.sourceById);

  // active tab
  document.querySelectorAll("[data-roadmap-tabs] .roadmap-tab").forEach((b) => {
    const on = b.getAttribute("data-roadmap-id") === id;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
  // keep the choice in the URL (no reload)
  try {
    const u = new URL(location.href);
    u.searchParams.set("roadmap", id);
    history.replaceState(null, "", u);
  } catch (e) {}

  setHeader(rdata);
  buildFilters(rdata);
  render();
}

/* Resolve milestones → verified claims; drop (and count) any without a verified claim. */
function buildModel(rdata, initiatives, sourceById) {
  const byInit = new Map(initiatives.map((i) => [i.id, i]));
  const tracks = [];
  const yearsSeen = [];
  let dropped = 0;

  for (const t of rdata.tracks) {
    const items = [];
    for (const m of t.milestones) {
      const init = byInit.get(m.ref.initiative);
      const claim = init && (init.claims || []).find((c) => c.id === m.ref.claim);
      if (!claim || !isVerified(claim)) { dropped++; continue; }
      const src = sourceById.get(claim.source_id);
      const yv = yearValue(m.year, m.month || 6);
      yearsSeen.push(yv);
      items.push({
        id: m.id, label: m.label, status: m.status, yv,
        initiativeId: init.id,
        sourceTitle: src ? src.title : null,
        sourceDate: src ? src.date : null,
      });
    }
    if (items.length) tracks.push({ id: t.id, label: t.label, items });
  }

  const minY = Math.floor(Math.min(...yearsSeen));
  let maxY = Math.ceil(Math.max(...yearsSeen));
  if (maxY - minY < 1) maxY = minY + 1;
  if (dropped) console.warn(`[roadmap ${rdata.id || ""}] dropped ${dropped} milestone(s) with no verified claim`);
  return { tracks, minY, maxY, total: yearsSeen.length };
}

function setHeader(rdata) {
  const title = document.querySelector("[data-roadmap-title]");
  if (title) title.textContent = rdata.title;
  document.title = `${rdata.title} — ProtectEU Roadmap`;

  const lead = document.querySelector("[data-roadmap-lead]");
  if (!lead) return;
  const init = DATA.initiatives.find((i) => i.id === (rdata.lead_ref && rdata.lead_ref.initiative));
  const claim = init && (init.claims || []).find((c) => c.id === rdata.lead_ref.claim);
  const src = claim && DATA.sourceById.get(claim.source_id);
  lead.replaceChildren(document.createTextNode(rdata.lead + " "));
  if (src) lead.append("Source: ", el("a", { href: `sources.html#src-${encodeURIComponent(src.id)}`, text: src.title }), ".");
}

function buildFilters(rdata) {
  const trackMount = document.querySelector("[data-filter-track]");
  const statusMount = document.querySelector("[data-filter-status]");
  if (!trackMount || !statusMount) return;
  trackMount.replaceChildren();
  statusMount.replaceChildren();

  const present = new Set(model.tracks.map((t) => t.id));
  trackMount.append(filterButton("track", "all", "All tracks", true));
  rdata.tracks.filter((t) => present.has(t.id))
    .forEach((t) => trackMount.append(filterButton("track", t.id, t.label)));

  const statuses = new Set(model.tracks.flatMap((t) => t.items.map((m) => m.status)));
  statusMount.append(filterButton("status", "all", "All statuses", true));
  Object.keys(STATUS).filter((k) => statuses.has(k))
    .sort((a, b) => STATUS[a].order - STATUS[b].order)
    .forEach((k) => statusMount.append(filterButton("status", k, STATUS[k].label, false, k)));
}

function filterButton(dimension, value, label, active = false, statusSlug = null) {
  return el("button", {
    type: "button",
    class: `chip${active ? " is-active" : ""}${statusSlug ? ` chip-status status-${statusSlug}` : ""}`,
    text: label,
    "aria-pressed": active ? "true" : "false",
    "data-dim": dimension,
    "data-value": value,
    onclick: (e) => selectFilter(dimension, value, e.currentTarget),
  });
}

function selectFilter(dimension, value, btn) {
  state[dimension] = value;
  btn.parentElement.querySelectorAll(".chip").forEach((c) => {
    const on = c === btn;
    c.classList.toggle("is-active", on);
    c.setAttribute("aria-pressed", on ? "true" : "false");
  });
  render();
}

function visibleTracks() {
  return model.tracks
    .filter((t) => state.track === "all" || t.id === state.track)
    .map((t) => ({ ...t, items: t.items.filter((m) => state.status === "all" || m.status === state.status) }))
    .filter((t) => t.items.length);
}

function render() {
  const mount = document.querySelector("[data-timeline]");
  const count = document.querySelector("[data-timeline-count]");
  if (!mount) return;
  mount.replaceChildren();

  const tracks = visibleTracks();
  const shown = tracks.reduce((n, t) => n + t.items.length, 0);
  if (count) count.textContent = `Showing ${shown} of ${model.total} milestones across ${tracks.length} of ${model.tracks.length} tracks`;

  if (!tracks.length) {
    mount.append(el("p", { class: "empty", text: "No milestones match the current filters." }));
    return;
  }
  mount.append(
    el("p", { class: "swim-hint", text: "Time runs left to right. Each pill is a dated milestone; click it to open its source-traced detail. Lanes are capability tracks — use the filters above to focus on one." }),
    buildChart(tracks, model.minY, model.maxY)
  );
}

function buildChart(tracks, minY, maxY) {
  const trackW = (maxY - minY) * PX_PER_YEAR + RIGHT_PAD;
  const xOf = (yv) => (yv - minY) * PX_PER_YEAR;

  const track = el("div", { class: "swim-track" });
  track.style.setProperty("--lane-w", `${LANE_W}px`);
  track.style.setProperty("--year-w", `${PX_PER_YEAR}px`);
  track.style.width = `${LANE_W + trackW}px`;

  const axisTrack = el("div", { class: "swim-axis-track" });
  axisTrack.style.width = `${trackW}px`;
  for (let y = minY; y <= maxY; y++) {
    const lab = el("span", { class: "swim-year", text: String(y) });
    lab.style.left = `${xOf(y)}px`;
    axisTrack.append(lab);
  }
  const nowLab = el("span", { class: "swim-now-label", text: "now" });
  nowLab.style.left = `${xOf(NOW)}px`;
  axisTrack.append(nowLab);
  track.append(el("div", { class: "swim-axis" }, [el("div", { class: "swim-gutter" }), axisTrack]));

  const lanes = el("div", { class: "swim-lanes" });
  lanes.style.width = `${LANE_W + trackW}px`;
  for (const t of tracks) lanes.append(buildLane(t, xOf, trackW));

  const nowLine = el("div", { class: "swim-now", "aria-hidden": "true" });
  nowLine.style.left = `${LANE_W + xOf(NOW)}px`;
  lanes.append(nowLine);

  track.append(lanes);
  return el("div", { class: "swim", role: "group", "aria-label": "Implementation roadmap (scroll horizontally to move through time)", tabindex: "0" }, track);
}

function buildLane(t, xOf, trackW) {
  const placed = t.items
    .map((m) => {
      const left = xOf(m.yv);
      const w = Math.min(280, Math.max(96, m.label.length * 6.6 + 26));
      return { m, left, w };
    })
    .sort((a, b) => a.left - b.left);

  const rowRightEdge = [];
  for (const p of placed) {
    let r = rowRightEdge.findIndex((edge) => p.left >= edge + PACK_GAP);
    if (r === -1) { r = rowRightEdge.length; rowRightEdge.push(0); }
    rowRightEdge[r] = p.left + p.w;
    p.row = r;
  }
  const rows = Math.max(1, rowRightEdge.length);

  const laneTrack = el("div", { class: "swim-lane-track" });
  laneTrack.style.width = `${trackW}px`;
  laneTrack.style.height = `${rows * ROW_H + LANE_PAD}px`;

  for (const p of placed) {
    const m = p.m;
    const when = formatDate(`${m.yv | 0}`);
    const cite = m.sourceTitle ? ` — source: ${m.sourceTitle}${m.sourceDate ? " (" + formatDate(m.sourceDate) + ")" : ""}` : "";
    const pill = el("a", {
      class: `swim-pill status-${m.status}`,
      href: withMode(`initiative.html?id=${encodeURIComponent(m.initiativeId)}`),
      title: `${m.label} — ${statusLabel(m.status)}, ${when}${cite}`,
      "aria-label": `${m.label}. ${statusLabel(m.status)}, ${when}. ${m.sourceTitle ? "Source: " + m.sourceTitle + "." : ""} Opens the source-traced detail.`,
      text: m.label,
    });
    pill.style.left = `${p.left}px`;
    pill.style.top = `${LANE_PAD + p.row * ROW_H}px`;
    pill.style.maxWidth = `${p.w}px`;
    laneTrack.append(pill);
  }

  return el("div", { class: "swim-lane" }, [
    el("div", { class: "swim-lane-label", text: t.label }),
    laneTrack,
  ]);
}
