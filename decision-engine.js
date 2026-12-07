/* EDUDATA — Decision Scenarios configuration layer (configuration v0.15)

   Pure logic, no DOM: loads and validates data/EDUDATA_decision_guide_configuration_v0.15.json, drives the
   role-first question flow, invalidates stale downstream answers, matches Data Index records, evaluates the
   deterministic rule engine and builds the structured decision record (decision_record_schema).
   Every controlled value comes from the JSON; nothing here enumerates roles, levels, purposes, domains, objects,
   conditions, processing activities, risks, outcomes, rules or records.

   Works as a browser global (window.EDUDATA_DECISION) and as a CommonJS module (tools/decision_engine_test.mjs). */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.EDUDATA_DECISION=api;
})(typeof self!=='undefined'?self:this,function(){
  'use strict';

  /* ------------------------------------------------------------------ Types (JSDoc; the project has no build step)
   * @typedef {{id:string,label:string,[key:string]:any}} VocabItem
   * @typedef {{step:number,id:string,question:string,selection:'single'|'multiple'|'structured'|'computed_then_human_reviewed',
   *            vocabulary?:string,source?:string,required:boolean,notice?:string}} Question
   * @typedef {{field:string,operator:string,value?:any}|{all:Condition[]}|{any:Condition[]}} Condition
   * @typedef {{id:string,priority:number,when:Condition,then:{outcome:string,reason:string,required_actions:string[]}}} Rule
   * @typedef {{record_id:string,concept_name:string,scope_class:string,operational_data_domain:string,typical_source:string,
   *            known_gap:string,worked_example_ids:string[],ai_boundary:string,oecd_policy_domains:string[],
   *            metadata:Object<string,string>,guide_applicability:Object<string,any>,record_status:string,
   *            national_validation_status:string}} IndexRecord
   * @typedef {{decision_owner_confirmed:boolean|null,decision_owner:string|null,source_authority:string|null,
   *            access_approval_authority:string|null,required_approvals_confirmed:boolean|null,
   *            competent_final_authority:string|null}} Authority
   * @typedef {{user_role_family:string|null,governance_level:string|null,decision_purposes:string[],
   *            oecd_policy_domains:string[],decision_objects:string[],matched_index_records:string[],
   *            data_conditions:string[],processing_activities:string[],risk_conditions:string[],
   *            authority:Authority,explicit_prohibited_use:boolean|null,monitoring_indicators:string[],
   *            reassessment_trigger:string|null}} Answers
   * @typedef {{outcome:string|null,matched:Rule[],matched_rule_ids:string[],reasons:string[],required_actions:string[]}} Evaluation
   */

  const CONFIG_PATH='data/EDUDATA_decision_guide_configuration_v0.15.json';
  const SCHEMA_VERSION='0.15';
  const REQUIRED_SECTIONS=['configuration_model','controlled_vocabularies','entry_contexts','question_flow','rule_engine',
    'worked_example_presets','data_index_records','decision_record_schema','implementation_contract'];

  /* Which answer key a question writes to (question ids are the answer keys, except the structured authority step) */
  const AUTHORITY_QUESTION='authority_and_safeguards';
  const RECORD_QUESTION='matched_index_records';
  const RESULT_QUESTION='rule_outcome';
  /* Data Index applicability key for each answer key (data_index_records[].guide_applicability) */
  const APPLICABILITY={
    governance_level:'governance_levels', user_role_family:'role_families', decision_purposes:'decision_purposes',
    oecd_policy_domains:'oecd_policy_domains', decision_objects:'decision_objects',
    data_conditions:'data_conditions', processing_activities:'processing', risk_conditions:'risk_conditions'
  };
  /* Answers that decide whether a record is potentially relevant (asked before the record question) and answers
     that are only checked against the record's stated applicability (asked after it). Derived from question_flow. */
  const ORDERED_FIELDS=['user_role_family','governance_level','decision_purposes','oecd_policy_domains','decision_objects',
    'data_conditions','processing_activities','risk_conditions'];

  const uniq=list=>[...new Set(list)];
  const isArr=Array.isArray;
  const blank=x=>x==null||(typeof x==='string'&&x.trim()==='')||(isArr(x)&&x.length===0);

  /* ------------------------------------------------------------------ Loader */
  /* Over HTTP the JSON itself is fetched. Opened from disk (file://) browsers block fetch(), so the generated script
     copy of the same JSON (data/…v0.15.js, written by tools/build_decision_config.mjs) is loaded instead. */
  function loadScriptCopy(url){
    const src=url.replace(/\.json$/,'.js');
    if(typeof document==='undefined') return Promise.reject(new Error('Could not load '+url));
    if(globalThis.EDUDATA_DECISION_CONFIG) return Promise.resolve(globalThis.EDUDATA_DECISION_CONFIG);
    return new Promise((resolve,reject)=>{
      const s=document.createElement('script');
      s.src=src;
      s.onload=()=>globalThis.EDUDATA_DECISION_CONFIG?resolve(globalThis.EDUDATA_DECISION_CONFIG):reject(new Error(src+' did not define the configuration'));
      s.onerror=()=>reject(new Error('Could not load '+url+' or '+src));
      document.head.appendChild(s);
    });
  }
  async function fetchConfig(url,fetchImpl){
    if(!fetchImpl) throw new Error('No fetch implementation available to load '+url);
    const res=await fetchImpl(url,{cache:'no-cache'});
    if(!res.ok) throw new Error(`Could not load ${url} (HTTP ${res.status})`);
    return res.json();
  }
  async function loadConfig(url=CONFIG_PATH,fetchImpl=(typeof fetch==='function'?fetch:null)){
    let cfg;
    const fromDisk=typeof location!=='undefined'&&location.protocol==='file:';
    if(fromDisk) cfg=await loadScriptCopy(url);
    else try{cfg=await fetchConfig(url,fetchImpl);}
    catch(e){cfg=await loadScriptCopy(url).catch(()=>{throw e;});}
    const check=validateConfig(cfg);
    if(!check.ok) throw new Error('Decision guide configuration is invalid: '+check.errors.join('; '));
    return cfg;
  }

  /* ------------------------------------------------------------------ Vocabulary helpers */
  const questions=cfg=>[...cfg.question_flow].sort((a,b)=>a.step-b.step);
  const question=(cfg,id)=>cfg.question_flow.find(q=>q.id===id)||null;
  const vocab=(cfg,name)=>cfg.controlled_vocabularies[name]||[];
  const vocabFor=(cfg,field)=>{const q=question(cfg,field);return q&&q.vocabulary?vocab(cfg,q.vocabulary):[];};
  const item=(cfg,name,id)=>vocab(cfg,name).find(x=>x.id===id)||null;
  const labelOf=(cfg,field,id)=>{const it=vocabFor(cfg,field).find(x=>x.id===id);return it?it.label:id;};
  const recordById=(cfg,id)=>cfg.data_index_records.find(r=>r.record_id===id)||null;
  /* OECD domains: vocabulary ids (GOVERNANCE) <-> labels used by records, presets and the record schema (Governance) */
  const domainLabel=(cfg,id)=>labelOf(cfg,'oecd_policy_domains',id);
  const domainId=(cfg,label)=>{const it=vocabFor(cfg,'oecd_policy_domains').find(x=>x.label.toLowerCase()===String(label).toLowerCase()||x.id===label);return it?it.id:null;};
  const entryContext=(cfg,level,role)=>cfg.entry_contexts.find(e=>e.level_id===level&&e.role_id===role)||null;
  const outcomeItem=(cfg,id)=>item(cfg,'rule_outcomes',id);

  /* ------------------------------------------------------------------ Configuration validation */
  function validateConfig(cfg){
    const errors=[];
    const err=m=>errors.push(m);
    if(!cfg||typeof cfg!=='object') return {ok:false,errors:['configuration is not an object']};
    if(!cfg.package||cfg.package.version!==SCHEMA_VERSION) err(`package.version must be ${SCHEMA_VERSION}`);
    REQUIRED_SECTIONS.forEach(s=>{if(cfg[s]==null) err(`missing section ${s}`);});
    if(errors.length) return {ok:false,errors};
    const V=cfg.controlled_vocabularies;
    Object.entries(V).forEach(([name,list])=>{
      if(!isArr(list)||!list.length) return err(`vocabulary ${name} is empty`);
      const ids=list.map(x=>x.id);
      if(ids.some(x=>typeof x!=='string'||!x)) err(`vocabulary ${name} has an item without id`);
      if(new Set(ids).size!==ids.length) err(`vocabulary ${name} has duplicate ids`);
      if(list.some(x=>blank(x.label))) err(`vocabulary ${name} has an item without label`);
    });
    /* question flow: steps 1..n, same order as configuration_model.tree_depth, vocabularies exist */
    const qs=questions(cfg);
    qs.forEach((q,i)=>{
      if(q.step!==i+1) err(`question_flow step ${q.step} out of sequence`);
      if(q.vocabulary&&!V[q.vocabulary]) err(`question ${q.id} references unknown vocabulary ${q.vocabulary}`);
      if(q.source&&!isArr(cfg[q.source])) err(`question ${q.id} references unknown source ${q.source}`);
      if(!['single','multiple','structured','computed_then_human_reviewed'].includes(q.selection)) err(`question ${q.id} has unknown selection ${q.selection}`);
    });
    const depth=cfg.configuration_model.tree_depth||[];
    if(depth.join('|')!==qs.map(q=>q.id).join('|')) err('configuration_model.tree_depth does not match question_flow order');
    const entry=cfg.configuration_model.entry_order||[];
    if(entry.join('|')!==qs.slice(0,entry.length).map(q=>q.id).join('|')) err('entry_order does not start the question flow');
    /* rule engine */
    const RE=cfg.rule_engine, outcomes=(V.rule_outcomes||[]).map(x=>x.id);
    if([...RE.outcome_precedence].sort().join('|')!==[...outcomes].sort().join('|')) err('outcome_precedence must list every rule outcome exactly once');
    const ruleIds=RE.rules.map(r=>r.id);
    if(new Set(ruleIds).size!==ruleIds.length) err('duplicate rule ids');
    const knownFields=new Set([...ORDERED_FIELDS,RECORD_QUESTION,'explicit_prohibited_use',
      ...Object.keys((cfg.decision_record_schema.properties.authority||{}).properties||{}).map(k=>'authority.'+k)]);
    const checkCond=(c,rid)=>{
      if(!c||typeof c!=='object') return err(`${rid}: empty condition`);
      if(c.all||c.any){const list=c.all||c.any;if(!isArr(list)||!list.length) err(`${rid}: empty group`);else list.forEach(x=>checkCond(x,rid));return;}
      if(!RE.condition_operators.includes(c.operator)) err(`${rid}: unsupported operator ${c.operator}`);
      if(!knownFields.has(c.field)) err(`${rid}: unknown field ${c.field}`);
      const vs=vocabFor(cfg,c.field).map(x=>x.id);
      if(vs.length&&c.value!=null) [].concat(c.value).forEach(v=>{if(!vs.includes(v)) err(`${rid}: value ${v} is not in the vocabulary of ${c.field}`);});
    };
    RE.rules.forEach(r=>{
      if(!outcomes.includes(r.then&&r.then.outcome)) err(`${r.id}: unknown outcome`);
      if(blank(r.then&&r.then.reason)) err(`${r.id}: missing reason`);
      if(typeof r.priority!=='number') err(`${r.id}: missing priority`);
      checkCond(r.when,r.id);
    });
    /* Data Index records */
    const recIds=cfg.data_index_records.map(r=>r.record_id);
    if(new Set(recIds).size!==recIds.length) err('duplicate Data Index record ids');
    const states=(V.record_validation_states||[]).map(x=>x.id);
    cfg.data_index_records.forEach(r=>{
      if(!states.includes(r.record_status)) err(`${r.record_id}: unknown record_status ${r.record_status}`);
      (r.oecd_policy_domains||[]).forEach(d=>{if(!domainId(cfg,d)) err(`${r.record_id}: unknown OECD domain ${d}`);});
      const a=r.guide_applicability||{};
      Object.entries(APPLICABILITY).forEach(([field,key])=>{
        if(field==='oecd_policy_domains') return;
        const vs=vocabFor(cfg,field).map(x=>x.id);
        (a[key]||[]).forEach(v=>{if(!vs.includes(v)) err(`${r.record_id}: ${key} value ${v} is not in the vocabulary`);});
      });
    });
    /* presets reference known values */
    cfg.worked_example_presets.forEach(p=>{
      const prof=p.configuration_profile||{};
      if(!item(cfg,'governance_levels',p.governance_level)) err(`${p.id}: unknown governance level`);
      (prof.oecd_domains||[]).forEach(d=>{if(!domainId(cfg,d)) err(`${p.id}: unknown OECD domain ${d}`);});
    });
    /* record schema enums agree with the vocabularies and records */
    const P=cfg.decision_record_schema.properties||{};
    const same=(a,b)=>[...a].sort().join('|')===[...b].sort().join('|');
    const enumOf=p=>p&&(p.enum||(p.items&&p.items.enum))||[];
    if(!same(enumOf(P.governance_level),vocab(cfg,'governance_levels').map(x=>x.id))) err('schema governance_level enum differs from vocabulary');
    if(!same(enumOf(P.user_role_family),vocab(cfg,'user_role_families').map(x=>x.id))) err('schema user_role_family enum differs from vocabulary');
    if(!same(enumOf(P.oecd_policy_domains),vocabFor(cfg,'oecd_policy_domains').map(x=>x.label))) err('schema oecd_policy_domains enum differs from vocabulary labels');
    if(!same(enumOf(P.matched_index_record_ids),recIds)) err('schema matched_index_record_ids enum differs from records');
    if(!same(enumOf(P.guidance_result&&P.guidance_result.properties.outcome),outcomes)) err('schema outcome enum differs from rule_outcomes');
    /* theoretical design-space count is a product of vocabulary sizes, never an enumerated list */
    const space=cfg.configuration_model.theoretical_configuration_space;
    if(space&&theoreticalCount(cfg)!==space.count) err(`theoretical_configuration_space.count ${space.count} differs from vocabulary sizes (${theoreticalCount(cfg)})`);
    return {ok:errors.length===0,errors};
  }

  /* 4 × 4 × 8 × 7 × 6 × 5 × 5: computed from the vocabularies named by the starting dimensions (processing excluded,
     as configuration_model.theoretical_configuration_space.processing_note states). Nothing is enumerated. */
  function theoreticalCount(cfg){
    return ['user_role_family','governance_level','decision_purposes','oecd_policy_domains','decision_objects','data_conditions','risk_conditions']
      .reduce((n,f)=>n*vocabFor(cfg,f).length,1);
  }

  /* ------------------------------------------------------------------ Answers and the question-flow controller */
  /** @returns {Answers} */
  function emptyAnswers(){
    return {user_role_family:null,governance_level:null,decision_purposes:[],oecd_policy_domains:[],decision_objects:[],
      matched_index_records:[],data_conditions:[],processing_activities:[],risk_conditions:[],
      authority:{decision_owner_confirmed:null,decision_owner:null,source_authority:null,access_approval_authority:null,
        required_approvals_confirmed:null,competent_final_authority:null},
      explicit_prohibited_use:null,monitoring_indicators:[],reassessment_trigger:null};
  }
  const clone=x=>JSON.parse(JSON.stringify(x));

  /* Options for a question: vocabulary items, or the potentially relevant Data Index records for the record step */
  function optionsFor(cfg,q,answers){
    if(q.id===RECORD_QUESTION) return matchRecords(cfg,answers).map(m=>({id:m.record.record_id,label:m.record.concept_name,match:m}));
    return q.vocabulary?vocab(cfg,q.vocabulary):[];
  }

  /* Is the answer valid against the vocabulary referenced by question_flow? */
  function validateAnswer(cfg,q,value,answers){
    if(q.selection==='single'){
      if(value==null) return !q.required;
      return vocab(cfg,q.vocabulary).some(x=>x.id===value);
    }
    if(q.selection==='multiple'){
      if(!isArr(value)) return false;
      if(new Set(value).size!==value.length) return false;
      if(q.required&&!value.length) return false;
      const ids=q.id===RECORD_QUESTION?matchRecords(cfg,answers).map(m=>m.record.record_id):vocab(cfg,q.vocabulary).map(x=>x.id);
      return value.every(v=>ids.includes(v));
    }
    if(q.selection==='structured'){
      const a=answers.authority||{};
      return typeof a.decision_owner_confirmed==='boolean'&&typeof a.required_approvals_confirmed==='boolean'&&typeof answers.explicit_prohibited_use==='boolean';
    }
    return true;
  }
  const answerOf=(answers,q)=>q.selection==='structured'?answers.authority:answers[q.id];
  function isComplete(cfg,q,answers){
    if(q.selection==='computed_then_human_reviewed') return false;
    return validateAnswer(cfg,q,answerOf(answers,q),answers);
  }
  /* The first question that still needs input (the computed result step when every input step is complete) */
  function nextQuestion(cfg,answers){
    return questions(cfg).find(q=>!isComplete(cfg,q,answers))||null;
  }
  const inputComplete=(cfg,answers)=>questions(cfg).filter(q=>q.selection!=='computed_then_human_reviewed').every(q=>isComplete(cfg,q,answers));

  /* Remove answers that are no longer valid; keep every answer that still is.
     Vocabulary answers are checked against their vocabulary; retained Data Index records must still be potentially
     relevant to the upstream answers. Returns the cleaned answers and the ids of the questions whose answer changed. */
  function sanitize(cfg,answers){
    const out=clone(answers), changed=[];
    questions(cfg).forEach(q=>{
      if(q.selection==='single'&&out[q.id]!=null&&!vocab(cfg,q.vocabulary).some(x=>x.id===out[q.id])){out[q.id]=null;changed.push(q.id);}
      if(q.selection==='multiple'&&q.id!==RECORD_QUESTION){
        const ids=vocab(cfg,q.vocabulary).map(x=>x.id), keep=uniq((out[q.id]||[]).filter(v=>ids.includes(v)));
        if(keep.length!==(out[q.id]||[]).length){out[q.id]=keep;changed.push(q.id);}
      }
    });
    const relevant=new Set(matchRecords(cfg,out).map(m=>m.record.record_id));
    const keep=uniq(out.matched_index_records.filter(id=>relevant.has(id)));
    if(keep.length!==out.matched_index_records.length){out.matched_index_records=keep;changed.push(RECORD_QUESTION);}
    return {answers:out,changed};
  }
  /* Set one answer and invalidate whatever became incompatible downstream */
  function setAnswer(cfg,answers,field,value){
    const next=clone(answers);
    if(field.startsWith('authority.')) next.authority[field.slice(10)]=value;
    else next[field]=value;
    return sanitize(cfg,next);
  }

  /* ------------------------------------------------------------------ Data Index matching
     A match means only "potentially relevant to the selected decision route". Records are filtered by the answers
     that precede the record step (role, level, purposes, domains, objects); answers given after it (data conditions,
     processing, risks) never remove a retained record but are reported as gaps against its stated applicability. */
  function recordValues(cfg,r,field){
    if(field==='oecd_policy_domains') return (r.oecd_policy_domains||[]).map(d=>domainId(cfg,d)).filter(Boolean);
    return ((r.guide_applicability||{})[APPLICABILITY[field]])||[];
  }
  function upstreamFields(cfg){
    const order=questions(cfg).map(q=>q.id), cut=order.indexOf(RECORD_QUESTION);
    return ORDERED_FIELDS.filter(f=>order.indexOf(f)<cut);
  }
  function downstreamFields(cfg){
    const order=questions(cfg).map(q=>q.id), cut=order.indexOf(RECORD_QUESTION);
    return ORDERED_FIELDS.filter(f=>order.indexOf(f)>cut);
  }
  const asList=v=>v==null?[]:[].concat(v);
  function matchRecords(cfg,answers){
    const up=upstreamFields(cfg), down=downstreamFields(cfg);
    const out=[];
    cfg.data_index_records.forEach((r,order)=>{
      if(r.record_status==='retired') return;
      const matchedOn={}, gaps={};
      let score=0;
      for(const f of up){
        const chosen=asList(answers[f]);
        if(!chosen.length) continue;
        const hits=chosen.filter(v=>recordValues(cfg,r,f).includes(v));
        if(!hits.length) return;           // no overlap on an answered dimension: not potentially relevant
        matchedOn[f]=hits;score+=hits.length;
      }
      down.forEach(f=>{
        const chosen=asList(answers[f]);
        if(!chosen.length) return;
        const vals=recordValues(cfg,r,f);
        const hits=chosen.filter(v=>vals.includes(v)), miss=chosen.filter(v=>!vals.includes(v));
        if(hits.length) matchedOn[f]=hits;
        if(miss.length) gaps[f]=miss;
      });
      out.push({record:r,score,order,matchedOn,gaps});
    });
    return out.sort((a,b)=>b.score-a.score||a.order-b.order);
  }
  /* How many records stay potentially relevant if this option were (also) selected — shown on option cards */
  function recordCountFor(cfg,answers,field,id){
    if(!APPLICABILITY[field]||!upstreamFields(cfg).includes(field)) return null;
    const trial=clone(answers);
    trial[field]=question(cfg,field).selection==='single'?id:[id];
    return matchRecords(cfg,trial).length;
  }

  /* ------------------------------------------------------------------ Rule engine */
  function fieldValue(ctx,path){
    return path.split('.').reduce((o,k)=>o==null?undefined:o[k],ctx);
  }
  const OPERATORS={
    equals:(v,x)=>v===x,
    contains:(v,x)=>isArr(v)?v.includes(x):typeof v==='string'&&v===x,
    contains_any:(v,x)=>isArr(v)&&asList(x).some(y=>v.includes(y)),
    contains_all:(v,x)=>isArr(v)&&asList(x).every(y=>v.includes(y)),
    is_empty:v=>blank(v),
    is_true:v=>v===true,
    is_false:v=>v===false
  };
  function test(cond,ctx){
    if(cond.all) return cond.all.every(c=>test(c,ctx));
    if(cond.any) return cond.any.some(c=>test(c,ctx));
    const op=OPERATORS[cond.operator];
    if(!op) throw new Error('Unsupported operator '+cond.operator);
    return op(fieldValue(ctx,cond.field),cond.value);
  }
  /** Evaluate every rule; keep all matches; the final outcome is the most restrictive matched outcome in
      rule_engine.outcome_precedence (a less restrictive outcome can never override a more restrictive one).
      @returns {Evaluation} */
  function evaluateRules(cfg,answers){
    const prec=cfg.rule_engine.outcome_precedence;
    const matched=cfg.rule_engine.rules.filter(r=>test(r.when,answers))
      .sort((a,b)=>b.priority-a.priority||a.id.localeCompare(b.id));
    const outcome=matched.reduce((best,r)=>best==null||prec.indexOf(r.then.outcome)<prec.indexOf(best)?r.then.outcome:best,null);
    return {
      outcome,matched,
      matched_rule_ids:matched.map(r=>r.id),
      reasons:matched.map(r=>r.then.reason),
      required_actions:uniq(matched.flatMap(r=>r.then.required_actions||[])),
      safeguards:uniq(matched.flatMap(r=>r.then.safeguards||[])),
      prohibited_uses:uniq(matched.flatMap(r=>r.then.prohibited_uses||[]))
    };
  }
  /* Is outcome a at least as restrictive as outcome b? */
  const atLeastAsRestrictive=(cfg,a,b)=>cfg.rule_engine.outcome_precedence.indexOf(a)<=cfg.rule_engine.outcome_precedence.indexOf(b);

  /* ------------------------------------------------------------------ Guidance details (safeguards, prohibited uses,
     unresolved conditions). Built only from JSON text and the user's answers; every item names where it comes from. */
  /* Sentences the engine composes itself. English by default; the site passes translated versions (ds.msg.* strings). */
  const MESSAGES={
    aiBoundary:'{id} — AI boundary: {text}',
    ownerNotConfirmed:'Accountable decision owner not confirmed',
    approvalsNotConfirmed:'Required authority or specialist approvals not confirmed',
    noSourceAuthority:'Data owner or source authority not identified',
    noAccessAuthority:'Access-approval authority not identified',
    noFinalAuthority:'Competent final authority not identified',
    prohibitedUse:'The proposed use matches an explicitly prohibited use',
    dataCondition:'Data condition: {label}',
    noRecords:'No Data Index concept retained for this route: document the evidence gap',
    recordStatus:'{id}: record status {status}; national validation {national}',
    outsideApplicability:"{id}: {label} is outside the record's stated applicability",
    code:code=>String(code).replace(/_/g,' ')
  };
  const fmt=(s,v)=>String(s).replace(/\{(\w+)\}/g,(m,k)=>k in v?v[k]:m);
  function guidance(cfg,answers,messages={}){
    const M={...MESSAGES,...messages};
    const ev=evaluateRules(cfg,answers);
    const level=item(cfg,'governance_levels',answers.governance_level);
    const role=item(cfg,'user_role_families',answers.user_role_family);
    const records=answers.matched_index_records.map(id=>recordById(cfg,id)).filter(Boolean);
    const matches=matchRecords(cfg,answers);
    const fit=id=>matches.find(m=>m.record.record_id===id);
    const safeguards=uniq([
      ...ev.safeguards,
      ...(level?[`${level.label}: ${level.aggregation}`]:[]),
      ...(role?[`${role.label}: ${role.boundary}`]:[]),
      ...records.flatMap(r=>((r.guide_applicability||{}).output_constraints||[]).map(c=>`${r.record_id}: ${c}`)),
      ...records.map(r=>fmt(M.aiBoundary,{id:r.record_id,text:r.ai_boundary}))
    ]);
    const prohibited=uniq([...ev.prohibited_uses,...records.filter(r=>r.metadata&&r.metadata.prohibited).map(r=>`${r.record_id}: ${r.metadata.prohibited}`)]);
    const unresolved=[];
    const a=answers.authority||{};
    if(a.decision_owner_confirmed===false) unresolved.push(M.ownerNotConfirmed);
    if(a.required_approvals_confirmed===false) unresolved.push(M.approvalsNotConfirmed);
    if(blank(a.source_authority)) unresolved.push(M.noSourceAuthority);
    if(blank(a.access_approval_authority)) unresolved.push(M.noAccessAuthority);
    if(blank(a.competent_final_authority)) unresolved.push(M.noFinalAuthority);
    if(answers.explicit_prohibited_use===true) unresolved.push(M.prohibitedUse);
    answers.data_conditions.filter(d=>d!=='VALID').forEach(d=>unresolved.push(fmt(M.dataCondition,{label:labelOf(cfg,'data_conditions',d)})));
    if(!records.length) unresolved.push(M.noRecords);
    records.forEach(r=>{
      const st=item(cfg,'record_validation_states',r.record_status);
      if(r.record_status!=='nationally_validated') unresolved.push(fmt(M.recordStatus,{id:r.record_id,status:st?st.label:r.record_status,national:M.code(r.national_validation_status)}));
      const m=fit(r.record_id);
      if(m) Object.entries(m.gaps).forEach(([f,ids])=>ids.forEach(id=>unresolved.push(fmt(M.outsideApplicability,{id:r.record_id,label:labelOf(cfg,f,id)}))));
    });
    return {...ev,safeguards,prohibited_uses:prohibited,unresolved_conditions:uniq(unresolved),records,matches};
  }

  /* ------------------------------------------------------------------ Decision record (decision_record_schema) */
  function hash(str){let h=0x811c9dc5;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,0x01000193);}return (h>>>0).toString(16).padStart(8,'0').toUpperCase();}
  function configurationId(answers){
    const core={...answers};delete core.monitoring_indicators;delete core.reassessment_trigger;
    return `EDG-${SCHEMA_VERSION}-${answers.user_role_family||'X'}-${answers.governance_level||'X'}-${hash(JSON.stringify(core))}`;
  }
  const textOrNull=x=>blank(x)?null:String(x).trim();
  function buildDecisionRecord(cfg,answers,{presetId=null,language=cfg.package.language||'en',messages}={}){
    const g=guidance(cfg,answers,messages), a=answers.authority||{};
    return {
      configuration_id:configurationId(answers),
      schema_version:SCHEMA_VERSION,
      language,
      preset_id:presetId||null,
      governance_level:answers.governance_level,
      user_role_family:answers.user_role_family,
      decision_purposes:[...answers.decision_purposes],
      oecd_policy_domains:answers.oecd_policy_domains.map(id=>domainLabel(cfg,id)),
      decision_objects:[...answers.decision_objects],
      matched_index_record_ids:[...answers.matched_index_records],
      data_conditions:[...answers.data_conditions],
      processing_activities:[...answers.processing_activities],
      risk_conditions:[...answers.risk_conditions],
      authority:{
        decision_owner_confirmed:a.decision_owner_confirmed===true,
        decision_owner:textOrNull(a.decision_owner),
        source_authority:textOrNull(a.source_authority),
        access_approval_authority:textOrNull(a.access_approval_authority),
        required_approvals_confirmed:a.required_approvals_confirmed===true,
        competent_final_authority:textOrNull(a.competent_final_authority)
      },
      explicit_prohibited_use:answers.explicit_prohibited_use===true,
      guidance_result:{
        outcome:g.outcome,
        matched_rule_ids:g.matched_rule_ids,
        reasons:g.reasons,
        required_actions:g.required_actions,
        safeguards:g.safeguards,
        prohibited_uses:g.prohibited_uses,
        unresolved_conditions:g.unresolved_conditions
      },
      /* implementation_contract.default_result_status is pending_human_review: the schema value for it is "pending" */
      human_review:{
        reviewer_role:null,
        approval_status:'pending',
        review_date:null,
        monitoring_indicators:(answers.monitoring_indicators||[]).map(x=>String(x).trim()).filter(Boolean),
        reassessment_trigger:textOrNull(answers.reassessment_trigger)
      }
    };
  }

  /* Minimal JSON Schema (2020-12) validator for the keywords decision_record_schema uses:
     type, enum, const, required, properties, additionalProperties, items, minItems, uniqueItems, format: date */
  function validateSchema(schema,value,path='$'){
    const errors=[];
    const typeOf=v=>v===null?'null':isArr(v)?'array':typeof v==='number'?(Number.isInteger(v)?'integer':'number'):typeof v;
    const typeOk=(t,v)=>t===typeOf(v)||(t==='number'&&typeOf(v)==='integer');
    if(schema.type&&!asList(schema.type).some(t=>typeOk(t,value))) errors.push(`${path}: expected ${asList(schema.type).join('|')}`);
    if('const' in schema&&value!==schema.const) errors.push(`${path}: must equal ${JSON.stringify(schema.const)}`);
    if(schema.enum&&!schema.enum.includes(value)) errors.push(`${path}: ${JSON.stringify(value)} is not allowed`);
    if(schema.format==='date'&&typeof value==='string'&&!/^\d{4}-\d{2}-\d{2}$/.test(value)) errors.push(`${path}: not a date`);
    if(typeOf(value)==='object'){
      (schema.required||[]).forEach(k=>{if(!(k in value)) errors.push(`${path}.${k}: required`);});
      const props=schema.properties||{};
      Object.keys(value).forEach(k=>{
        if(props[k]) errors.push(...validateSchema(props[k],value[k],`${path}.${k}`));
        else if(schema.additionalProperties===false) errors.push(`${path}.${k}: not allowed`);
      });
    }
    if(isArr(value)){
      if(schema.minItems!=null&&value.length<schema.minItems) errors.push(`${path}: needs at least ${schema.minItems} item(s)`);
      if(schema.uniqueItems&&new Set(value.map(v=>JSON.stringify(v))).size!==value.length) errors.push(`${path}: items must be unique`);
      if(schema.items) value.forEach((v,i)=>errors.push(...validateSchema(schema.items,v,`${path}[${i}]`)));
    }
    return errors;
  }
  const validateDecisionRecord=(cfg,record)=>validateSchema(cfg.decision_record_schema,record);

  /* ------------------------------------------------------------------ Optional reference presets
     A preset only pre-populates answers that exist in the controlled vocabularies; role and authority stay empty
     so that the user still configures and inspects the whole route. */
  function presetAnswers(cfg,presetId){
    const p=cfg.worked_example_presets.find(x=>x.id===presetId);
    if(!p) return null;
    const prof=p.configuration_profile||{}, a=emptyAnswers();
    const ids=(field,list)=>uniq((list||[]).filter(v=>vocabFor(cfg,field).some(x=>x.id===v)));
    a.governance_level=item(cfg,'governance_levels',p.governance_level)?p.governance_level:null;
    a.decision_purposes=ids('decision_purposes',prof.decision_purposes);
    a.oecd_policy_domains=uniq((prof.oecd_domains||[]).map(d=>domainId(cfg,d)).filter(Boolean));
    a.decision_objects=ids('decision_objects',prof.decision_objects);
    a.data_conditions=ids('data_conditions',prof.data_conditions);
    a.processing_activities=ids('processing_activities',prof.processing);
    a.risk_conditions=ids('risk_conditions',prof.risk_conditions);
    a.matched_index_records=cfg.data_index_records.filter(r=>(r.worked_example_ids||[]).includes(p.id)).map(r=>r.record_id);
    return sanitize(cfg,a).answers;
  }

  /* ------------------------------------------------------------------ Translation of display text
     Only these fields are human-readable text; ids, codes, rule conditions and the record schema are never translated.
     Each English string is keyed by textKey() (the hash the site already uses for page text); translations live in
     i18n/src/<lang>.json → "config" and are applied to a display copy of the configuration. The canonical English
     configuration is kept for validation and for the exported decision record. */
  const TEXT_PATHS=[
    'package.title','package.authority_boundary','implementation_contract.default_ui_route',
    'configuration_model.decision_backbone.*',
    'configuration_model.theoretical_configuration_space.interpretation','configuration_model.theoretical_configuration_space.processing_note',
    'controlled_vocabularies.*.*.label|purpose|coordination|aggregation|examples|need|boundary',
    'entry_contexts.*.level|role|coordination|role_boundary',
    'question_flow.*.question|notice',
    'rule_engine.rules.*.then.reason','rule_engine.rules.*.then.required_actions.*',
    'worked_example_presets.*.scenario|validation_boundary','worked_example_presets.*.configuration_profile.oecd_domains.*',
    'data_index_records.*.concept_name|scope_class|operational_data_domain|typical_source|known_gap|ai_boundary',
    'data_index_records.*.oecd_policy_domains.*','data_index_records.*.metadata.*',
    'data_index_records.*.guide_applicability.output_constraints.*','data_index_records.*.guide_applicability.validation_boundary'
  ].map(p=>p.split('.').map(s=>s==='*'?null:s.split('|')));
  const isText=path=>TEXT_PATHS.some(p=>p.length===path.length&&p.every((alts,i)=>alts===null||alts.includes(String(path[i]))));
  const normText=s=>String(s).replace(/\s+/g,' ').trim();
  function textKey(s){const n=normText(s);let h=0x811c9dc5;for(let i=0;i<n.length;i++){h^=n.charCodeAt(i);h=Math.imul(h,0x01000193);}return 'h'+(h>>>0).toString(36);}
  function walkText(node,path,fn){
    if(isArr(node)) return node.map((v,i)=>walkText(v,[...path,i],fn));
    if(node&&typeof node==='object'){const o={};for(const k of Object.keys(node)) o[k]=walkText(node[k],[...path,k],fn);return o;}
    return typeof node==='string'&&isText(path)?fn(node):node;
  }
  /* English display strings of the configuration, keyed by textKey() */
  function translatableStrings(cfg){
    const out={};
    walkText(cfg,[],s=>{if(/\p{L}/u.test(s)) out[textKey(s)]=normText(s);return s;});
    return out;
  }
  /* Display copy with every translatable string replaced by tr(english) when tr returns a value */
  const localize=(cfg,tr)=>tr?walkText(cfg,[],s=>tr(s)||s):cfg;

  return {
    MESSAGES,TEXT_PATHS,textKey,translatableStrings,localize,
    CONFIG_PATH,SCHEMA_VERSION,RECORD_QUESTION,AUTHORITY_QUESTION,RESULT_QUESTION,
    loadConfig,validateConfig,theoreticalCount,
    questions,question,vocab,vocabFor,item,labelOf,recordById,domainLabel,domainId,entryContext,outcomeItem,
    emptyAnswers,optionsFor,validateAnswer,isComplete,nextQuestion,inputComplete,sanitize,setAnswer,
    matchRecords,recordCountFor,evaluateRules,atLeastAsRestrictive,guidance,
    configurationId,buildDecisionRecord,validateSchema,validateDecisionRecord,presetAnswers
  };
});
