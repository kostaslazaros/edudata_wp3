/* EDUDATA — language support (EN · ΕΛ · RO · FI)
   English is the source text: it stays inline in index.html and data.js and is the fallback
   for anything not yet translated. Translations live in i18n/<lang>.js (generated from
   i18n/src/<lang>.json by tools/i18n_build.py) and are loaded only when chosen.
   Page text is matched by a hash of its English wording, so an edited English sentence
   falls back to English until it is translated again. */
(()=>{
  'use strict';
  const LANGS={
    en:{name:'English',short:'EN',locale:'en'},
    el:{name:'Ελληνικά',short:'ΕΛ',locale:'el'},
    ro:{name:'Română',short:'RO',locale:'ro'},
    fi:{name:'Suomi',short:'FI',locale:'fi'}
  };
  const STORE_KEY='edudata-lang';

  /* English interface strings used by app.js and diagrams.js */
  const UI_EN={
    'records.one':'{n} record shown','records.other':'{n} records shown',
    'records.none':'No records match these filters.','records.empty':'No record is available for the current filters.',
    'record.definition':'Definition','record.scope':'Scope','record.domain':'Domain','record.source':'Typical source',
    'record.availability':'Availability / gap','record.scenarios':'Scenario links','record.ai':'AI boundary',
    'record.governance':'Governance boundary','record.note':'Interpretation boundary','record.oecd':'OECD policy domain',
    'scenario.question':'Decision','scenario.evidence':'Minimum evidence','scenario.action':'Action',
    'scenario.outcomes':'Outcomes','scenario.safeguard':'Safeguard',
    'impl.evidence':'Evidence:',
    'guide.chooseLevel':'Select the governance level','guide.chooseFamily':'Select what you want to decide',
    'guide.levelFirst':'Select a governance level first.','guide.pending':'Your scenario-level combination will appear here.',
    'guide.generated':'Generated combination','guide.pathText':'The same {n} stages apply to every combination. Move through them in order or select a stage.',
    'guide.stagesLabel':'Six stages for {id}','guide.stageOf':'Stage {i} of {n}','guide.practice':'Minimum practice:',
    'guide.state.current':'Current stage','guide.state.done':'Completed','guide.state.todo':'Not yet visited',
    'guide.prev':'Previous','guide.next':'Next: {name}','guide.change':'Change selection','guide.restart':'Restart',
    'guide.announce':'{id}, stage {i} of {n}: {name}',
    'guide.purposeFor':'Purpose at {level}','guide.oecd':'OECD domain alignment',
    'guide.oecdNote':'OECD-domain tags connect this worked example to the seven-domain structural scaffold of the Model. They classify the policy purpose; they do not confirm sources, access rights, comparability or legal authority.',
    'guide.data':'Indicative required data','guide.framework':'Framework',
    'guide.records':'Data Index records linked to {id}','guide.noRecords':'No Data Index record is linked to this combination yet.',
    'guide.worked':'Worked example (D3.2)','guide.openRecord':'Open record {id} in the Data Index',
    'guide.sources':'Indicative sources','guide.aggregation':'Aggregation','guide.coordination':'Proposed coordination',
    'guide.safeguards':'Safeguards',
    'guide.safeguardsCommon':'Safeguards remain common across all combinations so that educational purpose, lawfulness, minimisation, quality, comparability, privacy and human oversight are not lost when the scale of the decision changes.',
    'guide.result':'Result','guide.followUp':'Follow-up','guide.level':'Governance level','guide.family':'Scenario','guide.combination':'Combination',
    'guide.summary':'All sixteen combinations as text','guide.summaryFamilies':'Four scenario families','guide.summaryLevels':'Four governance levels',
    'guide.summaryCommon':'Six common stages','guide.summaryIds':'Sixteen combination identifiers','guide.governanceAll':'Governance (all combinations):',
    'guide.col.id':'ID','guide.col.purpose':'Purpose','guide.col.stage':'Stage',
    'guide.openCombo':'Open {id}: {family}, {level}',
    'guide.routeLegend':'What would you like to do?','guide.routeChange':'Back to route choice','guide.workedLabel':'Worked examples',
    'guide.c.start':'Start the six stages','guide.c.local':'User-defined decision','guide.c.untitled':'Untitled decision',
    'guide.c.levelMissing':'Governance level not selected','guide.c.stagesLabel':'Six stages for your decision',
    'guide.c.announce':'Your decision, stage {i} of {n}: {name}','guide.c.changeLevel':'Change governance level',
    'guide.c.restartConfirm':'Restart and clear everything you have entered for this decision? This cannot be undone.',
    'guide.c.notRecorded':'Not recorded','guide.c.choose':'Select a status',
    'guide.c.source':'Source {n}','guide.c.addSource':'Add a source','guide.c.removeSource':'Remove source {n}',
    'guide.c.noSources':'No source recorded yet.','guide.c.search':'Search the Data Index',
    'guide.c.searchHint':'Type a concept, identifier or keyword. Nothing is suggested automatically.',
    'guide.c.noResults':'No matching record. If no suitable record exists, record an evidence gap below.',
    'guide.c.addShort':'Add to this decision','guide.c.add':'Add {id} to this decision','guide.c.added':'Added',
    'guide.c.remove':'Remove {id}','guide.c.selected':'Selected records','guide.c.noneSelected':'No Data Index record selected.',
    'guide.c.openIndex':'Open {id} in the Data Index','guide.c.statusFor':'Status: {name}',
    'guide.c.reason':'{field}: {state}','guide.c.because':'Because of:',
    'guide.c.gapRecorded':'Evidence gap recorded','guide.c.noSourceRecorded':'No source or Data Index record recorded',
    'guide.c.readyReason':'All entries checked by the guide are recorded and marked as confirmed.',
    'guide.c.print':'Print / save as PDF',
    'guide.tree.root':'Decision','guide.tree.live':'Your decision tree','guide.tree.question':'Decision question',
    'guide.tree.noQuestion':'Your decision question will appear here','guide.tree.count':'{done} of {total} complete',
    'guide.tree.state.done':'recorded','guide.tree.state.pending':'recorded, not yet confirmed',
    'guide.tree.state.missing':'not recorded','guide.tree.state.flag':'flagged for attention',
    'guide.tree.legend.done':'Recorded / confirmed','guide.tree.legend.pending':'Not yet confirmed',
    'guide.tree.legend.missing':'Not recorded','guide.tree.legend.flag':'Flagged',
    /* Decision Scenarios: role-first configurable tree (configuration v0.15). Questions, options, rules and records
       come from data/EDUDATA_decision_guide_configuration_v0.15.json; these are only the interface strings. */
    'ds.loading':'Loading the decision-guide configuration…',
    'ds.loadError':'The decision-guide configuration could not be loaded. Check that the data folder is next to index.html (see README).',
    'ds.headText':'Answer one level at a time. Each answer decides what comes next, which Data Index concepts may be relevant and which rules apply. {n} levels in total.',
    'ds.level':'Level {n}','ds.stepOf':'Level {i} of {n}',
    'ds.hint.single':'Select one option.','ds.hint.multi':'Select one or more options, then continue.',
    'ds.hint.optional':'Optional: select the concepts you want to retain, then continue.',
    'ds.hint.structured':'Answer the three yes/no questions; the named roles are optional but stay unresolved until recorded.',
    'ds.next':'Next level','ds.toResult':'Show the guidance result','ds.needSelection':'Select at least one option to continue.',
    'ds.needAuth':'Answer the three yes/no questions to continue.','ds.editing':'Changing an earlier level: later answers that stay valid are kept.',
    'ds.change':'Change {q}','ds.selectedFor':'Selected at {q}',
    'ds.pendingNext':'Next: level {step} — {question}','ds.pendingResult':'Level {n}: the guidance result appears when every level is complete.',
    'ds.recCount':'{n} Index concepts',
    'ds.summaryLabel':'Your route so far','ds.provisional':'Provisional status','ds.currentOutcome':'Guidance outcome',
    'ds.noOutcome':'No rule matched yet','ds.none':'None','ds.notRecorded':'Not recorded','ds.notAnswered':'Not answered',
    'ds.yes':'Yes','ds.no':'No','ds.confirmed':'confirmed','ds.unresolved':'unresolved',
    'ds.invalidated':'An earlier answer changed, so {list} was updated: answers that no longer fit were removed. Please review that level again.',
    'ds.ctx.coordination':'Proposed coordination:','ds.ctx.boundary':'Role boundary:',
    'ds.rec.meaning':'A matched record is only potentially relevant to this route. It is not thereby recommended, available, validated, authorised, comparable, sufficient or legally permitted.',
    'ds.rec.noneMatched':'No Data Index record is potentially relevant to this route. You can continue: the evidence gap will be recorded as an unresolved condition.',
    'ds.rec.noneRetained':'No Data Index concept retained','ds.rec.details':'Limitations and metadata of the {n} potentially relevant records',
    'ds.rec.matchedOn':'{n} matching criteria','ds.rec.concept':'Concept','ds.rec.domain':'Operational domain','ds.rec.scope':'Scope class',
    'ds.rec.oecd':'OECD domain alignment','ds.rec.source':'Typical source','ds.rec.gap':'Known gap','ds.rec.ai':'AI boundary',
    'ds.rec.status':'Record validation status','ds.rec.national':'national validation:','ds.rec.applicability':'Guide applicability',
    'ds.auth.short':'Authority','ds.auth.ownerConfirmed':'Is the accountable decision owner confirmed?','ds.auth.owner':'Decision owner (role or body)',
    'ds.auth.source':'Data owner or source authority','ds.auth.access':'Access-approval authority','ds.auth.final':'Competent final authority',
    'ds.auth.approvals':'Are the required authority and specialist approvals confirmed?',
    'ds.auth.approvalsHint':'For example access approval, privacy/DPO, legal, ethics or AI review where they apply.',
    'ds.auth.prohibitedRef':'Prohibited uses listed for the retained records',
    'ds.auth.prohibited':'Does the proposed use match an explicitly prohibited use?',
    'ds.auth.prohibitedHint':'Compare the intended use with the prohibited uses above and with the applicable safeguard profile.',
    'ds.auth.monitoring':'Monitoring indicators (optional)','ds.auth.onePerLine':'One indicator per line.',
    'ds.auth.reassessment':'Reassessment trigger (optional)',
    'ds.auth.privacy':'Name roles or bodies, not individual people. Nothing you type leaves this browser tab.',
    'ds.matchedRules':'Matched rules:','ds.reviewPending':'Pending competent human review. This is guidance, not a decision.',
    'ds.resultNext':'The six stages below explain and document this route.',
    'ds.s.role':'User-role family','ds.s.roleStatus':'Role family status: {status}.','ds.s.level':'Governance level',
    'ds.s.purposes':'Decision purposes','ds.s.oecd':'OECD policy domains',
    'ds.s.oecdNote':'Framework or OECD-domain alignment does not prove availability, quality, comparability, lawful access or permission for processing.',
    'ds.s.objects':'Decision objects','ds.s.action':'Intended processing','ds.s.owner':'Decision owner',
    'ds.s.dataConditions':'Data availability and quality condition','ds.s.retained':'Retained Data Index concepts ({n})',
    'ds.s.otherMatches':'Other potentially relevant records not retained ({n})','ds.s.limitations':'Quality and comparability limitations',
    'ds.s.missing':'Missing or unconfirmed evidence',
    'ds.s.sourcesNote':'Sources are typical or indicative. This website does not confirm availability, access rights or source authority.',
    'ds.s.availability':'Availability / known gap','ds.s.accessClass':'Access class and personal-data status','ds.s.authority':'Source authority (record)',
    'ds.s.update':'Update cycle','ds.s.interop':'Format / interoperability','ds.s.validation':'Source validation',
    'ds.s.confirmedSource':'Source and access authority recorded for this route',
    'ds.s.govWarning':'The website does not determine legal or institutional authority. Each responsibility must be confirmed by the competent organisation.',
    'ds.s.roles':'Responsibilities','ds.s.steward':'Steward and validator (record governance)','ds.s.unresolvedRoles':'Unresolved responsibilities',
    'ds.s.safeguards':'Safeguards','ds.s.categories':'Safeguard checks for competent review','ds.s.ai':'AI boundaries',
    'ds.s.aiSelected':'AI-supported use was selected: it needs separate classification and approval and may not make automatic person-affecting decisions.',
    'ds.s.prohibited':'Prohibited uses','ds.s.escalation':'Escalation requirements',
    'ds.sg.minimisation':'Data minimisation','ds.sg.privacy':'Privacy controls','ds.sg.disclosure':'Disclosure and small-cell controls',
    'ds.sg.quality':'Quality and comparability requirements','ds.sg.security':'Security','ds.sg.fairness':'Fairness and non-stigmatising interpretation',
    'ds.sg.accessibility':'Accessibility','ds.sg.oversight':'Meaningful human oversight','ds.sg.tbc':'to be confirmed by the competent reviewer',
    'ds.d.outcome':'Guidance outcome','ds.d.precedence':'When several rules match, the most restrictive outcome applies: {list}.',
    'ds.d.rules':'Matched rules','ds.d.rule':'Rule','ds.d.priority':'Priority','ds.d.ruleOutcome':'Outcome','ds.d.reason':'Reason',
    'ds.d.reasons':'Reasons','ds.d.actions':'Required actions','ds.d.unresolved':'Unresolved conditions',
    'ds.d.recordTitle':'Structured decision record','ds.d.recordText':'Built from your answers and the configuration only, following decision_record_schema. It is a record for human review, not an approval.',
    'ds.d.configId':'Configuration ID','ds.d.schema':'Schema version','ds.d.preset':'Origin',
    'ds.d.manual':'Configured manually','ds.d.presetUsed':'Started from illustrative preset {id}','ds.d.presetModified':'Started from illustrative preset {id}, then changed',
    'ds.d.records':'Matched Data Index records','ds.d.risks':'Risk and sensitivity conditions','ds.d.authority':'Authority',
    'ds.d.review':'Human review','ds.d.reviewStatus':'Approval status: {status} — competent human review required',
    'ds.d.schemaOk':'This record validates against decision_record_schema (version {v}).','ds.d.schemaErrors':'The record does not validate yet: {list}',
    'ds.d.export':'Export decision record',
    'ds.preset.open':'Load an example','ds.preset.label':'Optional reference preset','ds.preset.choose':'Select a worked example',
    'ds.preset.text':'The sixteen worked examples are illustrative reference presets. Loading one pre-fills some levels; it does not limit the tree, and you still choose your role and confirm every level.',
    'ds.preset.load':'Load preset','ds.preset.loaded':'Preset {id} loaded. Start at level 1 and review each level.',
    'ds.preset.banner':'Started from illustrative preset {id} ({name}).','ds.preset.bannerModified':'Started from illustrative preset {id} ({name}) and changed since.',
    'ds.preset.inspect':'Every level stays editable; role and authority are never pre-filled.',
    'ds.preset.replace':'Replace your current answers with this preset?','ds.preset.openOne':'Load preset {id}: {name}',
    'ds.restartConfirm':'Restart and clear the whole decision route? This cannot be undone.','ds.restarted':'The route was cleared. Level 1: who is the user?',
    'ds.announceStep':'Level {i} of {n}: {question}','ds.announceChange':'Changing {q}',
    'ds.announceResult':'Guidance result: {outcome}, {label}. Pending competent human review.',
    'ds.sum.title':'The decision-guide configuration as text','ds.sum.version':'configuration version {v}',
    'ds.sum.flow':'Question flow (eleven levels)','ds.sum.step':'Level','ds.sum.question':'Question','ds.sum.selection':'Selection','ds.sum.values':'Controlled values',
    'ds.sum.records':'Potentially relevant records among the {n} Data Index records','ds.sum.structured':'Authority and safeguards (structured answers)',
    'ds.sum.space':'Theoretical configuration space: {count} ({calc}).','ds.sum.rules':'Rules',
    'ds.sum.presets':'Optional reference presets','ds.sum.presetLinks':'Load a preset:',
    'ds.msg.aiBoundary':'{id} — AI boundary: {text}','ds.msg.ownerNotConfirmed':'Accountable decision owner not confirmed',
    'ds.msg.approvalsNotConfirmed':'Required authority or specialist approvals not confirmed',
    'ds.msg.noSourceAuthority':'Data owner or source authority not identified','ds.msg.noAccessAuthority':'Access-approval authority not identified',
    'ds.msg.noFinalAuthority':'Competent final authority not identified','ds.msg.prohibitedUse':'The proposed use matches an explicitly prohibited use',
    'ds.msg.dataCondition':'Data condition: {label}','ds.msg.noRecords':'No Data Index concept retained for this route: document the evidence gap',
    'ds.msg.recordStatus':'{id}: record status {status}; national validation {national}',
    'ds.msg.outsideApplicability':"{id}: {label} is outside the record's stated applicability",
    'ds.code.proposed_for_consortium_validation':'proposed for consortium validation','ds.code.not_submitted':'not submitted',
    'ds.code.conditionally_applicable':'conditionally applicable','ds.code.single':'single choice','ds.code.multiple':'multiple choice',
    'ds.code.structured':'structured answers','ds.code.computed_then_human_reviewed':'computed, then human-reviewed',
    'ds.code.website_integration_configuration_for_review':'website integration configuration for review',
    'ds.code.optional_reference_presets_not_primary_tree_branches':'The worked examples are optional reference presets, not primary tree branches',
    'ds.code.pending':'pending',
    'domain.Students':'Students','domain.Performance':'Performance','domain.Teachers':'Teachers',
    'domain.Infrastructure':'Infrastructure','domain.Cross-domain':'Cross-domain',
    'country.Common':'Common','country.Greece':'Greece','country.Cyprus':'Cyprus','country.Romania':'Romania',
    'country.Finland':'Finland','country.Belgium':'Belgium',
    'oecd.governance':'Governance','oecd.pedagogy':'Pedagogy','oecd.infrastructure':'Infrastructure',
    'oecd.capacity_building':'Capacity building','oecd.human_resources':'Human resources','oecd.funding':'Funding','oecd.monitoring':'Monitoring',
    'scope.Common Core':'Common Core','scope.National Extension':'National Extension',
    'level.consortium':'Consortium','level.national':'National','level.regional':'Regional / municipal',
    'level.school':'School / provider','level.pending':'Pending national confirmation',
    'evidence.thematic':'Thematic evidence (P2)','evidence.pending':'Exact source and authority pending',
    'evidence.thematicRo':'P2 plus ISJ Argeș thematic feedback','evidence.pendingRo':'Exact source, authority and calculation pending',
    'meta.banner':'Illustrative — not nationally validated','meta.summary':'Full metadata record (all fields)',
    'meta.identity':'Record identity','meta.identityValue':'version 0.13 · status: illustrative',
    'meta.coverage':'Country or coverage','meta.coverageCore':'GR/CY/RO/FI — concept-level evidence; national source records pending',
    'meta.nationalLabel':'National label in original language',
    'meta.nationalLabelValue':'Pending record-level confirmation; provide the official label in the original language, language code and evidence source.',
    'meta.definition':'Canonical definition','meta.framework':'Framework alignment','meta.oecd':'OECD policy domain alignment',
    'meta.oecdSuffix':'This classification supports policy navigation only; it does not confirm the source, access rights, comparability or responsible authority.',
    'meta.population':'Population / observation unit',
    'meta.unit':'Unit of measure','meta.aggregation':'Published aggregation','meta.period':'Reference period / disaggregation',
    'meta.periodSuffix':'Permitted disaggregation requires purpose, minimum-cell and disclosure review.',
    'meta.territorial':'Available territorial disaggregation',
    'meta.territorialValue':'School, county/region and/or national as stated in the proposed aggregation; exact availability and disclosure rules remain pending.',
    'meta.source':'Source system and type','meta.authority':'Source authority',
    'meta.authorityValue':'To be confirmed by the authorised national partner or source organisation.',
    'meta.collection':'Collection and update','meta.update':'Update:','meta.format':'Format / machine readability',
    'meta.interop':'Interoperability status',
    'meta.interopValue':'unknown_to_be_validated; document mappings, transformations and manual reconciliation where applicable.',
    'meta.availability':'Availability and known gap','meta.availabilitySuffix':'Availability status: unknown_to_be_validated.',
    'meta.levels':'Governance levels','meta.owner':'Owner / steward / validator',
    'meta.ownerValue':'Owner and steward: pending national confirmation. Validator: not assigned. Index maintainer: designated WP3 function.',
    'meta.access':'Access and personal-data status',
    'meta.legalAct':'Specific national legal act reference',
    'meta.legalActValue':'Pending. Record the specific national act title, number, year/date, relevant article where available, and responsible authority before restricted or personal-data reuse.','meta.permitted':'Permitted use','meta.prohibited':'Prohibited use',
    'meta.quality':'Quality statement','meta.comparability':'Comparability status','meta.interpretation':'Interpretation guidance',
    'meta.decision':'Decision and scenario link','meta.ai':'AI suitability and boundary',
    'meta.aiSuffix':'No move to a higher AI class without a separate written approval record.',
    'meta.provenance':'Evidence and provenance',
    'meta.provenanceValue':'Project sources P2/P4 and written Romanian partner feedback P7 where applicable; exact national evidence reference pending.',
    'meta.validation':'National validation status',
    'meta.validationValue':'not_submitted; validating authority/date: pending; conditions: complete the record-level validation form.',
    'meta.lifecycle':'Lifecycle',
    'meta.lifecycleValue':'Updated for English master v0.13; maintainer assigned at release; next review triggered by national response or material source change.',
    'meta.next':'Next validation action',
    'meta.nextValue':'Confirm original-language national label, source, authority, calculation, territorial availability, interoperability, specific legal act, access, quality, permitted use, evidence reference and named validator.',
    'partners.all':'All partners','partners.europe':'Europe-wide network','partners.brussels':'Brussels, Belgium',
    'partners.more':'Read the full profile','link.newTab':'(opens in a new tab)',
    'dg.hint':'Click a numbered box for details','dg.enlarge':'Enlarge and zoom','dg.showDetails':'show details',
    'dg.closeDetails':'Close details','dg.zoomIn':'Zoom in','dg.zoomOut':'Zoom out','dg.fit':'Fit to screen',
    'dg.close':'Close viewer','dg.select':'Select a numbered box to read what it means.','dg.of':'{i} of {n}',
    'dg.prev':'Previous','dg.next':'Next','dg.all':'Show all items',
    'site.tagline':'Model and Data Index',
    'lang.label':'Language','lang.draft':'Draft translation — under review by the project partners.',
    'lang.toEnglish':'Read the English original','lang.englishOnly':'(English)'
  };

  /* Fields of window.EDUDATA that carry translatable text (others are codes, URLs or filter keys) */
  const DATA_FIELDS={
    principles:'all', core:['concept','status','representation'], extensions:['title','text','status'],
    scenarios:['title','intro','question','evidence','action','outcomes','safeguard'],
    partners:['role','summary','body'],
    records:['concept','definition','source','availability','ai','governance','note'],
    roles:'all', fieldGroups:'all', indexAiClasses:'all', aiClasses:'all', implementation:'all', diagrams:'all',
    recordMeta:['definition','framework','population','unit','aggregation','period','collection','update','format','interop','access','personal','quality','comparability','permitted','prohibited','interpretation','governance'],
    /* decision guide: nested spec (ids such as SCH, DII or record codes stay untranslated) */
    guide:{levels:['name','purpose','coordination','aggregation'],families:['name','data','sources','framework','result'],
      stages:['name','practice'],sourcesNote:'all',confirm:'all',safeguards:'all',followUp:'all',finalAuthority:'all',
      combinationRule:'all',recordNote:'all',workedExample:['text','levelNote'],
      custom:{routes:['name','text'],workedRule:'all',boundary:'all',privacy:'all',memory:'all',definitionTitle:'all',definitionText:'all',
        fields:['label','hint'],
        stages:{purpose:['guidance','missing'],data:['principle','note'],
          sources:['warning','sourceFields','indexTitle','indexText','indexNotes','relevance','gap','gapNote'],
          governance:['warning','hint'],
          safeguards:{items:['name'],notesLabel:'all',triggersLegend:'all',triggers:['name'],escalation:'all',separate:'all',separateLink:'all'},
          decision:['recordTitle','recordText','readinessTitle','readinessNote']},
        options:{source:['name'],role:['name'],safeguard:['name'],aggregated:['name']},
        statuses:'all',record:'all'}}
  };

  const clone=v=>JSON.parse(JSON.stringify(v));
  const BASE=clone(window.EDUDATA||{});
  window.EDUDATA_I18N=window.EDUDATA_I18N||{};

  function merge(base,over){
    if(over===undefined||over===null) return base;
    if(Array.isArray(base)) return base.map((b,i)=>merge(b,Array.isArray(over)?over[i]:undefined));
    if(base&&typeof base==='object'){const out={};for(const k of Object.keys(base))out[k]=merge(base[k],over[k]);return out;}
    return (typeof over==='string'&&over.trim()!=='')?over:base;
  }
  function subset(){
    const out={};
    const take=(v,spec)=>{
      if(spec==='all') return clone(v);
      if(Array.isArray(spec)){
        const pick=item=>{const o={};spec.forEach(f=>{if(item[f]!==undefined&&item[f]!=='')o[f]=clone(item[f]);});return o;};
        return Array.isArray(v)?v.map(pick):(v&&spec.some(f=>f in v))?pick(v):Object.fromEntries(Object.entries(v).map(([k,item])=>[k,pick(item)]));
      }
      const o={};for(const [k,sub] of Object.entries(spec)) if(k in v) o[k]=take(v[k],sub);return o;
    };
    for(const [key,spec] of Object.entries(DATA_FIELDS)) if(key in BASE) out[key]=take(BASE[key],spec);
    return out;
  }

  let lang='en',dict=null,data=clone(BASE);
  const listeners=[];

  /* ---------------------------------------------------------------- strings */
  const fill=(s,vars)=>vars?String(s).replace(/\{(\w+)\}/g,(m,k)=>k in vars?vars[k]:m):s;
  function t(key,vars){
    const v=(dict&&dict.ui&&dict.ui[key])||UI_EN[key]||key;
    return fill(v,vars);
  }
  function plural(base,n){
    let cat='other';
    try{cat=new Intl.PluralRules(LANGS[lang].locale).select(n);}catch(e){}
    const ui=(dict&&dict.ui)||UI_EN;
    const k=[`${base}.${cat}`,`${base}.other`].find(x=>ui[x])||`${base}.other`;
    return t(k,{n});
  }
  const label=(group,value)=>{const k=`${group}.${value}`;return (dict&&dict.ui&&dict.ui[k])||UI_EN[k]||value;};

  /* ---------------------------------------------------------------- page text */
  const SKIP=['script','style','svg','noscript','[data-i18n-skip]','.lang-switch','.draft-notice','.lang-note',
    '#principleList','#coreRows','#coreEvidenceRows','#extensionList','#fieldGroupList','#roleList','#aiClassList','#indexAiList',
    '#partnerGroups','#partnerFilter','#implementationList','#scenarioNav','#scenarioDetail','#guideRoot','#guideSummary','#recordList',
    '#recordDetail','#resultCount','#oecdRecordRows','.dg-hint','.dg-pop','.dg-viewer','.dg-spot'].join(',');
  const TEXT_BLOCK=new Set(['H1','H2','H3','H4','H5','H6','P','LI','TD','TH','DT','DD','FIGCAPTION','CAPTION','LEGEND','OPTION','SUMMARY']);
  const INLINE=new Set(['SPAN','A','STRONG','EM','B','I','SMALL','CODE','LABEL','BUTTON','ABBR','SUP','SUB','MARK']);
  const STRUCT='h1,h2,h3,h4,h5,h6,p,div,ul,ol,li,table,dl,dt,dd,figure,section,article,aside,nav,header,footer,form,select,input,img,details,td,th';
  const ATTRS=['alt','aria-label','placeholder','title'];
  const norm=s=>String(s).replace(/\s+/g,' ').trim();
  const hash=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193);}return 'h'+(h>>>0).toString(36);};
  const isIcon=n=>n.nodeType===1&&(n.classList.contains('ico')||n.tagName==='svg'||n.tagName==='SVG');
  const isBlank=n=>n.nodeType===3&&!n.nodeValue.trim();

  let units=null,attrUnits=null;
  function collect(){
    units=[];attrUnits=[];
    const picked=new Set();
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let n;
    while((n=walker.nextNode())){
      if(!/\p{L}/u.test(n.nodeValue)) continue;
      const start=n.parentElement;
      if(!start||start.closest(SKIP)) continue;
      let pick=null;
      for(let a=start;a&&a!==document.body;a=a.parentElement){
        if(!(TEXT_BLOCK.has(a.tagName)||INLINE.has(a.tagName))) break;
        if(a.querySelector(STRUCT)) break;
        pick=a;
      }
      if(pick&&!picked.has(pick)) picked.add(pick);
    }
    picked.forEach(el=>{
      const nodes=[...el.childNodes];
      let s=0,e=nodes.length;
      while(s<e&&(isIcon(nodes[s])||isBlank(nodes[s])))s++;
      while(e>s&&(isIcon(nodes[e-1])||isBlank(nodes[e-1])))e--;
      const box=document.createElement('div');
      nodes.slice(s,e).forEach(x=>box.appendChild(x.cloneNode(true)));
      const en=box.innerHTML.trim();
      if(!/\p{L}/u.test(box.textContent)) return;
      units.push({el,lead:nodes.slice(0,s),trail:nodes.slice(e),en,key:hash(norm(en)),cur:en});
    });
    document.querySelectorAll('['+ATTRS.join('],[')+']').forEach(el=>{
      if(el.closest(SKIP)) return;
      ATTRS.forEach(at=>{const v=el.getAttribute(at);if(v&&/\p{L}/u.test(v))attrUnits.push({el,at,en:v,key:hash(norm(v))});});
    });
  }
  const missing=new Set();
  function applyDom(){
    if(!units) collect();
    missing.clear();
    const html=(dict&&dict.html)||{},attr=(dict&&dict.attr)||{};
    units.forEach(u=>{
      let text=u.en;
      if(dict){if(html[u.key])text=html[u.key];else missing.add(u.key);}
      if(text===u.cur) return;
      const tpl=document.createElement('template');tpl.innerHTML=text;
      u.el.replaceChildren(...u.lead,tpl.content,...u.trail);
      u.cur=text;
    });
    attrUnits.forEach(u=>{
      let v=u.en;
      if(dict){if(attr[u.key])v=attr[u.key];else missing.add(u.key);}
      u.el.setAttribute(u.at,v);
    });
    if(dict&&missing.size) console.warn(`[i18n] ${lang}: ${missing.size} text(s) not translated yet; showing English.`,[...missing]);
  }

  /* ---------------------------------------------------------------- switching */
  const enMeta={title:document.title,description:document.querySelector('meta[name="description"]')?.content||''};
  function load(l){
    if(window.EDUDATA_I18N[l]) return Promise.resolve(true);
    return new Promise(res=>{
      const s=document.createElement('script');
      s.src=`i18n/${l}.js`;s.onload=()=>res(!!window.EDUDATA_I18N[l]);s.onerror=()=>{console.warn('[i18n] could not load',s.src);res(false);};
      document.head.appendChild(s);
    });
  }
  function save(l){try{localStorage.setItem(STORE_KEY,l);}catch(e){}}
  function stored(){try{return localStorage.getItem(STORE_KEY);}catch(e){return null;}}
  function pickInitial(){
    const q=new URLSearchParams(location.search).get('lang');
    if(q&&LANGS[q]) return q;
    const s=stored(); if(s&&LANGS[s]) return s;
    for(const n of navigator.languages||[navigator.language||'en']){const p=String(n).slice(0,2).toLowerCase();if(LANGS[p])return p;}
    return 'en';
  }
  function updateUrl(){
    const u=new URL(location.href);
    if(lang==='en')u.searchParams.delete('lang');else u.searchParams.set('lang',lang);
    if(u.href!==location.href) history.replaceState(history.state,'',u.href);
  }
  function updateChrome(){
    document.documentElement.lang=LANGS[lang].locale;
    const meta=(dict&&dict.meta)||{};
    const d=document.querySelector('meta[name="description"]');
    if(d) d.content=meta.description||enMeta.description;
    document.querySelectorAll('.lang-list button[data-lang]').forEach(b=>{
      if(b.dataset.lang===lang)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');
    });
    const toggle=document.querySelector('.lang-toggle');
    if(toggle){
      toggle.querySelector('.lang-flag').innerHTML=flag(lang);
      toggle.querySelector('.lang-code').textContent=LANGS[lang].short;
      toggle.setAttribute('aria-label',`${t('lang.label')}: ${LANGS[lang].name}`);
    }
    const notice=document.querySelector('.draft-notice');
    if(notice){
      const show=lang!=='en'&&!(dict&&dict.meta&&dict.meta.reviewed);
      notice.hidden=!show;
      if(show){notice.querySelector('.draft-text').textContent=t('lang.draft');notice.querySelector('.draft-en').textContent=t('lang.toEnglish');}
    }
    document.querySelectorAll('.download-links a').forEach(a=>{
      let note=a.querySelector('.lang-note');
      if(lang==='en'){note&&note.remove();return;}
      if(!note){note=document.createElement('span');note.className='lang-note';a.appendChild(note);}
      note.textContent=' '+t('lang.englishOnly');
    });
  }
  async function setLang(l,{persist=true}={}){
    if(!LANGS[l]) l='en';
    if(l!=='en'&&!(await load(l))) l='en';
    lang=l;dict=l==='en'?null:window.EDUDATA_I18N[l];
    data=merge(clone(BASE),dict&&dict.data);
    applyDom();
    updateChrome();
    if(persist) save(l);
    updateUrl();
    listeners.forEach(fn=>{try{fn(lang);}catch(e){console.error(e);}});
    document.documentElement.classList.remove('i18n-loading');
  }

  const initial=pickInitial();
  if(initial!=='en'){
    document.documentElement.classList.add('i18n-loading');
    load(initial);
    setTimeout(()=>document.documentElement.classList.remove('i18n-loading'),2500);
  }

  /* ---------------------------------------------------------------- language menu */
  const FLAGS={
    en:'<svg viewBox="0 0 60 30" preserveAspectRatio="none"><clipPath id="{id}"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#{id})" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></svg>',
    el:'<svg viewBox="0 0 27 18" preserveAspectRatio="none"><path fill="#0D5EAF" d="M0 0h27v18H0z"/><path fill="#fff" d="M10 2h17v2H10zm0 4h17v2H10zM0 10h27v2H0zm0 4h27v2H0z"/><path fill="#fff" d="M4 0h2v10H4zM0 4h10v2H0z"/></svg>',
    ro:'<svg viewBox="0 0 3 2" preserveAspectRatio="none"><path fill="#002B7F" d="M0 0h1v2H0z"/><path fill="#FCD116" d="M1 0h1v2H1z"/><path fill="#CE1126" d="M2 0h1v2H2z"/></svg>',
    fi:'<svg viewBox="0 0 18 11" preserveAspectRatio="none"><path fill="#fff" d="M0 0h18v11H0z"/><path fill="#002F6C" d="M5 0h3v11H5zM0 4h18v3H0z"/></svg>'
  };
  let flagUid=0;
  const flag=l=>(FLAGS[l]||'').replace(/\{id\}/g,'flag'+(++flagUid));
  function menuEls(){return {box:document.querySelector('.lang-switch'),toggle:document.querySelector('.lang-toggle'),list:document.querySelector('.lang-list')};}
  function openMenu(focusFirst){
    const {toggle,list}=menuEls();if(!list)return;
    list.hidden=false;toggle.setAttribute('aria-expanded','true');
    if(focusFirst)(list.querySelector('[aria-current="true"]')||list.querySelector('button')).focus();
  }
  function closeLangMenu(refocus){
    const {toggle,list}=menuEls();if(!list||list.hidden)return;
    list.hidden=true;toggle.setAttribute('aria-expanded','false');
    if(refocus)toggle.focus();
  }
  document.addEventListener('keydown',e=>{
    const {box,toggle,list}=menuEls();if(!box)return;
    if(e.target===toggle&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();openMenu(true);return;}
    if(list.hidden||!box.contains(e.target))return;
    const items=[...list.querySelectorAll('button')];const i=items.indexOf(document.activeElement);
    if(e.key==='Escape'){e.preventDefault();closeLangMenu(true);}
    else if(e.key==='ArrowDown'){e.preventDefault();items[(i+1)%items.length].focus();}
    else if(e.key==='ArrowUp'){e.preventDefault();items[(i-1+items.length)%items.length].focus();}
    else if(e.key==='Home'){e.preventDefault();items[0].focus();}
    else if(e.key==='End'){e.preventDefault();items[items.length-1].focus();}
    else if(e.key==='Tab'){closeLangMenu(false);}
  });
  document.addEventListener('click',e=>{
    const tg=e.target.closest('.lang-toggle');
    if(tg){const {list}=menuEls();if(list.hidden)openMenu(false);else closeLangMenu(false);return;}
    const b=e.target.closest('.lang-list button[data-lang]');
    if(b){closeLangMenu(true);setLang(b.dataset.lang);return;}
    if(!e.target.closest('.lang-switch'))closeLangMenu(false);
    const en=e.target.closest('.draft-en');
    if(en){e.preventDefault();setLang('en');}
  });
  document.addEventListener('DOMContentLoaded',()=>{
    document.querySelectorAll('.lang-flag[data-flag]').forEach(el=>{el.innerHTML=flag(el.dataset.flag);});
    collect();
    const fromLink=new URLSearchParams(location.search).has('lang');
    if(initial!=='en') setLang(initial,{persist:fromLink}); else {updateChrome();if(fromLink)save('en');}
  });

  window.I18N={
    t,plural,label,
    /* Decision-guide configuration text (data/EDUDATA_decision_guide_configuration_v0.15.json): translation of an
       English display string from i18n/src/<lang>.json → "config", keyed like page text; null when untranslated */
    cfgText:en=>{const c=dict&&dict.config;return c?c[hash(norm(en))]||null:null;},
    data:()=>data,
    lang:()=>lang,
    langs:LANGS,
    onChange:fn=>listeners.push(fn),
    setLang,
    /* used by tools/i18n_dump.mjs to produce i18n/src/en.json */
    dump(){
      if(!units) collect();
      const html={},attr={};
      units.forEach(u=>{html[u.key]=u.en;});
      attrUnits.forEach(u=>{attr[u.key]=u.en;});
      return {meta:{reviewed:true,title:enMeta.title,description:enMeta.description},ui:UI_EN,html,attr,data:subset()};
    }
  };
})();
