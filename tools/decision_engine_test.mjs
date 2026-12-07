// Unit tests of the Decision Scenarios configuration layer (decision-engine.js) against the v0.15 JSON.
// Usage: node tools/decision_engine_test.mjs        (no server or browser needed; exits with code 1 on failure)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const E = require(join(root, 'decision-engine.js'));
const cfgText = readFileSync(join(root, E.CONFIG_PATH), 'utf8');
const cfg = JSON.parse(cfgText);
const failures = [];
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) failures.push(msg); };
const ids = name => cfg.controlled_vocabularies[name].map(x => x.id);

/* Build answers step by step through the public API (each step re-sanitises downstream answers) */
function route(over = {}) {
  let a = E.emptyAnswers();
  const base = {
    user_role_family: 'LEAD', governance_level: 'SCH', decision_purposes: ['NEED', 'PLAN'], oecd_policy_domains: ['INFRASTRUCTURE'],
    decision_objects: ['TECH'], matched_index_records: ['EDU-CORE-INF-001'], data_conditions: ['VALID'], processing_activities: ['ANALYSE'],
    risk_conditions: ['AGG'], 'authority.decision_owner_confirmed': true, 'authority.required_approvals_confirmed': true, explicit_prohibited_use: false, ...over
  };
  for (const [k, v] of Object.entries(base)) a = E.setAnswer(cfg, a, k, v).answers;
  return a;
}
const outcome = a => E.evaluateRules(cfg, a).outcome;
const prec = cfg.rule_engine.outcome_precedence;
const atLeast = (o, ref) => prec.indexOf(o) <= prec.indexOf(ref);

/* 1. JSON v0.15 loads and validates */
const v = E.validateConfig(cfg);
check(v.ok, `configuration v${cfg.package.version} validates${v.ok ? '' : ': ' + v.errors.join('; ')}`);
check(cfg.package.version === '0.15', 'package version is 0.15');
const loaded = await E.loadConfig('x', async () => ({ ok: true, json: async () => JSON.parse(cfgText) }));
check(loaded.package.version === '0.15', 'loadConfig() returns the validated configuration');
const broken = JSON.parse(cfgText); broken.rule_engine.rules[0].when.any[0].operator = 'matches';
check(!E.validateConfig(broken).ok, 'validation rejects an unsupported operator');
const broken2 = JSON.parse(cfgText); broken2.question_flow.reverse();
check(!E.validateConfig(broken2).ok || E.questions(broken2)[0].id === 'user_role_family', 'question order follows step numbers, not array order');

const copy = readFileSync(join(root, E.CONFIG_PATH.replace(/.json$/, '.js')), 'utf8');
const copyCfg = JSON.parse(copy.slice(copy.indexOf('=') + 1).trim().replace(/;$/, ''));
check(JSON.stringify(copyCfg) === JSON.stringify(cfg), 'the file:// script copy matches the JSON (else run node tools/build_decision_config.mjs)');

/* 2-3. Role first, governance level second; the tree has eleven levels in tree_depth order */
const qs = E.questions(cfg);
check(qs[0].id === 'user_role_family', 'first question is user_role_family');
check(qs[1].id === 'governance_level', 'second question is governance_level');
check(qs.length === 11 && qs.map(q => q.id).join() === cfg.configuration_model.tree_depth.join(), 'eleven levels in configuration_model.tree_depth order');
check(E.nextQuestion(cfg, E.emptyAnswers()).id === 'user_role_family', 'an empty route starts at the role question');

/* 4. The four scenario families are not a tree level */
check(!qs.some(q => /family|scenario/i.test(q.id) && q.id !== 'user_role_family'), 'no scenario-family level in the question flow');
const presetFamilies = [...new Set(cfg.worked_example_presets.map(p => p.scenario_family_id))];
check(!qs.some(q => q.vocabulary && E.vocab(cfg, q.vocabulary).map(x => x.id).join() === presetFamilies.join()), 'TPD/DII/DIN/AIT are not the options of any level');

/* 5. Every vocabulary-backed level offers exactly its JSON vocabulary */
for (const q of qs.filter(q => q.vocabulary && q.selection !== 'computed_then_human_reviewed'))
  check(E.optionsFor(cfg, q, E.emptyAnswers()).map(o => o.id).join() === ids(q.vocabulary).join(), `options of ${q.id} come from ${q.vocabulary}`);
