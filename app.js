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
     "Start a decision": one deep, role-first decision tree driven entirely by
     data/EDUDATA_decision_guide_configuration_v0.15.json through decision-engine.js (window.EDUDATA_DECISION).
     Levels, questions, options, rules, records, presets and the record schema all come from that JSON; this code only
     renders what it receives and keeps the visual language of the earlier guide (cards, connectors, stepper, panels).
     The sixteen worked examples are optional reference presets behind "Load an example". No data are sent or stored:
     the route lives in page memory only, so a refresh always starts a clean route. */
  function replay(el,cls='swap'){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);}
  const guideRoot=$('#guideRoot');
  const guideSummary=$('#guideSummary');
  const DE=window.EDUDATA_DECISION;
  const G=()=>D().guide; /* existing translated stage practice texts (D3.1 Table 5) */
  /* presentation only: icons per question / known ids, with a generic fallback for anything new in the JSON */
  const questionIcons={user_role_family:'users',governance_level:'layers',decision_purposes:'target',oecd_policy_domains:'compass',
    decision_objects:'tag',matched_index_records:'database',data_conditions:'search',processing_activities:'cpu',
    risk_conditions:'shield',authority_and_safeguards:'userCheck',rule_outcome:'badge'};
  const optionIcons={EDU:'graduation',LEAD:'school',DATA:'server',POL:'landmark',SCH:'school',REG:'pin',NAT:'landmark',EU:'globe'};
  const outcomeIcons={CONTINUE:'checkCircle',CONDITIONS:'info',EVIDENCE:'search',MODIFY:'filter',ESCALATE:'alert',STOP:'ban'};
  const stageIcons=['target','database','search','userCheck','shield','badge'];
  const MOTION=()=>reducedMotion.matches?'auto':'smooth';

  /* State: configuration, answers, which questions the user has passed, which earlier level is reopened, preset
     provenance and the six-stage view. "passed" is what makes a level complete: a preset pre-populates answers but
     never passes a level, so every level is still inspected by the user. */
  const dg={cfg:null,error:null,answers:null,passed:new Set(),editing:null,preset:null,presetTouched:false,stage:0,reached:0,notice:''};
  function resetDecision(){
    dg.answers=DE.emptyAnswers();dg.passed=new Set();dg.editing=null;dg.preset=null;dg.presetTouched=false;
    dg.stage=0;dg.reached=0;dg.notice='';
  }
  const inputQs=()=>DE.questions(dg.cfg).filter(q=>q.selection!=='computed_then_human_reviewed');
  const resultQ=()=>DE.questions(dg.cfg).find(q=>q.selection==='computed_then_human_reviewed');
  const passedOk=q=>dg.passed.has(q.id)&&DE.isComplete(dg.cfg,q,dg.answers);
  function frontier(){const list=inputQs(), i=list.findIndex(q=>!passedOk(q));return i<0?list.length:i;}
  const resultReady=()=>frontier()===inputQs().length;
  function activeIndex(){
    const f=frontier(), list=inputQs();
    if(dg.editing){const i=list.findIndex(q=>q.id===dg.editing);if(i>=0&&i<f) return i;}
    return f<list.length?f:-1;
  }
  const answerFor=q=>q.selection==='structured'?null:dg.answers[q.id];
  const selectedIds=q=>{const v=answerFor(q);return v==null?[]:[].concat(v);};
  const optionLabel=(q,id)=>q.id===DE.RECORD_QUESTION?((DE.recordById(dg.cfg,id)||{}).concept_name||id):DE.labelOf(dg.cfg,q.id,id);
  const shortQ=q=>t('ds.level',{n:q.step});
  const hasAnswers=()=>JSON.stringify(dg.answers)!==JSON.stringify(DE.emptyAnswers());

  /* ---------------------------------------------------------------- small render helpers */
  const list=(items,cls='guide-list')=>items.length?`<ul class="${cls}">${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:`<p class="guide-nr">${esc(t('ds.none'))}</p>`;
  const block=(label,html,cls='')=>`<div class="guide-block ${cls}">${label?`<h4>${esc(label)}</h4>`:''}${html}</div>`;
  const dl=(rows,cls='guide-record-list')=>`<dl class="${cls}">${rows.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const txt=x=>x==null||String(x).trim()===''?`<span class="guide-nr">${esc(t('ds.notRecorded'))}</span>`:esc(x);
  const yesNo=v=>v===true?t('ds.yes'):v===false?t('ds.no'):t('ds.notAnswered');
  const outcomeBadge=(id,extra='')=>{
    if(!id) return `<span class="dg-outcome is-none">${ico('info')}<span>${esc(t('ds.noOutcome'))}</span></span>`;
    const o=DE.outcomeItem(dg.cfg,id)||{label:id};
    return `<span class="dg-outcome is-${esc(id)} ${extra}">${ico(outcomeIcons[id]||'info')}<strong>${esc(id)}</strong><span>${esc(o.label)}</span></span>`;
  };
  const recordStatus=r=>{const s=DE.item(dg.cfg,'record_validation_states',r.record_status);return s?s.label:r.record_status;};
  const human=s=>{const c=String(s||''), k='ds.code.'+c, v=t(k);return v===k?c.replace(/_/g,' '):v;};
  /* Sentences the engine composes (unresolved conditions, AI-boundary prefix) in the current language */
  const msgs=()=>Object.fromEntries(Object.keys(DE.MESSAGES).map(k=>[k,k==='code'?human:t('ds.msg.'+k)]));
  /* dg.cfgEn is the canonical English configuration (validated, used for the exported record); dg.cfg is its display
     copy in the current language (ids identical, only TEXT_PATHS strings translated through I18N.cfgText) */
  function localizeConfig(){
    if(!dg.cfgEn) return;
    const lang=I18N.lang?I18N.lang():'en';
    if(dg.cfgLang===lang&&dg.cfg) return;
    dg.cfg=lang==='en'||!I18N.cfgText?dg.cfgEn:DE.localize(dg.cfgEn,I18N.cfgText);
    dg.cfgLang=lang;
  }

  /* ---------------------------------------------------------------- the tree */
  function renderGuide({focus=null,announce=''}={}){
    if(!guideRoot) return;
    if(dg.error){guideRoot.innerHTML=`<p class="guide-alert" role="alert">${ico('alert')}<span>${esc(t('ds.loadError'))} <code>${esc(dg.error)}</code></span></p>`;return;}
    localizeConfig();
    if(!dg.cfg){guideRoot.innerHTML=`<p class="guide-note" role="status">${ico('info')}${esc(t('ds.loading'))}</p>`;return;}
    guideRoot.innerHTML=renderTree()+(resultReady()?renderJourney():'')+`<p class="visually-hidden" aria-live="polite" id="dg-live">${esc(announce)}</p>`;
    if(focus) (typeof focus==='string'?$(focus,guideRoot):focus)?.focus({preventScroll:false});
    paintTree();
  }

  function renderTree(){
    const cfg=dg.cfg, list=inputQs(), f=frontier(), act=activeIndex(), ready=resultReady();
    const tiers=list.map((q,i)=>i===act?renderOpenTier(q,i):i<f?renderDoneTier(q):'').join('');
    const next=!ready&&act!==f?list[f]:null;
    return `<div class="guide-tree dtree dg-tree${ready?' has-journey':''}" id="dg-tree">
      <div class="guide-tree-head dg-head">
        <div><p class="guide-branch-label">${esc(cfg.implementation_contract.default_ui_route)}</p>
          <p class="guide-branch-text">${esc(t('ds.headText',{n:DE.questions(cfg).length}))}</p></div>
        <div class="dg-head-actions">${renderPresetPicker()}
          <button type="button" class="guide-link" data-dg="restart">${ico('refresh')}${esc(t('guide.restart'))}</button></div>
      </div>
      ${dg.preset?renderPresetBanner():''}
      ${renderRouteSummary()}
      <div class="dtree-canvas">
        <svg class="dtree-links" aria-hidden="true" focusable="false"></svg>
        <p class="dtree-root" data-node="root" aria-hidden="true">${ico('signpost')}<span>${esc(t('guide.tree.root'))}</span></p>
        ${tiers}
        ${ready?renderResultLeaf():`<div class="guide-branch dtree-leaf" data-node="leaf" role="status">
          <p class="guide-branch-empty"><span class="dtree-diamond is-empty" aria-hidden="true"></span>${esc(next?t('ds.pendingNext',{step:next.step,question:next.question}):t('ds.pendingResult',{n:resultQ().step}))}</p></div>`}
      </div>
    </div>`;
  }

  /* Compact route summary: every passed selection plus the current (provisional) most restrictive outcome */
  function renderRouteSummary(){
    const passed=inputQs().filter(passedOk);
    if(!passed.length&&!dg.notice) return '';
    const ev=DE.evaluateRules(dg.cfg,dg.answers);
    const chip=q=>{
      if(q.selection==='structured'){const a=dg.answers.authority;return `${t('ds.auth.short')}: ${a.decision_owner_confirmed&&a.required_approvals_confirmed?t('ds.confirmed'):t('ds.unresolved')}`;}
      const ids=selectedIds(q);
      if(!ids.length) return `${shortQ(q)}: ${t('ds.none')}`;
      return q.selection==='single'?optionLabel(q,ids[0]):ids.join(' + ');
    };
    return `<div class="guide-branch dg-summary${passed.length?' is-ready':''}" role="region" aria-label="${esc(t('ds.summaryLabel'))}">
      <p class="guide-branch-label">${esc(t('ds.summaryLabel'))}</p>
      ${passed.length?`<ol class="guide-path dg-path">${passed.map((q,i)=>`<li>${i?`<span class="guide-arrow" aria-hidden="true">${svg('arrow')}</span>`:''}<span title="${esc(q.question)}">${ico(questionIcons[q.id]||'signpost')}<span class="visually-hidden">${esc(shortQ(q))}: </span>${esc(chip(q))}</span></li>`).join('')}</ol>`:''}
      ${dg.notice?`<p class="guide-callout" role="status">${ico('alert')}<span>${esc(dg.notice)}</span></p>`:''}
      ${passed.length>=2?`<p class="dg-live-outcome"><span>${esc(t(resultReady()?'ds.currentOutcome':'ds.provisional'))}</span>${outcomeBadge(ev.outcome,'is-small')}${ev.matched_rule_ids.length?`<small>${esc(ev.matched_rule_ids.join(', '))}</small>`:''}</p>`:''}
    </div>`;
  }

  function renderPresetPicker(){
    const groups={};
    dg.cfg.worked_example_presets.forEach(p=>{(groups[p.scenario]=groups[p.scenario]||[]).push(p);});
    return `<details class="dg-presets"><summary class="guide-link">${ico('book')}${esc(t('ds.preset.open'))}</summary>
      <div class="dg-presets-body">
        <p class="guide-note">${ico('info')}${esc(t('ds.preset.text'))}</p>
        <div class="guide-field"><label for="dg-preset">${esc(t('ds.preset.label'))}</label>
          <select id="dg-preset"><option value="">${esc(t('ds.preset.choose'))}</option>${Object.entries(groups).map(([name,ps])=>`<optgroup label="${esc(name)}">${ps.map(p=>`<option value="${esc(p.id)}"${dg.preset===p.id?' selected':''}>${esc(p.id)} — ${esc(DE.labelOf(dg.cfg,'governance_level',p.governance_level))}</option>`).join('')}</optgroup>`).join('')}</select></div>
        <button type="button" class="button secondary" data-dg="preset">${ico('book')}${esc(t('ds.preset.load'))}</button>
      </div></details>`;
  }
  function renderPresetBanner(){
    const p=dg.cfg.worked_example_presets.find(x=>x.id===dg.preset);
    if(!p) return '';
    return `<p class="guide-callout dg-preset-banner" role="status">${ico('book')}<span><strong>${esc(t(dg.presetTouched?'ds.preset.bannerModified':'ds.preset.banner',{id:p.id,name:p.scenario}))}</strong> ${esc(p.validation_boundary)} ${esc(t('ds.preset.inspect'))}</span></p>`;
  }

  /* One option card. Single-choice levels use radios, multiple-choice levels checkboxes: the same card style either way */
  function optionCard(q,opt){
    const multi=q.selection==='multiple', ids=selectedIds(q), on=ids.includes(opt.id);
    const r=q.id===DE.RECORD_QUESTION?opt.match.record:null;
    const desc=r?`${r.record_id} · ${r.scope_class} · ${recordStatus(r)}`:(opt.examples||opt.purpose||'');
    const n=r?null:DE.recordCountFor(dg.cfg,dg.answers,q.id,opt.id);
    return `<label class="guide-option dtree-node dg-option" data-node="O-${esc(q.id)}-${esc(opt.id)}">
        <input type="${multi?'checkbox':'radio'}" name="dg-${esc(q.id)}" value="${esc(opt.id)}"${on?' checked':''} data-dg-q="${esc(q.id)}">
        <span class="guide-option-box">${ico(optionIcons[opt.id]||questionIcons[q.id]||'signpost','guide-option-ico')}<span>
          <b>${esc(r?r.concept_name:opt.label)}</b>
          ${desc?`<span class="guide-route-text">${esc(desc)}</span>`:''}
          <small>${esc(r?t('ds.rec.matchedOn',{n:opt.match.score}):opt.id)}${n!=null?` · ${esc(t('ds.recCount',{n}))}`:''}</small></span></span></label>`;
  }

  function tierLegend(q,done){
    return `<legend data-node="T-${esc(q.id)}"><span class="guide-no" aria-hidden="true">${done?svg('checkCircle'):q.step}</span><span><span class="visually-hidden">${esc(shortQ(q))}: </span>${esc(q.question)}</span></legend>`;
  }
  function renderOpenTier(q,i){
    const cfg=dg.cfg, ok=DE.isComplete(cfg,q,dg.answers);
    const hintKey=q.selection==='single'?'ds.hint.single':q.selection==='multiple'?(q.required?'ds.hint.multi':'ds.hint.optional'):'ds.hint.structured';
    let body;
    if(q.selection==='structured') body=renderAuthority();
    else{
      const opts=DE.optionsFor(cfg,q,dg.answers);
      body=q.id===DE.RECORD_QUESTION?renderRecordOptions(q,opts):`<div class="guide-options dtree-nodes" role="${q.selection==='single'?'radiogroup':'group'}" aria-label="${esc(q.question)}">${opts.map(o=>optionCard(q,o)).join('')}</div>`;
    }
    const ctx=q.id==='governance_level'||q.id==='decision_purposes'?renderEntryContext():'';
    return `<fieldset class="guide-choice dtree-tier dg-tier is-open" id="dg-q-${esc(q.id)}" data-q="${esc(q.id)}" aria-describedby="dg-hint-${esc(q.id)}">
      ${tierLegend(q,false)}
      <p class="guide-hint dg-hint" id="dg-hint-${esc(q.id)}">${esc(t('ds.stepOf',{i:q.step,n:DE.questions(cfg).length}))} · ${esc(t(hintKey))}</p>
      ${q.notice?`<p class="guide-callout dg-notice">${ico('info')}<span>${esc(q.notice)}</span></p>`:''}
      ${ctx}
      ${body}
      <div class="dg-tier-controls">
        <button type="button" class="button secondary" data-dg="prev"${i===0?' disabled':''}><span class="ico guide-back" aria-hidden="true">${svg('arrow')}</span>${esc(t('guide.prev'))}</button>
        <button type="button" class="button primary" data-dg="next" data-q="${esc(q.id)}"${ok?'':' disabled aria-describedby="dg-need-'+esc(q.id)+'"'}>${esc(t(i===inputQs().length-1?'ds.toResult':'ds.next'))}${ico('arrow')}</button>
        ${ok?'':`<span class="dg-need" id="dg-need-${esc(q.id)}">${ico('info')}${esc(t(q.selection==='structured'?'ds.needAuth':'ds.needSelection'))}</span>`}
        ${dg.editing===q.id?`<span class="dg-editing">${esc(t('ds.editing'))}</span>`:''}
      </div>
    </fieldset>`;
  }
  /* entry_contexts: coordination and role boundary for the selected level × role */
  function renderEntryContext(){
    const e=DE.entryContext(dg.cfg,dg.answers.governance_level,dg.answers.user_role_family);
    if(!e) return '';
    return `<div class="guide-emph dg-context"><p><strong>${esc(e.level)} · ${esc(e.role)}</strong></p>
      <p>${esc(t('ds.ctx.coordination'))} ${esc(e.coordination)}</p><p>${esc(t('ds.ctx.boundary'))} ${esc(e.role_boundary)}</p></div>`;
  }

  function renderDoneTier(q){
    let picked;
    if(q.selection==='structured'){
      const a=dg.answers.authority;
      picked=[[t('ds.auth.ownerConfirmed'),yesNo(a.decision_owner_confirmed)],[t('ds.auth.approvals'),yesNo(a.required_approvals_confirmed)],[t('ds.auth.prohibited'),yesNo(dg.answers.explicit_prohibited_use)]]
        .map(([k,v])=>`<li class="guide-option dtree-node dg-picked-card is-picked" data-node="P-${esc(q.id)}-${esc(k)}"><span class="guide-option-box">${ico('userCheck','guide-option-ico')}<span><b>${esc(v)}</b><small>${esc(k)}</small></span></span></li>`).join('');
    }else{
      const ids=selectedIds(q);
      picked=ids.length?ids.map(id=>`<li class="guide-option dtree-node dg-picked-card is-picked" data-node="P-${esc(q.id)}-${esc(id)}"><span class="guide-option-box">${ico(optionIcons[id]||questionIcons[q.id]||'signpost','guide-option-ico')}<span><b>${esc(optionLabel(q,id))}</b><small>${esc(id)}</small></span></span></li>`).join('')
        :`<li class="guide-option dtree-node dg-picked-card is-empty" data-node="P-${esc(q.id)}-none"><span class="guide-option-box">${ico('info','guide-option-ico')}<span><b>${esc(t('ds.rec.noneRetained'))}</b></span></span></li>`;
    }
    return `<fieldset class="guide-choice dtree-tier dg-tier is-done" id="dg-q-${esc(q.id)}" data-q="${esc(q.id)}">
      ${tierLegend(q,true)}
      <ul class="dtree-nodes dg-picked" aria-label="${esc(t('ds.selectedFor',{q:shortQ(q)}))}">${picked}</ul>
      <p class="dg-change-row"><button type="button" class="guide-link" data-dg="change" data-q="${esc(q.id)}" aria-expanded="false" aria-controls="dg-q-${esc(q.id)}">${ico('pencil')}${esc(t('ds.change',{q:shortQ(q)}))}</button></p>
    </fieldset>`;
  }

  /* Level 6: potentially relevant Data Index records, with their limitations visible before selection */
  function renderRecordOptions(q,opts){
    const boundary=(dg.cfg.data_index_records[0]?.guide_applicability||{}).validation_boundary||'';
    if(!opts.length) return `<p class="guide-callout">${ico('alert')}<span>${esc(t('ds.rec.noneMatched'))}</span></p>`;
    return `<p class="guide-note">${ico('info')}<span>${esc(t('ds.rec.meaning'))} ${esc(boundary)}</span></p>
      <div class="guide-options dtree-nodes" role="group" aria-label="${esc(q.question)}">${opts.map(o=>optionCard(q,o)).join('')}</div>
      <details class="table-details dg-record-details"><summary>${ico('file')}${esc(t('ds.rec.details',{n:opts.length}))}</summary>
        <ul class="guide-selected-list">${opts.map(o=>recordCard(o.match.record)).join('')}</ul></details>`;
  }
  function recordCard(r){
    const m=r.metadata||{}, a=r.guide_applicability||{};
    const rows=[[t('ds.rec.concept'),esc(r.concept_name)],[t('ds.rec.domain'),esc(r.operational_data_domain)],[t('ds.rec.scope'),esc(r.scope_class)],
      [t('ds.rec.oecd'),esc((r.oecd_policy_domains||[]).join(', '))],[t('ds.rec.source'),esc(r.typical_source)],[t('ds.rec.gap'),esc(r.known_gap)],
      [t('meta.quality'),txt(m.quality)],[t('meta.comparability'),txt(m.comparability)],[t('meta.permitted'),txt(m.permitted)],
      [t('meta.prohibited'),txt(m.prohibited)],[t('meta.interpretation'),txt(m.interpretation)],[t('ds.rec.ai'),esc(r.ai_boundary)],
      [t('ds.rec.status'),`${esc(recordStatus(r))} · ${esc(t('ds.rec.national'))} ${esc(human(r.national_validation_status))}`],
      [t('ds.rec.applicability'),esc(human(a.status))]];
    return `<li class="guide-selected"><p class="validation-banner">${ico('alert')}${esc(t('meta.banner'))}</p>
      <p class="guide-selected-head"><span class="record-id">${esc(r.record_id)}</span><strong>${esc(r.concept_name)}</strong></p>
      ${dl(rows,'guide-meta')}
      <p class="guide-selected-actions"><a href="#index-record-${esc(r.record_id)}">${esc(t('guide.c.openIndex',{id:r.record_id}))}</a></p></li>`;
  }

  /* Level 10: authority and safeguards (fields from decision_record_schema.properties.authority) */
  function renderAuthority(){
    const a=dg.answers.authority, g=DE.guidance(dg.cfg,dg.answers,msgs());
    const bool=(key,label,hint,val)=>`<fieldset class="guide-field guide-field-radios dg-bool"><legend>${esc(label)}</legend>${hint?`<small class="guide-field-hint">${esc(hint)}</small>`:''}
      <div class="guide-pills">${[true,false].map(v=>`<label class="guide-pill"><input type="radio" name="dg-bool-${esc(key)}" value="${v}" data-dg-bool="${esc(key)}"${val===v?' checked':''}><span>${esc(v?t('ds.yes'):t('ds.no'))}</span></label>`).join('')}</div></fieldset>`;
    const text=(key,label,val,area=false)=>`<div class="guide-field"><label for="dg-t-${key}">${esc(label)}</label>${area
      ?`<textarea id="dg-t-${key}" rows="3" data-dg-text="${key}" aria-describedby="dg-t-${key}-hint">${esc(val)}</textarea><small class="guide-field-hint" id="dg-t-${key}-hint">${esc(t('ds.auth.onePerLine'))}</small>`
      :`<input id="dg-t-${key}" type="text" value="${esc(val||'')}" data-dg-text="${key}" autocomplete="off">`}</div>`;
    return `<p class="guide-callout">${ico('alert')}<span>${esc(dg.cfg.package.authority_boundary)}</span></p>
      <p class="guide-note">${ico('lock')}<span>${esc(t('ds.auth.privacy'))}</span></p>
      <div class="guide-form">
        ${bool('authority.decision_owner_confirmed',t('ds.auth.ownerConfirmed'),'',a.decision_owner_confirmed)}
        <div class="guide-form guide-form-2">
          ${text('decision_owner',t('ds.auth.owner'),a.decision_owner)}
          ${text('source_authority',t('ds.auth.source'),a.source_authority)}
          ${text('access_approval_authority',t('ds.auth.access'),a.access_approval_authority)}
          ${text('competent_final_authority',t('ds.auth.final'),a.competent_final_authority)}
        </div>
        ${bool('authority.required_approvals_confirmed',t('ds.auth.approvals'),t('ds.auth.approvalsHint'),a.required_approvals_confirmed)}
        ${block(t('ds.auth.prohibitedRef'),list(g.prohibited_uses))}
        ${bool('explicit_prohibited_use',t('ds.auth.prohibited'),t('ds.auth.prohibitedHint'),dg.answers.explicit_prohibited_use)}
        <div class="guide-form guide-form-2">
          ${text('monitoring_indicators',t('ds.auth.monitoring'),(dg.answers.monitoring_indicators||[]).join('\n'),true)}
          ${text('reassessment_trigger',t('ds.auth.reassessment'),dg.answers.reassessment_trigger)}
        </div>
      </div>`;
  }

  /* Level 11: the computed guidance outcome, always pending competent human review */
  function renderResultLeaf(){
    const g=DE.guidance(dg.cfg,dg.answers,msgs()), q=resultQ();
    return `<div class="guide-branch dtree-leaf dg-result is-ready" data-node="leaf" id="dg-result" role="status" aria-labelledby="dg-result-label">
      <p class="guide-branch-label" id="dg-result-label"><span class="dtree-diamond" aria-hidden="true"></span>${esc(t('ds.level',{n:q.step}))} · ${esc(q.question)}</p>
      <p class="dg-result-outcome">${outcomeBadge(g.outcome)}</p>
      <p class="guide-branch-text">${esc(t('ds.matchedRules'))} <strong>${esc(g.matched_rule_ids.join(', ')||t('ds.none'))}</strong></p>
      <p class="dg-review">${ico('landmark')}<strong>${esc(t('ds.reviewPending'))}</strong></p>
      <p class="guide-branch-text">${esc(t('ds.resultNext'))}</p>
    </div>`;
  }

  /* ---------------------------------------------------------------- six-stage detailed view of the configured route */
  function renderJourney(){
    const names=dg.cfg.configuration_model.decision_backbone, s=Math.min(dg.stage,names.length-1), n=names.length;
    const practice=(G().stages||[])[s]?.practice;
    const rec=DE.buildDecisionRecord(dg.cfg,dg.answers,{presetId:dg.preset,messages:msgs()});
    const state=i=>i===s?'current':(i<=dg.reached?'done':'todo');
    const steps=names.map((name,i)=>`<li class="is-${state(i)}"><button type="button" data-stage="${i}"${i===s?' aria-current="step"':''}>
        <span class="guide-dot" aria-hidden="true">${state(i)==='done'?svg('checkCircle'):i+1}</span>
        <span class="guide-step-name">${esc(name)}</span>
        <span class="guide-step-state">${esc(t('guide.state.'+state(i)))}</span></button></li>`).join('');
    return `<div class="guide-journey" id="dg-journey">
      <nav class="guide-stepper" aria-label="${esc(t('guide.stagesLabel',{id:rec.configuration_id}))}"><ol>${steps}</ol></nav>
      <section class="guide-stage" aria-labelledby="guide-stage-title">
        <p class="guide-stage-meta"><span class="guide-id">${esc(rec.configuration_id)}</span>${esc(t('guide.stageOf',{i:s+1,n}))}</p>
        <h3 id="guide-stage-title" tabindex="-1">${ico(stageIcons[s]||'signpost','guide-stage-ico')}${esc(names[s])}</h3>
        ${practice?`<p class="guide-practice"><strong>${esc(t('guide.practice'))}</strong> ${esc(practice)}</p>`:''}
        <div class="guide-stage-body">${stageBody(s,rec)}</div>
        <div class="guide-controls">
          <button type="button" class="button secondary" data-dg="stage-prev"${s===0?' disabled':''}><span class="ico guide-back" aria-hidden="true">${svg('arrow')}</span>${esc(t('guide.prev'))}</button>
          ${s<n-1?`<button type="button" class="button primary" data-dg="stage-next">${esc(t('guide.next',{name:names[s+1]}))}${ico('arrow')}</button>`:''}
          <span class="guide-controls-aside">
            <button type="button" class="guide-link" data-dg="change-any">${ico('pencil')}${esc(t('guide.change'))}</button>
            <button type="button" class="guide-link" data-dg="restart">${ico('refresh')}${esc(t('guide.restart'))}</button>
          </span>
        </div>
      </section>
    </div>`;
  }

  function stageBody(i,rec){
    const cfg=dg.cfg, A=dg.answers, g=DE.guidance(cfg,A,msgs()), auth=A.authority;
    const names=(field,ids)=>ids.map(id=>`${DE.labelOf(cfg,field,id)} (${id})`);
    const role=DE.item(cfg,'user_role_families',A.user_role_family), level=DE.item(cfg,'governance_levels',A.governance_level);
    const ctx=DE.entryContext(cfg,A.governance_level,A.user_role_family)||{};
    const authUnresolved=g.unresolved_conditions.filter(x=>/owner|authority|approval/i.test(x)&&!/^EDU-/.test(x));
    const recs=g.records;
    switch(i){
      case 0: return block(t('ds.s.role'),`<p class="guide-lead">${esc(role.label)} (${esc(role.id)})</p><p>${esc(role.need)}</p>
            <p class="guide-note">${ico('info')}<span>${esc(question('user_role_family').notice||'')} ${esc(t('ds.s.roleStatus',{status:human(role.status)}))}</span></p>`)+
          block(t('ds.s.level'),`<p class="guide-lead">${esc(level.label)} (${esc(level.id)})</p><p>${esc(level.purpose)}</p>`)+
          block(t('ds.s.purposes'),list(names('decision_purposes',A.decision_purposes)))+
          block(t('ds.s.oecd'),list(names('oecd_policy_domains',A.oecd_policy_domains))+`<p class="guide-note">${ico('info')}${esc(t('ds.s.oecdNote'))}</p>`)+
          block(t('ds.s.objects'),list(names('decision_objects',A.decision_objects)))+
          block(t('ds.s.action'),list(names('processing_activities',A.processing_activities)))+
          block(t('ds.s.owner'),dl([[t('ds.auth.ownerConfirmed'),esc(yesNo(auth.decision_owner_confirmed))],[t('ds.auth.owner'),txt(auth.decision_owner)],[t('ds.ctx.coordination'),txt(ctx.coordination)]]));
      case 1: {
        const others=g.matches.filter(m=>!A.matched_index_records.includes(m.record.record_id));
        return `<p class="guide-callout">${ico('alert')}<span>${esc(t('ds.rec.meaning'))}</span></p>`+
          block(t('ds.s.dataConditions'),list(names('data_conditions',A.data_conditions)))+
          block(t('ds.s.retained',{n:recs.length}),recs.length?`<ul class="guide-selected-list">${recs.map(recordCard).join('')}</ul>`:`<p class="guide-nr">${esc(t('ds.rec.noneRetained'))}</p>`)+
          block(t('ds.s.otherMatches',{n:others.length}),others.length?`<ul class="guide-records">${others.map(m=>`<li><a href="#index-record-${esc(m.record.record_id)}"><span class="record-id">${esc(m.record.record_id)}</span>${esc(m.record.concept_name)}</a></li>`).join('')}</ul>`:`<p class="guide-nr">${esc(t('ds.none'))}</p>`)+
          block(t('ds.s.limitations'),list(recs.flatMap(r=>[`${r.record_id} — ${t('meta.quality')}: ${r.metadata.quality}`,`${r.record_id} — ${t('meta.comparability')}: ${r.metadata.comparability}`])))+
          block(t('ds.s.missing'),list(g.unresolved_conditions.filter(x=>/^Data condition|No Data Index|outside the record/.test(x))));
      }
      case 2: return `<p class="guide-callout">${ico('alert')}<span>${esc(t('ds.s.sourcesNote'))}</span></p>`+
          (recs.length?recs.map(r=>block(`${r.record_id} · ${r.concept_name}`,dl([[t('ds.rec.source'),esc(r.typical_source)],[t('ds.s.availability'),esc(r.known_gap)],
            [t('ds.s.accessClass'),esc([r.metadata.access,r.metadata.personal].filter(Boolean).join(' '))],[t('ds.s.authority'),esc(r.metadata.governance||'')],
            [t('ds.s.update'),txt(r.metadata.update)],[t('ds.s.interop'),txt(r.metadata.format)],
            [t('ds.s.validation'),`${esc(recordStatus(r))} · ${esc(t('ds.rec.national'))} ${esc(human(r.national_validation_status))}`]],'guide-meta'))).join('')
            :block('',`<p class="guide-nr">${esc(t('ds.rec.noneRetained'))}</p>`))+
          block(t('ds.s.confirmedSource'),dl([[t('ds.auth.source'),txt(auth.source_authority)],[t('ds.auth.access'),txt(auth.access_approval_authority)]]));
      case 3: return `<p class="guide-callout">${ico('alert')}<span>${esc(t('ds.s.govWarning'))}</span></p>`+
          block(t('ds.s.roles'),dl([[t('ds.auth.owner'),`${txt(auth.decision_owner)} · ${esc(yesNo(auth.decision_owner_confirmed))}`],
            [t('ds.auth.source'),txt(auth.source_authority)],
            [t('ds.s.steward'),recs.length?esc(recs.map(r=>`${r.record_id}: ${r.metadata.governance}`).join(' | ')):txt(null)],
            [t('ds.auth.access'),txt(auth.access_approval_authority)],
            [t('ds.auth.final'),txt(auth.competent_final_authority)],
            [t('ds.auth.approvals'),esc(yesNo(auth.required_approvals_confirmed))],
            [t('ds.ctx.coordination'),txt(ctx.coordination)],[t('ds.ctx.boundary'),txt(ctx.role_boundary)]]))+
          block(t('ds.s.unresolvedRoles'),list(authUnresolved));
      case 4: {
        const esc8=g.matched.filter(r=>['ESCALATE','STOP'].includes(r.then.outcome));
        const aiSel=A.processing_activities.includes('AI')||A.risk_conditions.includes('AI');
        return block(t('ds.s.safeguards'),`<ul class="guide-list guide-checks">${g.safeguards.map(x=>`<li>${ico('shieldCheck')}<span>${esc(x)}</span></li>`).join('')}</ul>`)+
          block(t('ds.s.categories'),`<ul class="guide-list guide-checks dg-tbc">${['minimisation','privacy','disclosure','quality','security','fairness','accessibility','oversight'].map(k=>`<li>${ico('info')}<span>${esc(t('ds.sg.'+k))} — <em>${esc(t('ds.sg.tbc'))}</em></span></li>`).join('')}</ul>`)+
          block(t('ds.s.ai'),list(recs.map(r=>`${r.record_id}: ${r.ai_boundary}`))+(aiSel?`<p class="guide-note">${ico('alert')}${esc(t('ds.s.aiSelected'))}</p>`:''))+
          block(t('ds.s.prohibited'),list(g.prohibited_uses))+
          block(t('ds.s.escalation'),esc8.length?`<ul class="guide-list">${esc8.map(r=>`<li><strong>${esc(r.id)} · ${esc(r.then.outcome)}</strong> — ${esc(r.then.reason)}</li>`).join('')}</ul>`:`<p class="guide-nr">${esc(t('ds.none'))}</p>`);
      }
      case 5: return renderDecisionStage(rec,g);
    }
    return '';
  }
  const question=id=>DE.question(dg.cfg,id)||{};

  function renderDecisionStage(rec,g){
    const errors=DE.validateDecisionRecord(dg.cfgEn,DE.buildDecisionRecord(dg.cfgEn,dg.answers,{presetId:dg.preset})), R=rec.guidance_result, H=rec.human_review;
    const rules=g.matched.map(r=>`<tr><td><span class="record-id">${esc(r.id)}</span></td><td>${esc(r.priority)}</td><td>${outcomeBadge(r.then.outcome,'is-small')}</td><td>${esc(r.then.reason)}</td></tr>`).join('');
    return block(t('ds.d.outcome'),`<p>${outcomeBadge(R.outcome)}</p><p class="guide-note">${ico('info')}${esc(t('ds.d.precedence',{list:dg.cfg.rule_engine.outcome_precedence.join(' › ')}))}</p>`)+
      block(t('ds.d.rules'),rules?`<div class="responsive-table"><table class="compact dg-rules-table"><thead><tr><th scope="col">${esc(t('ds.d.rule'))}</th><th scope="col">${esc(t('ds.d.priority'))}</th><th scope="col">${esc(t('ds.d.ruleOutcome'))}</th><th scope="col">${esc(t('ds.d.reason'))}</th></tr></thead><tbody>${rules}</tbody></table></div>`:`<p class="guide-nr">${esc(t('ds.none'))}</p>`)+
      block(t('ds.d.actions'),list(R.required_actions))+
      block(t('ds.d.unresolved'),list(R.unresolved_conditions))+
      `<div class="guide-record" id="dg-record">
        <h4 class="guide-record-title">${ico('file')}${esc(t('ds.d.recordTitle'))}</h4>
        <p class="guide-note">${ico('info')}${esc(t('ds.d.recordText'))}</p>
        ${dl([
          [t('ds.d.configId'),`<span class="record-id">${esc(rec.configuration_id)}</span>`],[t('ds.d.schema'),esc(rec.schema_version)],
          [t('ds.d.preset'),rec.preset_id?esc(t(dg.presetTouched?'ds.d.presetModified':'ds.d.presetUsed',{id:rec.preset_id})):esc(t('ds.d.manual'))],
          [t('ds.s.role'),esc(rec.user_role_family)],[t('ds.s.level'),esc(rec.governance_level)],
          [t('ds.s.purposes'),esc(rec.decision_purposes.join(', '))],[t('ds.s.oecd'),esc(rec.oecd_policy_domains.join(', '))],
          [t('ds.s.objects'),esc(rec.decision_objects.join(', '))],[t('ds.d.records'),esc(rec.matched_index_record_ids.join(', ')||t('ds.none'))],
          [t('ds.s.dataConditions'),esc(rec.data_conditions.join(', '))],[t('ds.s.action'),esc(rec.processing_activities.join(', '))],
          [t('ds.d.risks'),esc(rec.risk_conditions.join(', '))],
          [t('ds.d.authority'),list([`${t('ds.auth.ownerConfirmed')}: ${yesNo(rec.authority.decision_owner_confirmed)}`,`${t('ds.auth.owner')}: ${rec.authority.decision_owner??t('ds.notRecorded')}`,
            `${t('ds.auth.source')}: ${rec.authority.source_authority??t('ds.notRecorded')}`,`${t('ds.auth.access')}: ${rec.authority.access_approval_authority??t('ds.notRecorded')}`,
            `${t('ds.auth.approvals')}: ${yesNo(rec.authority.required_approvals_confirmed)}`,`${t('ds.auth.final')}: ${rec.authority.competent_final_authority??t('ds.notRecorded')}`])],
          [t('ds.auth.prohibited'),esc(yesNo(rec.explicit_prohibited_use))],
          [t('ds.d.outcome'),outcomeBadge(R.outcome,'is-small')],[t('ds.d.rules'),esc(R.matched_rule_ids.join(', '))],
          [t('ds.d.reasons'),list(R.reasons)],[t('ds.d.actions'),list(R.required_actions)],[t('ds.s.safeguards'),list(R.safeguards)],
          [t('ds.s.prohibited'),list(R.prohibited_uses)],[t('ds.d.unresolved'),list(R.unresolved_conditions)],
          [t('ds.d.review'),`<strong>${esc(t('ds.d.reviewStatus',{status:human(H.approval_status)}))}</strong>`],
          [t('ds.auth.monitoring'),list(H.monitoring_indicators)],[t('ds.auth.reassessment'),txt(H.reassessment_trigger)]
        ])}
        <p class="${errors.length?'guide-alert':'guide-note'} dg-schema" role="status">${ico(errors.length?'alert':'checkCircle')}<span>${esc(errors.length?t('ds.d.schemaErrors',{list:errors.join('; ')}):t('ds.d.schemaOk',{v:rec.schema_version}))}</span></p>
        <p class="guide-authority">${ico('landmark')}<strong>${esc(dg.cfg.package.authority_boundary)}</strong></p>
        <p class="guide-print-row"><button type="button" class="button primary" data-dg="export"${errors.length?' disabled':''}>${ico('download')}${esc(t('ds.d.export'))}</button>
          <button type="button" class="button secondary" data-dg="print">${ico('file')}${esc(t('guide.c.print'))}</button></p>
      </div>`;
  }

  /* ---------------------------------------------------------------- connectors
     Wide screens: root -> level 1 -> ... -> result leaf as one trunk; each level fans out from its question to the
     selected cards (and, on the open level, dimmed links to the other options in the first row). Narrow screens use
     the CSS-only indented tree. Decorative only (aria-hidden). */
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
      const rect=el=>{const r=el.getBoundingClientRect();return {x:r.left-box.left+r.width/2,top:r.top-box.top,bottom:r.bottom-box.top};};
      const out=[], lit=new Set();
      let fresh=0;
      const path=(a,b,key,isLit)=>{
        if(b.top-a.bottom<4) return;
        const band=Math.min(30,(b.top-a.bottom)/2), y=b.top-band;
        const d=`M${a.x} ${a.bottom}V${y}C${a.x} ${y+band*.75} ${b.x} ${b.top-band*.75} ${b.x} ${b.top}`;
        const isNew=isLit&&!litBefore.has(key);
        if(isLit) lit.add(key);
        out.push(`<path d="${d}" class="${isLit?'is-lit':'is-dim'}${isNew?' is-draw':''}"${isNew?` pathLength="1" style="animation-delay:${Math.min(fresh++,6)*.12}s"`:''}/>`);
      };
      let from=$('[data-node="root"]',canvas), fromKey='root';
      $$('.dg-tier',canvas).forEach(tier=>{
        const legend=$('legend',tier); if(!from||!legend) return;
        const lg=rect(legend);
        path(rect(from),lg,fromKey+'>'+tier.dataset.q,true);
        const cards=$$('.dtree-node',tier);
        const firstRow=cards.length?Math.min(...cards.map(c=>rect(c).top)):0;
        cards.forEach(c=>{
          const r=rect(c), on=c.classList.contains('is-picked')||!!$('input:checked',c);
          if(Math.abs(r.top-firstRow)<4) path(lg,r,c.dataset.node,on);
        });
        from=$('.dtree-nodes',tier)||legend; fromKey=tier.dataset.q;
      });
      const leaf=$('[data-node="leaf"]',canvas);
      if(from&&leaf) path(rect(from),rect(leaf),fromKey+'>leaf',leaf.classList.contains('is-ready'));
      out.sort((x,y)=>x.includes('is-lit')-y.includes('is-lit'));
      links.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);
      links.innerHTML=out.join('');
      litBefore=lit;
    };
    draw();
    treeObserver=new ResizeObserver(()=>requestAnimationFrame(()=>{
      const r=canvas.getBoundingClientRect();
      if(`${r.width}x${r.height}`!==drawnSize) draw();
    }));
    treeObserver.observe(canvas);
  }
  treeWide.addEventListener('change',()=>paintTree());

  /* ---------------------------------------------------------------- state changes */
  const qName=id=>{const q=DE.question(dg.cfg,id);return q?shortQ(q):id;};
  /* Store an answer; downstream answers that became invalid are removed (and their level reopened), valid ones kept */
  function applyAnswer(field,value){
    const {answers,changed}=DE.setAnswer(dg.cfg,dg.answers,field,value);
    dg.answers=answers;
    const own=field.startsWith('authority.')||field==='explicit_prohibited_use'?DE.AUTHORITY_QUESTION:field;
    const others=changed.filter(id=>id!==own);
    others.forEach(id=>dg.passed.delete(id));
    dg.notice=others.length?t('ds.invalidated',{list:others.map(qName).join(', ')}):'';
    if(dg.preset) dg.presetTouched=true;
    return others;
  }
  /* Re-render, announce the new level (or the result) and move focus to it */
  function focusActive(announceText){
    const act=activeIndex(), q=act>=0?inputQs()[act]:null;
    renderGuide({announce:announceText||(q?t('ds.announceStep',{i:q.step,n:DE.questions(dg.cfg).length,question:q.question}):'')});
    const tier=q&&$(`#dg-q-${CSS.escape(q.id)}`,guideRoot);
    const el=q?tier&&($('input:checked',tier)||$('input',tier)||$('[data-dg="next"]',tier)):$('#dg-result',guideRoot);
    if(!el) return;
    if(!q) el.setAttribute('tabindex','-1');
    el.focus({preventScroll:true});
    (tier||el).scrollIntoView({block:'nearest',behavior:MOTION()});
  }
  function passQuestion(id){
    const q=DE.question(dg.cfg,id);
    if(!q||!DE.isComplete(dg.cfg,q,dg.answers)) return;
    dg.passed.add(id);
    if(dg.editing===id) dg.editing=null;
    if(resultReady()){
      const g=DE.guidance(dg.cfg,dg.answers,msgs());
      focusActive(t('ds.announceResult',{outcome:g.outcome,label:(DE.outcomeItem(dg.cfg,g.outcome)||{}).label||''}));
    }else focusActive();
  }
  function setStage(i,focus){
    const n=dg.cfg.configuration_model.decision_backbone.length;
    dg.stage=Math.max(0,Math.min(n-1,i));dg.reached=Math.max(dg.reached,dg.stage);
    const names=dg.cfg.configuration_model.decision_backbone;
    renderGuide({focus,announce:t('guide.c.announce',{i:dg.stage+1,n,name:names[dg.stage]})});
    const st=$('.guide-stage',guideRoot); if(st) replay(st);
  }
  function openLevel(id){
    dg.editing=id;
    renderGuide({announce:t('ds.announceChange',{q:qName(id)})});
    const tier=$(`#dg-q-${CSS.escape(id)}`,guideRoot);
    tier?.scrollIntoView({block:'start',behavior:MOTION()});
    ($('input:checked',tier)||$('input',tier))?.focus({preventScroll:true});
  }
  function loadPreset(id){
    const a=DE.presetAnswers(dg.cfg,id);
    if(!a) return false;
    resetDecision();
    dg.answers=a;dg.preset=id;
    renderGuide({announce:t('ds.preset.loaded',{id})});
    const tier=$('.dg-tier.is-open',guideRoot);
    tier?.scrollIntoView({block:'start',behavior:MOTION()});
    ($('input:checked',tier)||$('input',tier))?.focus({preventScroll:true});
    return true;
  }
  function exportRecord(){
    const rec=DE.buildDecisionRecord(dg.cfgEn,dg.answers,{presetId:dg.preset});
    if(DE.validateDecisionRecord(dg.cfgEn,rec).length) return;
    const blob=new Blob([JSON.stringify(rec,null,2)+'\n'],{type:'application/json'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);a.download=`${rec.configuration_id}.json`;
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }

  if(guideRoot){
    guideRoot.addEventListener('change',event=>{
      if(!dg.cfg) return;
      const el=event.target;
      if(el.dataset.dgQ){
        const q=DE.question(dg.cfg,el.dataset.dgQ);
        if(q.selection==='single'){applyAnswer(q.id,el.value);passQuestion(q.id);return;}
        const cur=selectedIds(q), next=el.checked?[...cur,el.value]:cur.filter(x=>x!==el.value);
        /* keep the vocabulary order so the record is stable regardless of click order */
        const order=DE.optionsFor(dg.cfg,q,dg.answers).map(o=>o.id);
        applyAnswer(q.id,order.filter(id=>next.includes(id)));
        if(!DE.isComplete(dg.cfg,q,dg.answers)) dg.passed.delete(q.id);
        renderGuide();
        $(`input[name="dg-${CSS.escape(q.id)}"][value="${CSS.escape(el.value)}"]`,guideRoot)?.focus({preventScroll:true});
        return;
      }
      if(el.dataset.dgBool){
        applyAnswer(el.dataset.dgBool,el.value==='true');
        renderGuide();
        $(`input[name="${CSS.escape(el.name)}"][value="${el.value}"]`,guideRoot)?.focus({preventScroll:true});
      }
    });
    /* free-text authority fields: stored as typed, no re-render (keeps focus and caret); they never drive a rule */
    guideRoot.addEventListener('input',event=>{
      const el=event.target, key=el.dataset&&el.dataset.dgText;
      if(!key||!dg.cfg) return;
      if(key==='monitoring_indicators') dg.answers.monitoring_indicators=el.value.split('\n');
      else if(key==='reassessment_trigger') dg.answers.reassessment_trigger=el.value;
      else dg.answers.authority[key]=el.value;
      if(dg.preset) dg.presetTouched=true;
    });
    guideRoot.addEventListener('click',event=>{
      if(!dg.cfg) return;
      const step=event.target.closest('[data-stage]');
      if(step){setStage(Number(step.dataset.stage),`[data-stage="${step.dataset.stage}"]`);return;}
      const b=event.target.closest('[data-dg]'); if(!b||b.disabled) return;
      const act=b.dataset.dg, list=inputQs();
      if(act==='next') passQuestion(b.dataset.q);
      else if(act==='prev'){const i=activeIndex();if(i>0) openLevel(list[i-1].id);}
      else if(act==='change') openLevel(b.dataset.q);
      else if(act==='change-any'){
        const tree=$('#dg-tree',guideRoot); tree?.scrollIntoView({block:'start',behavior:MOTION()});
        $('[data-dg="change"]',tree)?.focus({preventScroll:true});
      }
      else if(act==='restart'){
        if(hasAnswers()&&!window.confirm(t('ds.restartConfirm'))) return;
        resetDecision();
        renderGuide({announce:t('ds.restarted')});
        $('#dg-tree',guideRoot)?.scrollIntoView({block:'start',behavior:MOTION()});
        $('input[name="dg-user_role_family"]',guideRoot)?.focus({preventScroll:true});
      }
      else if(act==='preset'){
        const id=$('#dg-preset',guideRoot)?.value;
        if(!id) return;
        if(hasAnswers()&&!dg.preset&&!window.confirm(t('ds.preset.replace'))) return;
        loadPreset(id);
      }
      else if(act==='stage-prev') setStage(dg.stage-1,dg.stage-1>0?'[data-dg="stage-prev"]':'[data-dg="stage-next"]');
      else if(act==='stage-next') setStage(dg.stage+1,'#guide-stage-title');
      else if(act==='export') exportRecord();
      else if(act==='print'){
        document.body.classList.add('guide-printing');
        window.addEventListener('afterprint',()=>document.body.classList.remove('guide-printing'),{once:true});
        window.print();
      }
    });
  }

  /* Non-interactive text version of the configuration (question flow, vocabularies, rules, presets) */
  function renderGuideSummary(){
    if(!guideSummary||!dg.cfg) return;
    localizeConfig();
    const cfg=dg.cfg, space=cfg.configuration_model.theoretical_configuration_space;
    const table=(head,rows)=>`<div class="responsive-table"><table><thead><tr>${head.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    guideSummary.innerHTML=`<summary>${ico('file')}${esc(t('ds.sum.title'))}</summary>
      <p>${esc(cfg.package.title)} · ${esc(t('ds.sum.version',{v:cfg.package.version}))} · ${esc(human(cfg.package.lifecycle_status))}</p>
      <h3>${esc(t('ds.sum.flow'))}</h3>
      ${table([t('ds.sum.step'),t('ds.sum.question'),t('ds.sum.selection'),t('ds.sum.values')],DE.questions(cfg).map(q=>[esc(q.step),esc(q.question),esc(human(q.selection)),
        esc(q.vocabulary?DE.vocab(cfg,q.vocabulary).map(x=>`${x.id} — ${x.label}`).join('; '):q.source?t('ds.sum.records',{n:cfg.data_index_records.length}):t('ds.sum.structured'))]))}
      <p>${esc(t('ds.sum.space',{count:space.count.toLocaleString('en'),calc:space.calculation}))} ${esc(space.interpretation)} ${esc(space.processing_note)}</p>
      <h3>${esc(t('ds.sum.rules'))}</h3>
      ${table([t('ds.d.rule'),t('ds.d.priority'),t('ds.d.ruleOutcome'),t('ds.d.reason'),t('ds.d.actions')],cfg.rule_engine.rules.map(r=>[esc(r.id),esc(r.priority),esc(r.then.outcome),esc(r.then.reason),esc((r.then.required_actions||[]).join('; '))]))}
      <p>${esc(t('ds.d.precedence',{list:cfg.rule_engine.outcome_precedence.join(' › ')}))}</p>
      <h3>${esc(t('ds.sum.presets'))}</h3>
      <p>${esc(human(cfg.configuration_model.worked_examples_mode))}.</p>
      <ul class="guide-id-list"><li><span>${esc(t('ds.sum.presetLinks'))}</span>${cfg.worked_example_presets.map(p=>`<a href="#scenarios-preset-${esc(p.id)}" aria-label="${esc(t('ds.preset.openOne',{id:p.id,name:p.scenario}))}">${esc(p.id)}</a>`).join('')}</li></ul>`;
  }

  /* Deep links: #scenarios-preset-TPD-SCH (and the earlier #scenarios-guide-TPD-SCH, still used by Data Index records)
     load that optional reference preset into the configurable tree. */
  function applyGuideHash(){
    const m=/^#scenarios-(?:guide|preset)-([A-Z]+-[A-Z]+)$/.exec(location.hash);
    if(!m||!dg.cfg) return;
    if(dg.preset===m[1]&&!dg.presetTouched) return;
    if(!loadPreset(m[1])) return;
    requestAnimationFrame(()=>requestAnimationFrame(()=>$('#scenarios-guide')?.scrollIntoView({block:'start'})));
  }
  renderGuide();
  if(DE&&guideRoot){
    DE.loadConfig().then(cfg=>{
      dg.cfgEn=cfg;dg.cfgLang=null;localizeConfig();resetDecision();
      renderGuide();renderGuideSummary();applyGuideHash();
    }).catch(e=>{dg.error=e.message;renderGuide();});
  }else if(guideRoot){dg.error='decision-engine.js not loaded';renderGuide();}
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
