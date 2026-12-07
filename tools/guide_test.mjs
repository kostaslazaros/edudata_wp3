// Smoke test of the Decision Scenarios guide (both entry routes) in headless Chrome.
// Usage: start a local server (python -m http.server 8766 --bind 127.0.0.1), then
//        node tools/guide_test.mjs [chrome-path] [baseline.json]
// baseline.json (optional): {"TPD-SCH":[stage texts...], ...} captured from an earlier version, to prove the
// sixteen worked examples render exactly as before. Exits with code 1 on any failure.
import { spawn } from 'node:child_process';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const chromePath = process.argv[2] || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const baseline = process.argv[3] ? JSON.parse(readFileSync(process.argv[3], 'utf8')) : null;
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

  /* 1. Entry screen */
  await open('?lang=en#scenarios');
  const entry = await run(`${HELPERS} return {routes:document.querySelectorAll('input[name=guide-route]').length,
    labels:[...document.querySelectorAll('.guide-route b')].map(b=>b.textContent), tree:!!q('#guideRoot .guide-tree')};`);
  check(entry.routes === 2, 'two entry routes are shown');
  check(entry.labels.join('|') === 'Explore a worked example|Define another decision', 'route labels are correct');
  check(!entry.tree, 'no route is preselected');

  /* 2. Route A: sixteen worked examples, compared with the baseline */
  const combos = await run(`${HELPERS} pick('input[name=guide-route][value=example]');await w(150);const out={};
    out.label=q('.guide-tree-head .guide-branch-label')?.textContent;
    for(const f of ['TPD','DII','DIN','AIT'])for(const l of ['SCH','REG','NAT','EU']){
      pick('input[name=guide-level][value='+l+']');await w(50);pick('input[name=guide-family][value='+f+']');await w(50);
      const st=[];for(let i=0;i<6;i++){q('[data-stage="'+i+'"]').click();await w(30);
        st.push(q('.guide-stage-meta').innerText+'|'+q('#guide-stage-title').innerText+'|'+q('.guide-practice').innerText+'|'+q('.guide-stage-body').innerText);}
      out[f+'-'+l]=st;}
    return out;`);
  check(combos.label === 'Worked examples', 'route A is labelled "Worked examples"');
  const ids = Object.keys(combos).filter(k => k !== 'label');
  check(ids.length === 16, `sixteen combinations render (${ids.join(', ')})`);
  if (baseline) {
    const diff = ids.filter(k => JSON.stringify(combos[k]) !== JSON.stringify(baseline[k]));
    check(diff.length === 0, `worked-example stage content identical to baseline${diff.length ? ' — differs: ' + diff.join(', ') : ''}`);
  }
  const restartA = await run(`${HELPERS} q('[data-guide=restart]').click();await w(100);return !q('.guide-journey')&&q('input[name=guide-route]:checked')?.value;`);
  check(restartA === 'example', 'route A restart returns to the level/family choice');

  /* 3. Deep link into a worked example */
  await open('?lang=en#scenarios-guide-DII-REG');
  const deep = await run(`${HELPERS} return {id:q('.guide-stage-meta .guide-id')?.textContent, route:q('input[name=guide-route]:checked')?.value};`);
  check(deep.id === 'DII-REG' && deep.route === 'example', 'deep link #scenarios-guide-DII-REG opens the worked example');

  /* 3b. Decision-tree views: lit connector path (route A) and live tree of the user's entries (route B) */
  await open('?lang=en#scenarios');
  const tree = await run(`${HELPERS} pick('input[name=guide-route][value=example]');await w(150);const r={};
    const lit=()=>document.querySelectorAll('.dtree-links path.is-lit').length, all=()=>document.querySelectorAll('.dtree-links path').length;
    r.before=[lit(),all()];
    pick('input[name=guide-level][value=NAT]');await w(150);r.level=[lit(),all()];
    pick('input[name=guide-family][value=AIT]');await w(150);r.family=[lit(),all()];
    r.leaf=q('[data-node=leaf] .guide-id')?.textContent;
    pick('input[name=guide-route][value=custom]');await w(150);
    r.emptyRoot=q('#cf-tree .dtree-q').classList.contains('is-empty');
    fill('#cf-question','Should the library open longer?');r.root=q('#cf-tree .dtree-q').textContent;
    r.previewFocusable=q('#cf-tree').querySelectorAll('button,a,input,[tabindex]').length;
    q('[data-cact=start]').click();await w(150);
    const sgLeaf=()=>q('#cf-tree li:nth-child(5) [data-target*="cf-sg-purpose"]');
    r.sgBefore=sgLeaf().className;
    q('[data-stage="4"]').click();await w(100);pick('input[name=cf-sg-purpose][value=confirmed]');await w(50);
    r.sgAfter=sgLeaf().className;
    q('#cf-tree li:nth-child(2) [data-target="#cf-concepts"]').click();await w(400);
    r.jump=q('.guide-stage-meta').innerText+'|'+document.activeElement.id;
    r.count=q('#cf-tree li:nth-child(1) .dtree-count').textContent;
    return r;`);
  check(tree.before[0] === 0 && tree.before[1] === 4, `route A tree: four dimmed links before a choice (${tree.before})`);
  check(tree.level[0] === 1 && tree.level[1] === 8, `route A tree: choosing a level lights one path and grows four family links (${tree.level})`);
  check(tree.family[0] === 3 && tree.leaf === 'AIT-NAT', `route A tree: full path root > level > family > leaf is lit (${tree.family}, ${tree.leaf})`);
  check(tree.emptyRoot && tree.root === 'Should the library open longer?', 'route B tree: root shows the decision question as it is typed');
  check(tree.previewFocusable === 0, 'route B preview adds no tab stops before the form');
  check(/is-missing/.test(tree.sgBefore) && /is-done/.test(tree.sgAfter), 'route B tree: confirming a safeguard turns its leaf to done');
  check(/2 OF 6/i.test(tree.jump) && tree.jump.endsWith('|cf-concepts'), `route B tree: a leaf opens its stage and focuses the entry (${tree.jump})`);
  check(tree.count === '1/7', `route B tree: per-stage count reflects entries (${tree.count})`);

  /* 4. Route B: define another decision */
  await open('?lang=en#scenarios');
  const b = await run(`${HELPERS} pick('input[name=guide-route][value=custom]');await w(150);const r={};
    r.defFields=['title','question','problem','owner','action'].every(k=>q('#cf-'+k))&&document.querySelectorAll('input[name=cf-level]').length===4;
    fill('#cf-title','Library opening hours');fill('#cf-question','Should study-room hours be extended?');
    fill('#cf-problem','Limited quiet study space');pick('input[name=cf-level][value=SCH]');
    fill('#cf-action','Adjust the timetable');
    q('[data-cact=start]').click();await w(150);
    r.steps=document.querySelectorAll('.guide-stepper [data-stage]').length;
    r.stageNames=[...document.querySelectorAll('.guide-step-name')].map(x=>x.textContent).join('>');
    r.alertMissingOwner=!q('#cf-missing').hidden;
    fill('#cf-owner','School leadership team');r.alertAfterOwner=q('#cf-missing').hidden;
    q('[data-guide=next]').click();await w(100);
    fill('#cf-concepts','Aggregated room occupancy');pick('input[name=cf-aggregated][value=yes]');
    q('[data-guide=next]').click();await w(100);
    r.sourceWarning=q('.guide-stage-body .guide-callout').textContent.includes('does not confirm access');
    q('[data-cact=addSource]').click();await w(100);
    fill('#cf-src-0-name','Room booking log');const s=q('#cf-src-0-access');s.value='tbc';s.dispatchEvent(new Event('input',{bubbles:true}));
    r.noAutoSuggest=q('#cf-results').textContent.trim()==='';
    fill('#cf-search','device');await w(50);
    r.hits=document.querySelectorAll('#cf-results li').length;
    q('#cf-results [data-cact=addRecord]').click();await w(100);
    r.selected=q('.guide-selected .record-id')?.textContent;
    r.banner=!!q('.guide-selected .validation-banner');
    r.metaRows=[...document.querySelectorAll('.guide-selected .guide-meta dt')].map(x=>x.textContent).length;
    pick('[data-c=gap]');fill('#cf-gapDetails','No Index concept for room occupancy');
    q('[data-stage="0"]').click();await w(100);
    r.persisted=q('#cf-question').value==='Should study-room hours be extended?'&&q('input[name=cf-level][value=SCH]').checked&&q('#cf-owner').value==='School leadership team';
    q('[data-stage="2"]').click();await w(100);
    r.sourcePersisted=q('#cf-src-0-name').value==='Room booking log'&&q('#cf-src-0-access').value==='tbc'&&!!q('.guide-selected');
    q('[data-stage="4"]').click();await w(100);
    r.escHiddenFirst=q('#cf-escalation').hidden;pick('[data-c="trig:personal"]');r.escShown=!q('#cf-escalation').hidden;
    pick('input[name=cf-sg-purpose][value=confirmed]');
    q('[data-stage="5"]').click();await w(100);
    const rec=q('#cf-record');r.record=rec.innerText;
    r.statusNames=[...rec.querySelectorAll('.guide-status-name strong')].map(x=>x.textContent);
    r.authority=!!rec.querySelector('.guide-authority');
    r.personalFields=[...document.querySelectorAll('#guideRoot input,#guideRoot textarea')].some(el=>/name|email|identifier|password/i.test(el.type));
    return r;`);
  check(b.defFields, 'definition form asks for title, question, problem, level, owner and action');
  check(b.steps === 6 && b.stageNames === 'Purpose>Data>Sources>Governance>Safeguards>Decision', 'general flow has the six stages');
  check(b.alertMissingOwner && b.alertAfterOwner, 'missing decision owner shows a validation message that clears once entered');
  check(b.sourceWarning, 'source warning is visible');
  check(b.noAutoSuggest && b.hits > 0, 'Index lookup suggests nothing until the user searches');
  check(b.selected === 'EDU-CORE-INF-001' && b.banner && b.metaRows >= 8, 'selected Index record shows validation banner and metadata');
  check(b.persisted && b.sourcePersisted, 'entries are kept when moving backwards and forwards');
  check(b.escHiddenFirst && b.escShown, 'specialist-review notice appears only when a trigger is ticked');
  const rec = b.record;
  for (const s of ['Library opening hours', 'Should study-room hours be extended?', 'School level', 'School leadership team', 'Aggregated room occupancy', 'Room booking log', 'EDU-CORE-INF-001', 'No Index concept for room occupancy', 'Clear educational purpose', 'Adjust the timetable'])
    check(rec.includes(s), `Decision Record contains "${s}"`);
  check(b.statusNames.includes('Source validation required') && b.statusNames.includes('Specialist review may be required') && b.statusNames.includes('Governance responsibilities must be clarified'), `readiness statuses derived (${b.statusNames.join('; ')})`);
  check(!b.statusNames.includes('Ready for consideration by the competent authority'), 'incomplete record is not marked ready');
  check(b.authority && rec.includes('The final decision belongs to the competent authority.'), 'competent-authority statement is shown');
  check(!/\b(Yes|No)\b\s*$/m.test(rec.split('Readiness')[1] || ''), 'no yes/no verdict in the readiness section');

  /* 5. Language switch keeps the entries */
  const lang = await run(`${HELPERS} await I18N.setLang('el');await w(400);
    const r={title:q('#cf-branch-title')?.textContent, stage:q('#guide-stage-title').innerText, record:q('#cf-record').innerText};
    await I18N.setLang('en');await w(300);return r;`);
  check(lang.title === 'Library opening hours' && lang.record.includes('Room booking log'), 'entries survive a language switch');
  check(/Απόφαση/.test(lang.stage), 'Greek labels are shown after switching language');

  /* 6. Restart asks before clearing */
  const restart = await run(`${HELPERS} window.confirm=()=>false;q('[data-guide=restart]').click();await w(100);const kept=!!q('#cf-record');
    window.confirm=()=>true;q('[data-guide=restart]').click();await w(100);return {kept, cleared:!!q('#cf-title')&&q('#cf-title').value===''};`);
  check(restart.kept && restart.cleared, 'restart asks for confirmation and then clears the decision');

  /* 7. Storage and network: nothing persisted */
  const storage = await run(`return Object.keys(localStorage).filter(k=>k!=='edudata-lang');`);
  check(storage.length === 0, 'no case data written to browser storage');

  /* 8. Keyboard: route choice, level and family radios, Next */
  await open('?lang=en#scenarios');
  await run(`document.querySelector('input[name=guide-route][value=example]').focus();`);
  await key(' ', 'Space', 32);
  const k1 = await run(`return document.activeElement.name+':'+document.querySelector('input[name=guide-route]:checked')?.value;`);
  check(k1 === 'guide-route:example', 'Space selects a route and focus stays on it');
  await key('Tab', 'Tab', 9);
  const k2 = await run(`return document.activeElement.name;`);
  check(k2 === 'guide-level', 'Tab moves to the governance-level choice');
  await key(' ', 'Space', 32); await key('Tab', 'Tab', 9); await key(' ', 'Space', 32);
  const k3 = await run(`return !!document.querySelector('.guide-journey');`);
  check(k3, 'level and family can be chosen with the keyboard');
  await run(`document.querySelector('[data-guide=next]').focus();`);
  await key('Enter', 'Enter', 13);
  const k4 = await run(`return document.querySelector('.guide-stage-meta').innerText+'|'+document.activeElement.dataset.guide;`);
  check(/2 OF 6/i.test(k4) && k4.endsWith('|next'), 'Enter on Next moves to stage 2 and keeps focus on Next');
  await run(`document.querySelector('input[name=guide-route][value=custom]').focus();`);
  await key(' ', 'Space', 32); await key('Tab', 'Tab', 9);
  const k5 = await run(`return document.activeElement.id;`);
  check(k5 === 'cf-title', 'keyboard reaches the first field of the general route');

  /* 9. Layout: no horizontal overflow at desktop, tablet and phone widths with a full record */
  for (const [wdt, h] of [[1280, 900], [820, 1100], [375, 812]]) {
    await open('?lang=en#scenarios', wdt, h);
    const o = await run(`${HELPERS} pick('input[name=guide-route][value=custom]');await w(100);
      fill('#cf-title','A long decision title to check wrapping behaviour on narrow screens');q('[data-cact=start]').click();await w(100);
      q('[data-stage="2"]').click();await w(100);q('[data-cact=addSource]').click();await w(100);fill('#cf-search','EDU');await w(50);
      q('#cf-results [data-cact=addRecord]').click();await w(100);const a=document.documentElement.scrollWidth-document.documentElement.clientWidth;
      q('[data-stage="4"]').click();await w(100);const b2=document.documentElement.scrollWidth-document.documentElement.clientWidth;
      q('[data-stage="5"]').click();await w(100);const c=document.documentElement.scrollWidth-document.documentElement.clientWidth;
      pick('input[name=guide-route][value=example]');await w(100);pick('input[name=guide-level][value=EU]');pick('input[name=guide-family][value=AIT]');await w(100);
      const d=document.documentElement.scrollWidth-document.documentElement.clientWidth;return Math.max(a,b2,c,d);`);
    check(o <= 0, `no horizontal overflow at ${wdt}px (overflow ${o}px)`);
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
