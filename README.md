# EDUDATA website — alternative design

Alternative visual design of the v0.2 consortium-review website (`../05_site_draft`).
The original folder is untouched.

## Content
- Content based on D3.1 and D3.2 English **Version 0.9 — Pre-final English validation copy** (29 November 2026); headings in plain language.
  v0.9 supersedes the earlier "Version 1.0 — Final deliverable" files (the lifecycle label was corrected; no sign-off is claimed).
- `assets/diagrams/` unchanged; v0.9 PDF/DOCX of both reports in `downloads/` (earlier versions kept there but no longer linked).
- Added from v0.9: multilevel governance levels, matrix and escalation routes (D3.1 §3.3, Annex C); consultation evidence and
  approval/readiness registers (Annexes F–G, Resources page); Common Core country evidence matrix (Annex H, Model page);
  14 complete pre-validation Index records with validation banner and full metadata (D3.2 §6, Annex B; `recordMeta` in `data.js`,
  translated in all languages); governance-level fields and filter (D3.2 Table 15A); record-level validation form (D3.2 Annex C).
- Same 7 tabs, routing, scenario keyboard navigation and Data Index filters.
- Decision guide (Decision Scenarios tab, D3.1 v0.11 §4.1–4.2, D3.2 v0.11 Table 2A): two entry routes into the same six stages.
  *Explore a worked example* is the unchanged sixteen-combination guide; *Define another decision* is a form-based six-stage
  record built only from the user's entries (schema in `data.js` → `guide.custom`). It ends in a Decision Record with neutral
  readiness statuses, never a yes/no answer. Entries stay in page memory only (no storage, no transmission); the record can be
  kept with Print / save as PDF. Test: `node tools/guide_test.mjs [chrome-path] [baseline.json]` with the local server running.

## What changed (presentation only)
- EDUDATA brand: stacked logo (`assets/brand/`), palette navy `#062432`, dark teal `#188275`, teal `#2daa9e`, coral `#e87e69`, sand `#eacd6e`;
  Roboto Flex typeface (self-hosted in `assets/fonts/`, SIL Open Font License 1.1).
- Interactive diagrams (`diagrams.js`): numbered hotspots with explanations, full-screen viewer with zoom and pan.
- Line icons (inline SVG, drawn locally, Lucide idiom — ISC) for navigation, principles, roles, scenarios, records, downloads.
- Animations: hero network drawing, page transitions, staggered reveal on scroll, sliding sub-tab indicator,
  scenario/record transitions, scroll progress bar, scroll-spy on the Model page.

## EU / accessibility conformance
- WCAG 2.1 AA (EN 301 549): text contrast ≥ 4.5:1, dual-colour focus ring, 44px targets, ARIA kept from v0.2.
- `prefers-reduced-motion` disables all motion; no animation loops or runs longer than 5 seconds (WCAG 2.2.2).
- Forced-colours (Windows high-contrast) and print styles.
- No external font requests, CDNs, cookies or trackers (GDPR / ePrivacy friendly).
- Footer shows the official "Co-funded by the European Union" logo (`assets/brand/eu-cofunded.png`, copied from `logos/eu_cofunded.png`).

## Run locally
```text
python -m http.server 8766 --bind 127.0.0.1
```
Open `http://127.0.0.1:8766/`.

## Languages (EN · ΕΛ · RO · FI)
English is the source text: it lives in `index.html` and `data.js` and is shown for anything not yet translated.
Greek, Romanian and Finnish are **draft translations** awaiting partner review (a notice says so on the site).

- Language menu in the header; the choice is remembered, and links can force a language: `index.html?lang=el#model`.
- `i18n.js` applies translations; `i18n/<lang>.js` are generated files — do not edit them by hand.
- `i18n/src/<lang>.json` are the translation sources; `i18n/src/en.json` is the English reference.
- `i18n/glossary.md` fixes the key terms per language — partners should confirm it first.

### Partner review
```text
python tools/i18n_review.py export      # writes translations_review.xlsx (one sheet per language)
# partners correct the "translation" column and send the file back
python tools/i18n_review.py import      # reads translations_review.xlsx into i18n/src/<lang>.json
python tools/i18n_build.py              # validates (tags, placeholders, structure) and rebuilds i18n/<lang>.js
```
When a language is approved, set `"reviewed": true` in the `meta` section of its JSON and rebuild: the draft notice disappears.

### After changing English text
Run the local server, then `node tools/i18n_dump.mjs` to refresh `i18n/src/en.json`, then `python tools/i18n_build.py --check`
to list the sentences that now need translating (they show in English until translated).