check(E.theoreticalCount(cfg) === 134400 && cfg.configuration_model.theoretical_configuration_space.count === 134400, '134,400 is computed from vocabulary sizes');
const engineSrc = readFileSync(join(root, 'decision-engine.js'), 'utf8');
check(!/['"](TPD|DII|DIN|AIT|NEED|ALLOC|GOVERNANCE|PEDAGOGY|LEARN|COLLECT|SENSITIVE|ESCALATE|RULE-0\d\d)['"]/.test(engineSrc), 'the engine hard-codes no controlled values, outcomes or rule ids');

/* 6. A complete path progresses through all eleven levels */
const full = route();
check(E.inputComplete(cfg, full) && E.nextQuestion(cfg, full).id === 'rule_outcome', 'complete path reaches level 11 (rule_outcome)');
check(outcome(full) === 'CONTINUE' && E.evaluateRules(cfg, full).matched_rule_ids.join() === 'RULE-014', 'validated aggregate route with confirmed authority gives CONTINUE (RULE-014)');

/* 7. Changing an earlier answer invalidates only incompatible downstream answers */
let a = route({ matched_index_records: ['EDU-CORE-INF-001', 'EDU-GR-INF-001'] });
const changed = E.setAnswer(cfg, a, 'user_role_family', 'EDU');   // EDU-GR-INF-001 does not list EDU
check(changed.changed.join() === 'matched_index_records', 'role change invalidates only the record level');
check(changed.answers.matched_index_records.join() === 'EDU-CORE-INF-001', 'incompatible record removed, compatible record kept');
check(['decision_purposes', 'data_conditions', 'processing_activities', 'risk_conditions'].every(k => JSON.stringify(changed.answers[k]) === JSON.stringify(a[k])) && changed.answers.authority.required_approvals_confirmed === true, 'valid downstream answers preserved');
const same = E.setAnswer(cfg, a, 'decision_purposes', ['NEED']);
check(same.changed.length === 0 && same.answers.matched_index_records.length === 2, 'a compatible upstream change removes nothing');
check(E.sanitize(cfg, { ...a, data_conditions: ['VALID', 'BOGUS'] }).answers.data_conditions.join() === 'VALID', 'values outside the vocabulary are removed');

/* 8. Data Index matching: relevant records with visible limitations */
const m = E.matchRecords(cfg, route());
check(m.length > 0 && m.every(x => x.record.guide_applicability.governance_levels.includes('SCH') && x.record.guide_applicability.decision_objects.includes('TECH')), `matched records fit the route (${m.map(x => x.record.record_id).join(', ')})`);
check(!m.some(x => x.record.record_id === 'EDU-CORE-STU-001'), 'a record outside the decision objects is not matched');
check(m.every(x => x.record.metadata.quality && x.record.metadata.comparability && x.record.metadata.prohibited && x.record.ai_boundary), 'matched records carry quality, comparability, prohibited-use and AI-boundary limitations');
const g = E.guidance(cfg, route({ processing_activities: ['AI'] }));
check(g.unresolved_conditions.some(x => /EDU-CORE-INF-001: .*outside the record's stated applicability/.test(x)), 'processing outside a record\'s applicability is reported as unresolved');
check(g.prohibited_uses.some(x => x.startsWith('EDU-CORE-INF-001:')) && g.unresolved_conditions.some(x => /record status Illustrative/.test(x)), 'record prohibited use and validation status are surfaced');

/* 9-13. Required outcomes */
check(outcome(route({ data_conditions: ['UNKNOWN'] })) === 'EVIDENCE', 'unknown evidence gives EVIDENCE');
check(outcome(route({ data_conditions: ['ACCESS'] })) === 'ESCALATE', 'access-authority problem gives ESCALATE');
check(outcome(route({ decision_purposes: ['COMPARE'], data_conditions: ['QUALITY'] })) === 'STOP', 'unsupported comparison gives STOP');
check(outcome(route({ decision_purposes: ['COMPARE'], data_conditions: ['PARTIAL'] })) === 'STOP' && outcome(route({ decision_purposes: ['COMPARE'], data_conditions: ['UNKNOWN'] })) === 'STOP', 'comparison with partial or unknown evidence gives STOP');
check(atLeast(outcome(route({ risk_conditions: ['PERSONAL'] })), 'MODIFY'), 'personal data gives MODIFY or more restrictive');
check(['ESCALATE', 'STOP'].includes(outcome(route({ risk_conditions: ['SENSITIVE'] }))), 'sensitive data gives ESCALATE or STOP');
check(['ESCALATE', 'STOP'].includes(outcome(route({ processing_activities: ['AI'] }))) && ['ESCALATE', 'STOP'].includes(outcome(route({ risk_conditions: ['AI'] }))), 'AI use gives ESCALATE or STOP');
check(outcome(route({ explicit_prohibited_use: true })) === 'STOP', 'explicit prohibited use gives STOP');
check(outcome(route({ 'authority.decision_owner_confirmed': false })) === 'EVIDENCE', 'unconfirmed decision owner gives EVIDENCE (RULE-001)');

/* 14. Precedence: a less restrictive matched outcome never overrides a more restrictive one */
const mixed = E.evaluateRules(cfg, route({ data_conditions: ['VALID', 'QUALITY'], decision_purposes: ['COMPARE'], risk_conditions: ['AGG', 'PERSONAL'] }));
check(mixed.outcome === 'STOP' && ['RULE-006', 'RULE-007', 'RULE-008', 'RULE-014'].every(id => mixed.matched_rule_ids.includes(id)), `STOP wins over CONTINUE/CONDITIONS/MODIFY and all matches are kept (${mixed.matched_rule_ids.join(', ')})`);
check(mixed.reasons.length === mixed.matched_rule_ids.length && new Set(mixed.required_actions).size === mixed.required_actions.length, 'every reason kept, actions merged without duplicates');
/* exhaustive over the rule-relevant dimensions: the outcome is always the most restrictive matched one, and a complete route always matches a rule */
const subsets = list => list.flatMap((_, i) => list.slice(i).map((__, j) => list.slice(i, i + j + 1)));
let combos = 0, bad = 0, none = 0;
for (const dc of subsets(ids('data_conditions'))) for (const rk of ids('risk_conditions')) for (const pr of [['ANALYSE'], ['AI'], ['PLATFORM'], ['SHARE']])
  for (const purp of [['NEED'], ['COMPARE']]) for (const appr of [true, false]) for (const own of [true, false]) {
    const ev = E.evaluateRules(cfg, route({ data_conditions: dc, risk_conditions: [rk], processing_activities: pr, decision_purposes: purp, 'authority.required_approvals_confirmed': appr, 'authority.decision_owner_confirmed': own }));
    combos++;
    if (!ev.outcome) none++;
    else if (!ev.matched.every(r => atLeast(ev.outcome, r.then.outcome))) bad++;
  }
check(bad === 0, `precedence holds in ${combos} generated routes`);
check(none === 0, 'every complete route matches at least one rule');

/* 15. The final record validates against decision_record_schema */
const rec = E.buildDecisionRecord(cfg, route({ risk_conditions: ['SENSITIVE'] }));
const errs = E.validateDecisionRecord(cfg, rec);
check(errs.length === 0, `decision record validates${errs.length ? ': ' + errs.join('; ') : ''}`);
check(rec.schema_version === '0.15' && rec.human_review.approval_status === 'pending' && rec.guidance_result.outcome === 'ESCALATE', 'record is v0.15, pending human review, outcome ESCALATE');
check(rec.oecd_policy_domains.join() === 'Infrastructure', 'OECD domains are written with the schema labels');
check(E.validateDecisionRecord(cfg, { ...rec, extra: 1 }).length > 0 && E.validateDecisionRecord(cfg, { ...rec, decision_purposes: [] }).length > 0, 'schema validator rejects extra properties and empty required arrays');
check(E.configurationId(route()) === E.configurationId(route()) && E.configurationId(route()) !== E.configurationId(route({ risk_conditions: ['PERSONAL'] })), 'configuration id is deterministic and route-specific');

/* 16. Restart = empty answers */
check(JSON.stringify(E.emptyAnswers()) === JSON.stringify(E.sanitize(cfg, E.emptyAnswers()).answers), 'an empty route is valid and fully cleared');

/* 17. Presets are optional: they never set role or authority and do not limit the options */
const p = E.presetAnswers(cfg, 'TPD-SCH');
check(p.user_role_family === null && p.authority.decision_owner_confirmed === null && p.explicit_prohibited_use === null, 'preset leaves role and authority for the user');
check(p.governance_level === 'SCH' && p.oecd_policy_domains.includes('CAPACITY_BUILDING'), 'preset pre-populates levels from its configuration profile');
check(E.optionsFor(cfg, E.question(cfg, 'decision_purposes'), p).length === ids('decision_purposes').length, 'a loaded preset does not limit the options');
check(cfg.configuration_model.worked_examples_mode === 'optional_reference_presets_not_primary_tree_branches', 'configuration declares presets optional');

/* 18. Translation: only display text is translated; ids, codes and rules never change */
const strings = Object.values(E.translatableStrings(cfg));
const allIds = new Set([...Object.values(cfg.controlled_vocabularies).flat().map(x => x.id), ...cfg.data_index_records.map(r => r.record_id), ...cfg.rule_engine.rules.map(r => r.id), ...cfg.question_flow.map(q => q.id)]);
check(strings.length > 0 && !strings.some(s => allIds.has(s)), `${strings.length} translatable strings, none of them an id`);
const fake = E.localize(cfg, s => '«' + s + '»');
const fakeIds = JSON.stringify([Object.values(fake.controlled_vocabularies).flat().map(x => x.id), fake.data_index_records.map(r => [r.record_id, r.guide_applicability.decision_purposes]), fake.rule_engine.rules.map(r => r.when)]);
const realIds = JSON.stringify([Object.values(cfg.controlled_vocabularies).flat().map(x => x.id), cfg.data_index_records.map(r => [r.record_id, r.guide_applicability.decision_purposes]), cfg.rule_engine.rules.map(r => r.when)]);
check(fakeIds === realIds && fake.question_flow[0].question.startsWith('«'), 'a translated configuration keeps every id, applicability list and rule condition');
const tRoute = r => { let a = E.emptyAnswers(); for (const [k, v] of Object.entries(r)) a = E.setAnswer(fake, a, k, v).answers; return a; };
const sample = { user_role_family: 'POL', governance_level: 'NAT', decision_purposes: ['COMPARE'], oecd_policy_domains: ['INFRASTRUCTURE'], decision_objects: ['TECH'], matched_index_records: ['EDU-CORE-INF-001'], data_conditions: ['QUALITY'], processing_activities: ['AI'], risk_conditions: ['PERSONAL'], 'authority.decision_owner_confirmed': true, 'authority.required_approvals_confirmed': false, explicit_prohibited_use: false };
const tr = E.guidance(fake, tRoute(sample)), orig = E.guidance(cfg, route(sample));
check(tr.outcome === orig.outcome && tr.matched_rule_ids.join() === orig.matched_rule_ids.join() && E.matchRecords(fake, tRoute(sample)).length === E.matchRecords(cfg, route(sample)).length, `translated configuration gives the same outcome, rules and matches (${tr.outcome})`);
const elSrc = JSON.parse(readFileSync(join(root, 'i18n/src/el.json'), 'utf8'));
const enSrc = JSON.parse(readFileSync(join(root, 'i18n/src/en.json'), 'utf8'));
check(Object.keys(E.translatableStrings(cfg)).every(k => k in (enSrc.config || {})), 'i18n/src/en.json lists every configuration text (else run node tools/i18n_dump.mjs)');
check(['el', 'ro', 'fi'].every(l => { const s = JSON.parse(readFileSync(join(root, `i18n/src/${l}.json`), 'utf8')); return Object.keys(enSrc.config).every(k => s.config && s.config[k]); }), 'Greek, Romanian and Finnish translate every configuration text');
const msgKeys = Object.keys(E.MESSAGES).filter(k => k !== 'code');
check(msgKeys.every(k => elSrc.ui['ds.msg.' + k]), 'every engine sentence has a translatable ds.msg string');

console.log(failures.length ? `\n${failures.length} FAILED` : '\nAll engine tests passed.');
process.exit(failures.length ? 1 : 0);
