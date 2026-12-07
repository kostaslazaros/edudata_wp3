// Smoke test of the Decision Scenarios tab (role-first configurable tree, configuration v0.15) in headless Chrome.
// Usage: start a local server (python -m http.server 8766 --bind 127.0.0.1), then
//        node tools/guide_test.mjs [chrome-path]
// Engine logic is unit-tested separately by tools/decision_engine_test.mjs. Exits with code 1 on any failure.
import { spawn } from 'node:child_process';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const chromePath = process.argv[2] || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const base = process.env.EDUDATA_URL || 'http://127.0.0.1:8766/';
const profile = mkdtempSync(join(tmpdir(), 'edudata-guide-'));
const port = 9335;
const chrome = spawn(chromePath, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const failures = [], consoleErrors = [];
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) failures.push(msg); };

let ws, id = 0, loads = 0; const pending = new Map();
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const run = async expr => {
  const r = await send('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, returnByValue: true, awaitPromise: true });
  if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'evaluation failed');
  return r.result.result.value;
};
const open = async (path, width = 1280, height = 900) => {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
  const [p, h = ''] = path.split('#');
  await send('Page.navigate', { url: `${base}${p}${p.includes('?') ? '&' : '?'}n=${++loads}${h ? '#' + h : ''}` }); await sleep(1500);
};
const key = async (k, code = k, keyCode = 0) => {
  for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: k, code, windowsVirtualKeyCode: keyCode, text: type === 'keyDown' ? ({ ' ': ' ', Enter: String.fromCharCode(13) })[k] : undefined });
  await sleep(120);
};
const HELPERS = `const w=ms=>new Promise(r=>setTimeout(r,ms));const q=s=>document.querySelector(s);
  const fill=(sel,val)=>{const el=q(sel);el.value=val;el.dispatchEvent(new Event('input',{bubbles:true}));};
  const pick=sel=>{q(sel).click();};`;

