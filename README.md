# EDUDATA WP3 website

Static website presenting the EDUDATA Model (D3.1) and the Digital Education Data Index (D3.2) in English,
Greek, Romanian and Finnish. Plain HTML, CSS and JavaScript: no build step, no framework, no external requests.

## Content source
- Based on D3.1 and D3.2 English **Version 0.13 — Pre-final English validation copy** (2 December 2026); headings in plain language.
  No consortium sign-off or national record validation is claimed.
- The Resources page links the v0.14 PDFs in `downloads/`. Earlier versions (Draft v01–v02, Pre-final v0.9–v0.13 and the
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
- **Decision Scenarios:** one deep, role-first decision tree ("Start a decision"), driven entirely by
  `data/EDUDATA_decision_guide_configuration_v0.15.json` through `decision-engine.js`:
  - eleven levels in the order of `configuration_model.tree_depth`: user-role family → governance level → decision purpose →
    OECD policy domain → decision object → potentially relevant Data Index concepts → data condition → intended processing →
    risk condition → authority and safeguards → guidance result (CONTINUE, CONDITIONS, EVIDENCE, MODIFY, ESCALATE or STOP),
    always pending competent human review;
  - questions, options, record matching, the rules and their precedence come from the JSON; only the selected route is
    built (the 134,400 configurations are a theoretical count, never enumerated);
  - changing an earlier level removes only downstream answers that no longer fit (e.g. Data Index records) and keeps the rest;
  - the six stages (Purpose, Data, Sources, Governance, Safeguards, Decision) explain the configured route and end in a
    structured decision record that validates against `decision_record_schema` and can be exported as JSON;
  - the sixteen worked examples are optional reference presets behind "Load an example" (deep links
    `#scenarios-preset-TPD-SCH`; the older `#scenarios-guide-TPD-SCH` links from the Data Index still work);
  - answers stay in page memory only (no storage, no transmission); a reload starts a clean route.
- **Governance & Safeguards:** multilevel governance levels,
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
| `app.js` | Routing, rendering, filters, decision-guide interface |
| `decision-engine.js` | Decision Scenarios configuration layer: loader, validation, question flow, invalidation, Data Index matching, rule engine, decision record |
| `data/EDUDATA_decision_guide_configuration_v0.15.json` | Authoritative decision-guide configuration (fetched at run time over HTTP) |
| `data/EDUDATA_decision_guide_configuration_v0.15.js` | Generated script copy of that JSON, used only when `index.html` is opened from disk (`file://` blocks fetch). After editing the JSON run `node tools/build_decision_config.mjs` |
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
```text
node tools/decision_engine_test.mjs            # engine unit tests, no server needed
node tools/guide_test.mjs [chrome-path]        # with the local server running: Decision Scenarios in headless Chrome
```
The browser test walks the full eleven-level route and checks outcomes, invalidation, export, presets, keyboard use, layout
at three widths and that every tab still opens (default Chrome path `C:/Program Files/Google/Chrome/Application/chrome.exe`;
another URL via `EDUDATA_URL`). Both exit with code 1 on any failure. There is no build step.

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

### Decision Scenarios configuration text
The display text of `data/EDUDATA_decision_guide_configuration_v0.15.json` (questions, option labels, rule reasons and
actions, Data Index record metadata) is translated in the `config` section of `i18n/src/<lang>.json`, keyed like page text.
Which fields count as text is fixed in `decision-engine.js` (`TEXT_PATHS`); ids, codes, rule conditions and the record
schema are never translated, and the exported decision record always stays in canonical English. After changing the JSON,
run `node tools/build_decision_config.mjs` and `node tools/i18n_dump.mjs`, then translate what `i18n_build.py --check` lists.
