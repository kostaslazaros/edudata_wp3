(()=>{
  'use strict';
  const data=window.EDUDATA;
  const $=(selector,root=document)=>root.querySelector(selector);
  const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
  const esc=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
  const tabs=['home','model','index','scenarios','governance','resources','partners'];
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let currentTab='';

  /* ------------------------------------------------------------------
     Icon set — 24px line icons drawn locally (no external requests,
     no tracking). Style follows the open Lucide line-icon idiom (ISC).
     All icons are decorative and hidden from assistive technology.
  ------------------------------------------------------------------ */
  const ICONS={
    home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    layers:'<path d="m12 2.5 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 16.5 9 5 9-5"/>',
    database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    signpost:'<path d="M12 3v18"/><path d="M5 5.5h11l3 2.5-3 2.5H5z"/><path d="M19 13H8l-3 2.5L8 18h11z"/>',
    shield:'<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z"/>',
    shieldCheck:'<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    file:'<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6M9 9h2"/>',
    users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18 14.3c2.1.7 3.5 2.8 3.5 5.7"/>',
    userCheck:'<circle cx="10" cy="8" r="4"/><path d="M3 21c0-3.9 3.1-7 7-7 1.4 0 2.6.4 3.7 1"/><path d="m15.5 18.5 2 2 4-4"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    graduation:'<path d="M2 9.5 12 5l10 4.5-10 4.5z"/><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5"/><path d="M22 9.5V15"/>',
    filter:'<path d="M3 4.5h18l-7 8.2V19l-4 2v-8.3z"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    badge:'<path d="M12 2.8l2.3 1.7 2.8-.1.9 2.7 2.3 1.6-.9 2.7.9 2.7-2.3 1.6-.9 2.7-2.8-.1L12 21.2l-2.3-1.7-2.8.1-.9-2.7-2.3-1.6.9-2.7-.9-2.7 2.3-1.6.9-2.7 2.8.1z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
    lock:'<rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5v-3a4 4 0 0 1 8 0v3"/><path d="M12 15v2.5"/>',
    access:'<circle cx="12" cy="4.5" r="1.8"/><path d="M4.5 8.5 12 10l7.5-1.5"/><path d="M12 10v4.5L8.5 21"/><path d="m12 14.5 3.5 6.5"/>',
    refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3.5V8h4.5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20.5V16h-4.5"/>',
    archive:'<rect x="3" y="4" width="18" height="4.5" rx="1"/><path d="M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5"/><path d="M10 12.5h4"/>',
    school:'<path d="M3 21h18"/><path d="M5 21V10l7-5 7 5v11"/><path d="M10 21v-5h4v5"/><circle cx="12" cy="11" r="1.6"/>',
    chart:'<path d="M4 20h16"/><rect x="5.5" y="11" width="3" height="7" rx=".6"/><rect x="10.5" y="6" width="3" height="12" rx=".6"/><rect x="15.5" y="13.5" width="3" height="4.5" rx=".6"/>',
    cpu:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
    landmark:'<path d="M3 21h18"/><path d="M12 3 3.5 8v2h17V8z"/><path d="M6 10v8M10 10v8M14 10v8M18 10v8"/><path d="M4 18h16"/>',
    scale:'<path d="M12 3v18"/><path d="M7 21h10"/><path d="M4 7h16"/><path d="m6.5 7-3 7a3 3 0 0 0 6 0z"/><path d="m17.5 7-3 7a3 3 0 0 0 6 0z"/>',
    network:'<rect x="9" y="2.5" width="6" height="5" rx="1"/><rect x="2.5" y="16.5" width="6" height="5" rx="1"/><rect x="15.5" y="16.5" width="6" height="5" rx="1"/><path d="M12 7.5V12M5.5 16.5V12h13v4.5"/>',
    book:'<path d="M3 5.5c3-1.3 6-1.3 9 .7 3-2 6-2 9-.7V19c-3-1.3-6-1.3-9 .7-3-2-6-2-9-.7z"/><path d="M12 6.2v13.5"/>',
    server:'<rect x="3.5" y="3.5" width="17" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="17" height="7" rx="1.5"/><path d="M7.5 7h.01M7.5 17h.01"/>',
    arrow:'<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    download:'<path d="M12 3.5v12"/><path d="m7 10.5 5 5 5-5"/><path d="M4 20.5h16"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.5-4.5"/>',
    alert:'<path d="M10.3 3.9 2.4 17.6a2 2 0 0 0 1.7 2.9h15.8a2 2 0 0 0 1.7-2.9L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4M12 17h.01"/>',
    ban:'<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
    checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8 5.4-5.5"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8h.01"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    x:'<path d="M6 6l12 12M18 6 6 18"/>',
    sparkles:'<path d="m12 3.5 1.8 4.7 4.7 1.8-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.8z"/><path d="m18.5 15.5.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    zap:'<path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z"/>',
    trend:'<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    clock:'<path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3 4v4.5h4.5"/><path d="M12 7.5V12l3 2"/>',
    idCard:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16c.6-1.5 1.8-2.3 3.2-2.3s2.6.8 3.2 2.3"/><path d="M14.5 10h4M14.5 13.5h3"/>',
    sigma:'<path d="M18 5H6.5l6 7-6 7H18"/>',
    key:'<circle cx="7.5" cy="15.5" r="4"/><path d="m10.4 12.6 9.1-9.1"/><path d="m16.5 6.5 3 3M14 9l2 2"/>',
    flask:'<path d="M9.5 3h5M10 3v6.2L4.6 18.4A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.4-2.6L14 9.2V3"/><path d="M7 15h10"/>',
    bot:'<rect x="4" y="8" width="16" height="12" rx="2.5"/><path d="M12 8V5"/><circle cx="12" cy="4" r="1"/><path d="M9 13.5v1M15 13.5v1"/><path d="M2 13v3M22 13v3"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    translate:'<path d="M4 5h9M8.5 3v2"/><path d="M11 5c-.8 4-3.5 7-7 8.5"/><path d="M6 8.5c1 2 2.8 3.6 5 4.5"/><path d="m12.5 21 4-9 4 9"/><path d="M14 17.5h5"/>',
    rocket:'<path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9S5.8 14.3 5 15z"/><path d="m12 15-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
    pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    link:'<path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>',
    tag:'<path d="M3 12V4.5A1.5 1.5 0 0 1 4.5 3H12l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
    monitor:'<rect x="3" y="4" width="18" height="12.5" rx="1.5"/><path d="M8 20.5h8M12 16.5v4"/>',
    pencil:'<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/><path d="m14.5 5.5 3 3"/>'
  };
  const svg=(name,cls='')=>ICONS[name]?`<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`:'';
  const ico=(name,cls='')=>`<span class="ico ${cls}" aria-hidden="true">${svg(name)}</span>`;
  function hydrateIcons(root=document){
    $$('[data-icon]',root).forEach(el=>{if(!el.firstElementChild)el.innerHTML=svg(el.dataset.icon)});
    $$('[data-art-icon]',root).forEach(el=>{el.innerHTML=ICONS[el.dataset.artIcon]||''});
  }

  const principleIcons=['target','graduation','filter','userCheck','globe','badge','lock','access','refresh','archive'];
  const domainIcons={Students:'graduation',Performance:'trend',Teachers:'users',Infrastructure:'server','Cross-domain':'layers'};
  const fieldIcons=['idCard','sigma','database','shield','badge','target','sparkles','clock'];
  const roleIcons=['userCheck','key','book','badge','chart','server','scale','tag'];
  const aiIcons=['book','chart','userCheck','alert','ban'];
  const implementationIcons=['pencil','badge','translate','rocket','refresh'];
  const gateIcons=['target','filter','scale','users','lock','userCheck','alert','bot','access','archive'];

  /* ------------------------------------------------------------------ Routing (unchanged behaviour) */
  function tabFromHash(){
    const hash=(location.hash||'#home').slice(1);
    if(tabs.includes(hash)) return hash;
    const prefix=tabs.find(tab=>hash===tab||hash.startsWith(tab+'-'));
    return prefix||'home';
  }

  function showTab(tab,{scroll=true}={}){
    const valid=tabs.includes(tab)?tab:'home';
    $$('[data-tab-page]').forEach(page=>{
      const active=page.id===valid;
      page.hidden=!active;
      page.setAttribute('aria-hidden',String(!active));
    });
    $$('[data-tab-link]').forEach(link=>{
      const active=link.dataset.tabLink===valid;
      link.classList.toggle('active',active);
      if(link.getAttribute('role')==='tab') link.setAttribute('aria-selected',String(active));
    });
    closeMenu();
    if(scroll && currentTab!==valid) window.scrollTo({top:0,behavior:'instant'});
    currentTab=valid;
    updateTitle();
    requestAnimationFrame(()=>{observeReveals($('#'+valid));updateLocalNav();updateProgress();moveSubtabIndicator();});
  }

  function updateTitle(){
    const h=currentTab&&currentTab!=='home'?$('#'+currentTab+' h1')?.textContent.trim():'';
    document.title=h?`${h} — EDUDATA`:'EDUDATA — '+(window.I18N?I18N.t('site.tagline'):'Model and Data Index');
  }

  function routeFromLocation(){
    const tab=tabFromHash();
    const exact=tabs.includes((location.hash||'#home').slice(1));
    showTab(tab,{scroll:exact});
    if(!exact){
      requestAnimationFrame(()=>{
        const target=$(location.hash);
        if(target) target.scrollIntoView({block:'start'});
      });
    }
  }

  $$('[data-tab-link]').forEach(link=>link.addEventListener('click',event=>{
    const tab=link.dataset.tabLink;
    if(!tab) return;
    event.preventDefault();
    if(location.hash==='#'+tab){showTab(tab);window.scrollTo({top:0,behavior:'smooth'});}else location.hash=tab;
  }));
  window.addEventListener('hashchange',routeFromLocation);

  const menuButton=$('#menuButton');
  const primaryNav=$('#primaryNav');
  function closeMenu(){
    primaryNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
    document.body.classList.remove('nav-open');
  }
  menuButton.addEventListener('click',()=>{
    const open=primaryNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(open));
    document.body.classList.toggle('nav-open',open);
  });
  window.addEventListener('resize',()=>{if(innerWidth>820)closeMenu();moveSubtabIndicator();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&primaryNav.classList.contains('open')){closeMenu();menuButton.focus();}});

  /* ------------------------------------------------------------------ Data-driven content (re-rendered when the language changes) */
  const I18N=window.I18N||{t:k=>k,plural:(b,n)=>String(n),label:(g,v)=>v,data:()=>window.EDUDATA,onChange:()=>{}};
  const t=I18N.t, lbl=I18N.label;
  const D=()=>I18N.data();
  const oecdText=codes=>(codes||[]).map(c=>lbl('oecd',c)).join(', ');
  const BASE_CORE=data.core.map(item=>item.status);
  let partnerCountry='All';

  function renderStatic(){
    const d=D();
    $('#principleList').innerHTML=d.principles.map(([name,text],i)=>`<li>${ico(principleIcons[i]||'checkCircle','tile')}<div><h3>${esc(name)}</h3><p>${esc(text)}</p></div></li>`).join('');
    $('#coreRows').innerHTML=d.core.map((item,i)=>{
      const state=/Ready/.test(BASE_CORE[i])?'is-ready':'is-conditional';
      return `<tr><td><span class="domain-cell">${ico(domainIcons[item.domain]||'layers')}${esc(lbl('domain',item.domain))}</span></td><td>${esc(item.concept)}</td><td class="status"><span class="status-badge ${state}">${esc(item.status)}</span></td><td>${esc(item.representation)}</td></tr>`;
    }).join('');
    const oecdRows=$('#oecdRecordRows');
    if(oecdRows) oecdRows.innerHTML=d.records.filter(r=>r.oecd).map(r=>`<tr><td><span class="record-id">${esc(r.id)}</span></td><td>${esc(r.concept)}</td><td>${esc(oecdText(r.oecd))}</td></tr>`).join('');
    const evidenceRows=$('#coreEvidenceRows');
    if(evidenceRows){
      const cell=`<td><span class="evidence-cell">${ico('info')}<span>${esc(t('evidence.thematic'))}<small>${esc(t('evidence.pending'))}</small></span></span></td>`;
      const cellRo=`<td><span class="evidence-cell">${ico('info')}<span>${esc(t('evidence.thematicRo'))}<small>${esc(t('evidence.pendingRo'))}</small></span></span></td>`; // D3.1 v0.13 Annex H
      evidenceRows.innerHTML=d.core.map((item,i)=>{
        const state=/Ready/.test(BASE_CORE[i])?'is-ready':'is-conditional';
        return `<tr><td>${esc(item.concept)}</td><td class="status"><span class="status-badge ${state}">${esc(item.status)}</span></td>${cell}${cell}${cellRo}${cell}</tr>`;
      }).join('');
    }
    $('#extensionList').innerHTML=d.extensions.map(item=>`<article class="extension-item"><div class="extension-country">${ico('pin')}${esc(lbl('country',item.country))}</div><div><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p><p class="extension-status">${ico('clock')}${esc(item.status)}</p></div></article>`).join('');
    $('#fieldGroupList').innerHTML=d.fieldGroups.map(([name,text],i)=>`<div>${ico(fieldIcons[i]||'layers','tile')}<h3>${esc(name)}</h3><p>${esc(text)}</p></div>`).join('');
    $('#roleList').innerHTML=d.roles.map(([name,text,where],i)=>`<div>${ico(roleIcons[i]||'userCheck','tile')}<h3>${esc(name)}</h3><p>${esc(text)}</p>${where?`<p class="role-where">${ico('pin')}${esc(where)}</p>`:''}</div>`).join('');
    const meter=i=>`<span class="ai-meter" aria-hidden="true">${[0,1,2,3,4].map(n=>`<i class="${n<=i?'on':''}"></i>`).join('')}</span>`;
    $('#aiClassList').innerHTML=d.aiClasses.map(([name,text],i)=>`<div class="ai-level-${i}">${ico(aiIcons[i]||'sparkles','tile')}<h3>${esc(name)}</h3><p>${esc(text)}</p>${meter(i)}</div>`).join('');
    const indexAiList=$('#indexAiList');
    if(indexAiList&&d.indexAiClasses) indexAiList.innerHTML=d.indexAiClasses.map(([name,text],i)=>`<div class="ai-level-${i}">${ico(['ban','chart','userCheck','flask','bot'][i],'tile')}<h3>${esc(name)}</h3><p>${esc(text)}</p>${meter(i)}</div>`).join('');
    $('#implementationList').innerHTML=d.implementation.map(([number,name,text,evidence],i)=>`<li><span>${esc(number)}</span>${ico(implementationIcons[i]||'checkCircle','tile')}<h3>${esc(name)}</h3><p>${esc(text)}</p>${evidence?`<p class="impl-evidence"><strong>${esc(t('impl.evidence'))}</strong> ${esc(evidence)}</p>`:''}</li>`).join('');
    renderPartners();
  }

  /* ------------------------------------------------------------------ Partners */
  const partnerGroups=$('#partnerGroups');
  const partnerFilter=$('#partnerFilter');
  function renderPartners(){
    const d=D();
    if(!partnerGroups||!d.partners) return;
    const order=['Greece','Cyprus','Romania','Finland','Belgium'];
    const countries=order.filter(c=>d.partners.some(p=>p.country===c));
    const label=c=>c==='Belgium'?t('partners.europe'):lbl('country',c);
    const body=blocks=>blocks.map(([k,v])=>k==='ul'?`<ul>${v.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:`<p>${esc(v)}</p>`).join('');
    const host=url=>url.replace(/^https?:\/\//,'').replace(/\/$/,'');
    const openNames=new Set($$('.partner-more[open]',partnerGroups).map(x=>x.closest('.partner-card').dataset.partner));
    const card=p=>`<article class="partner-card" data-partner="${esc(p.short)}">
        <div class="partner-head">${ico(p.icon||'users','partner-mono')}
          <div><h3>${esc(p.short)}</h3>${p.name!==p.short?`<p class="partner-name">${esc(p.name)}</p>`:''}</div></div>
        <p class="partner-meta">${ico('pin')}${esc(p.country==='Belgium'?t('partners.brussels'):lbl('country',p.country))}</p>
        ${p.role?`<p class="partner-role">${ico('badge')}${esc(p.role)}</p>`:''}
        <p class="partner-summary">${esc(p.summary)}</p>
        <details class="partner-more"${openNames.has(p.short)?' open':''}><summary>${esc(t('partners.more'))}</summary>${body(p.body)}</details>
        <a class="partner-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${ico('link')}${esc(host(p.url))}<span class="visually-hidden"> ${esc(t('link.newTab'))}</span></a>
      </article>`;
    partnerGroups.innerHTML=countries.map(c=>`<section class="partner-group" data-country="${esc(c)}" aria-labelledby="pg-${esc(c)}"${partnerCountry==='All'||partnerCountry===c?'':' hidden'}>
        <h2 id="pg-${esc(c)}">${esc(label(c))}<span>${d.partners.filter(p=>p.country===c).length}</span></h2>
        <div class="partner-grid">${d.partners.filter(p=>p.country===c).map(card).join('')}</div></section>`).join('');
    partnerFilter.innerHTML=['All',...countries].map(c=>`<button type="button" aria-pressed="${c===partnerCountry}" data-country="${esc(c)}">${esc(c==='All'?t('partners.all'):label(c))}</button>`).join('');
  }
  if(partnerFilter) partnerFilter.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    partnerCountry=b.dataset.country;
    $$('button',partnerFilter).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    $$('.partner-group',partnerGroups).forEach(g=>{g.hidden=!(partnerCountry==='All'||g.dataset.country===partnerCountry);});
  });

  renderStatic();
  $$('.safeguard-checks ol:not(.validation-steps) li').forEach((li,i)=>li.insertAdjacentHTML('afterbegin',ico(gateIcons[i]||'checkCircle','gate-ico')));
  $$('.validation-steps li').forEach((li,i)=>li.insertAdjacentHTML('afterbegin',ico(['book','database','shield','badge','scale','target','sparkles','clock'][i]||'checkCircle','gate-ico')));

  /* ------------------------------------------------------------------ Evidence sub-tabs with sliding indicator */
  const evidenceButtons=$$('[data-evidence-view]');
  const subtabIndicator=$('.subtab-indicator');
  function moveSubtabIndicator(){
    const active=$('.subtab.active');
    if(!subtabIndicator||!active||!active.offsetParent) return;
    active.parentElement.classList.add('has-indicator');
    subtabIndicator.style.width=active.offsetWidth+'px';
    subtabIndicator.style.transform=`translateX(${active.offsetLeft}px)`;
  }
  evidenceButtons.forEach(button=>button.addEventListener('click',()=>{
    const view=button.dataset.evidenceView;
    evidenceButtons.forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-selected',String(active));});
    $('#corePanel').hidden=view!=='core';
    $('#extensionsPanel').hidden=view!=='extensions';
    moveSubtabIndicator();
  }));

  /* ------------------------------------------------------------------ Decision guide (Decision Scenarios tab)
     Level -> scenario family -> generated combination (e.g. DII-REG) -> six fixed stages.
     Content comes only from data.guide (D3.1 v0.10 Tables 5, 12-29); nothing is generated beyond joining
     the approved family and level texts. No data are sent or stored. */
  function replay(el,cls='swap'){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);}
  const guideRoot=$('#guideRoot');
  const guideSummary=$('#guideSummary');
  const levelIcons={SCH:'school',REG:'pin',NAT:'landmark',EU:'globe'};
  const familyIcons={TPD:'graduation',DII:'server',DIN:'access',AIT:'bot'};
  const stageIcons=['target','database','search','userCheck','shield','badge'];
  /* route: null (entry screen) | 'example' (sixteen worked examples) | 'custom' (Define another decision) */
  const guide={route:null,level:null,family:null,stage:0,reached:0};
  const G=()=>D().guide;
  const comboId=(f,l)=>`${f}-${l}`;
  const findLevel=id=>G().levels.find(x=>x.id===id);
  const findFamily=id=>G().families.find(x=>x.id===id);
  const linkedRecords=id=>D().records.filter(r=>r.scenarios.includes(id));

  function guideStageBody(i,fam,lev,id){
    const g=G();
    const list=items=>`<ul class="guide-list">${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
    const block=(label,html,cls='')=>`<div class="guide-block ${cls}"><h4>${esc(label)}</h4>${html}</div>`;
    switch(g.stages[i].id){
      case 'purpose': return block(t('guide.purposeFor',{level:lev.name}),`<p class="guide-lead">${esc(lev.purpose)}</p>`)+
          (fam.oecd?block(t('guide.oecd'),`<p>${esc(oecdText(fam.oecd))}.</p><p class="guide-note">${ico('info')}${esc(t('guide.oecdNote'))}</p>`):'');
      case 'data': {
        const recs=linkedRecords(id);
        const ex=g.workedExample&&g.workedExample.families.includes(fam.id)?D().records.find(r=>r.id===g.workedExample.record):null;
        return block(t('guide.data'),list(fam.data))+
          block(t('guide.framework'),`<p>${esc(fam.framework)}</p>`)+
          block(t('guide.records',{id}),recs.length?`<ul class="guide-records">${recs.map(r=>`<li><a href="#index-record-${esc(r.id)}"><span class="record-id">${esc(r.id)}</span>${esc(r.concept)}</a></li>`).join('')}</ul><p class="guide-note">${ico('info')}${esc(g.recordNote)}</p>`:`<p>${esc(t('guide.noRecords'))}</p>`)+
          (ex?block(t('guide.worked'),`<p>${esc(g.workedExample.text)}</p><p>${esc(g.workedExample.levelNote)}</p><p><a href="#index-record-${esc(ex.id)}">${esc(t('guide.openRecord',{id:ex.id}))}</a></p>`,'guide-example'):'');
      }
      case 'sources': return `<p class="guide-callout">${ico('alert')}<span>${esc(g.sourcesNote)}</span></p>`+
          block(t('guide.sources'),list(fam.sources))+
          block(t('guide.aggregation'),`<p>${esc(lev.aggregation)}</p>`,lev.id==='SCH'?'':'guide-emph');
      case 'governance': return block(t('guide.coordination'),`<p class="guide-lead">${esc(lev.coordination)}</p>`)+
          `<p class="guide-callout">${ico('alert')}<span>${esc(g.confirm)}</span></p>`;
      case 'safeguards': return block(t('guide.safeguards'),`<ul class="guide-list guide-checks">${g.safeguards.map(x=>`<li>${ico('shieldCheck')}<span>${esc(x)}</span></li>`).join('')}</ul>`)+
          `<p class="guide-note">${ico('info')}${esc(t('guide.safeguardsCommon'))}</p>`;
      case 'decision': return block(t('guide.result'),`<p class="guide-lead">${esc(fam.result)}</p>`)+
          block(t('guide.followUp'),`<p>${esc(g.followUp)}</p>`)+
          `<p class="guide-authority">${ico('landmark')}<strong>${esc(g.finalAuthority)}</strong></p>`+
          `<dl class="guide-recap"><div><dt>${esc(t('guide.level'))}</dt><dd>${esc(lev.name)} (${esc(lev.id)})</dd></div><div><dt>${esc(t('guide.family'))}</dt><dd>${esc(fam.name)} (${esc(fam.id)})</dd></div><div><dt>${esc(t('guide.combination'))}</dt><dd>${esc(id)}</dd></div></dl>`;
    }
    return '';
  }

  /* Entry screen (D3.1 v0.11 Table 5A): two routes into the same six-stage method */
  function renderRouteChoice(){
    const c=G().custom;
    const card=(id,icon)=>`<label class="guide-option guide-route">
        <input type="radio" name="guide-route" value="${id}"${guide.route===id?' checked':''}>
        <span class="guide-option-box">${ico(icon,'guide-option-ico')}<span><b>${esc(c.routes[id].name)}</b><span class="guide-route-text">${esc(c.routes[id].text)}</span></span></span></label>`;
    return `<fieldset class="guide-choice guide-routes${guide.route?' is-done':''}" id="guide-routes">
      <legend><span class="guide-no" aria-hidden="true">${guide.route?svg('checkCircle'):'?'}</span>${esc(t('guide.routeLegend'))}</legend>
      <div class="guide-options">${card('example','book')}${card('custom','pencil')}</div>
    </fieldset>`;
  }

  function renderGuide({focus=null,announce=false}={}){
    if(!guideRoot) return;
    const body=guide.route==='example'?renderExample(announce):guide.route==='custom'?renderCustom(announce):'';
    guideRoot.innerHTML=renderRouteChoice()+body;
    if(focus) (typeof focus==='string'?$(focus,guideRoot):focus)?.focus({preventScroll:false});
    paintTree();
  }

  /* Tree connectors for the worked-example route. On wide screens (one row of nodes per tier) curved SVG links are drawn
     from each parent to its children; the chosen path is "lit" and draws itself in once. Narrow screens use the
     CSS-only indented tree, so nothing is measured there. Decorative only (aria-hidden). */
  const treeWide=window.matchMedia('(min-width:1101px)');
  let treeObserver=null, litBefore=new Set();
  function paintTree(){
    treeObserver?.disconnect();
    const canvas=guideRoot&&$('.dtree-canvas',guideRoot);
    if(!canvas){litBefore=new Set();return;}
    const links=$('.dtree-links',canvas);
    let drawnSize='';
    const draw=()=>{
      if(!canvas.isConnected) return;
      if(!treeWide.matches||!canvas.offsetWidth){links.innerHTML='';drawnSize='';return;}
      const box=canvas.getBoundingClientRect();
      drawnSize=`${box.width}x${box.height}`;
      const at=el=>{const r=el.getBoundingClientRect();return {x:r.left-box.left+r.width/2,top:r.top-box.top,bottom:r.bottom-box.top};};
      const node=key=>$(`[data-node="${key}"]`,canvas);
      const out=[], lit=new Set();
      let fresh=0;
      /* stem straight down from the parent, then an S-curve across the band just above the child */
      const link=(from,to,key,isLit)=>{
        if(!from||!to) return;
        const a=at(from), b=at(to), band=Math.min(34,(b.top-a.bottom)/2), y=b.top-band;
        const d=`M${a.x} ${a.bottom}V${y}C${a.x} ${y+band*.75} ${b.x} ${b.top-band*.75} ${b.x} ${b.top}`;
        const isNew=isLit&&!litBefore.has(key);
        if(isLit) lit.add(key);
        /* newly lit segments draw in one after another, root first */
        out.push(`<path d="${d}" class="${isLit?'is-lit':'is-dim'}${isNew?' is-draw':''}"${isNew?` pathLength="1" style="animation-delay:${(fresh++)*.22}s"`:''}/>`);
      };
      const root=node('root'), lev=guide.level&&node('L-'+guide.level), fam=guide.family&&node('F-'+guide.family);
      G().levels.forEach(l=>link(root,node('L-'+l.id),'R>'+l.id,l.id===guide.level));
      if(lev) G().families.forEach(f=>link(lev,node('F-'+f.id),guide.level+'>'+f.id,f.id===guide.family));
      if(lev&&fam) link(fam,node('leaf'),guide.level+'>'+guide.family+'>leaf',true);
      /* lit paths are drawn last so they sit on top of the dimmed ones */
      out.sort((x,y)=>x.includes('is-lit')-y.includes('is-lit'));
      links.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);
      links.innerHTML=out.join('');
      litBefore=lit;
    };
    draw();
    /* redraw only when the canvas really changes size (fonts loading, window resize, tab becoming visible),
       so the one-off draw-in animation is not restarted */
    treeObserver=new ResizeObserver(()=>requestAnimationFrame(()=>{
      const r=canvas.getBoundingClientRect();
      if(`${r.width}x${r.height}`!==drawnSize) draw();
    }));
    treeObserver.observe(canvas);
  }
  treeWide.addEventListener('change',()=>paintTree());

  /* Route A: the sixteen worked examples (approved content, unchanged) */
  function renderExample(announce){
    const g=G();
    const lev=findLevel(guide.level), fam=findFamily(guide.family);
    const id=lev&&fam?comboId(fam.id,lev.id):'';
    /* Drawn as a decision tree: root -> four level nodes -> four family nodes -> combination leaf.
       The nodes are still the same radio inputs; the connectors are painted afterwards by paintTree(). */
    const option=(group,item,icons,checked,disabled)=>`<label class="guide-option dtree-node" data-node="${group==='level'?'L':'F'}-${esc(item.id)}">
        <input type="radio" name="guide-${group}" value="${esc(item.id)}"${checked?' checked':''}${disabled?' disabled':''}>
        <span class="guide-option-box">${ico(icons[item.id]||'signpost','guide-option-ico')}<span><b>${esc(item.name)}</b><small>${esc(item.id)}</small></span></span></label>`;
    const choose=`<div class="guide-tree dtree${id?' has-journey':''}">
      <div class="guide-tree-head"><p class="guide-branch-label">${esc(t('guide.workedLabel'))}</p><p class="guide-branch-text">${esc(g.custom.workedRule)}</p></div>
      <div class="dtree-canvas">
      <svg class="dtree-links" aria-hidden="true" focusable="false"></svg>
      <p class="dtree-root" data-node="root" aria-hidden="true">${ico('signpost')}<span>${esc(t('guide.tree.root'))}</span></p>
      <fieldset class="guide-choice dtree-tier${lev?' is-done':''}">
        <legend><span class="guide-no" aria-hidden="true">${lev?svg('checkCircle'):'1'}</span>${esc(t('guide.chooseLevel'))}</legend>
        <div class="guide-options dtree-nodes">${g.levels.map(l=>option('level',l,levelIcons,l.id===guide.level,false)).join('')}</div>
      </fieldset>
      <fieldset class="guide-choice dtree-tier${fam?' is-done':''}"${lev?'':' disabled'}>
        <legend><span class="guide-no" aria-hidden="true">${fam?svg('checkCircle'):'2'}</span>${esc(t('guide.chooseFamily'))}</legend>
        ${lev?'':`<p class="guide-hint">${esc(t('guide.levelFirst'))}</p>`}
        <div class="guide-options dtree-nodes">${g.families.map(f=>option('family',f,familyIcons,f.id===guide.family,!lev)).join('')}</div>
      </fieldset>
      <div class="guide-branch dtree-leaf${id?' is-ready':''}" data-node="leaf" role="status">${id?`
        <p class="guide-branch-label"><span class="dtree-diamond" aria-hidden="true"></span>${esc(t('guide.generated'))}</p>
        <p class="guide-path"><span>${ico(levelIcons[lev.id])}${esc(lev.name)}</span><span class="guide-arrow" aria-hidden="true">${svg('arrow')}</span><span>${ico(familyIcons[fam.id])}${esc(fam.name)}</span><span class="guide-arrow" aria-hidden="true">${svg('arrow')}</span><strong class="guide-id">${esc(id)}</strong></p>
        <p class="guide-branch-text">${esc(t('guide.pathText',{n:g.stages.length}))}</p>`
        :`<p class="guide-branch-empty"><span class="dtree-diamond is-empty" aria-hidden="true"></span>${esc(t('guide.pending'))}</p>`}</div>
      </div>
    </div>`;
    let journey='';
    if(id){
      const s=guide.stage, n=g.stages.length, stage=g.stages[s];
      const state=i=>i===s?'current':(i<=guide.reached?'done':'todo');
      const steps=g.stages.map((st,i)=>`<li class="is-${state(i)}"><button type="button" data-stage="${i}"${i===s?' aria-current="step"':''}>
          <span class="guide-dot" aria-hidden="true">${state(i)==='done'?svg('checkCircle'):i+1}</span>
          <span class="guide-step-name">${esc(st.name)}</span>
          <span class="guide-step-state">${esc(t('guide.state.'+state(i)))}</span></button></li>`).join('');
      journey=`<div class="guide-journey">
        <nav class="guide-stepper" aria-label="${esc(t('guide.stagesLabel',{id}))}"><ol>${steps}</ol></nav>
        <section class="guide-stage" aria-labelledby="guide-stage-title">
          <p class="guide-stage-meta"><span class="guide-id">${esc(id)}</span>${esc(t('guide.stageOf',{i:s+1,n}))}</p>
          <h3 id="guide-stage-title" tabindex="-1">${ico(stageIcons[s]||'signpost','guide-stage-ico')}${esc(stage.name)}</h3>
          <p class="guide-practice"><strong>${esc(t('guide.practice'))}</strong> ${esc(stage.practice)}</p>
          <div class="guide-stage-body">${guideStageBody(s,fam,lev,id)}</div>
          <div class="guide-controls">
            <button type="button" class="button secondary" data-guide="prev"${s===0?' disabled':''}><span class="ico guide-back" aria-hidden="true">${svg('arrow')}</span>${esc(t('guide.prev'))}</button>
            ${s<n-1?`<button type="button" class="button primary" data-guide="next">${esc(t('guide.next',{name:g.stages[s+1].name}))}${ico('arrow')}</button>`:''}
            <span class="guide-controls-aside">
              <button type="button" class="guide-link" data-guide="change">${ico('pencil')}${esc(t('guide.change'))}</button>
              <button type="button" class="guide-link" data-guide="restart">${ico('refresh')}${esc(t('guide.restart'))}</button>
              <button type="button" class="guide-link" data-guide="routes">${ico('signpost')}${esc(t('guide.routeChange'))}</button>
            </span>
          </div>
          <p class="visually-hidden" aria-live="polite">${announce?esc(t('guide.announce',{id,i:s+1,n,name:stage.name})):''}</p>
        </section>
      </div>`;
    }
    return choose+journey;
  }

  function setGuideStage(i,focus){
    const n=G().stages.length;
    guide.stage=Math.max(0,Math.min(n-1,i));
    guide.reached=Math.max(guide.reached,guide.stage);
    renderGuide({focus,announce:true});
    if(guideRoot.querySelector('.guide-stage-body')) replay($('.guide-stage',guideRoot));
  }
  function setGuideCombination(level,family){
    const changed=level!==guide.level||family!==guide.family;
    guide.level=level;guide.family=family;
    if(changed){guide.stage=0;guide.reached=0;}
  }

  /* ------------------------------------------------------------------ Route B: "Define another decision"
     D3.1 v0.11 Section 4.2 (Table 5B) and D3.2 v0.11 Table 2A. The form is rendered from data.guide.custom.
     Everything shown comes from the user's own entries: no content, dataset or outcome is suggested or inferred.
     The case lives only in this page's memory (no storage, no transmission); Print / save as PDF keeps the record. */
  const blankCustom=()=>({started:false,stage:0,reached:0,v:{},sources:[],records:[],rel:{},sg:{},sgNotes:{},trig:{},oecd:{},gap:false,query:''});
  let custom=blankCustom();
  const C=()=>G().custom;
  const filled=x=>String(x==null?'':x).trim()!=='';
  const optName=(set,id)=>((C().options[set]||[]).find(o=>o.id===id)||{}).name||t('guide.c.notRecorded');
  const customHasEntries=()=>Object.values(custom.v).some(filled)||custom.sources.some(s=>Object.values(s).some(filled))||
    custom.records.length>0||Object.keys(custom.sg).length>0||Object.values(custom.sgNotes).some(filled)||Object.values(custom.trig).some(Boolean)||Object.values(custom.oecd).some(Boolean)||custom.gap;

  /* One form control, described by data.guide.custom.fields[key] */
  function customField(key){
    const f=C().fields[key], id=`cf-${key}`, val=custom.v[key]||'';
    const hint=f.hint?`<small class="guide-field-hint" id="${id}-hint">${esc(f.hint)}</small>`:'';
    const desc=f.hint?` aria-describedby="${id}-hint"`:'';
    if(f.type==='domains'){
      return `<fieldset class="guide-field guide-field-domains"${desc}><legend>${esc(f.label)}</legend>${hint}
        ${(D().oecdDomains||[]).map(c=>`<label class="guide-check"><input type="checkbox" data-c="oecd:${esc(c)}"${custom.oecd[c]?' checked':''}><span>${esc(lbl('oecd',c))}</span></label>`).join('')}</fieldset>`;
    }
    if(f.type==='level'||f.type==='choice'){
      const items=f.type==='level'?G().levels:C().options[f.options];
      return `<fieldset class="guide-field guide-field-radios"><legend>${esc(f.label)}</legend>${hint}
        <div class="guide-pills">${items.map(o=>`<label class="guide-pill"><input type="radio" name="${id}" value="${esc(o.id)}" data-c="v:${key}"${val===o.id?' checked':''}><span>${esc(o.name)}</span></label>`).join('')}</div></fieldset>`;
    }
    const control=f.type==='area'?`<textarea id="${id}" rows="3" data-c="v:${key}"${desc}>${esc(val)}</textarea>`
      :`<input id="${id}" type="${f.type==='date'?'date':'text'}" value="${esc(val)}" data-c="v:${key}"${desc} autocomplete="off">`;
    return `<div class="guide-field"><label for="${id}">${esc(f.label)}</label>${hint}${control}</div>`;
  }
  const statusSelect=(id,set,value,label,dataKey)=>`<div class="guide-field guide-field-status"><label for="${id}">${esc(label)}</label>
    <select id="${id}" data-c="${dataKey}"><option value="">${esc(t('guide.c.choose'))}</option>${C().options[set].map(o=>`<option value="${o.id}"${value===o.id?' selected':''}>${esc(o.name)}</option>`).join('')}</select></div>`;

  /* Data Index lookup: metadata only, user-selected, never automatic */
  function customResults(){
    const q=custom.query.trim().toLowerCase();
    if(!q) return '';
    const meta=D().recordMeta||{};
    const hits=D().records.filter(r=>[r.id,r.concept,r.definition,(meta[r.id]||{}).definition,lbl('domain',r.domain)].join(' ').toLowerCase().includes(q));
    if(!hits.length) return `<p class="guide-note">${ico('info')}${esc(t('guide.c.noResults'))}</p>`;
    return `<ul class="guide-results">${hits.map(r=>{const on=custom.records.includes(r.id);return `<li><span><span class="record-id">${esc(r.id)}</span> ${esc(r.concept)}</span>
      <button type="button" class="guide-link" data-cact="addRecord" data-id="${esc(r.id)}"${on?' disabled':''} aria-label="${esc(on?t('guide.c.added'):t('guide.c.add',{id:r.id}))}">${ico(on?'checkCircle':'link')}${esc(on?t('guide.c.added'):t('guide.c.addShort'))}</button></li>`;}).join('')}</ul>`;
  }
  function customRecordCard(id){
    const r=D().records.find(x=>x.id===id); if(!r) return '';
    const m=(D().recordMeta||{})[id]||{};
    const rows=[['definition',r.definition||m.definition],['source',`${r.source} · ${t('meta.authorityValue')}`],['availability',r.availability],
      ['access',[m.access,m.personal].filter(Boolean).join(' ')],['quality',m.quality],['comparability',m.comparability],
      ['permitted',m.permitted],['prohibited',m.prohibited],['interpretation',m.interpretation]].filter(([,x])=>filled(x));
    const sid=`cf-rel-${id}`;
    return `<li class="guide-selected">
      <p class="validation-banner">${ico('alert')}${esc(t('meta.banner'))}</p>
      <p class="guide-selected-head"><span class="record-id">${esc(r.id)}</span><strong>${esc(r.concept)}</strong></p>
      <dl class="guide-meta"><div><dt>${esc(t('meta.validation'))}</dt><dd>${esc(t('meta.validationValue'))}</dd></div>${rows.map(([k,x])=>`<div><dt>${esc(t('meta.'+k))}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl>
      ${statusSelect(sid,'role',custom.rel[id]||'',C().stages.sources.relevance,`rel:${id}`)}
      <p class="guide-selected-actions"><a href="#index-record-${esc(r.id)}">${esc(t('guide.c.openIndex',{id:r.id}))}</a>
        <button type="button" class="guide-link" data-cact="removeRecord" data-id="${esc(r.id)}">${ico('x')}${esc(t('guide.c.remove',{id:r.id}))}</button></p>
    </li>`;
  }

  function customStageBody(stageId){
    const c=C(), st=c.stages[stageId];
    const fields=keys=>keys.map(customField).join('');
    const block=(label,html,cls='')=>`<div class="guide-block ${cls}">${label?`<h4>${esc(label)}</h4>`:''}${html}</div>`;
    switch(stageId){
      case 'purpose': {
        const ok=filled(custom.v.question)&&filled(custom.v.owner);
        return `<p class="guide-note">${ico('info')}${esc(st.guidance)}</p>
          <p class="guide-alert" id="cf-missing" role="alert"${ok?' hidden':''}>${ico('alert')}<span>${esc(st.missing)}</span></p>
          <div class="guide-form">${fields(st.fields)}</div>`;
      }
      case 'data': return `<p class="guide-callout">${ico('alert')}<span>${esc(st.principle)}</span></p>
          <p class="guide-note">${ico('info')}${esc(st.note)}</p><div class="guide-form">${fields(st.fields)}</div>`;
      case 'sources': {
        const sf=st.sourceFields;
        const rows=custom.sources.map((s,i)=>`<fieldset class="guide-source"><legend>${esc(t('guide.c.source',{n:i+1}))}</legend>
          <div class="guide-form guide-form-2">${['name','type','organisation'].map(k=>`<div class="guide-field"><label for="cf-src-${i}-${k}">${esc(sf[k])}</label><input id="cf-src-${i}-${k}" type="text" value="${esc(s[k]||'')}" data-c="src:${i}:${k}" autocomplete="off"></div>`).join('')}
          ${['access','availability'].map(k=>statusSelect(`cf-src-${i}-${k}`,'source',s[k]||'',sf[k],`src:${i}:${k}`)).join('')}
          ${['update','quality','comparability'].map(k=>`<div class="guide-field"><label for="cf-src-${i}-${k}">${esc(sf[k])}</label><input id="cf-src-${i}-${k}" type="text" value="${esc(s[k]||'')}" data-c="src:${i}:${k}" autocomplete="off"></div>`).join('')}</div>
          <button type="button" class="guide-link" data-cact="removeSource" data-i="${i}">${ico('x')}${esc(t('guide.c.removeSource',{n:i+1}))}</button></fieldset>`).join('');
        return `<p class="guide-callout">${ico('alert')}<span>${esc(st.warning)}</span></p>
          ${block(t('guide.sources'),(rows||`<p>${esc(t('guide.c.noSources'))}</p>`)+`<button type="button" class="button secondary guide-add" data-cact="addSource">${ico('database')}${esc(t('guide.c.addSource'))}</button>`)}
          ${block(st.indexTitle,`<p>${esc(st.indexText)}</p>
            <ul class="guide-list">${st.indexNotes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
            <div class="guide-field guide-search"><label for="cf-search">${esc(t('guide.c.search'))}</label><small class="guide-field-hint" id="cf-search-hint">${esc(t('guide.c.searchHint'))}</small>
              <input id="cf-search" type="search" value="${esc(custom.query)}" data-c="query" aria-describedby="cf-search-hint" aria-controls="cf-results" autocomplete="off"></div>
            <div id="cf-results" aria-live="polite">${customResults()}</div>
            <h5 class="guide-subhead">${esc(t('guide.c.selected'))}</h5>
            ${custom.records.length?`<ul class="guide-selected-list">${custom.records.map(customRecordCard).join('')}</ul>`:`<p>${esc(t('guide.c.noneSelected'))}</p>`}`)}
          ${block('',`<label class="guide-check"><input type="checkbox" data-c="gap"${custom.gap?' checked':''}><span>${esc(st.gap)}</span></label>
            <p class="guide-note">${ico('info')}${esc(st.gapNote)}</p>
            <div id="cf-gap"${custom.gap?'':' hidden'}>${customField('gapDetails')}</div>`)}`;
      }
      case 'governance': return `<p class="guide-callout">${ico('alert')}<span>${esc(st.warning)}</span></p>
          <p class="guide-note">${ico('info')}${esc(st.hint)}</p>
          <div class="guide-roles">${st.fields.map(k=>`<div class="guide-role">${customField(k)}${statusSelect(`cf-${k}-st`,'role',custom.v[k+'St']||'',t('guide.c.statusFor',{name:c.fields[k].label}),`v:${k}St`)}</div>`).join('')}</div>`;
      case 'safeguards': {
        const any=Object.values(custom.trig).some(Boolean);
        return `<ul class="guide-sg-list">${st.items.map(it=>`<li><fieldset class="guide-sg"><legend>${ico('shieldCheck')}<span>${esc(it.name)}</span></legend>
            <div class="guide-pills">${c.options.safeguard.map(o=>`<label class="guide-pill"><input type="radio" name="cf-sg-${it.id}" value="${o.id}" data-c="sg:${it.id}"${custom.sg[it.id]===o.id?' checked':''}><span>${esc(o.name)}</span></label>`).join('')}</div>
            <div class="guide-field"><label for="cf-sgn-${it.id}">${esc(st.notesLabel)}</label><input id="cf-sgn-${it.id}" type="text" value="${esc(custom.sgNotes[it.id]||'')}" data-c="sgn:${it.id}" autocomplete="off"></div>
          </fieldset></li>`).join('')}</ul>
          <fieldset class="guide-field guide-triggers"><legend>${esc(st.triggersLegend)}</legend>
            ${st.triggers.map(tr=>`<label class="guide-check"><input type="checkbox" data-c="trig:${tr.id}"${custom.trig[tr.id]?' checked':''}><span>${esc(tr.name)}</span></label>`).join('')}</fieldset>
          <p class="guide-callout" id="cf-escalation" role="status"${any?'':' hidden'}>${ico('alert')}<span>${esc(st.escalation)}</span></p>
          <p class="guide-note">${ico('info')}<span>${esc(st.separate)} <a href="#governance">${esc(st.separateLink)}</a></span></p>`;
      }
      case 'decision': return `<div class="guide-form">${fields(st.fields)}</div>
          <div class="guide-record" id="cf-record">${customRecord()}</div>`;
    }
    return '';
  }

  /* Neutral readiness statuses: completeness checks of the user's own entries, each with the entries that triggered it.
     They describe the Decision Record, never the decision itself. */
  function customReadiness(){
    const c=C(), v=custom.v, F=k=>c.fields[k].label, nr=t('guide.c.notRecorded');
    const why=(label,state)=>t('guide.c.reason',{field:label,state});
    const RL=k=>k==='owner'?c.record.owner:F(k);
    const out={scope:[],evidence:[],source:[],governance:[],aggregation:[],specialist:[]};
    ['question','problem','level','owner','action'].forEach(k=>{if(!filled(v[k])) out.scope.push(why(F(k),nr));});
    if(!filled(v.concepts)) out.evidence.push(why(F('concepts'),nr));
    if(custom.gap) out.evidence.push(why(c.record.gaps,filled(v.gapDetails)?v.gapDetails:t('guide.c.gapRecorded')));
    const sf=c.stages.sources.sourceFields;
    const named=custom.sources.filter(s=>Object.values(s).some(filled));
    if(!named.length&&!custom.records.length) out.source.push(t('guide.c.noSourceRecorded'));
    named.forEach((s,i)=>{const nm=filled(s.name)?s.name:t('guide.c.source',{n:i+1});
      ['access','availability'].forEach(k=>{const lab=`${nm} — ${sf[k]}`;
        if(s[k]==='na') out.evidence.push(why(lab,optName('source','na')));
        else if(s[k]!=='confirmed') out.source.push(why(lab,optName('source',s[k])));});});
    custom.records.forEach(id=>{if(custom.rel[id]!=='confirmed') out.source.push(why(`${id} — ${c.stages.sources.relevance}`,optName('role',custom.rel[id])));});
    c.stages.governance.fields.forEach(k=>{
      if(!filled(v[k])) out.governance.push(why(RL(k),nr));
      else if(v[k+'St']!=='confirmed') out.governance.push(why(RL(k),optName('role',v[k+'St'])));});
    if(v.aggregated!=='yes') out.aggregation.push(why(F('aggregated'),optName('aggregated',v.aggregated)));
    c.stages.safeguards.items.forEach(it=>{const s=custom.sg[it.id]; if(s==='confirmed') return;
      out[['minimisation','aggregation','privacy'].includes(it.id)?'aggregation':'evidence'].push(why(it.name,optName('safeguard',s)));});
    c.stages.safeguards.triggers.forEach(tr=>{if(custom.trig[tr.id]) out.specialist.push(tr.name);});
    const order=['scope','evidence','source','governance','aggregation','specialist'];
    const list=order.filter(k=>out[k].length).map(k=>({code:k,reasons:out[k]}));
    return list.length?list:[{code:'ready',reasons:[t('guide.c.readyReason')]}];
  }

  /* Decision Record: built only from what was entered */
  function customRecord(){
    const c=C(), g=G(), v=custom.v, R=c.record, st=c.stages, nr=`<span class="guide-nr">${esc(t('guide.c.notRecorded'))}</span>`;
    const txt=x=>filled(x)?`<span class="guide-pre">${esc(x)}</span>`:nr;
    const ul=items=>items.length?`<ul class="guide-list">${items.map(x=>`<li>${x}</li>`).join('')}</ul>`:nr;
    const lev=findLevel(v.level);
    const named=custom.sources.filter(s=>Object.values(s).some(filled));
    const srcName=(s,i)=>esc(filled(s.name)?s.name:t('guide.c.source',{n:i+1}));
    const sf=st.sources.sourceFields;
    const confirmed=st.safeguards.items.filter(it=>custom.sg[it.id]==='confirmed');
    const unresolved=st.safeguards.items.filter(it=>custom.sg[it.id]!=='confirmed');
    const trig=st.safeguards.triggers.filter(tr=>custom.trig[tr.id]);
    const limits=named.flatMap((s,i)=>[['quality',s.quality],['comparability',s.comparability]].filter(([,x])=>filled(x)).map(([k,x])=>`${srcName(s,i)} — ${esc(sf[k])}: ${esc(x)}`));
    const rows=[
      [R.title,txt(v.title)],[R.question,txt(v.question)],[R.purpose,txt(v.problem)],
      [R.oecd,(D().oecdDomains||[]).some(c=>custom.oecd[c])?esc(oecdText((D().oecdDomains||[]).filter(c=>custom.oecd[c]))):nr],
      [R.level,lev?esc(lev.name):nr],[R.owner,txt(v.owner)],
      [R.concepts,txt(v.concepts)],
      [R.oecdSupported,filled(v.oecdSupported)?esc(optName('aggregated',v.oecdSupported)):nr],
      [R.sources,ul(named.map((s,i)=>[srcName(s,i),s.type,s.organisation].filter(filled).map((x,j)=>j?esc(x):x).join(' · ')))],
      [R.access,ul(named.map((s,i)=>`${srcName(s,i)}: ${esc(sf.access)} — ${esc(optName('source',s.access))}; ${esc(sf.availability)} — ${esc(optName('source',s.availability))}`))],
      [R.records,ul(custom.records.map(id=>{const r=D().records.find(x=>x.id===id);return `<span class="record-id">${esc(id)}</span> ${esc(r?r.concept:'')} — ${esc(st.sources.relevance)} ${esc(optName('role',custom.rel[id]))}`;}))],
      [R.gaps,custom.gap?txt(v.gapDetails||t('guide.c.gapRecorded')):nr],
      [R.roles,ul(st.governance.fields.map(k=>`${esc(k==='owner'?R.owner:c.fields[k].label)}: ${filled(v[k])?esc(v[k]):nr} (${esc(optName('role',v[k+'St']))})`))],
      [R.confirmed,ul(confirmed.map(it=>esc(it.name)+(filled(custom.sgNotes[it.id])?` — ${esc(custom.sgNotes[it.id])}`:'')))],
      [R.unresolved,ul(unresolved.map(it=>`${esc(it.name)}: ${esc(optName('safeguard',custom.sg[it.id]))}${filled(custom.sgNotes[it.id])?` — ${esc(custom.sgNotes[it.id])}`:''}`))],
      [R.limitations,ul(limits)],
      [R.specialist,trig.length?`${esc(trig.map(x=>x.name).join('; '))}. ${esc(st.safeguards.escalation)}`:nr],
      [R.action,txt(v.action)],[R.indicators,txt(v.indicators)],[R.reviewDate,txt(v.reviewDate)],[R.conditions,txt(v.conditions)],
      [R.authority,txt(v.authority)]
    ];
    const ready=customReadiness();
    return `<h4 class="guide-record-title">${ico('file')}${esc(st.decision.recordTitle)}</h4>
      <p class="guide-note">${ico('info')}${esc(st.decision.recordText)}</p>
      <dl class="guide-record-list">${rows.map(([k,x])=>`<div><dt>${esc(k)}</dt><dd>${x}</dd></div>`).join('')}</dl>
      <div class="guide-readiness"><h4>${esc(st.decision.readinessTitle)}</h4>
        <ul>${ready.map(s=>`<li class="guide-status is-${s.code}"><p class="guide-status-name">${ico(s.code==='ready'?'checkCircle':s.code==='specialist'?'shield':'alert')}<strong>${esc(c.statuses[s.code])}</strong></p>
          <p class="guide-status-why">${esc(t('guide.c.because'))}</p><ul class="guide-list">${s.reasons.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></li>`).join('')}</ul>
        <p class="guide-note">${ico('info')}${esc(st.decision.readinessNote)}</p></div>
      <p class="guide-authority">${ico('landmark')}<strong>${esc(g.finalAuthority)}</strong></p>
      <p class="guide-record-boundary">${esc(c.boundary)}</p>
      <p class="guide-print-row"><button type="button" class="button primary" data-cact="print">${ico('file')}${esc(t('guide.c.print'))}</button></p>`;
  }

  /* ------------------------------------------------------------------ Live decision tree (Route B)
     Root = the user's question, six stage branches, one leaf per entry the guide checks. Leaf states use the same
     tests as customReadiness(): missing (not recorded), pending (recorded, status not confirmed), done, flag. */
  let leafFlash={}, leafState={};
  function customTreeModel(){
    const c=C(), v=custom.v, st=c.stages, F=k=>c.fields[k];
    const status=x=>!filled(x)?'missing':x==='confirmed'?'done':'pending';
    const fieldLeaf=k=>{
      const f=F(k);
      if(f.type==='domains') return {key:k,label:f.label,state:Object.values(custom.oecd).some(Boolean)?'done':'missing',target:'[data-c^="oecd:"]'};
      return {key:k,label:f.label,state:filled(v[k])?'done':'missing',target:f.type==='level'||f.type==='choice'?`input[name="cf-${k}"]`:`#cf-${k}`};
    };
    return G().stages.map((stage,i)=>{
      let leaves=[];
      if(stage.id==='governance') leaves=st.governance.fields.map(k=>({key:'gov-'+k,label:k==='owner'?c.record.owner:F(k).label,
        state:filled(v[k])?(v[k+'St']==='confirmed'?'done':'pending'):'missing',target:`#cf-${k}`}));
      else if(stage.id==='sources'){
        custom.sources.forEach((s,j)=>{if(Object.values(s).some(filled)) leaves.push({key:'src-'+j,label:filled(s.name)?s.name:t('guide.c.source',{n:j+1}),
          state:s.access==='confirmed'&&s.availability==='confirmed'?'done':'pending',target:`#cf-src-${j}-name`});});
        custom.records.forEach(id=>leaves.push({key:'rec-'+id,label:id,state:custom.rel[id]==='confirmed'?'done':'pending',target:`#cf-rel-${CSS.escape(id)}`}));
        if(!leaves.length) leaves.push({key:'src-none',label:t('guide.c.noSourceRecorded'),state:'missing',target:'[data-cact="addSource"]'});
        if(custom.gap) leaves.push({key:'gap',label:c.record.gaps,state:'flag',target:'[data-c="gap"]'});
      }
      else if(stage.id==='safeguards') leaves=st.safeguards.items.map(it=>({key:'sg-'+it.id,label:it.name,state:status(custom.sg[it.id]),target:`input[name="cf-sg-${it.id}"]`}))
        .concat(st.safeguards.triggers.filter(tr=>custom.trig[tr.id]).map(tr=>({key:'trig-'+tr.id,label:tr.name,state:'flag',target:`[data-c="trig:${tr.id}"]`})));
      else leaves=(st[stage.id].fields||[]).map(fieldLeaf);
      const counted=leaves.filter(l=>l.state!=='flag');
      return {i,name:stage.name,leaves,done:counted.filter(l=>l.state==='done').length,total:counted.length};
    });
  }
  /* A leaf "pops" for a moment when its state changes (kept across the input+change double update) */
  function leafHtml(stage,l,interactive){
    const now=Date.now();
    if(leafState[l.key]&&leafState[l.key]!==l.state) leafFlash[l.key]=now+700;
    leafState[l.key]=l.state;
    const label=`${l.label}: ${t('guide.tree.state.'+l.state)}`;
    const cls=`dtree-dot is-${l.state}${(leafFlash[l.key]||0)>now?' is-changed':''}`;
    return interactive?`<button type="button" tabindex="-1" class="${cls}" data-leaf="${stage}" data-target="${esc(l.target)}" title="${esc(label)}" aria-label="${esc(label)}"></button>`
      :`<span class="${cls}" role="img" title="${esc(label)}" aria-label="${esc(label)}"></span>`;
  }
  function customTreeRoot(){
    const q=custom.v.question, lev=findLevel(custom.v.level);
    return `<div class="dtree-qroot">${ico('signpost')}<span><small>${esc(t('guide.tree.question'))}</small>
      <span class="dtree-q${filled(q)?'':' is-empty'}">${esc(filled(q)?q:t('guide.tree.noQuestion'))}</span>
      ${lev?`<span class="dtree-level">${ico(levelIcons[lev.id])}${esc(lev.name)}</span>`:''}</span></div>`;
  }
  const treeLegend=()=>`<ul class="dtree-legend" aria-hidden="true">${['done','pending','missing','flag'].map(s=>`<li><span class="dtree-dot is-${s}"></span>${esc(t('guide.tree.legend.'+s))}</li>`).join('')}</ul>`;
  /* Before "Start": a preview panel next to the definition form */
  function customPreviewInner(){
    return `<p class="dtree-live-title">${esc(t('guide.tree.live'))}</p>${customTreeRoot()}
      <ol class="dtree-branches">${customTreeModel().map(m=>`<li${m.done?' class="has-done"':''}><span class="dtree-branch-name">${esc(m.name)}</span>
        <span class="dtree-count" aria-label="${esc(t('guide.tree.count',{done:m.done,total:m.total}))}">${m.done}/${m.total}</span>
        <span class="dtree-dots">${m.leaves.map(l=>leafHtml(m.i,l,false)).join('')}</span></li>`).join('')}</ol>${treeLegend()}`;
  }
  /* After "Start": the six-stage stepper becomes the tree (same stage buttons, plus a root and leaves) */
  function customStepperInner(){
    const s=custom.stage, state=i=>i===s?'current':(i<=custom.reached?'done':'todo');
    return customTreeRoot()+`<ol>${customTreeModel().map(m=>`<li class="is-${state(m.i)}"><button type="button" data-stage="${m.i}"${m.i===s?' aria-current="step"':''}>
        <span class="guide-dot" aria-hidden="true">${state(m.i)==='done'?svg('checkCircle'):m.i+1}</span>
        <span class="guide-step-name">${esc(m.name)}</span>
        <span class="guide-step-state">${esc(t('guide.state.'+state(m.i)))}<span class="dtree-count" aria-hidden="true">${m.done}/${m.total}</span><span class="visually-hidden">, ${esc(t('guide.tree.count',{done:m.done,total:m.total}))}</span></span></button>
        <span class="dtree-dots">${m.leaves.map(l=>leafHtml(m.i,l,true)).join('')}</span></li>`).join('')}</ol>${treeLegend()}`;
  }
  function refreshCustomTree(){
    const tree=$('#cf-tree',guideRoot);
    if(tree) tree.innerHTML=custom.started?customStepperInner():customPreviewInner();
  }
  /* Clicking a leaf opens its stage and puts the caret in that entry */
  function jumpToLeaf(stage,target){
    if(stage!==custom.stage) setCustomStage(stage);
    const el=$(`${target}:checked`,guideRoot)||$(target,guideRoot);
    if(!el) return;
    el.scrollIntoView({block:'center',behavior:reducedMotion.matches?'auto':'smooth'});
    el.focus({preventScroll:true});
  }

  function renderCustom(announce){
    const c=C(), g=G(), stages=g.stages, lev=findLevel(custom.v.level);
    if(!custom.started){
      return `<div class="guide-tree guide-define guide-custom">
        <div class="guide-tree-head"><p class="guide-branch-label">${esc(c.routes.custom.name)}</p><h3 class="guide-define-title">${esc(c.definitionTitle)}</h3><p>${esc(c.definitionText)}</p></div>
        <p class="guide-callout">${ico('lock')}<span>${esc(c.privacy)}</span></p>
        <div class="dtree-define">
          <div class="guide-form">${c.definition.map(customField).join('')}</div>
          <aside class="dtree-live" id="cf-tree" aria-label="${esc(t('guide.tree.live'))}">${customPreviewInner()}</aside>
        </div>
        <p class="guide-note">${ico('info')}${esc(c.memory)}</p>
        <p class="guide-note">${ico('info')}${esc(c.boundary)}</p>
        <p><button type="button" class="button primary" data-cact="start">${esc(t('guide.c.start'))}${ico('arrow')}</button></p>
      </div>`;
    }
    const s=custom.stage, n=stages.length, stage=stages[s];
    const title=filled(custom.v.title)?custom.v.title:t('guide.c.untitled');
    return `<div class="guide-tree guide-custom">
        <div class="guide-branch is-ready" role="status">
          <p class="guide-branch-label">${esc(t('guide.c.local'))}</p>
          <p class="guide-path"><span>${ico(lev?levelIcons[lev.id]:'signpost')}${esc(lev?lev.name:t('guide.c.levelMissing'))}</span><span class="guide-arrow" aria-hidden="true">${svg('arrow')}</span><span id="cf-branch-title">${esc(title)}</span></p>
          <p class="guide-branch-text">${esc(c.boundary)}</p>
        </div>
        <p class="guide-note">${ico('lock')}<span>${esc(c.privacy)} ${esc(c.memory)}</span></p>
      </div>
      <div class="guide-journey">
        <nav class="guide-stepper dtree-stepper" id="cf-tree" aria-label="${esc(t('guide.c.stagesLabel'))}">${customStepperInner()}</nav>
        <section class="guide-stage guide-custom" aria-labelledby="guide-stage-title">
          <p class="guide-stage-meta"><span class="guide-id">${esc(t('guide.c.local'))}</span>${esc(t('guide.stageOf',{i:s+1,n}))}</p>
          <h3 id="guide-stage-title" tabindex="-1">${ico(stageIcons[s]||'signpost','guide-stage-ico')}${esc(stage.name)}</h3>
          <div class="guide-stage-body">${customStageBody(stage.id)}</div>
          <div class="guide-controls">
            <button type="button" class="button secondary" data-guide="prev"${s===0?' disabled':''}><span class="ico guide-back" aria-hidden="true">${svg('arrow')}</span>${esc(t('guide.prev'))}</button>
            ${s<n-1?`<button type="button" class="button primary" data-guide="next">${esc(t('guide.next',{name:stages[s+1].name}))}${ico('arrow')}</button>`:''}
            <span class="guide-controls-aside">
              <button type="button" class="guide-link" data-guide="change">${ico('pencil')}${esc(t('guide.c.changeLevel'))}</button>
              <button type="button" class="guide-link" data-guide="restart">${ico('refresh')}${esc(t('guide.restart'))}</button>
              <button type="button" class="guide-link" data-guide="routes">${ico('signpost')}${esc(t('guide.routeChange'))}</button>
            </span>
          </div>
          <p class="visually-hidden" aria-live="polite">${announce?esc(t('guide.c.announce',{i:s+1,n,name:stage.name})):''}</p>
        </section>
      </div>`;
  }

  function setCustomStage(i,focus){
    const n=G().stages.length;
    custom.stage=Math.max(0,Math.min(n-1,i));
    custom.reached=Math.max(custom.reached,custom.stage);
    renderGuide({focus,announce:true});
    if(guideRoot.querySelector('.guide-stage-body')) replay($('.guide-stage',guideRoot));
  }
  /* Store one entry and refresh only the parts that depend on it (no full re-render, so focus and caret stay put) */
  function setCustomValue(el){
    const [kind,a,b]=el.dataset.c.split(':');
    if(el.type==='radio'&&!el.checked) return;
    const val=el.type==='checkbox'?el.checked:el.value;
    if(kind==='v') custom.v[a]=val;
    else if(kind==='src') custom.sources[Number(a)][b]=val;
    else if(kind==='rel') custom.rel[a]=val;
    else if(kind==='sg') custom.sg[a]=val;
    else if(kind==='sgn') custom.sgNotes[a]=val;
    else if(kind==='trig') custom.trig[a]=val;
    else if(kind==='oecd') custom.oecd[a]=val;
    else if(kind==='gap') custom.gap=val;
    else if(kind==='query'){custom.query=val;const r=$('#cf-results',guideRoot);if(r)r.innerHTML=customResults();return;}
    const missing=$('#cf-missing',guideRoot); if(missing) missing.hidden=filled(custom.v.question)&&filled(custom.v.owner);
    const esc2=$('#cf-escalation',guideRoot); if(esc2) esc2.hidden=!Object.values(custom.trig).some(Boolean);
    const gap=$('#cf-gap',guideRoot); if(gap) gap.hidden=!custom.gap;
    const ttl=$('#cf-branch-title',guideRoot); if(ttl) ttl.textContent=filled(custom.v.title)?custom.v.title:t('guide.c.untitled');
    const rec=$('#cf-record',guideRoot); if(rec) rec.innerHTML=customRecord();
    refreshCustomTree();
  }
  function customClick(event){
    const leaf=event.target.closest('[data-leaf]');
    if(leaf){jumpToLeaf(Number(leaf.dataset.leaf),leaf.dataset.target);return;}
    const step=event.target.closest('[data-stage]');
    if(step){setCustomStage(Number(step.dataset.stage),`[data-stage="${step.dataset.stage}"]`);return;}
    const g=event.target.closest('[data-guide]'), a=event.target.closest('[data-cact]');
    const n=G().stages.length;
    if(g){
      const act=g.dataset.guide;
      if(act==='prev') setCustomStage(custom.stage-1,custom.stage-1>0?'[data-guide="prev"]':'[data-guide="next"]');
      else if(act==='next') setCustomStage(custom.stage+1,custom.stage+1<n-1?'[data-guide="next"]':'#guide-stage-title');
      else if(act==='change'){
        setCustomStage(0);
        const target=$('input[name="cf-level"]:checked',guideRoot)||$('input[name="cf-level"]',guideRoot);
        target?.closest('fieldset').scrollIntoView({block:'center',behavior:reducedMotion.matches?'auto':'smooth'});
        target?.focus({preventScroll:true});
      }else if(act==='restart'){
        if(customHasEntries()&&!window.confirm(t('guide.c.restartConfirm'))) return;
        custom=blankCustom();leafFlash={};leafState={};
        renderGuide({focus:'#cf-title'});
        $('.guide-tree',guideRoot).scrollIntoView({block:'start',behavior:reducedMotion.matches?'auto':'smooth'});
      }
      return;
    }
    if(!a) return;
    const act=a.dataset.cact;
    if(act==='start'){custom.started=true;custom.stage=custom.reached=0;renderGuide({focus:'#guide-stage-title',announce:true});}
    else if(act==='addSource'){custom.sources.push({});renderGuide({focus:`#cf-src-${custom.sources.length-1}-name`});}
    else if(act==='removeSource'){custom.sources.splice(Number(a.dataset.i),1);renderGuide({focus:'[data-cact="addSource"]'});}
    else if(act==='addRecord'){if(!custom.records.includes(a.dataset.id))custom.records.push(a.dataset.id);renderGuide({focus:`#cf-rel-${CSS.escape(a.dataset.id)}`});}
    else if(act==='removeRecord'){custom.records=custom.records.filter(x=>x!==a.dataset.id);delete custom.rel[a.dataset.id];renderGuide({focus:'#cf-search'});}
    else if(act==='print'){
      document.body.classList.add('guide-printing');
      window.addEventListener('afterprint',()=>document.body.classList.remove('guide-printing'),{once:true});
      window.print();
    }
  }

  if(guideRoot){
    const onCustomInput=event=>{const el=event.target.closest('[data-c]');if(el&&guide.route==='custom')setCustomValue(el);};
    guideRoot.addEventListener('input',onCustomInput);
    guideRoot.addEventListener('change',event=>{
      const input=event.target.closest('input[type=radio]');
      if(input&&input.name==='guide-route'){guide.route=input.value;renderGuide({focus:`input[name="guide-route"][value="${input.value}"]`});return;}
      if(event.target.closest('[data-c]')){onCustomInput(event);return;}
      if(!input)return;
      if(input.name==='guide-level') setGuideCombination(input.value,guide.family);
      else setGuideCombination(guide.level,input.value);
      renderGuide({focus:`input[name="${input.name}"][value="${CSS.escape(input.value)}"]`});
    });
    guideRoot.addEventListener('click',event=>{
      if(event.target.closest('[data-guide="routes"]')){
        const fs=$('#guide-routes',guideRoot);
        fs.scrollIntoView({block:'start',behavior:reducedMotion.matches?'auto':'smooth'});
        ($('input[name="guide-route"]:checked',fs)||$('input[name="guide-route"]',fs)).focus({preventScroll:true});
        return;
      }
      if(guide.route==='custom'){customClick(event);return;}
      const step=event.target.closest('[data-stage]');
      if(step){setGuideStage(Number(step.dataset.stage),`[data-stage="${step.dataset.stage}"]`);return;}
      const action=event.target.closest('[data-guide]');if(!action)return;
      const n=G().stages.length;
      if(action.dataset.guide==='prev') setGuideStage(guide.stage-1,guide.stage-1>0?'[data-guide="prev"]':'[data-guide="next"]');
      else if(action.dataset.guide==='next') setGuideStage(guide.stage+1,guide.stage+1<n-1?'[data-guide="next"]':'#guide-stage-title');
      else if(action.dataset.guide==='change'){
        const target=$('input[name="guide-level"]:checked',guideRoot)||$('input[name="guide-level"]',guideRoot);
        target.closest('.guide-tree').scrollIntoView({block:'start',behavior:reducedMotion.matches?'auto':'smooth'});
        target.focus({preventScroll:true});
      }else if(action.dataset.guide==='restart'){
        guide.level=guide.family=null;guide.stage=guide.reached=0;
        renderGuide({focus:'input[name="guide-level"]'});
        $('.guide-tree',guideRoot).scrollIntoView({block:'start',behavior:reducedMotion.matches?'auto':'smooth'});
      }
    });
  }

  /* Non-interactive textual fallback: the same content as D3.1 Tables 12, 13 and 5 */
  function renderGuideSummary(){
    if(!guideSummary) return;
    const g=G();
    const table=(head,rows)=>`<div class="responsive-table"><table><thead><tr>${head.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    guideSummary.innerHTML=`<summary>${ico('file')}${esc(t('guide.summary'))}</summary>
      <p>${esc(g.combinationRule)}</p>
      <h3>${esc(t('guide.summaryFamilies'))}</h3>
      ${table([t('guide.col.id'),t('guide.family'),t('guide.oecd'),t('guide.data'),t('guide.sources'),t('guide.framework'),t('guide.result')],
        g.families.map(f=>[esc(f.id),esc(f.name),esc(oecdText(f.oecd)),esc(f.data.join('; ')),`${esc(g.sourcesNote)} ${esc(f.sources.join('; '))}`,esc(f.framework),esc(f.result)]))}
      <h3>${esc(t('guide.summaryLevels'))}</h3>
      ${table([t('guide.col.id'),t('guide.level'),t('guide.col.purpose'),t('guide.coordination'),t('guide.aggregation')],
        g.levels.map(l=>[esc(l.id),esc(l.name),esc(l.purpose),esc(l.coordination),esc(l.aggregation)]))}
      <h3>${esc(t('guide.summaryCommon'))}</h3>
      ${table([t('guide.col.stage'),t('guide.practice')],g.stages.map((s,i)=>[`${i+1}. ${esc(s.name)}`,esc(s.practice)]))}
      <p><strong>${esc(t('guide.governanceAll'))}</strong> ${esc(g.confirm)}</p>
      <p><strong>${esc(t('guide.safeguards'))}:</strong> ${esc(g.safeguards.join('; '))}.</p>
      <p><strong>${esc(t('guide.followUp'))}:</strong> ${esc(g.followUp)} ${esc(g.finalAuthority)}</p>
      <h3>${esc(t('guide.summaryIds'))}</h3>
      <ul class="guide-id-list">${g.families.map(f=>`<li><span>${esc(f.name)}</span>${g.levels.map(l=>{const id=comboId(f.id,l.id);return `<a href="#scenarios-guide-${id}" aria-label="${esc(t('guide.openCombo',{id,family:f.name,level:l.name}))}">${id}</a>`;}).join('')}</li>`).join('')}</ul>`;
  }

  /* Deep link: #scenarios-guide-DII-REG opens the guide with that combination preselected */
  function applyGuideHash(){
    const m=/^#scenarios-guide-([A-Z]+)-([A-Z]+)$/.exec(location.hash);
    if(!m||!findFamily(m[1])||!findLevel(m[2])) return;
    guide.route='example';
    setGuideCombination(m[2],m[1]); // keeps the current stage if this combination is already open (e.g. browser Back)
    renderGuide();
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      $('#scenarios-guide')?.scrollIntoView({block:'start'});
      $('#guide-stage-title')?.focus({preventScroll:true});
    }));
  }
  renderGuide();
  renderGuideSummary();
  applyGuideHash();
  window.addEventListener('hashchange',applyGuideHash);

  /* ------------------------------------------------------------------ Data Index browser */
  const domainFilter=$('#domainFilter');
  const countryFilter=$('#countryFilter');
  const scopeFilter=$('#scopeFilter');
  const levelFilter=$('#levelFilter');
  const oecdFilter=$('#oecdFilter');
  const LEVELS=['consortium','national','regional','school','pending'];
  const recordLevels=record=>{const m=(data.recordMeta||{})[record.id];return m&&m.levels?[...new Set(Object.values(m.levels).flat())]:[];};
  function fillFilter(select,group,values){
    const keep=select.value;
    $$('option[data-generated]',select).forEach(o=>o.remove());
    values.forEach(value=>{const o=new Option(lbl(group,value),value);o.dataset.generated='1';o.setAttribute('data-i18n-skip','');select.add(o);});
    select.value=keep;
  }
  function renderFilters(){
    fillFilter(domainFilter,'domain',[...new Set(data.records.map(item=>item.domain))].sort());
    fillFilter(countryFilter,'country',[...new Set(data.records.map(item=>item.country))].sort());
    fillFilter(scopeFilter,'scope',['Common Core','National Extension']);
    if(levelFilter) fillFilter(levelFilter,'level',LEVELS);
    if(oecdFilter) fillFilter(oecdFilter,'oecd',data.oecdDomains||[]);
  }
  renderFilters();
  let selectedId=data.records[0].id;
  let lastRenderedId=null;

  function renderRecordDetail(record){
    const detail=$('#recordDetail');
    if(!record){detail.innerHTML=`<p class="empty-state">${esc(t('records.empty'))}</p>`;lastRenderedId=null;return;}
    const m=(D().recordMeta||{})[record.id];
    let full='';
    if(m){
      const core=record.scope==='Common Core';
      const rows=[
        ['identity',`${record.id} · ${t('meta.identityValue')} · ${lbl('scope',record.scope)} · ${lbl('domain',record.domain)}`],
        ['coverage',core?t('meta.coverageCore'):lbl('country',record.country)],
        ['nationalLabel',t('meta.nationalLabelValue')],
        ['definition',m.definition],['framework',m.framework],
        ...(record.oecd?[['oecd',`${oecdText(record.oecd)}. ${t('meta.oecdSuffix')}`]]:[]),
        ['population',m.population],['unit',m.unit],
        ['aggregation',m.aggregation],['territorial',t('meta.territorialValue')],['period',`${m.period} ${t('meta.periodSuffix')}`],
        ['source',record.source],['authority',t('meta.authorityValue')],
        ['collection',`${m.collection} ${t('meta.update')} ${m.update}`],['format',m.format],['interop',m.interop||t('meta.interopValue')],
        ['availability',`${record.availability} ${t('meta.availabilitySuffix')}`],['levels',m.governance],
        ['owner',t('meta.ownerValue')],['access',`${m.access} ${m.personal}`],['legalAct',t('meta.legalActValue')],
        ['permitted',m.permitted],['prohibited',m.prohibited],['quality',m.quality],['comparability',m.comparability],
        ['interpretation',m.interpretation],['decision',record.scenarios.join(', ')],
        ['ai',`${record.ai}. ${t('meta.aiSuffix')}`],['provenance',t('meta.provenanceValue')],
        ['validation',t('meta.validationValue')],['lifecycle',t('meta.lifecycleValue')],['next',t('meta.nextValue')]
      ];
      full=`<details class="record-meta"><summary>${ico('idCard')}${esc(t('meta.summary'))}</summary><dl>${rows.map(([k,v])=>`<div><dt>${esc(t('meta.'+k))}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></details>`;
    }
    detail.innerHTML=`
      <p class="validation-banner">${ico('alert')}${esc(t('meta.banner'))}</p>
      <span class="record-id">${esc(record.id)}</span>
      <h3>${esc(record.concept)}</h3>
      <dl>
        ${record.definition?`<div><dt>${ico('book')}${esc(t('record.definition'))}</dt><dd>${esc(record.definition)}</dd></div>`:''}
        <div><dt>${ico('tag')}${esc(t('record.scope'))}</dt><dd>${esc(lbl('scope',record.scope))} · ${esc(lbl('country',record.country))}</dd></div>
        <div><dt>${ico(domainIcons[record.domain]||'layers')}${esc(t('record.domain'))}</dt><dd>${esc(lbl('domain',record.domain))}</dd></div>
        ${record.oecd?`<div><dt>${ico('layers')}${esc(t('record.oecd'))}</dt><dd>${esc(oecdText(record.oecd))}</dd></div>`:''}
        <div><dt>${ico('database')}${esc(t('record.source'))}</dt><dd>${esc(record.source)}</dd></div>
        <div><dt>${ico('info')}${esc(t('record.availability'))}</dt><dd>${esc(record.availability)}</dd></div>
        <div><dt>${ico('link')}${esc(t('record.scenarios'))}</dt><dd class="scenario-links">${record.scenarios.map(id=>`<a href="#scenarios-guide-${esc(id)}">${esc(id)}</a>`).join(', ')}</dd></div>
        <div><dt>${ico('sparkles')}${esc(t('record.ai'))}</dt><dd>${esc(record.ai)}</dd></div>
        <div><dt>${ico('lock')}${esc(t('record.governance'))}</dt><dd>${esc(record.governance)}</dd></div>
        <div><dt>${ico('eye')}${esc(t('record.note'))}</dt><dd>${esc(record.note)}</dd></div>
      </dl>${full}`;
    if(lastRenderedId!==record.id) replay(detail);
    lastRenderedId=record.id;
  }

  function filteredRecords(){
    const query=$('#recordSearch').value.trim().toLowerCase();
    const domain=domainFilter.value;
    const country=countryFilter.value;
    const scope=scopeFilter.value;
    const level=levelFilter?levelFilter.value:'';
    const oecd=oecdFilter?oecdFilter.value:'';
    return D().records.filter(record=>{
      const searchable=[...Object.values(record).flat(),lbl('domain',record.domain),oecdText(record.oecd),lbl('country',record.country),lbl('scope',record.scope)].join(' ').toLowerCase();
      return (!domain||record.domain===domain)&&(!country||record.country===country)&&(!scope||record.scope===scope)&&(!level||recordLevels(record).includes(level))&&(!oecd||(record.oecd||[]).includes(oecd))&&(!query||searchable.includes(query));
    });
  }

  function renderRecords(){
    const records=filteredRecords();
    $('#resultCount').textContent=I18N.plural('records',records.length);
    $('#recordList').innerHTML=records.length?records.map((record,i)=>`<button class="record-button ${record.id===selectedId?'active':''}" style="--i:${i}" data-record="${esc(record.id)}" type="button">${ico(domainIcons[record.domain]||'layers','record-ico')}<span class="record-id">${esc(record.id)}</span><span class="record-name">${esc(record.concept)}</span><span class="record-country">${esc(lbl('country',record.country))}</span></button>`).join(''):`<p class="empty-state">${esc(t('records.none'))}</p>`;
    const selected=records.find(record=>record.id===selectedId)||records[0];
    if(selected)selectedId=selected.id;
    renderRecordDetail(selected||null);
  }
  ['recordSearch','domainFilter','oecdFilter','countryFilter','scopeFilter','levelFilter'].filter(id=>$('#'+id)).forEach(id=>$('#'+id).addEventListener(id==='recordSearch'?'input':'change',renderRecords));
  $('#recordList').addEventListener('click',event=>{const button=event.target.closest('[data-record]');if(!button)return;selectedId=button.dataset.record;renderRecords();$(`[data-record="${CSS.escape(selectedId)}"]`)?.focus()});
  renderRecords();

  /* Deep link from the decision guide: #index-record-<ID> selects that record (filters are cleared only if they hide it) */
  function applyRecordHash(){
    const m=/^#index-record-(EDU-[A-Z0-9-]+)$/.exec(location.hash);
    if(!m||!data.records.some(r=>r.id===m[1])) return;
    if(!filteredRecords().some(r=>r.id===m[1])){$('#recordSearch').value='';[domainFilter,oecdFilter,countryFilter,scopeFilter,levelFilter].forEach(el=>{if(el)el.value='';});}
    selectedId=m[1];renderRecords();
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      $('#recordDetail')?.scrollIntoView({block:'start'});
      $(`[data-record="${CSS.escape(selectedId)}"]`)?.focus({preventScroll:true});
    }));
  }
  applyRecordHash();
  window.addEventListener('hashchange',applyRecordHash);

  /* ------------------------------------------------------------------ Language change: re-render everything data-driven */
  I18N.onChange(()=>{
    renderStatic();
    renderGuide();renderGuideSummary();
    renderFilters();
    lastRenderedId=selectedId;renderRecords();
    hydrateIcons();
    observeReveals($('#'+currentTab));
    updateTitle();
    moveSubtabIndicator();
  });

  /* ------------------------------------------------------------------ Motion: reveal on scroll (WCAG 2.3.3 aware) */
  const revealSelectors=[
    '.section-heading','.split-intro>*','.figure-copy','.report-figure','.hero-summary',
    '.journey-list>li','.audience-table>div','.deliverable-relationship>div','.next-step-panel',
    '.principle-list>li','.definition-grid>div','.quality-line','.extension-item','.responsive-table',
    '.field-group-list>div','.status-key>div','.decision-pattern>div','.role-list>div','.ai-table>div',
    '.prohibited-block','.safeguard-checks li','.report-row','.implementation-list>li','.release-status>*',
    '.partner-card','.disclaimer-section','.index-tools','.scenario-nav button'
  ].join(',');
  let observer=null;
  if('IntersectionObserver' in window && !reducedMotion.matches){
    observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting) return;
        const el=entry.target;
        el.classList.add('in');
        el.closest('.journey-list')?.classList.add('drawn');
        observer.unobserve(el);
        // hand transitions back to the component once the entrance has finished
        const done=event=>{if(event.target!==el||event.propertyName!=='opacity')return;el.classList.remove('reveal');el.style.removeProperty('--d');el.removeEventListener('transitionend',done);};
        el.addEventListener('transitionend',done);
      });
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
  }
  function observeReveals(root){
    if(!root) return;
    const items=$$(revealSelectors,root).filter(el=>!el.dataset.revealed);
    // stagger siblings
    const counters=new Map();
    items.forEach(el=>{
      const parent=el.parentElement;const n=counters.get(parent)||0;counters.set(parent,n+1);
      el.dataset.revealed='1';
      if(!observer){el.classList.add('in');el.closest('.journey-list')?.classList.add('drawn');return;}
      el.style.setProperty('--d',`${Math.min(n,8)*70}ms`);
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------ Header state, progress bar and local scroll-spy */
  const header=$('#siteHeader');
  const progress=$('#scrollProgress');
  function updateProgress(){
    const max=document.documentElement.scrollHeight-innerHeight;
    progress.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`;
    header.classList.toggle('scrolled',scrollY>8);
  }
  function updateLocalNav(){
    const nav=$('#'+currentTab+' .local-nav');
    if(!nav) return;
    const links=$$('a',nav);let active=links[0];
    links.forEach(link=>{const target=$(link.getAttribute('href'));if(target&&target.getBoundingClientRect().top<innerHeight*.35)active=link;});
    links.forEach(link=>link.classList.toggle('current',link===active));
  }
  let ticking=false;
  window.addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{updateProgress();updateLocalNav();ticking=false;});},{passive:true});

  hydrateIcons();
  routeFromLocation();
  requestAnimationFrame(()=>document.body.classList.add('ready'));
})();
