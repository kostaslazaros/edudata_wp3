/* Interactive diagrams: clickable hotspots with short explanations, plus a
   full-screen viewer with zoom (buttons, mouse wheel, double-click) and drag-to-pan.
   Hotspot boxes are percentages of the image: [left, top, width, height].
   Their titles and explanations are in data.js (EDUDATA.diagrams) so they can be translated. */
(()=>{
  'use strict';
  const HOTSPOTS={
    'd31_cycle.png':[[1.9,11.6,15.4,42.5],[21.75,11.6,15.3,42.5],[41.55,11.6,15.3,42.5],[61.35,11.6,16.8,42.5],[82.75,11.6,15.3,42.5],[38,72,26,20]],
    'd31_architecture.png':[[42.5,4.2,19.5,8.4],[2,24.9,31.5,15.9],[38,24.9,28.7,15.9],[71.2,24.9,26.8,15.9],[35.2,52.9,30.6,12],[7.8,79.7,34.8,16]],
    'd31_privacy.png':[[22.5,3.5,32.9,9],[12.7,20.9,52.5,16.5],[2.9,48.3,43,9],[51.9,48.3,41.8,9],[51.9,65.3,41.8,11.8],[48.6,87.5,48.3,8.9]],
    'd32_record_structure.png':[[35.1,39.6,24.2,25.1],[4.2,5.8,21.7,14.5],[3.9,30.4,22.5,14.5],[4.2,55.1,21.7,14.5],[3.2,79.7,23.8,14.5],[68.2,5.8,28.5,14.5],[69.9,30.4,25.2,14.5],[73.8,55.1,17.3,14.5],[69.4,79.7,26.1,14.5]]
  };
  const I18N=window.I18N||{t:k=>k,data:()=>window.EDUDATA,onChange:()=>{}};
  const t=I18N.t;
  const texts=file=>((I18N.data().diagrams||{})[file])||[];
  const spotText=(file,i)=>texts(file)[i]||['',''];

  const SVG=p=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const I={
    expand:SVG('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),
    plus:SVG('<path d="M12 5v14M5 12h14"/>'),
    minus:SVG('<path d="M5 12h14"/>'),
    reset:SVG('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
    close:SVG('<path d="M6 6l12 12M18 6 6 18"/>'),
    info:SVG('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>')
  };
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
  const keyOf=img=>(img.getAttribute('src')||'').split('/').pop();

  const spotsHTML=(file,prefix)=>HOTSPOTS[file].map(([l,tp,w,h],i)=>
    `<button type="button" class="dg-spot" data-spot="${i}" style="left:${l}%;top:${tp}%;width:${w}%;height:${h}%" aria-label="${esc(spotText(file,i)[0])}: ${esc(t('dg.showDetails'))}" id="${prefix}-${i}"><span class="dg-dot" aria-hidden="true">${i+1}</span></button>`).join('');
  const relabelSpots=(root,file)=>root.querySelectorAll('.dg-spot').forEach(b=>b.setAttribute('aria-label',`${spotText(file,+b.dataset.spot)[0]}: ${t('dg.showDetails')}`));

  /* ---------------------------------------------------------------- inline figures */
  const figures=[];
  let uid=0;
  document.querySelectorAll('.report-figure img').forEach(img=>{
    const file=keyOf(img);
    if(!HOTSPOTS[file]) return;
    const fig=img.closest('.report-figure');
    const id='dg'+(++uid);
    fig.classList.add('dg-figure');
    const stage=document.createElement('div');
    stage.className='dg-stage';
    img.replaceWith(stage);
    stage.appendChild(img);
    stage.insertAdjacentHTML('beforeend',spotsHTML(file,id)+`<div class="dg-pop" role="dialog" aria-live="polite" hidden></div>`);
    const hint=document.createElement('div');
    hint.className='dg-hint';
    stage.after(hint);
    const pop=stage.querySelector('.dg-pop');
    let open=-1;
    const renderHint=()=>{hint.innerHTML=`<span>${I.info}${esc(t('dg.hint'))}</span><button type="button" class="dg-open">${I.expand}${esc(t('dg.enlarge'))}</button>`;};
    const closePop=()=>{pop.hidden=true;stage.querySelectorAll('.dg-spot.on').forEach(b=>{b.classList.remove('on');b.setAttribute('aria-expanded','false')});open=-1;};
    const openPop=i=>{
      const b=stage.querySelector(`.dg-spot[data-spot="${i}"]`);
      const [l,tp,w,h]=HOTSPOTS[file][i];
      const [title,text]=spotText(file,i);
      open=i;b.classList.add('on');b.setAttribute('aria-expanded','true');
      pop.innerHTML=`<button type="button" class="dg-pop-close" aria-label="${esc(t('dg.closeDetails'))}">${I.close}</button><strong>${esc(title)}</strong><p>${esc(text)}</p>`;
      pop.style.left=Math.min(Math.max(l+w/2,18),82)+'%';
      pop.classList.toggle('above',tp+h/2>55);
      pop.style.top=(tp+h/2>55?tp:tp+h)+'%';
      pop.hidden=false;
      pop.querySelector('.dg-pop-close').addEventListener('click',ev=>{ev.stopPropagation();closePop();b.focus();});
    };
    renderHint();
    stage.addEventListener('click',e=>{
      const b=e.target.closest('.dg-spot');
      if(!b){ if(e.target===img) openViewer(img,-1); return; }
      const i=+b.dataset.spot;
      if(open===i){closePop();return;}
      closePop();openPop(i);
    });
    document.addEventListener('click',e=>{if(open>-1&&!stage.contains(e.target))closePop();});
    stage.addEventListener('keydown',e=>{if(e.key==='Escape'&&open>-1){const b=stage.querySelector('.dg-spot.on');closePop();b&&b.focus();}});
    hint.addEventListener('click',e=>{if(e.target.closest('.dg-open'))openViewer(img,open);});
    figures.push(()=>{renderHint();relabelSpots(stage,file);if(open>-1){const i=open;closePop();openPop(i);}});
  });

  /* ---------------------------------------------------------------- full-screen viewer */
  const box=document.createElement('div');
  box.className='dg-viewer';box.hidden=true;
  box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-labelledby','dgTitle');
  box.innerHTML=`
    <div class="dg-bar">
      <p id="dgTitle" class="dg-title"></p>
      <div class="dg-tools">
        <button type="button" data-z="out">${I.minus}</button>
        <span class="dg-level" aria-live="polite">100%</span>
        <button type="button" data-z="in">${I.plus}</button>
        <button type="button" data-z="reset">${I.reset}</button>
        <button type="button" class="dg-x">${I.close}</button>
      </div>
    </div>
    <div class="dg-body">
      <div class="dg-view"><div class="dg-canvas"></div></div>
      <aside class="dg-side" aria-live="polite"></aside>
    </div>`;
  document.body.appendChild(box);
  const view=box.querySelector('.dg-view'),canvas=box.querySelector('.dg-canvas'),side=box.querySelector('.dg-side'),level=box.querySelector('.dg-level');
  let st={s:1,x:0,y:0,fit:1,w:0,h:0},fileNow=null,imgNow=null,sideNow=-1,lastFocus=null;
  const labelTools=()=>{
    [['out','dg.zoomOut'],['in','dg.zoomIn'],['reset','dg.fit']].forEach(([z,k])=>box.querySelector(`[data-z="${z}"]`).setAttribute('aria-label',t(k)));
    box.querySelector('.dg-x').setAttribute('aria-label',t('dg.close'));
  };
  labelTools();

  const apply=()=>{canvas.style.transform=`translate(${st.x}px,${st.y}px) scale(${st.s})`;level.textContent=Math.round(st.s/st.fit*100)+'%';canvas.style.setProperty('--inv',1/st.s);};
  const fit=()=>{
    const r=view.getBoundingClientRect();
    st.fit=Math.min((r.width-40)/st.w,(r.height-40)/st.h,1.5);
    st.s=st.fit;st.x=(r.width-st.w*st.s)/2;st.y=(r.height-st.h*st.s)/2;apply();
  };
  const zoomAt=(factor,px,py)=>{
    const r=view.getBoundingClientRect();
    if(px==null){px=r.width/2;py=r.height/2;}
    const ns=Math.min(Math.max(st.s*factor,st.fit*.6),st.fit*6);
    st.x=px-(px-st.x)*ns/st.s;st.y=py-(py-st.y)*ns/st.s;st.s=ns;apply();
  };
  const showSide=i=>{
    sideNow=i;
    const list=texts(fileNow),n=HOTSPOTS[fileNow].length;
    canvas.querySelectorAll('.dg-spot').forEach(b=>b.classList.toggle('on',+b.dataset.spot===i));
    if(i<0){side.innerHTML=`<p class="dg-side-lead">${I.info}${esc(t('dg.select'))}</p><ol>${HOTSPOTS[fileNow].map((_,j)=>`<li><button type="button" data-pick="${j}">${esc((list[j]||[''])[0])}</button></li>`).join('')}</ol>`;return;}
    const [title,text]=spotText(fileNow,i);
    side.innerHTML=`<p class="dg-side-num">${esc(t('dg.of',{i:i+1,n}))}</p><h3>${esc(title)}</h3><p>${esc(text)}</p>
      <div class="dg-side-nav"><button type="button" data-pick="${(i-1+n)%n}">${esc(t('dg.prev'))}</button><button type="button" data-pick="${(i+1)%n}">${esc(t('dg.next'))}</button></div>
      <button type="button" class="dg-side-all" data-pick="-1">${esc(t('dg.all'))}</button>`;
  };
  const setTitle=()=>{const cap=imgNow.closest('figure')?.querySelector('figcaption');box.querySelector('.dg-title').textContent=cap?cap.textContent.split('. ')[0]:imgNow.alt;};
  function openViewer(img,i){
    lastFocus=document.activeElement;
    imgNow=img;fileNow=keyOf(img);
    st.w=img.naturalWidth||1200;st.h=img.naturalHeight||800;
    setTitle();
    canvas.style.width=st.w+'px';canvas.style.height=st.h+'px';
    canvas.innerHTML=`<img src="${esc(img.getAttribute('src'))}" alt="${esc(img.alt)}" draggable="false">${spotsHTML(fileNow,'dgv')}`;
    box.hidden=false;document.documentElement.classList.add('dg-lock');
    requestAnimationFrame(()=>{fit();showSide(i);box.querySelector('.dg-x').focus();});
  }
  const closeViewer=()=>{box.hidden=true;document.documentElement.classList.remove('dg-lock');lastFocus&&lastFocus.focus();};

  box.querySelector('.dg-tools').addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.classList.contains('dg-x'))return closeViewer();
    ({in:()=>zoomAt(1.35),out:()=>zoomAt(1/1.35),reset:fit})[b.dataset.z]?.();
  });
  side.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b)showSide(+b.dataset.pick);});
  box.addEventListener('keydown',e=>{
    if(e.key==='Escape')closeViewer();
    else if(e.key==='+'||e.key==='=')zoomAt(1.25);
    else if(e.key==='-')zoomAt(1/1.25);
    else if(e.key==='0')fit();
    else if(e.key==='Tab'){const f=[...box.querySelectorAll('button')].filter(b=>b.offsetParent);const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}
  });
  view.addEventListener('wheel',e=>{e.preventDefault();const r=view.getBoundingClientRect();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX-r.left,e.clientY-r.top);},{passive:false});
  view.addEventListener('dblclick',e=>{if(e.target.closest('.dg-spot'))return;const r=view.getBoundingClientRect();zoomAt(1.6,e.clientX-r.left,e.clientY-r.top);});

  // drag to pan (mouse / pen / one finger) and pinch to zoom (two fingers)
  const pts=new Map();let drag=null,moved=false,pinch=null;
  view.addEventListener('pointerdown',e=>{
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===1){drag={x:e.clientX,y:e.clientY,ox:st.x,oy:st.y};moved=false;}
    if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:st.s};drag=null;}
  });
  view.addEventListener('pointermove',e=>{
    if(!pts.has(e.pointerId))return;
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pinch&&pts.size===2){const [a,b]=[...pts.values()];const r=view.getBoundingClientRect();zoomAt((pinch.s*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d)/st.s,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);moved=true;return;}
    if(!drag)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!moved&&Math.hypot(dx,dy)<5)return;
    if(!moved){moved=true;view.setPointerCapture(e.pointerId);view.classList.add('grabbing');}
    st.x=drag.ox+dx;st.y=drag.oy+dy;apply();
  });
  const end=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;if(!pts.size){drag=null;view.classList.remove('grabbing');}};
  view.addEventListener('pointerup',end);view.addEventListener('pointercancel',end);
  view.addEventListener('click',e=>{
    if(moved){moved=false;return;}
    const b=e.target.closest('.dg-spot');if(b)showSide(+b.dataset.spot);
  });
  window.addEventListener('resize',()=>{if(!box.hidden)fit();});

  /* re-read texts when the language changes */
  I18N.onChange(()=>{
    figures.forEach(fn=>fn());
    labelTools();
    if(!box.hidden){setTitle();relabelSpots(canvas,fileNow);showSide(sideNow);}
  });
})();
