# EDUDATA WP3 website

Static website presenting the EDUDATA Model (D3.1) and the Digital Education Data Index (D3.2) in English,
Greek, Romanian and Finnish. Plain HTML, CSS and JavaScript: no build step, no framework, no external requests.

## Content source
- Based on D3.1 and D3.2 English **Version 0.13 — Pre-final English validation copy** (2 December 2026); headings in plain language.
  No consortium sign-off or national record validation is claimed.
- The Resources page links the v0.13 PDFs in `downloads/`. Earlier versions (Draft v01–v02, Pre-final v0.9–v0.12 and the
  superseded "v1.0" files) are kept there for reference but are no longer linked.
- Seven tabs: Home, EDUDATA Model, Data Index, Decision Scenarios, Governance & Safeguards, Resources, Partners
  (hash routing, e.g. `index.html#index`).

### Main features
- **EDUDATA Model:** ten principles, architecture, design foundations, five-stage decision cycle, Common Data Core and
  National Extensions with the country evidence matrix (D3.1 Annex H), treatment of the Romanian partner feedback
  (D3.1 Table 6A), comparability and quality.
  OECD seven-domain structural scaffold: domains × governance levels and the crosswalk to EDUDATA evidence (D3.1 v0.13 §2.5).
- **Data Index:** 18 complete pre-validation records (10 Common Core, 8 National Extensions, including the four Romanian
  records EDU-RO-EQU/SEN/INF/CYB-001 added in v0.13) with validation banner and full metadata (`recordMeta` in `data.js`),
  including the v0.13 fields national label, territorial disaggregation, interoperability status and legal act; filters including governance level and OECD policy domain (D3.2 v0.13 §3.1, Table 5A);
  table of OECD-domain alignment per record; record-level national validation form (23 items, D3.2 Annex C); Romanian partner feedback (D3.2 §3.4, Table 5B)
  and the Romanian candidate/deferred-concept register (D3.2 Annex F).
- **Decision Scenarios:** decision guide with two entry routes into the same six stages
  (Purpose, Data, Sources, Governance, Safeguards, Decision):
  - *Explore a worked example* — the sixteen combinations of four scenario families × four governance levels.
  - *Define another decision* — a form-based record built only from the user's entries (schema in `data.js` → `guide.custom`),
    including OECD policy domains. It ends in a Decision Record with neutral readiness statuses, never a yes/no answer.
    Entries stay in page memory only (no storage, no transmission); the record can be kept with Print / save as PDF.
  - Romanian partner-proposed pilot applications (D3.1 §8.1, Table 29A).
- **Governance & Safeguards:** multilevel governance levels, Romanian county-level governance mapping (D3.1 §3.4, Table 4B),
  matrix and escalation routes (D3.1 §3.3, Annex C), privacy and AI safeguards.
- **Resources:** report downloads, roadmap, approval/readiness register and consultation evidence (Annexes F–G).

## Design
- EDUDATA brand: logos in `assets/brand/`, palette navy `#062432`, dark teal `#188275`, teal `#2daa9e`, coral `#e87e69`, sand `#eacd6e`;
  Roboto Flex typeface (self-hosted in `assets/fonts/`, SIL Open Font License 1.1).
- Interactive diagrams (`diagrams.js`, images in `assets/diagrams/`): numbered hotspots with explanations, full-screen viewer with zoom and pan.
- Line icons (inline SVG, drawn locally, Lucide idiom — ISC) for navigation, principles, roles, scenarios, records, downloads.
- Animations: hero network drawing, page transitions, staggered reveal on scroll, sliding sub-tab indicator,
  scenario/record transitions, scroll progress bar, scroll-spy on the Model page.
- Responsive layout tuned for phones (navigation, tables and the decision guide).

## EU / accessibility conformance
- WCAG 2.1 AA (EN 301 549): text contrast ≥ 4.5:1, dual-colour focus ring, 44px targets, ARIA tabs and landmarks.
- `prefers-reduced-motion` disables all motion; no animation loops or runs longer than 5 seconds (WCAG 2.2.2).
- Forced-colours (Windows high-contrast) and print styles.
- No external font requests, CDNs, cookies or trackers (GDPR / ePrivacy friendly).
- Footer shows the official "Co-funded by the European Union" logo (`assets/brand/eu-cofunded.png`).

## Files
| Path | Purpose |
|---|---|
| `index.html` | All pages and English page text |
| `data.js` | Structured content: principles, scenarios, guide schema, Index records, OECD domains |
| `app.js` | Routing, rendering, filters, decision guide |
| `diagrams.js` | Interactive diagram hotspots and viewer |
| `i18n.js`, `i18n/` | Translation runtime, generated language files, sources and glossary |
| `styles.css` | All styles |
| `assets/` | Brand, partner logos, diagrams, fonts used by the site |
| `downloads/` | D3.1 / D3.2 reports (PDF/DOCX) |
| `tools/` | Translation and test scripts |
| `logos/`, `partners.xlsx` | Original partner logo files and partner list (source material, not loaded by the site) |

## Run locally
```text
python -m http.server 8766 --bind 127.0.0.1
```
Open `http://127.0.0.1:8766/`.

### Test
With the local server running:
```text
node tools/guide_test.mjs [chrome-path] [baseline.json]
```
Smoke-tests both routes of the decision guide in headless Chrome (default path
`C:/Program Files/Google/Chrome/Application/chrome.exe`; another URL via `EDUDATA_URL`). The optional baseline proves the
sixteen worked examples render as before. Exits with code 1 on any failure.

## Languages (EN · ΕΛ · RO · FI)
English is the source text: it lives in `index.html` and `data.js` and is shown for anything not yet translated.
Greek, Romanian and Finnish are **draft translations** awaiting partner review (a notice says so on the site).

- Language menu in the header; the choice is remembered, and links can force a language: `index.html?lang=el#model`.
- `i18n.js` applies translations; `i18n/<lang>.js` are generated files — do not edit them by hand.
- `i18n/src/<lang>.json` are the translation sources; `i18n/src/en.json` is the English reference.
- `i18n/glossary.md` fixes the key terms per language — partners should confirm it first.

### Partner review
Requires `openpyxl` (`pip install openpyxl`).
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
