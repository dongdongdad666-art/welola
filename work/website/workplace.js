/* VELORA FOR TEAMS | a three-panel study of the X1 at work */
window.Workplace=(()=>{
 'use strict'
 const arrow='<svg aria-hidden="true" viewBox="0 0 24 16"><path d="M1 8H22M15 1L22 8 15 15"/></svg>'
 const down='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2v13m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>'
 const glint='<svg class="bf-flourish" aria-hidden="true" viewBox="0 0 680 356"><path d="M0 14C160 14 155 195 351 195C479 195 577 121 680 105C553 156 475 242 338 242C135 242 142 72 0 14Z"/><path d="M40 110C156 327 374 330 607 194C443 358 166 405 40 110Z"/></svg>'
 const zoom='<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>'
 // Local file URLs can have opaque origins. Use the bundled PDF bytes for an
 // explicit download without navigating away from a partially filled trial.
 let specTask
 function localSpec(){
  if(!specTask)specTask=new Promise((resolve,reject)=>{
   const loader=document.createElement('script')
   loader.src='assets/teams-spec.js'
   loader.addEventListener('load',()=>{
    const raw=atob(window.veloraSpecBytes),bytes=new Uint8Array(raw.length)
    for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
    delete window.veloraSpecBytes;loader.remove()
    resolve(new Blob([bytes],{type:'application/pdf'}))
   },{once:true})
   loader.onerror=()=>{specTask=null;loader.remove();reject(new Error('Missing spec copy'))}
   document.head.appendChild(loader)
  })
  return specTask
 }
 const data=[
  {title:'团队协作',en:'COLLABORATE',image:'bf-team',alt:'两位设计师围坐在圆桌前，讨论建筑模型。',note:'开会时，试着向前看图，再靠回椅背。感受腰托与后腰的接触。',link:'了解支撑结构',path:'x1/structure'},
  {title:'专注伏案',en:'FOCUS',image:'bf-focus',alt:'设计师坐在米白色 X1 上，前臂放在扶手上打字。',note:'按平时的习惯打字。调节扶手，看肩膀放松时，前臂能否自然落下。',link:'看扶手与座高',path:'x1/fit'},
  {title:'共享工位',en:'WORKSPACE',image:'work',alt:'窗旁的共享长桌配有多把米白 X1。',note:'让不同身高的同事轮流试坐。调好座高后，把椅子推到桌下，看看还剩多少空间。',link:'模拟推入桌下',path:'x1/fit'}
 ]
 const checks=[
  ['量一量工位','先量桌下最低处到地面的净高，再量两侧桌腿间距。别忘了桌下的横梁和线槽。','69 × 67 cm','整椅宽 × 深','对照桌下尺寸','x1/fit'],
  ['让团队轮流试坐','请不同身高的同事在常用工位上打字、看图、后靠。记录座高、扶手位置和腰背的感受。','43 – 53 cm','座高可调','了解调节方式','x1/features'],
  ['确认交期与报价','提供数量、城市和期望到货时间。企业销售将在下一个工作日内联系您，确认试用、交期和报价。','1 把','样椅试用申请','申请样椅试用','business/apply']
 ]
 function action(){return to('business/apply','申请样椅试用'+arrow,'bf-cta')}
 function pdf(){return '<a class="bf-link" href="assets/velora-x1-spec.pdf" download="维洛拉X1-企业试用规格单.pdf">'+down+'下载规格单</a>'}
 function wave(){return '<svg class="bf-wave" viewBox="0 0 800 240" preserveAspectRatio="none" fill="none" aria-hidden="true">'+Array.from({length:6},(_,i)=>'<path d="M-6 '+(32+22*i)+' C199 '+(10+16*i)+' 231 '+(205+13*i)+' 464 '+(137+13*i)+' S688 '+(48+11*i)+' 830 '+(42+25*i)+'"/>').join('')+'</svg>'}
 function guide(){
  return `<section id="guide" class="bf-guide" aria-labelledby="bf-gt"><div class="bf-paper wrap">
   <div class="bf-chart" role="group" aria-label="X1 尺寸示意">
   <div class="bf-charthead"><span>X1</span><span>米白　 /　 IVORY</span></div>
   <div class="bf-sketch">${art('drawing')}<i></i><i></i><i></i></div>
   <div class="bf-scale" aria-live="polite"><strong>69 × 67 cm</strong><span>整椅宽 × 深</span></div>
   </div>
   <div class="bf-evaluate"><div class="bf-kicker">X1 <i></i> 企业试用指南</div>
   <h2 id="bf-gt">下单前，先试一把。</h2>
   <div class="bf-list">${checks.map(([label,body,,,link,path],i)=>`<article><h3><button type="button" data-bf-guide="${i}" aria-expanded="${!i}" aria-controls="bf-desc-${i}"><span>0${i+1}</span>${label}${icon('more')}</button></h3><div id="bf-desc-${i}" ${i?'hidden':''}><p>${body}</p>${to(path,link+arrow,'bf-link')}</div></article>`).join('')}</div>
   <div class="bf-download">${pdf()}<span>PDF　 /　 X1 企业试用规格单</span></div>
   </div></div></section>`
 }
 function view(){
  return `<div class="bf-tour"><section class="bf-stage" aria-label="X1 企业采购与办公场景">
  <div class="bf-pine">${wave()}</div>
  <div class="bf-head wrap">
    <div><div class="bf-kicker">企业采购<i></i>VELORA FOR TEAMS</div>
    <h1>让团队${glint}先坐一坐</h1></div>
    <div class="bf-sign"><p>计划采购 <b>10 把</b>及以上，可申请试用 1 把 X1。</p>
    <div>${action()}${pdf()}</div></div>
  </div>
  <div class="bf-mat wrap" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="bf-mark" aria-hidden="true"></div>
  <div class="bf-fold">
  ${data.map(({title,image,alt},i)=>`<button type="button" class="bf-print" data-print="${i}" aria-label="浏览${title}场景">
    ${pic(image,alt,'','draggable="false" fetchpriority="'+(i===0?'high':'auto')+'"')}
    <span>${title}${arrow}</span></button>`).join('')}</div>
  
  <div class="bf-dock wrap">
    <button type="button" class="bf-enter">${arrow}<span>探索办公场景</span></button>
    <div class="bf-index" aria-hidden="true"><i></i><i></i><i></i></div>
    ${to('business/dealer','经销合作'+arrow,'bf-dealer')}
  </div>
  <div class="bf-text">
   <div class="bf-kicker">${glint}X1 <i></i> 办公场景</div>
   <div class="bf-leaves">${data.map(({title,note,link,path},i)=>`<article><h2>${title}</h2><p>${note}</p>${to(path,link+arrow,'bf-link')}</article>`).join('')}</div>
   <div class="bf-call">${action()}${to('business/guide','试用指南'+arrow,'bf-jump')}</div>
  </div>
  <div class="bf-controls wrap">
   <div class="bf-meter" aria-hidden="true"><b>01</b><i></i>03</div>
   <div class="bf-cues" role="group" aria-label="切换办公场景">
   <button type="button" class="bf-prev" aria-label="上一幕" data-bf-dir="-1">${arrow}</button>
   ${data.map(({title},i)=>`<button type="button" data-bf-scene="${i}" aria-pressed="${!i}">${title}</button>`).join('')}
   <button type="button" class="bf-next" aria-label="下一幕" data-bf-dir="1">${arrow}</button></div>
   <button class="bf-zoom" type="button" aria-label="放大场景照片">${zoom}<span>查看大图</span></button>
  </div>
  </section></div>
  ${guide()}`
 }
 let clean
 const clamp=n=>Math.min(1,Math.max(0,n))
 function ease(p,a,b){let u=clamp((p-a)/(b-a));return u*u*(3-2*u)}
 const mix=(a,b,t)=>a+t*(b-a)
 function mount(main,sub){
  const q=s=>main.querySelector(s),all=s=>Array.from(main.querySelectorAll(s)),gs=window.gsap,st=window.ScrollTrigger
  const ctrl=new AbortController(),listen=(node,event,fn,opt={})=>node.addEventListener(event,fn,{...opt,signal:ctrl.signal})
  const rm=matchMedia('(prefers-reduced-motion: reduce)'),motion=()=>!!gs&&!rm.matches
  const tour=q('.bf-tour'),stage=q('.bf-stage'),mat=all('.bf-mat>i'),deck=q('.bf-mark'),cards=all('.bf-print')
  const photos=cards.map(e=>e.querySelector('img')),tags=cards.map(e=>e.querySelector('span'))
  const head=q('.bf-head'),foot=q('.bf-dock'),room=q('.bf-pine'),trace=q('.bf-wave')
  const text=q('.bf-text'),leaves=all('.bf-leaves article'),controls=q('.bf-controls'),tabs=all('[data-bf-scene]'),count=q('.bf-meter b')
  const guides=all('[data-bf-guide]'),chart=q('.bf-chart'),stops=[.30,.59,.875]
  const at=(e,a,dy=0)=>{
   e.style.opacity=a.toFixed(4);e.style.visibility=a>.001?'visible':'hidden'
   e.style.transform='translate3d(0,'+dy.toFixed(2)+'px,0)'
  }
  let first=true,index=-1,staticMode=true,last=0,focusGuide=0,light=false,view=0,sizing
  let sequence,jump,mm,grow,intro,blink
  let box,boxes,travel,rootY,w,h,portrait
  if(gs&&st)gs.registerPlugin(st)
  function measure(){
   const rect=stage.getBoundingClientRect()
   w=stage.clientWidth;h=stage.clientHeight
   const read=el=>{const b=el.getBoundingClientRect();return {x:b.left-rect.left,y:b.top-rect.top,w:b.width,h:b.height}}
   box=read(deck);boxes=mat.map(read);portrait=box.w>w*.77
   travel=tour.offsetHeight-h;rootY=tour.getBoundingClientRect().top+scrollY
  }
  function select(n){
   if(n===index)return
   index=n;tabs.forEach((el,i)=>el.setAttribute('aria-pressed',i===n))
   count.textContent='0'+(n+1)
   controls.style.setProperty('--bf-bar',n)
   controls.querySelector('.bf-zoom').setAttribute('aria-label','查看'+data[n].title+'大图')
  }
  // Keep each photograph on a single moving plane, from its window in the opening
  // composition to its final position in the layered, full-height scene.
  function draw(p){
   if(p>.025&&intro?.isActive())intro.progress(1)
   last=p
   const open=ease(p,.024,.258),folds=[ease(p,.351,.554),ease(p,.637,.839),0],end=ease(p,1.1,1.245)
   const ink=ease(p,.02,.185),introFade=1-ease(p,.015,.126)
   const step=p<.448?0:p<.737?1:2
   select(step)
   at(head,introFade,-54*(1-introFade))
   at(foot,introFade,18*(1-introFade))
   head.inert=foot.inert=introFade<.18
   room.style.clipPath=ink===1?'none':'inset('+(100*(1-ink)).toFixed(2)+'% 0 0 0 round 50% 50% 0 0 / '+(23*Math.sin(ink*Math.PI)).toFixed(2)+'% '+(23*Math.sin(ink*Math.PI)).toFixed(2)+'% 0 0)'
   trace.style.transform='translate3d('+(-p*19)+'%,0,0) rotate('+(-3+7*p)+'deg)'
   const show=ease(p,.153,.259),active=show*(1-end)
   at(text,active,24*(1-show)-16*end)
   at(controls,show*(1-ease(p,.933,1)),14*(1-show))
   controls.inert=show<.4||p>.976;text.inert=active<.2
   cards.forEach((card,i)=>{
    const from=boxes[i],out=folds[i],waiting=i?1-folds[i-1]:0
    const z=i===2?waiting+(1-folds[0]):waiting
    const x=mix(from.x,box.x,open)+open*z*w*(portrait ? .012 : .009)-out*w*(portrait ? .22 : .135)
    const y=mix(from.y,box.y,open)+z*h*.012*open-out*(box.y+box.h+h*.15)
    const cw=mix(from.w,box.w,open),ch=mix(from.h,box.h,open)
    const rotate=z*open*(portrait?1.65:2.25)-out*8
    const scale=1-z*.019*open
    const side=1-ease(p,.006,.095)
    const vis=1-ease(out,.64,.99)
    card.style.visibility=vis===0?'hidden':'visible'
    card.style.opacity=vis
    card.inert=p>=.095
    card.style.pointerEvents=p>=.095?'none':'auto'
    card.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) rotate('+rotate.toFixed(3)+'deg) scale('+scale.toFixed(4)+')'
    card.style.width=cw.toFixed(2)+'px';card.style.height=ch.toFixed(2)+'px'
    const mini=Math.min(w*.032,26),large=Math.min(w*.078,from.h*.39),r=mix(large,mini,open)
    card.style.borderRadius=[i===2||(!i&&portrait)?r:mini,mini,i===1?r:mini,mini].map(v=>v.toFixed(1)+'px').join(' ')
    // Project the source ratio without stretching people, the seat or the desk.
    const ratio=i===2?1.5:1672/941
    const depth=1+open*(.062*waiting+.022*(1-out))
    const iw=Math.max(cw,ch*ratio)*depth,ih=iw/ratio
    const left=(cw-iw)*mix([.633,.479,.804][i],[.605,.52,.715][i],open),top=(ch-ih)*[.46,.18,.57][i]
    const image=photos[i]
    image.style.transform='translate3d('+left.toFixed(2)+'px,'+top.toFixed(2)+'px,0) scale('+(iw/w).toFixed(5)+')'
    card.style.setProperty('--shade',Math.max(0,z*.21*open))
    card.style.setProperty('--tag',side)
    card.classList.toggle('bf-raised',open>.78)
    tags[i].style.opacity=side
    const start=i===0?1:ease(folds[i-1],.375,.78)
    const exit=ease(out,.185,.51)
    at(leaves[i],start*(1-exit),12*(1-start)-16*exit)
    leaves[i].inert=i!==step
   })
  }
  function destroyFilm(){sequence?.scrollTrigger?.kill();sequence?.kill();sequence=null}
  function layout(){
   tour.classList.toggle('is-still',!motion()||!st)
   measure()
   const freeze=travel<10||!motion()||!st
   if(freeze!==staticMode||first){
    destroyFilm();first=false;staticMode=freeze
    if(!freeze){
     const frame={v:0}
     sequence=gs.fromTo(frame,{v:0},{v:1,duration:1,ease:'none',
      onUpdate:()=>{if(travel>0)draw(frame.v*(1+h*.37/travel))},
      scrollTrigger:{trigger:tour,start:'top top',end:()=>'+='+(travel+h*.37),
       scrub:matchMedia('(pointer:coarse)').matches ? .12 : .36,
       onRefreshInit:measure,invalidateOnRefresh:true}})
    }
   }
   draw(staticMode?0:Math.max(0,(scrollY-rootY)/travel))
  }
  function halt(){jump?.kill();jump=null}
  function scroll(top){
   halt()
   if(!motion())return window.scrollTo({top,behavior:'instant'})
   const pos={y:scrollY}
   jump=gs.to(pos,{y:top,ease:'power2.inOut',duration:Math.min(1.36,.52+.37*Math.abs(top-pos.y)/h),
    onUpdate:()=>window.scrollTo({top:pos.y,behavior:'instant'}),onComplete:()=>jump=null})
  }
  function seek(n){
   n=(n+3)%3;intro?.progress(1)
   if(staticMode)return gallery(n)
   scroll(rootY+stops[n]*travel)
  }
  function go(anchor){
   const name=anchor.hash.split('/')[1]
   if(name!=='guide')Trial.select(name==='dealer'?'dealer':'company')
   const section=q(name==='guide'?'#guide':'#apply')
   section.setAttribute('tabindex','-1');section.focus({preventScroll:true})
   scroll(section.getBoundingClientRect().top+scrollY)
  }
  function expand(i){
   if(i===focusGuide)return
   focusGuide=i;grow?.progress(1)
   guides.forEach((e,n)=>{e.setAttribute('aria-expanded',n===i);q('#bf-desc-'+n).hidden=i!==n})
   chart.dataset.step=i
   q('.bf-scale strong').textContent=checks[i][2]
   q('.bf-scale span').textContent=checks[i][3]
   if(motion()){
    grow=gs.timeline({defaults:{duration:.49,ease:'power3.out',clearProps:'transform,opacity'}})
     .from(q('#bf-desc-'+i),{opacity:0,y:12},0).from(q('.bf-scale'),{opacity:.12,y:9},.03)
   }
  }
  function gallery(n){
   view=(n+3)%3;light=true;halt()
   const item=data[view]
   dlg.classList.add('bf-light')
   panel(item.title,`<figure>${pic(item.image,item.alt,'','draggable="false"')}<figcaption>${item.note}</figcaption></figure><div><button type="button" aria-label="上一张" data-slide="-1">${arrow}</button><span>0${view+1}　/　03</span><button type="button" aria-label="下一张" data-slide="1">${arrow}</button></div>`)
   blink?.kill()
   if(motion())blink=gs.from(dlg.querySelector('figure'),{opacity:.54,y:6,duration:.45,clearProps:'opacity,transform',ease:'power2.out'})
  }
  listen(dlg,'click',e=>{if(light){const b=e.target.closest('[data-slide]');if(b)gallery(view+ +b.dataset.slide);if(e.target===dlg)closeTray()}})
  listen(dlg,'close',()=>{if(!dlg.open){light=false;dlg.classList.remove('bf-light')}})
  listen(dlg,'keydown',e=>{if(light&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();gallery(view+(e.key==='ArrowLeft'?-1:1))}})
  listen(stage,'keydown',e=>{
   if(e.ctrlKey||e.altKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key))return
   e.preventDefault();seek(index+(e.key==='ArrowRight'?1:-1))
  })
  if(location.protocol==='file:')listen(document,'click',async e=>{
   const link=e.target.closest('a[download][href="assets/velora-x1-spec.pdf"]')
   if(!link||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
   e.preventDefault()
   try{
    const file=await localSpec(),url=URL.createObjectURL(file),a=document.createElement('a')
    a.download='维洛拉X1-企业试用规格单.pdf';a.href=url
    document.body.append(a);a.click();a.remove()
    setTimeout(()=>URL.revokeObjectURL(url),12000)
   }catch{message('请从官网原型的 assets 文件夹打开 velora-x1-spec.pdf')}
  },{capture:true})
  listen(main,'click',e=>{
   const target=e.target.closest('button,a');if(!target)return
   if(target.matches('a[href^="#business/"]')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
    e.preventDefault();e.stopPropagation();go(target);return
   }
   const d=target.dataset
   if(d.bfGuide!=null)expand(+d.bfGuide)
   if(d.print!=null)seek(+d.print)
   if(d.bfScene!=null)seek(+d.bfScene)
   if(d.bfDir!=null)seek(index+ +d.bfDir)
   if(target.matches('.bf-enter'))seek(0)
   if(target.matches('.bf-zoom'))gallery(index)
  })
  function swipe(el,act){
   let begin
   listen(el,'touchstart',e=>begin=e.touches.length===1?e.touches[0]:null,{passive:true})
   listen(el,'touchend',e=>{
    if(!begin||!e.changedTouches.length)return
    const x=e.changedTouches[0].clientX-begin.clientX,y=e.changedTouches[0].clientY-begin.clientY;begin=null
    if(Math.abs(x)>43&&Math.abs(x)>1.35*Math.abs(y))act(x<0?1:-1)
   },{passive:true})
   listen(el,'touchcancel',()=>begin=null)
  }
  swipe(stage,n=>seek(last<.09?0:index+n))
  swipe(dlg,n=>{if(light)gallery(view+n)})
  listen(window,'wheel',halt,{passive:true})
  listen(window,'touchstart',halt,{passive:true})
  listen(window,'keydown',e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown',' '].includes(e.key))halt()})
  listen(window,'resize',()=>{cancelAnimationFrame(sizing);sizing=requestAnimationFrame(layout)},{passive:true})
  listen(rm,'change',()=>{halt();grow?.progress(1);layout();st?.refresh()})
  layout()
  if(gs&&st){
   mm=gs.matchMedia()
   mm.add('(prefers-reduced-motion: no-preference)',()=>{
    if(!sub){
     intro=gs.timeline({defaults:{ease:'power3.out'}})
      .from([q('.bf-head .bf-kicker'),q('.bf-head h1'),q('.bf-sign')],{opacity:0,y:21,duration:.86,stagger:.074,clearProps:'opacity,transform'},.07)
      .fromTo([cards[2],cards[0],cards[1]],{clipPath:'inset(11% 0% 88% 0% round 26px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',stagger:.076,ease:'power3.inOut',duration:1.015,clearProps:'clipPath'},.01)
      .from(foot.children,{opacity:0,duration:.65,stagger:.07,clearProps:'opacity'},.49)
     // The geometry of a card belongs to the scroll timeline, even mid-entry.
    }
    const enter=trigger=>({trigger,start:'top 91%',once:true})
    gs.from(chart,{y:22,scale:.966,opacity:0,duration:.86,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:enter(chart)})
    gs.from(q('.bf-evaluate').children,{y:27,opacity:0,duration:.81,stagger:.078,ease:'power3.out',clearProps:'opacity,transform',scrollTrigger:enter(q('.bf-evaluate'))})
    if(!sub)gs.from(q('#apply .tr-layout'),{y:30,opacity:.05,duration:.92,ease:'power3.out',clearProps:'opacity,transform',scrollTrigger:enter(q('#apply'))})
   },main)
  }
  clean=()=>{ctrl.abort();cancelAnimationFrame(sizing);destroyFilm();halt();grow?.kill();blink?.kill();mm?.revert();dlg.classList.remove('bf-light')}
 }
 return {view,mount,dispose(){clean?.();clean=null}}
})()
