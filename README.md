# ProtectEU Roadmap Explainer

A clean, static website that helps policymakers make sense of the EU's **ProtectEU — European Internal Security Strategy** and its family of deliverables: a timeline of every initiative, with per-initiative detail where **every statement is traceable to a primary source**.

> **Unofficial.** This site is a reference aid. It is **not** a European Commission product and carries no official status. Content reflects primary sources as of **25 June 2026**.

## The grounding guarantee

Every claim on the site is tied to a primary source (EUR-Lex COM documents, Commission presscorner press releases / Q&A, official DG and EU-agency pages, Council/Parliament documents). The data model enforces this:

- A claim is shown **only if** `verification.status === "verified"` — see [`assets/js/app.js`](assets/js/app.js) (`isVerified`). There is no "softened" display path; unverifiable claims are cut, not hedged.
- A claim can be `verified` only on a source flagged `is_primary: true`, and must carry a verbatim `quote` (≤40 words) or a precise `locator`.
- [`scripts/validate.py`](scripts/validate.py) fails the build on a dangling source reference, a denormalised citation that disagrees with the registry, or a `verified` claim on a non-primary source.

Current status: **104 of 105 claims verified**, 1 partially-verified (hidden — it rests only on the non-primary EP Legislative Train). 0 unverified, 0 contradicted. 61 sources (57 primary).

## How it was built

A multi-agent pipeline, documented in-repo:

| Stage | Output |
|---|---|
| Plan | [`PLAN.md`](PLAN.md), [`data/schema.md`](data/schema.md), [`RESEARCH-TASKS.md`](RESEARCH-TASKS.md) |
| Deep research (10 dossiers) | [`research/`](research/) |
| Curation / merge | [`data/roadmap.json`](data/roadmap.json), [`data/sources.json`](data/sources.json), [`CURATION-NOTES.md`](CURATION-NOTES.md) |
| UI design + critique | the site, [`DESIGN.md`](DESIGN.md), [`UI-CRITIQUE.md`](UI-CRITIQUE.md) |
| Fact-check (9 agents) | [`factcheck/`](factcheck/) — one verdict file per agent, kept for audit |

## Structure

```
index.html          ProtectEU roadmaps — milestones by capability track; switch strands via tabs (centrepiece)
initiatives.html    filterable card index of the full ProtectEU strategy (all initiatives)
initiative.html     per-initiative detail (?id=…), claim-level citations
sources.html        the source registry, human-readable
methodology.html    sourcing rules + fact-check protocol (public)
about.html          what ProtectEU is, scope, disclaimer
assets/css|js       plain CSS + vanilla ES modules (no framework, no build); light/dark theme toggle
data/               roadmap.json, sources.json, roadmaps.json (manifest) + per-strand roadmap files, schema.md
scripts/validate.py data-contract checker
```

The homepage shows three roadmap strands (lawful access to data, counter-terrorism, organised
crime), chosen from `data/roadmaps.json`. Each is a **projection**, not a second source of truth:
every milestone references an existing claim in `roadmap.json` by `{initiative, claim}` and renders
only if that claim is `verified`. `scripts/validate.py` fails the build if any milestone across any
roadmap points at a missing or non-verified claim.

Plain static HTML/CSS/JS — no framework, no build step, no bundler, no CDN, no analytics.

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
python3 scripts/validate.py   # check the data contract (exit 0 = clean)
```

`?data=dev` on any page loads the throwaway fixture in `assets/dev/` instead of the real data.

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**, branch `main`, folder `/ (root)`.
3. The site is served at `https://<user>.github.io/<repo>/`. (`.nojekyll` is included so `assets/` is served verbatim.)

The site uses **relative** asset/data paths, so it works from a project sub-path without changes.

## Updating content

1. Edit `data/roadmap.json` / `data/sources.json` per [`data/schema.md`](data/schema.md).
2. New or changed claims start at `verification.status: "unchecked"` and **must be fact-checked against a primary source** before they will render.
3. Run `python3 scripts/validate.py` — it must pass before publishing.
