/* VELORA X1 — home / C.02. Layout and motion stay local to the home route. */
const frontPage=(()=>{
 const scenes=[
  {label:'承弧',img:'arc',alt:'米白 X1 正面，两道弯木顺着椅背向上延伸',title:['身体的弧度','设计的尺度']},
  {label:'居家',img:'home',alt:'窗前的木质书桌旁，阳光照在 X1 坐垫上',title:['窗边的光，','桌前的米白。']},
  {label:'阅读',img:'read',alt:'坐在 X1 上翻看一本书',title:['合上电脑，','翻开一本书。']}
 ];
 const parts=[
  {name:'弧面头枕',src:'contour',x:61,y:7,alt:'弧面头枕的包边与织物纹理',copy:'轻轻向后靠，感受枕面两侧微微翘起的弧度。'},
  {name:'网布椅背',src:'mesh',x:58,y:26,alt:'指尖拂过椅背的米白网布',copy:'透过细密的网孔，可以看见背后支架的弧线。'},
  {name:'独立腰托',src:'touch',x:54,y:44,alt:'手指按在凸起的独立腰托上',copy:'腰托从网背向前隆起。坐到坐垫深处，试试它贴合腰部的位置。'},
  {name:'织物坐垫',src:'cushion',x:30,y:62,alt:'坐垫织物包裹着圆弧形的前沿',copy:'坐面沿前缘向下弯。双脚平放时，留意膝窝和坐垫之间的距离。'}
 ];
 const zoom='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15.5 15.5 22 22M7 10H13M10 7V13"/></svg>';
 function markup(scene){
 const vec='<svg viewBox="0 0 32 20" width="29" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 10h28m-8-8 8 8-8 8"/></svg>'
 const emblem='<svg viewBox="0 0 146 72" aria-hidden="true"><path d="M1 9C38 5 33 48 76 46Q102 46 143 25C123 47 94 58 73 57C30 55 32 21 1 9" fill="currentColor"/><path d="M10 31Q52 88 126 44Q55 100 10 31Z" fill="currentColor"/></svg>'
 const type=(s,i)=>s.title.map((l,j)=>'<span class="arc-cut">'+[...l].map((c,k)=>'<span class="arc-letter'+(c==='的'?' small-de':'')+(/[，。]/.test(c)?' punct':'')+'">'+(i?c:'<svg viewBox="0 0 112 116">'+window.arcLetters[j][k]+'</svg>')+'</span>').join('')+'</span>').join(i?'':emblem)
 const heads=scenes.map((s,i)=>'<span class="arc-title'+(i===scene?' active':'')+'" aria-hidden="'+(i!==scene)+'"><span class="arc-sr">'+s.title.join(' ')+'</span><span class="arc-phrases" aria-hidden="true">'+type(s,i)+'</span></span>').join('')
 const star='<svg width="0" height="0" style="position:absolute;pointer-events:none" aria-hidden="true"><defs><clipPath id="arc-crest" clipPathUnits="objectBoundingBox"><path transform="scale(.0005980861244 .0010626992561)" fill-rule="evenodd" clip-rule="evenodd" d="M1043 232 C1055 196 1115 197 1130 152 C1108 148 1095 127 1100 94 Q1105 62 1133 53 C1169 41 1193 65 1303 35 Q1323 28 1325 39 L1325 49 C1311 63 1310 72 1309 84 Q1322 85 1328 97 C1348 147 1356 151 1378 179 Q1391 195 1388 218 L1383 234 Z M1150 181 Q1155 164 1160 155 L1199 154 L1199 165 Q1198 171 1193 172 L1156 183 Q1152 185 1150 181 Z M1226 153 L1270 150 L1271 158 L1228 159 Z M1298 144 L1306 134 L1307 106 C1319 134 1334 159 1333 174 Q1332 181 1324 178 L1305 171 Q1298 170 1298 144 Z"/></clipPath><clipPath id="arc-room-cut" clipPathUnits="objectBoundingBox"><path id="arc-cut-line"/></clipPath></defs></svg>'
 return `<div class="arc-hold"><div class="arc-stage">${star}
 <section class="hero opening02" data-frame="${scene}" aria-label="X1 场景展示" tabindex="0" aria-roledescription="轮播">
 <div class="arc-heading">
  <h1 aria-live="polite" aria-atomic="true">${heads}</h1>
  <div class="arc-gate">${to('x1','探索 X1'+vec,'arc-enter')}${to('x1/fit',icon('fit')+'查看尺寸','arc-fit')}</div>
 </div>
 <div class="arc-deck" aria-label="拖动或点击图片切换场景">
  <svg class="arc-thread" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1440 450">
   <defs><linearGradient id="arc-gild"><stop stop-color="#a97538"/><stop offset=".32" stop-color="#edd3aa"/><stop offset=".69" stop-color="#ad7344"/><stop offset=".9" stop-color="#d3ad79"/><stop offset="1" stop-color="#956138"/></linearGradient></defs>
   ${Array.from({length:4},(_,i)=>`<path pathLength="1" d="M-80 ${85+i*30}C180 ${-140+i*32} 392 ${342+i*9} 705 ${349+i*6} S1282 ${-136+i*41} 1520 ${95+i*13}"/>`).join('')}
  </svg>
  ${['mesh','contour'].map((k,i)=>`<button type="button" class="arc-wing" data-macro="${1-i}" aria-label="查看${parts[1-i].name}特写">${pic(k,parts[1-i].alt,'','draggable="false"')}</button>`).join('')}
  ${scenes.map((s,i)=>`<button class="arc-shot" data-card="${i}" aria-label="${s.label}场景" type="button"><span class="arc-picture">${pic(s.img,s.alt,'','draggable="false" decoding="async" '+(i===scene?'fetchpriority="high"':''))}</span>${i===0?pic(s.img,'','arc-crown','aria-hidden="true" draggable="false"'):''}</button>`).join('')}
 </div>
 <div class="arc-tag">${art('x1','X1')}${art('name','人体工学椅')}</div>
 <div class="arc-tools wrap">
  <button class="arc-down" type="button" aria-label="向下滚动到居家日常"><span>${vec}</span>向下探索</button>
  <div class="arc-switch"><button type="button" data-dir="-1" aria-label="上一幅">${vec}</button>
   <div class="arc-tabs" role="group" aria-label="切换场景">${scenes.map((s,i)=>`<button type="button" data-tour="${i}" aria-pressed="${i===scene}">${s.label}</button>`).join('')}<i></i></div>
   <button type="button" data-dir="1" aria-label="下一幅">${vec}</button>
  </div>
  <button class="arc-fabric" type="button" data-fabric aria-label="查看米白织物的细节"><span class="weave"></span><span>米白 <small>IVORY</small></span></button>
 </div>
 </section>
 <section class="story-home" aria-label="居家工作">
   <div class="story-grid wrap">
     <div class="storywords"><span class="section-note02">居家日常</span>
       <h2><span>一张书桌，</span><br><span>两种节奏。</span></h2><p>上午，摊开图纸，靠近桌面。<br>傍晚，转向窗边，读完昨天那一页。</p>
       <p>温润的木色、米白的织物，和一把顺着身体弧度的椅子。</p>
       ${to('x1','了解 X1 人体工学椅','hairlink')}</div>
     <div class="arc-day">
       <div class="arc-clock" role="group" aria-label="查看不同时间的书桌">
         <button type="button" data-time="0" aria-pressed="true">09:30　工作</button><button type="button" data-time="1" aria-pressed="false">14:00　午后</button><button type="button" data-time="2" aria-pressed="false">18:30　阅读</button>
       </div>
     </div>
   </div>
   <div class="arc-window"><div class="arc-view">${[['desk','坐在窗边的 X1 上绘制草图'],['room','午后的书桌与 X1'],['read','伏案之后，在窗边翻开一本书']].map(([s,t],i)=>pic(s,t,'','aria-hidden="'+!!i+'"')).join('')}</div></div>
   <svg class="arc-ribbon" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path fill="#c89e70"/><path fill="#f6eddb"/><path fill="#e0c29e"/></svg>
 </section>
 </div></div>
 <nav class="arc-chapters" aria-label="首页章节" hidden>${['承弧','日常','细节','体验'].map((v,i)=>`<button type="button" data-chapter="${i}">${v}</button>`).join('')}<i></i><b></b></nav>
 <section class="explorer" aria-labelledby="exploreTitle"><div class="wrap">
   <div class="expHead"><div><span class="section-note02">材质与结构</span><h2 id="exploreTitle">坐下来，试试这一弧。</h2></div>${to('x1/fit','查看完整规格','hairlink')}</div>
   <div class="expGrid">
    <div class="diagram02"><div class="chair02">${art('drawing','X1 线稿，选择头枕、椅背、腰托或坐垫查看细节')}
     ${parts.map((p,i)=>`<button type="button" class="point" data-part="${i}" aria-pressed="${i===2}" style="--x:${p.x}%;--y:${p.y}%" aria-label="查看${p.name}"><i></i><span>${p.name}</span></button>`).join('')}
    </div></div>
    <div class="partGallery"><button type="button" class="macro02" aria-label="放大独立腰托特写" aria-haspopup="dialog">${parts.map((p,i)=>pic(p.src,p.alt,'shutter'+(i===2?' shown':''),'aria-hidden="'+(i!==2)+'"')).join('')}<span class="expandmark">${zoom}</span></button>
    <div class="partNav" role="group" aria-label="查看部件">${parts.map((p,i)=>`<button type="button" data-part="${i}" aria-pressed="${i===2}">${p.name}</button>`).join('')}</div>
    <div class="partFoot" aria-live="polite" aria-atomic="true"><h3>${parts[2].name}</h3><p>${parts[2].copy}</p></div></div>
   </div></div>
 </section>
 <section class="home-links" aria-label="体验与采购">
   <a href="#store"><div class="bleed">${pic('store','维洛拉上海体验店的门头与玻璃橱窗')}</div><div class="pathCaption"><span class="minor">到店试坐</span><h2>上海体验店</h2><p>上海岸禾创意园 A1-101</p><span class="hairlink">${eventOn()?'查看门店与预约':'查看门店'}</span></div></a>
   <a href="#business"><div class="bleed">${pic('work','设计工作室共用长桌和米白 X1')}</div><div class="pathCaption"><span class="minor">团队试用</span><h2>企业采购</h2><p>计划采购 10 把及以上，可申请样椅。</p><span class="hairlink">了解企业试用</span></div></a>
 </section>`
}
let api=null, shadeViewer=false;
const q=(e,s)=>e.querySelector(s),qa=(e,s)=>Array.from(e.querySelectorAll(s))
function mount(holder,index){
 const root=q(holder,'.opening02'), station=q(holder,'.explorer'),shutters=qa(station,'.shutter'),macro=q(station,'.macro02');
 const abort=new AbortController(),sig=abort.signal,listen=(n,e,f,opt={})=>n.addEventListener(e,f,{...opt,signal:sig});
 const gs=window.gsap, reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const allow=()=>!!gs&&!reduced.matches;
 let part=2,detail=null,observer,transitions=new Set();
 const animate=(seq)=>{transitions.add(seq);seq.eventCallback('onComplete',()=>transitions.delete(seq));return seq};
 const select=(nodes,idx)=>nodes.forEach((el,i)=>el.classList.toggle('shown',i===idx));
 function applyNow(){
  for(const tl of transitions)tl.progress(1).kill();transitions.clear()
 }
 listen(reduced,'change',()=>{if(!allow()){applyNow();observer?.disconnect()}});
 function setPart(i){
  i=Number(i);if(i===part)return;
  detail?.progress(1);const old=part;part=i;
  qa(station,'[data-part]').forEach(n=>n.setAttribute('aria-pressed',Number(n.dataset.part)===i));
  q(station,'.partFoot h3').textContent=parts[i].name;
  q(station,'.partFoot p').textContent=parts[i].copy;
  macro.setAttribute('aria-label','放大'+parts[i].name+'特写');
  shutters.forEach((el,j)=>el.setAttribute('aria-hidden',i!==j));
  function settle(){select(shutters,i);shutters[old].removeAttribute('style');shutters[i].removeAttribute('style')}
  if(!allow()){settle();return}
  const next=shutters[i];next.style.visibility='visible';next.style.zIndex='1';
  detail=animate(gs.timeline({defaults:{ease:'power2.out',duration:.5}}))
   .addLabel('inspect')
   .fromTo(next,{opacity:0},{opacity:1,ease:'sine.inOut'},'inspect')
   .fromTo(next,{scale:1.06},{scale:1,duration:.82},'inspect')
   .fromTo(qa(station,'.partFoot>*'),{opacity:0,y:9},{opacity:1,y:0,duration:.42,stagger:.045,clearProps:'opacity,transform'},'inspect+=.07')
   .call(settle)
 }
 function closeup(idx){
  const p=parts[idx];shadeViewer=true;
  dlg.classList.add('loupe02');
  panel(p.name,`<div class="zoom-photo">${pic(p.src,p.alt)}</div><div class="loupeTabs">${parts.map((e,j)=>`<button type="button" data-viewpart="${j}" aria-pressed="${j===idx}">${e.name}</button>`).join('')}</div>`);
 }
 listen(dlg,'close',()=>{dlg.classList.remove('loupe02');shadeViewer=false});
 listen(dlg,'click',e=>{
  if(!shadeViewer)return;
  const b=e.target.closest('[data-viewpart]');
  if(b){setPart(b.dataset.viewpart);closeup(part);q(dlg,'[data-viewpart="'+part+'"]').focus({preventScroll:true})}
  if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeTray()}
 });
 listen(station,'click',e=>{
  const el=e.target.closest('[data-part]');if(el)setPart(el.dataset.part);
  if(e.target.closest('.macro02'))closeup(part)
 });
 listen(q(root,'[data-fabric]'),'click',()=>{setPart(3);station.scrollIntoView({block:'center',behavior:allow()?'smooth':'auto'});q(station,'.macro02').focus({preventScroll:true})});
 const artDeck=window.arcHome.mount(holder,index,listen,i=>{tour=i},i=>{setPart(i);closeup(i)});
 listen(station,'keydown',e=>{
  const b=e.target.closest('[data-part]');if(!b||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();setPart((Number(b.dataset.part)+(['ArrowLeft','ArrowUp'].includes(e.key)?3:1))%4);
  q(station,(b.classList.contains('point')?'.chair02 ':'.partNav ')+'[data-part="'+part+'"]').focus({preventScroll:true})
 });
 if(allow()){
  if('IntersectionObserver'in window){
   observer=new IntersectionObserver((records)=>{
    records.forEach(rec=>{
     if(!rec.isIntersecting)return;
     observer.unobserve(rec.target);
     if(!allow())return;
     let el=rec.target,tl=animate(gs.timeline({defaults:{ease:'power3.out',duration:.78}}));
     const fadeWords=(nodes,at=0)=>tl.from(nodes,{opacity:0,y:19,stagger:.075,clearProps:'transform,opacity'},at);
     if(el.matches('.explorer')){
      fadeWords(qa(el,'.expHead>*,.diagram02,.partGallery'));
      tl.from(qa(el,'.point i'),{opacity:0,scale:.4,stagger:.1,duration:.5,clearProps:'transform,opacity'},.39)
     }else{fadeWords(qa(el,'.pathCaption'),.06)}
    })
   },{threshold:0,rootMargin:'0px 0px -5% 0px'});
   qa(holder,'.explorer,.home-links').forEach(el=>observer.observe(el));
  }
 }
 api={scene:artDeck.select,destroy(){artDeck.dispose();abort.abort();observer?.disconnect();transitions.forEach(t=>t.kill());transitions.clear();dlg.classList.remove('loupe02');shadeViewer=false}}
}
return {markup,mount,select:i=>api?.scene(i),dispose:()=>{api?.destroy();api=null}}
})();