try {
  let targets;
  for (let i = 0; i < 40 && !targets; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await sleep(250); } }
  ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); }
    if (d.method === 'Runtime.exceptionThrown') consoleErrors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') consoleErrors.push(d.params.args.map(a => a.value).join(' '));
    if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') consoleErrors.push(d.params.entry.text + ' ' + (d.params.entry.url || ''));
  };
  await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');

  /* Helpers for the configurable tree (run inside the page) */
  const TREE = `${HELPERS}
    const sel=(n,vals)=>{for(const v of vals)pick('input[name=dg-'+n+'][value="'+v+'"]');};
    const next=async()=>{pick('.dg-tier.is-open [data-dg=next]');await w(120);};
    const open=()=>q('.dg-tier.is-open')?.dataset.q;
    const bool=(k,v)=>pick('input[data-dg-bool="'+k+'"][value='+v+']');
    async function walk(o={}){
      pick('input[name=dg-user_role_family][value='+(o.role||'LEAD')+']');await w(120);
      pick('input[name=dg-governance_level][value='+(o.level||'SCH')+']');await w(120);
      sel('decision_purposes',o.purposes||['NEED']);await next();
      sel('oecd_policy_domains',o.domains||['INFRASTRUCTURE']);await next();
      sel('decision_objects',o.objects||['TECH']);await next();
      sel('matched_index_records',o.records||[]);await next();
      sel('data_conditions',o.data||['VALID']);await next();
      sel('processing_activities',o.processing||['ANALYSE']);await next();
      sel('risk_conditions',o.risks||['AGG']);await next();
      bool('authority.decision_owner_confirmed',true);await w(60);
      bool('authority.required_approvals_confirmed',o.approvals??true);await w(60);
      bool('explicit_prohibited_use',false);await w(60);
      await next();
    }`;
  const cfg = JSON.parse(readFileSync(new URL('../data/EDUDATA_decision_guide_configuration_v0.15.json', import.meta.url), 'utf8'));

  /* 1. Entry: role first, no old route chooser, presets secondary */
  await open('?lang=en#scenarios');
  const entry = await run(`${TREE} return {
    oldRoutes:document.querySelectorAll('input[name=guide-route],input[name=guide-family]').length,
    first:open(), roles:[...document.querySelectorAll('input[name=dg-user_role_family]')].map(i=>i.value),
    notice:q('.dg-tier.is-open .dg-notice')?.innerText, head:q('.dg-head .guide-branch-label')?.innerText,
    tiers:document.querySelectorAll('.dg-tier').length, presetIsSecondary:!!q('.dg-head-actions details.dg-presets summary.guide-link'),
    presetOpen:q('.dg-presets').open, leaf:!!q('[data-node=leaf]')};`);
  check(entry.oldRoutes === 0, 'old route chooser and scenario-family level are gone');
  check(/^start a decision$/i.test(entry.head), `primary route is "Start a decision" (${entry.head})`);
  check(entry.first === 'user_role_family' && entry.tiers === 1, 'the tree opens at level 1 (role) only');
  check(entry.roles.join() === cfg.controlled_vocabularies.user_role_families.map(x => x.id).join(), 'role cards rendered from the JSON');
  check(entry.notice === cfg.question_flow[0].notice, 'role notice shown');
  check(entry.presetIsSecondary && !entry.presetOpen, '"Load an example" is a small closed secondary control');

  /* 2. Level by level: each answer opens the next level; options come from the JSON; Next disabled until valid */
  const flow = await run(`${TREE} const r={opens:[],options:{},nextDisabled:null};
    pick('input[name=dg-user_role_family][value=DATA]');await w(120);r.opens.push(open());
    r.options.governance_level=[...document.querySelectorAll('input[name=dg-governance_level]')].map(i=>i.value);
    pick('input[name=dg-governance_level][value=REG]');await w(120);r.opens.push(open());
    r.nextDisabled=q('.dg-tier.is-open [data-dg=next]').disabled;
    for(const n of ['decision_purposes','oecd_policy_domains','decision_objects']){r.options[n]=[...document.querySelectorAll('input[name=dg-'+n+']')].map(i=>i.value);
      pick('input[name=dg-'+n+']');await next();r.opens.push(open());}
    r.records=[...document.querySelectorAll('input[name=dg-matched_index_records]')].map(i=>i.value);
    r.recordLimit=!!q('.dg-record-details .validation-banner');r.recordNote=q('.dg-tier.is-open .guide-note')?.innerText;
    await next();r.opens.push(open());
    for(const n of ['data_conditions','processing_activities','risk_conditions']){r.options[n]=[...document.querySelectorAll('input[name=dg-'+n+']')].map(i=>i.value);
      pick('input[name=dg-'+n+']');await next();r.opens.push(open());}
    r.authNext=q('.dg-tier.is-open [data-dg=next]').disabled;
    bool('authority.decision_owner_confirmed',true);bool('authority.required_approvals_confirmed',true);bool('explicit_prohibited_use',false);await w(80);
    await next();r.result=q('#dg-result')?.innerText;r.stages=[...document.querySelectorAll('.guide-step-name')].map(x=>x.textContent);
    r.collapsed=document.querySelectorAll('.dg-tier.is-done').length;r.unselectedVisible=document.querySelectorAll('.dg-tier.is-done input').length;
    r.lit=document.querySelectorAll('.dtree-links path.is-lit').length;return r;`);
  check(flow.opens.join('>') === cfg.question_flow.slice(1, 10).map(q => q.id).join('>'), `levels open in order: ${flow.opens.join(' > ')}`);
  for (const [n, opts] of Object.entries(flow.options)) {
    const voc = cfg.question_flow.find(q => q.id === n).vocabulary;
    check(opts.join() === cfg.controlled_vocabularies[voc].map(x => x.id).join(), `${n} options rendered from ${voc}`);
  }
  check(flow.nextDisabled === true && flow.authNext === true, 'Next stays disabled until the level is answered');
  check(flow.records.length > 0 && flow.recordLimit && /potentially relevant/i.test(flow.recordNote), `level 6 lists matched records with limitations (${flow.records.length})`);
  check(/LEVEL 11/i.test(flow.result) && /Pending competent human review/.test(flow.result), 'level 11 shows the result pending human review');
  check(flow.stages.join('>') === cfg.configuration_model.decision_backbone.join('>'), 'six-stage view follows decision_backbone');
  check(flow.collapsed === 10 && flow.unselectedVisible === 0, 'completed levels collapse to their selections');
  check(flow.lit >= 11, `connectors are lit along the route (${flow.lit})`);

  /* 3. Outcomes in the browser */
  const outcomes = {};
  for (const [name, o, want] of [
    ['unknown evidence', { data: ['UNKNOWN'] }, ['EVIDENCE']],
    ['access authority', { data: ['ACCESS'] }, ['ESCALATE']],
    ['unsupported comparison', { purposes: ['COMPARE'], data: ['QUALITY'] }, ['STOP']],
    ['personal data', { risks: ['PERSONAL'] }, ['MODIFY', 'ESCALATE', 'STOP']],
    ['sensitive data', { risks: ['SENSITIVE'] }, ['ESCALATE', 'STOP']],
    ['AI use', { processing: ['AI'] }, ['ESCALATE', 'STOP']],
    ['validated aggregate', {}, ['CONTINUE']]]) {
    await open('?lang=en#scenarios');
    const got = await run(`${TREE} await walk(${JSON.stringify(o)});return q('#dg-result .dg-outcome strong')?.textContent;`);
    outcomes[name] = got;
    check(want.includes(got), `${name} gives ${want.join(' or ')} (${got})`);
  }

  /* 4. Change an earlier level: incompatible downstream answers removed, valid ones kept */
  await open('?lang=en#scenarios');
  const change = await run(`${TREE} await walk({role:'LEAD',records:['EDU-CORE-INF-001','EDU-GR-INF-001'],data:['QUALITY']});
    q('[data-dg=change][data-q=user_role_family]').click();await w(150);const r={editing:open()};
    pick('input[name=dg-user_role_family][value=EDU]');await w(200);
    r.open=open();r.notice=q('.dg-summary .guide-callout')?.innerText||'';
    r.records=[...document.querySelectorAll('input[name=dg-matched_index_records]:checked')].map(i=>i.value);
    await next();await w(100);r.after=open();r.data=[...document.querySelectorAll('[data-q=data_conditions] .dg-picked-card small')].map(x=>x.textContent);
    r.result=!!q('#dg-result');return r;`);
  check(change.editing === 'user_role_family', '"Change" reopens the earlier level');
  check(change.open === 'matched_index_records' && /updated/.test(change.notice), 'the invalidated record level is reopened with a notice');
  check(change.records.join() === 'EDU-CORE-INF-001', 'incompatible record removed, compatible record kept');
  check(change.data.join() === 'QUALITY' && change.result, 'valid downstream answers kept and the route completes again');

  /* 5. Decision record: schema-valid, exportable, traceable */
  await open('?lang=en#scenarios');
  const rec = await run(`${TREE} await walk({records:['EDU-CORE-INF-001'],risks:['PERSONAL']});
    pick('[data-stage="5"]');await w(150);
    const blobs=[];const orig=URL.createObjectURL;URL.createObjectURL=b=>{blobs.push(b);return orig.call(URL,b);};
    pick('[data-dg=export]');await w(150);const text=blobs[0]?await blobs[0].text():null;
    const DE=window.EDUDATA_DECISION, cfg=await (await fetch('data/EDUDATA_decision_guide_configuration_v0.15.json')).json();
    const json=text&&JSON.parse(text);
    return {schemaNote:q('.dg-schema').innerText, json, errors:json?DE.validateDecisionRecord(cfg,json):['no export'],
      body:q('.guide-stage-body').innerText};`);
  check(rec.errors.length === 0, `exported record validates against decision_record_schema${rec.errors.length ? ': ' + rec.errors.join('; ') : ''}`);
  check(rec.json && rec.json.schema_version === '0.15' && rec.json.human_review.approval_status === 'pending' && rec.json.preset_id === null, 'record is v0.15, pending review, not a preset');
  check(rec.json && rec.json.guidance_result.outcome === 'MODIFY' && rec.json.guidance_result.matched_rule_ids.includes('RULE-008'), `personal data recorded as MODIFY via RULE-008 (${rec.json?.guidance_result.outcome})`);
  for (const s of ['Matched rules', 'Required actions', 'Unresolved conditions', 'Prohibited uses', 'EDU-CORE-INF-001', 'Approval status: pending'])
    check(rec.body.includes(s), `Decision stage shows "${s}"`);

  /* 6. Six stages show the configured route */
  const stages = await run(`${TREE} const out=[];for(let i=0;i<6;i++){pick('[data-stage="'+i+'"]');await w(60);out.push(q('.guide-stage-body').innerText);}return out;`);
  check(/Institutional leader/.test(stages[0]) && /School level/.test(stages[0]), 'Purpose stage shows role and level');
  check(/Quality statement|Quality and comparability/.test(stages[1]) && /EDU-CORE-INF-001/.test(stages[1]), 'Data stage shows records and limitations');
  check(/Typical source/.test(stages[2]) && /Source validation/.test(stages[2]), 'Sources stage shows source, availability and validation');
  check(/Competent final authority/.test(stages[3]), 'Governance stage shows responsibilities');
  check(/AI boundaries/i.test(stages[4]) && /Prohibited uses/i.test(stages[4]), 'Safeguards stage shows AI boundaries and prohibited uses');

  /* 7. Restart clears the whole route (after confirmation) */
  const restart = await run(`${TREE} window.confirm=()=>false;pick('.dg-head [data-dg=restart]');await w(100);const kept=!!q('#dg-result');
    window.confirm=()=>true;pick('.dg-head [data-dg=restart]');await w(150);
    return {kept, open:open(), tiers:document.querySelectorAll('.dg-tier').length, checked:document.querySelectorAll('#guideRoot input:checked').length, journey:!!q('.guide-journey')};`);
  check(restart.kept && restart.open === 'user_role_family' && restart.tiers === 1 && restart.checked === 0 && !restart.journey, 'restart asks first, then clears the complete route');

  /* 8. Optional presets: pre-fill but never pass a level, role stays the user's */
  const preset = await run(`${TREE} q('.dg-presets').open=true;const s=q('#dg-preset');s.value='DII-REG';pick('[data-dg=preset]');await w(200);
    const r={open:open(),role:document.querySelectorAll('input[name=dg-user_role_family]:checked').length,banner:q('.dg-preset-banner')?.innerText||''};
    pick('input[name=dg-user_role_family][value=POL]');await w(150);r.levelChecked=q('input[name=dg-governance_level]:checked')?.value;r.open2=open();
    r.purposeOptions=document.querySelectorAll('input[name=dg-governance_level]').length;return r;`);
  check(preset.open === 'user_role_family' && preset.role === 0, 'a preset starts at level 1 with no role pre-filled');
  check(/illustrative preset DII-REG/.test(preset.banner), 'the preset origin is labelled');
  check(preset.levelChecked === 'REG' && preset.open2 === 'governance_level' && preset.purposeOptions === 4, 'preset pre-fills but every level is still confirmed by the user');
  await open('?lang=en#scenarios-guide-DIN-SCH');
  const deep = await run(`${TREE} return q('.dg-preset-banner')?.innerText||'';`);
  check(/DIN-SCH/.test(deep), 'Data Index links #scenarios-guide-DIN-SCH load the matching optional preset');

  /* 9. Visual language reused */
  await open('?lang=en#scenarios');
  const visual = await run(`${TREE} await walk();return {root:!!q('.dtree-root'),cards:!!q('.guide-option-box'),links:!!q('svg.dtree-links'),stepper:!!q('.guide-stepper'),
    stage:!!q('.guide-stage .guide-stage-ico'),leaf:!!q('.dtree-leaf .dtree-diamond'),navy:getComputedStyle(q('.is-picked .guide-option-box')).backgroundColor};`);
  check(visual.root && visual.cards && visual.links && visual.stepper && visual.stage && visual.leaf, 'existing tree, card, connector, stepper and stage components are used');
  check(visual.navy === 'rgb(6, 36, 50)', 'selected cards keep the dark navy selected state');

  /* 10. Keyboard: choose role and level with the keyboard, focus follows the tree */
  await open('?lang=en#scenarios');
  await run(`document.querySelector('input[name=dg-user_role_family]').focus();`);
  await key(' ', 'Space', 32);
  const k1 = await run(`return document.activeElement.name;`);
  check(k1 === 'dg-governance_level', `Space selects a role and moves focus to level 2 (${k1})`);
  await key(' ', 'Space', 32);
  const k2 = await run(`return document.activeElement.name;`);
  check(k2 === 'dg-decision_purposes', `level 2 by keyboard moves focus to level 3 (${k2})`);

  /* 11. Nothing stored */
  const storage = await run(`return Object.keys(localStorage).concat(Object.keys(sessionStorage)).filter(k=>k!=='edudata-lang');`);
  check(storage.length === 0, 'no decision data written to browser storage');

  /* 12. Layout: no horizontal overflow with a complete route */
  for (const [wdt, h] of [[1280, 900], [820, 1100], [375, 812]]) {
    await open('?lang=en#scenarios', wdt, h);
    const o = await run(`${TREE} await walk({records:['EDU-CORE-INF-001']});const m=[];for(let i=0;i<6;i++){pick('[data-stage="'+i+'"]');await w(60);m.push(document.documentElement.scrollWidth-document.documentElement.clientWidth);}return Math.max(...m);`);
    check(o <= 0, `no horizontal overflow at ${wdt}px (overflow ${o}px)`);
  }

  /* 14. Greek, Romanian and Finnish: the tab is translated, the exported record stays canonical English */
  for (const lang of ['el', 'ro', 'fi']) {
    await open(`?lang=${lang}#scenarios`);
    const tr = await run(`${TREE} await w(300);await walk({purposes:['COMPARE'],data:['QUALITY']});pick('[data-stage="5"]');await w(150);
      const blobs=[];const orig=URL.createObjectURL;URL.createObjectURL=b=>{blobs.push(b);return orig.call(URL,b);};
      pick('[data-dg=export]');await w(150);const rec=blobs[0]?JSON.parse(await blobs[0].text()):null;
      return {q:q('[data-q=user_role_family] legend').innerText, label:q('#dg-result .dg-outcome span:last-child').innerText, unresolved:q('.guide-stage-body').innerText,
        recLabel:rec&&rec.oecd_policy_domains[0], recOutcome:rec&&rec.guidance_result.outcome, schemaOk:!q('.dg-schema.guide-alert')};`);
    const en = cfg.question_flow[0].question;
    check(!tr.q.includes(en) && tr.label !== 'Do not proceed under the stated conditions', `${lang}: questions and outcome label are translated`);
    check(tr.recOutcome === 'STOP' && tr.recLabel === 'Infrastructure' && tr.schemaOk, `${lang}: exported record is canonical English and schema-valid`);
  }

  /* 13. Opened from disk (file://): fetch is blocked, the generated script copy is used */
  {
    const before = consoleErrors.length;
    const fileUrl = new URL('../index.html', import.meta.url).href;
    await send('Page.navigate', { url: fileUrl + '?lang=en#scenarios' }); await sleep(1500);
    const f = await run(`${TREE} await walk({data:['UNKNOWN']});return {err:!!q('#guideRoot .guide-alert'),out:q('#dg-result .dg-outcome strong')?.textContent};`);
    check(!f.err && f.out === 'EVIDENCE', `guide works when index.html is opened from disk (${f.out || 'not loaded'})`);
    const own = consoleErrors.splice(before).filter(x => /EDUDATA_decision|decision-engine|app.js/.test(x));
    check(own.length === 0, `no decision-guide errors from disk${own.length ? ': ' + own.join(' | ') : ''}`);
  }

  /* 10. Every tab still opens */
  for (const tab of ['home', 'model', 'index', 'scenarios', 'governance', 'resources', 'partners']) {
    await open(`?lang=en#${tab}`);
    const vis = await run(`return !document.getElementById('${tab}').hidden;`);
    check(vis, `tab #${tab} opens`);
  }

  check(consoleErrors.length === 0, `no console errors${consoleErrors.length ? ': ' + consoleErrors.join(' | ') : ''}`);
  ws.close();
} catch (e) {
  failures.push(String(e)); console.error(e);
} finally {
  chrome.kill(); await sleep(300);
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
console.log(failures.length ? `\n${failures.length} failure(s)` : '\nAll checks passed');
process.exit(failures.length ? 1 : 0);
