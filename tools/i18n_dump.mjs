// Extracts all English text of the site into i18n/src/en.json (the source for translators).
// Usage: start a local server (python -m http.server 8766 --bind 127.0.0.1), then
//        node tools/i18n_dump.mjs [chrome-path]
// It opens the page in headless Chrome and calls window.I18N.dump().
import { spawn } from 'node:child_process';
import { writeFileSync, readFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chromePath = process.argv[2] || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = process.env.EDUDATA_URL || 'http://127.0.0.1:8766/?lang=en';
const profile = mkdtempSync(join(tmpdir(), 'edudata-dump-'));
const port = 9334;
const chrome = spawn(chromePath, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
try {
  let targets;
  for (let i = 0; i < 40 && !targets; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await sleep(250); } }
  const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = new Map();
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable');
  await send('Page.navigate', { url }); await sleep(2000);
  const r = await send('Runtime.evaluate', { expression: 'JSON.stringify(window.I18N.dump())', returnByValue: true });
  const out = JSON.parse(r.result.result.value);
  /* display text of the decision-guide configuration (fields listed in decision-engine.js TEXT_PATHS) */
  const engine = createRequire(import.meta.url)(join(root, 'decision-engine.js'));
  out.config = engine.translatableStrings(JSON.parse(readFileSync(join(root, engine.CONFIG_PATH), 'utf8')));
  mkdirSync(join(root, 'i18n', 'src'), { recursive: true });
  writeFileSync(join(root, 'i18n', 'src', 'en.json'), JSON.stringify(out, null, 2) + '\n', 'utf8');
  console.log(`en.json: ${Object.keys(out.html).length} page texts, ${Object.keys(out.attr).length} attributes, ${Object.keys(out.ui).length} UI strings, ${Object.keys(out.config).length} decision-guide configuration texts`);
  ws.close();
} finally {
  chrome.kill(); await sleep(300);
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
