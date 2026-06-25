#!/usr/bin/env python3
"""Build-time data-contract validator for the ProtectEU Roadmap site.

Enforces the rules in data/schema.md so bad data can never reach the renderer:
  - both JSON files parse;
  - every claim.source_id resolves in sources.json;
  - denormalised source_url/source_title/source_date match the registry;
  - a `verified` claim must cite an is_primary source and carry a quote OR locator;
  - theme/status values are within the known enums.

Usage:  python3 scripts/validate.py   (exit 0 = clean, 1 = errors)
"""
import json, os, sys, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THEMES = {"anchor-strategy", "operational-capabilities", "eu-security-agencies",
          "counter-terrorism", "organised-crime-drugs-firearms", "data-encryption",
          "resilience-hybrid-cyber", "companion-context"}
STATUSES = {"announced", "in-preparation", "tabled", "published", "adopted", "withdrawn"}
VERDICTS = {"unchecked", "verified", "partially-verified", "unverified", "contradicted"}

def main():
    road = json.load(open(f"{ROOT}/data/roadmap.json"))
    srcs = json.load(open(f"{ROOT}/data/sources.json"))
    by_id = {s["id"]: s for s in srcs}
    errors, status_counts, claims = [], collections.Counter(), 0

    for init in road:
        if init.get("theme") not in THEMES:
            errors.append(f"{init['id']}: unknown theme '{init.get('theme')}'")
        if init.get("status") not in STATUSES:
            errors.append(f"{init['id']}: unknown status '{init.get('status')}'")
        for c in init.get("claims", []):
            claims += 1
            s = by_id.get(c.get("source_id"))
            if not s:
                errors.append(f"{init['id']}/{c['id']}: dangling source_id '{c.get('source_id')}'")
                continue
            for fld, sfld in (("source_url","url"),("source_title","title"),("source_date","date")):
                if c.get(fld) != s.get(sfld):
                    errors.append(f"{init['id']}/{c['id']}: {fld} != registry {sfld}")
            v = c.get("verification", {})
            st = v.get("status")
            status_counts[st] += 1
            if st not in VERDICTS:
                errors.append(f"{init['id']}/{c['id']}: unknown verification status '{st}'")
            if st == "verified":
                if not s.get("is_primary"):
                    errors.append(f"{init['id']}/{c['id']}: VERIFIED on non-primary source")
                if not (c.get("quote") or c.get("locator")):
                    errors.append(f"{init['id']}/{c['id']}: VERIFIED without quote or locator")

    # Roadmap files (from the manifest): every milestone must reference a VERIFIED claim.
    claim_by_key = {(i["id"], c["id"]): c
                    for i in road for c in i.get("claims", [])}
    ar_milestones = 0
    manifest_path = f"{ROOT}/data/roadmaps.json"
    roadmap_files = []
    if os.path.exists(manifest_path):
        roadmap_files = [r["file"] for r in json.load(open(manifest_path)).get("roadmaps", [])]
    for rel in roadmap_files:
        p = f"{ROOT}/{rel}"
        if not os.path.exists(p):
            errors.append(f"manifest roadmap file missing: {rel}")
            continue
        ar = json.load(open(p))
        for t in ar.get("tracks", []):
            for m in t.get("milestones", []):
                ar_milestones += 1
                ref = m.get("ref", {})
                key = (ref.get("initiative"), ref.get("claim"))
                c = claim_by_key.get(key)
                if not c:
                    errors.append(f"{rel} {t['id']}/{m['id']}: ref {key} resolves to no claim")
                elif c.get("verification", {}).get("status") != "verified":
                    errors.append(f"{rel} {t['id']}/{m['id']}: ref {key} claim is not verified "
                                  f"({c.get('verification', {}).get('status')})")

    print(f"initiatives={len(road)} claims={claims} sources={len(srcs)} "
          f"(primary={sum(1 for s in srcs if s.get('is_primary'))}) "
          f"roadmaps={len(roadmap_files)} milestones={ar_milestones}")
    print(f"verification: {dict(status_counts)}")
    if errors:
        print(f"\nFAIL — {len(errors)} error(s):")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print("OK — data contract satisfied.")

if __name__ == "__main__":
    main()
