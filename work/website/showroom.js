/* VELORA | Shanghai, C.04 */
window.Shanghai=(()=>{
const arrow='<svg aria-hidden="true" viewBox="0 0 25 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M1 8H23M16 1L23 8L16 15"/></svg>'
const cross='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3V8M16 3H21V8M8 21H3V16M16 21H21V16"/></svg>'
const photos=[
 ['展厅全景','入口的深绿色拱门旁，米白 X1 与橡木书桌沐浴在树影里。','穿过拱门，沿着窗边的书桌慢慢看。'],
 ['临窗试坐','顾客在临窗书桌前落座，手肘轻放在 X1 扶手上。','坐到桌前，让手肘自然落在扶手上。'],
 ['材质长桌','木桌上铺着网布、米白织物与木饰面样片。','摸一摸网布和织物，看看它们在日光下的颜色。']
]
const trial=[
 ['座高与坐深','先坐到坐垫深处，调节座高，让双脚自然落地。再看看坐垫前沿和膝窝之间有没有余量。','desk','窗边书桌前的试坐姿势'],
 ['扶手与桌面','参考家中的桌面高度，试着打字或写字。调节扶手，让肩膀放松，前臂有地方轻轻搁下。','arm','坐在 X1 上对照扶手与桌面高度'],
 ['腰托与椅背','慢慢向后靠，感受腰托与后腰的接触位置，再试一试背部贴上网面时的触感。','touch','独立腰托与背部网面的材质细节']
]
const active=()=>!!activeBooking&&eventOn()
const call=(copy='预约试坐',kind='ss-pill')=>btn('book',icon('cal')+(active()?'我的预约':copy),kind)
const copy=()=>btn('copy',icon('copy'),'ss-copy','aria-label="复制门店地址" title="复制门店地址"')
const navBtn=(delta)=>'<button type="button" aria-label="'+(delta<0?'上一个空间':'下一个空间')+'" data-swipe="'+delta+'">'+arrow+'</button>'
const curve=()=>'<svg viewBox="0 0 680 356" fill="currentColor" aria-hidden="true"><path d="M0 14C160 14 155 195 351 195C479 195 577 121 680 105C553 156 475 242 338 242C135 242 142 72 0 14Z"/><path d="M40 110C156 327 374 330 607 194C443 358 166 405 40 110Z"/></svg>'
function waves(){
 return '<svg class="sh-lines" viewBox="0 0 800 260" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".75" aria-hidden="true">'+
 Array.from({length:5},(_,i)=>'<path d="M-6 '+(40+i*23)+' C180 '+(-25+i*27)+' 235 '+(211+i*15)+' 475 '+(166+i*10)+' S692 '+(21+i*4)+' 816 '+(61+i*28)+'"/>').join('')+'</svg>'
}
const text=[
 ['展厅全景','穿过拱门，沿着窗边的书桌慢慢看。'],
 ['临窗试坐','拉开椅子，试试双臂自然垂落的高度。'],
 ['材质长桌','摸一摸网布与织物，看看日光下的米白。']
]
function home(){
 const selected=eventOn()?call('预约试坐'):to('x1/fit',icon('fit')+'查看 X1 尺寸','ss-pill')
 return `<div class="sh-tour">
 <section class="ss-hero" aria-label="上海体验店空间" aria-roledescription="轮播">
 <div class="sh-ink">${waves()}</div>
 <div class="sh-bound" aria-hidden="true"><div class="sh-arc"><i></i></div></div>
 <div class="sh-mask">
 ${photos.map(([,alt],i)=>`<div class="sh-slice">${pic('sh-'+i,alt,'sh-print','aria-hidden="'+!!i+'" draggable="false" fetchpriority="'+(!i?'high':'auto')+'"')}</div>`).join('')}
 <div class="sh-dim"></div></div>
 <div class="ss-lead">
 <div class="sh-caption">${curve()} <span>SHANGHAI</span><i></i>SHOWROOM</div>
 <h1>上海体验店</h1>
 <div class="ss-address">${city}${copy()}</div>
 <p class="ss-hours">${phase==='pre'?'8 月 13 日起':'每日'} 10:00 – 20:00<span></span>日常到店无需预约</p>
 <div class="ss-links"><span data-actionarea>${selected}</span><button type="button" class="ss-link" data-down="visit">到店指南${arrow}</button></div>
 </div>
 <div class="sh-plates">${text.map(([title,line],i)=>`<div class="sh-plate" aria-hidden="true"><div class="sh-caption">${curve()}<span>上海体验店</span><i></i> 0${i+1} / 03</div><h2>${title}</h2><p>${line}</p></div>`).join('')}
 <div class="sh-paths"><button type="button" class="ss-link" data-down="visit">到店指南${arrow}</button>${eventOn()?'<button type="button" class="ss-link" data-down="sessions">查看场次'+arrow+'</button>':''}</div>
 </div>
 <button type="button" class="sh-expand" aria-label="放大空间照片" data-wide="0">${cross}</button>
 <div class="sh-console">
 <button type="button" class="sh-more">${arrow}<span>漫游空间</span></button>
 <div class="sh-steer">${navBtn(-1)}
 <div class="sh-tabs" role="group" aria-label="切换体验空间">${photos.map(([name],i)=>`<button type="button" data-scene="${i}" aria-pressed="${!i}">${name}</button>`).join('')}<i></i></div>
 ${navBtn(1)}</div>
 <div class="sh-count"><b>01</b><i></i>03</div></div>
 </section></div>`
}
function visit(){return `<div class="sh-portal"><svg class="sh-threshold" viewBox="0 0 1440 146" preserveAspectRatio="none" aria-hidden="true"><path fill="#b89560" d="M0 116Q720 -114 1440 116V146H0Z"/><path fill="currentColor" d="M0 132Q720 -111 1440 132V146H0Z"/></svg>
 <section class="ss-visit wrap" id="visit"><button class="ss-front" type="button" data-wide="3" aria-label="放大门店外观">${pic('store','维洛拉上海体验店临街门头效果图')}<span>${cross}</span></button>
 <div class="ss-guide"><span class="ss-label">到店指南</span><h2>在树影下，<br>推门进来。</h2>
 <dl><div><dt>门店地址</dt><dd>${city}${copy()}</dd></div>
 <div><dt>营业时间</dt><dd>${phase==='pre'?'8 月 13 日起，':''}每日 10:00 – 20:00</dd></div></dl>
 <p>${eventOn()?'日常到店可以直接试坐。首发周末的试坐专场需提前预约，凭预约凭证签到。':'首发试坐会已结束。营业时间内可直接到店试坐，无需预约。'}</p>
 ${eventOn()?`<button type="button" class="ss-link" data-down="sessions">查看周末场次${arrow}</button>`:to('x1/fit','对照书桌尺寸'+arrow,'ss-link')}</div>
 </section>`}
function times(n,inline=false){
 return `<div class="ss-date"><h3>8 月 ${n} 日 <span>${n===14?'周六':'周日'}</span></h3>
 <div class="ss-slots">${slots.filter(s=>s.d===n).map(o=>{
 const held=o.id===activeBooking?.key,full=!o.free&&!held,which=inline?'select-slot':'slot-'+o.id
 const count=held?'已预约':full?'已满':'余 '+o.free+' 席'
 return btn(which,'<span>'+o.h+'</span><small>'+count+'</small>',(inline?'ss-bookslot':'time')+' ss-time'+(held?' held':!full&&o.free===1?' last':''),'data-id="'+o.id+'" aria-label="8 月 '+n+' 日 '+o.h+' '+count+'" '+(!inline?'aria-pressed="'+(!held&&slotKey===o.id)+'" ':'')+((full||held&&!inline)?'disabled':''))
 }).join('')}</div></div>`
}
function schedule(){
 return `<div class="ss-when">${times(14,true)+times(15,true)}<p class="ss-micro">${active()?'已为你保留一席。选择其他时段可申请改期。':'点选时间开始预约。每人限约一席，余位为模拟数据。'}</p></div>`
}
function event(){return `<section class="ss-event" id="sessions"><div class="sh-dune">${waves()}</div><div class="wrap ss-eventin">
 <div class="ss-eventcopy"><div class="ss-label">2027　/　8 月 14 – 15 日</div>
 <h2>首发周末试坐会</h2><p>带上家里书桌的尺寸，留半小时，<br class="ss-br">从落座到伏案，试试哪种高度最自在。</p>
 <div class="ss-facts"><span>每场 30 分钟</span><span>每场 6 席</span><span>免费</span></div>
 <div class="ss-eventlinks"><button class="ss-link" type="button" data-act="ticket">我的预约${arrow}</button></div></div>
 <div id="ss-schedule">${schedule()}</div></div></section>`}
function guide(){return `<section class="ss-try wrap" id="try"><div class="ss-prepare"><div class="ss-label">试坐指南</div><h2>带上两个尺寸，<br>试试三个位置。</h2>
 <p>来之前，记下桌面高度和桌下最低处的净高。</p>
 <div class="ss-rows">${trial.map(([label,copy],i)=>`<div><h3><button type="button" data-taste="${i}" aria-expanded="${i===0}" aria-controls="ss-p${i}"><small>0${i+1}</small>${label}${icon('more')}</button></h3><p id="ss-p${i}" ${i?'hidden':''}>${copy}</p></div>`).join('')}</div>
 ${to('x1/fit','对照 X1 与书桌尺寸'+arrow,'ss-link')}</div>
 <div class="ss-taste"><div class="sh-index" aria-hidden="true">01　/　03</div>${trial.map(([, ,src,alt],i)=>pic(src,alt,'ss-detail'+(!i?' is-on':''),'aria-hidden="'+!!i+'"')).join('')}</div>
 </section>`}
function support(){
 const questions=[['日常到店也需要预约吗？','8 月 13 日起，门店每日 10:00–20:00 开放，散客可直接进店。'+(eventOn()?'只有首发周末试坐专场需要提前预约。':'')]]
 if(eventOn())questions.push(['预约后怎样改期或取消？','在「我的预约」中查看凭证，选择改期或取消。新时段确认之前会为你保留原席位。'],['现场如何签到？','请按时到店，向店员出示预约凭证。迟到 5 分钟后，席位可能会安排给现场候补。'])
 questions.push(['为团队采购，也能申请试用吗？','计划采购 10 把及以上，可在「企业采购」申请样椅试用，企业销售会联系你核实安排。'])
 return `<section class="wrap ss-faq"><div><h2>到店前常见问题</h2>${to('business','联系企业销售'+arrow,'ss-link')}</div><div>${faq(questions)}</div></section>
 <aside class="ss-last"><div class="wrap"><span>${icon('store')}${city}</span><span data-actionarea>${eventOn()?call():to('x1','探索 X1'+arrow,'ss-link')}</span></div></aside>`
}
function sync(){
 if(route!=='store')return
 const when=$('#ss-schedule')
 if(when)when.innerHTML=schedule()
 if(eventOn())for(let field of $$('[data-actionarea]'))field.innerHTML=call()
}
const view=()=>home()+visit()+(eventOn()?event():'')+guide()+support()+'</div>'
let unmount
function mount(page){
 const ac=new AbortController(),on=(target,type,fn,options={})=>target.addEventListener(type,fn,{...options,signal:ac.signal})
 const q=s=>page.querySelector(s),all=s=>Array.from(page.querySelectorAll(s)),gs=window.gsap,st=window.ScrollTrigger
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const motion=()=>!!gs&&!reduced.matches
 const stage=q('.ss-hero'),tour=q('.sh-tour'),bound=q('.sh-bound'),mask=q('.sh-mask'),dim=q('.sh-dim'),lines=q('.sh-ink')
 const slices=all('.sh-slice'),images=all('.sh-print'),tabs=all('[data-scene]'),rail=q('.sh-tabs'),count=q('.sh-count b'),more=q('.sh-more')
 const lead=q('.ss-lead'),plates=all('.sh-plate'),room=q('.sh-plates'),paths=q('.sh-paths'),expand=q('.sh-expand')
 const detail=all('.ss-detail'),steps=all('[data-taste]'),dune=q('.sh-dune'),stops=[.30,.59,.885]
 let focus=0,lens=0,selected=0,zooming=false,progress=0,playing=false,sequence,jump,intro,tasteFx,transition,resizeID
 let w,h,l,t,r,b,rad,small,travel,base,prevMode,box
 const unit=v=>Math.max(0,Math.min(1,v))
 const ease=(p,a,b)=>{const v=unit((p-a)/(b-a));return v*v*(3-2*v)}
 function caption(i){
  if(i===focus)return
  focus=i
  tabs.forEach((e,n)=>{e.setAttribute('aria-pressed',n===i);images[n].setAttribute('aria-hidden',n!==i)})
  rail.style.setProperty('--at',i);count.textContent='0'+(i+1)
  expand.dataset.wide=i
 }
 function drawImage(i,x,y,width,height,z,drift=0){
  const iw=Math.max(width,height*1672/941)*z,ih=iw*941/1672
  const pos=small?[.755,.597,.618]:[.745,.555,.61]
  const a=x+(width-iw)*pos[i]+drift,c=y+(height-ih)*[.55,.43,.48][i]
  images[i].style.transform='translate3d('+a.toFixed(2)+'px,'+c.toFixed(2)+'px,0) scale('+(iw/w).toFixed(6)+')'
 }
 function float(el,alpha,y=0){
  el.style.opacity=alpha.toFixed(4)
  el.style.visibility=alpha>.001?'visible':'hidden'
  el.style.transform='translate3d(0,'+y.toFixed(2)+'px,0)'
 }
 function paint(p){
  progress=p
  const a=playing?ease(p,.009,.272):0,first=ease(p,.352,.551),second=ease(p,.641,.838)
  const k=1-a,x=l*k,y=t*k,bottom=b*k,right=r*k,c=rad*k
  const width=w-x-right,height=h-y-bottom
  const reach=playing?ease(p,.925,1.36):0
  mask.style.clipPath=a===1?'none':'inset('+y+'px '+right+'px '+bottom+'px '+x+'px round '+c+'px '+(24*k)+'px '+(24*k)+'px '+(24*k)+'px)'
  const fade=playing?1-ease(p,.008,.135):1
  float(bound,1-ease(a,0,.27))
  float(lines,fade,-a*9)
  float(lead,fade,-(small?h*.12:25)*(1-fade))
  lead.style.translate=small?'-50% 0':(-Math.round(a*w*.25))+'px -52%'
  lead.inert=fade<.2
  for(let i=0;i<3;i++){
   const layer=slices[i],v=i===1?first:second,hide=playing?(i===0?first>=1:i===1?first<=0||second>=1:second<=0):i!==focus
   layer.style.visibility=hide?'hidden':'visible'
   if(hide)continue
   const wipe=playing&&i>0&&v<1
   layer.style.clipPath=wipe?'inset(0 0 0 '+(100*(1-v)).toFixed(3)+'% round '+(Math.min(h*.51,w*.34)*Math.sin(Math.PI*v)).toFixed(2)+'px 0 0 0)':'none'
   const z=playing?[1+.034*ease(p,0,.55),1.095-.095*ease(p,.35,.79),1.101-.091*ease(p,.64,1.17)][i]:1
   const pan=playing&&i>0?(1-v)*w*.024:0
   drawImage(i,x,y,width,height,z,pan)
  }
  dim.style.opacity=a
  const open=playing?ease(p,.142,.265):0
  const fade1=ease(p,.392,.476),fade2=ease(p,.677,.758)
  float(plates[0],open*(1-fade1),28*(1-open)-fade1*23)
  const two=ease(p,.465,.548)
  float(plates[1],two*(1-fade2),27*(1-two)-fade2*23)
  const three=ease(p,.75,.836)
  float(plates[2],three,27*(1-three))
  float(paths,open,12*(1-open));room.inert=open<.25
  expand.style.transform='translate3d('+(-right)+'px,'+(-bottom-(small?76:82)*a)+'px,0)'
  const full=a>.50
  stage.classList.toggle('sh-inside',full)
  if(playing)caption(p<.45?0:p<.737?1:2)
  const retreat=playing?ease(p,.928,.986):0
  if(!box)box=q('.sh-console')
  const changing=ease(a,.16,.44)*(1-ease(a,.58,.89))
  float(box,(1-retreat)*(1-changing),-retreat*24+changing*15)
  if(small){paths.style.opacity=open*(1-ease(p,.925,.99));paths.inert=p>.976}else paths.inert=false
  box.inert=retreat>.85
  expand.style.opacity=1-retreat
  expand.inert=retreat>.85
  if(playing&&reach)mask.style.transform='scale('+(1+.048*reach)+')'
  else mask.style.transform=''
  const label=playing?(p<.21?'漫游空间':p<.81?'下个空间':'到店指南'):'到店指南'
  if(more.lastElementChild.textContent!==label)more.lastElementChild.textContent=label
 }
 function measure(){
  w=stage.clientWidth;h=stage.clientHeight
  l=bound.offsetLeft;t=bound.offsetTop;r=w-l-bound.offsetWidth;b=h-t-bound.offsetHeight
  rad=Math.min(bound.offsetWidth*.66,bound.offsetHeight*.82,parseFloat(getComputedStyle(bound).borderTopLeftRadius))
  small=l<w*.2
  travel=tour.offsetHeight-h;base=tour.getBoundingClientRect().top+scrollY
 }
 function size(){
  tour.classList.toggle('sh-static',!motion()||!st)
  measure()
  const next=travel>10
  if(next!==prevMode){
   playing=next;prevMode=next
   if(playing){
    // Native scrolling stays in charge. Dampen wheel ticks while keeping a direct touch response.
    const cursor={t:0}
    sequence=gs.fromTo(cursor,{t:0},{t:1,ease:'none',duration:1,
     onUpdate:()=>{if(playing&&travel>0)paint(cursor.t*(1+h*.48/travel))},
     scrollTrigger:{trigger:tour,start:'top top',end:()=>'+='+(travel+h*.48),
      scrub:matchMedia('(pointer:coarse)').matches ? .14 : .32,invalidateOnRefresh:true,onRefreshInit:measure}})
   
   }else {sequence?.scrollTrigger?.kill();sequence?.kill();sequence=null}
  }
  paint(playing?Math.max(0,(scrollY-base)/travel):0)
 }
 function halt(){jump?.kill();jump=null}
 function shift(end){
  halt()
  if(!motion()){window.scrollTo({top:end,behavior:'instant'});return}
  const pos={y:scrollY}
  jump=gs.to(pos,{y:end,duration:Math.min(1.46,.53+.42*Math.abs(end-pos.y)/h),ease:'power2.inOut',
   onUpdate(){window.scrollTo({top:pos.y,behavior:'instant'})},onComplete(){jump=null}})
 }
 function go(id){
  const section=q('#'+id)
  if(!section)return
  section.setAttribute('tabindex','-1')
  section.focus({preventScroll:true})
  shift(section.getBoundingClientRect().top+scrollY)
 }
 function choose(k){
  const n=(k+3)%3
  intro?.progress(1)
  if(playing){shift(base+stops[n]*travel);return}
  caption(n);paint(0)
 }
 on(stage,'keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return
  const option={'ArrowRight':focus+1,'ArrowLeft':focus-1,Home:0,End:2}[e.key]
  if(option===undefined)return
  e.preventDefault();choose(option);tabs[(option+3)%3].focus({preventScroll:true})
 })
 on(window,'wheel',halt,{passive:true})
 on(window,'touchstart',halt,{passive:true})
 on(window,'keydown',e=>{if(['PageUp','PageDown','ArrowDown','ArrowUp',' '].includes(e.key))halt()})
 on(window,'resize',()=>{cancelAnimationFrame(resizeID);resizeID=requestAnimationFrame(size)},{passive:true})
 on(reduced,'change',()=>{halt();intro?.progress(1);tasteFx?.progress(1);size();st?.refresh()})
 on(more,'click',()=>!playing||progress>=.81?go('visit'):choose(progress<.21?0:focus+1))
 function taste(k){
  if(k===selected)return
  tasteFx?.progress(1)
  const photo=detail[k]
  const before=detail[selected]
  steps.forEach((el,i)=>{
   el.setAttribute('aria-expanded',i===k)
   q('#ss-p'+i).hidden=i!==k
   detail[i].setAttribute('aria-hidden',i!==k)
  })
  selected=k
  q('.sh-index').textContent='0'+(k+1)+'　/　03'
  const done=()=>{before.classList.remove('is-on');photo.classList.add('is-on');photo.removeAttribute('style')}
  if(!motion())return done()
  tasteFx=gs.timeline({onComplete:done})
    .set(photo,{visibility:'visible',zIndex:1,opacity:1})
    .fromTo(photo,{clipPath:'inset(100% 0% 0% 0% round 50% 50% 0% 0%)',scale:1.065},{clipPath:'inset(0% 0% 0% 0% round 0% 0% 0% 0%)',scale:1,duration:.86,ease:'power3.inOut'},0)
    .fromTo(q('#ss-p'+k),{opacity:0,y:7},{opacity:1,y:0,duration:.45,ease:'power2.out',clearProps:'opacity,transform'},.12)
 }
 const expanded=[...photos,['门店外观','上海体验店临街门头与玻璃入口。','认准深绿色的维洛拉标志。']]
 let magnify=false,drag=null,skipClick=false,panX=0,panY=0,scale=1
 function pan(x,y){
  const view=dlg.querySelector('.sh-glass')
  if(!view)return
  const img=view.firstElementChild
  const ratio=lens===3?1.5:1672/941
  const width=Math.min(view.clientWidth,view.clientHeight*ratio),height=width/ratio
  scale=magnify?Math.min(3.3,Math.max(1.9,view.clientHeight/height*1.25)):1
  const dx=Math.max(0,(width*scale-view.clientWidth)/2),dy=Math.max(0,(height*scale-view.clientHeight)/2)
  panX=Math.min(dx,Math.max(-dx,x));panY=Math.min(dy,Math.max(-dy,y))
  img.style.transform='translate3d('+panX+'px,'+panY+'px,0) scale('+scale+')'
  view.setAttribute('aria-pressed',magnify)
  view.setAttribute('aria-label',magnify?'还原空间照片':'放大查看细节')
 }
 function enlarge(n){
  lens=(n+4)%4;zooming=true;magnify=false;drag=null;skipClick=false
  const [title,desc,copy]=expanded[lens]
  dlg.classList.add('ss-lens')
  panel(title,`<figure><button type="button" class="sh-glass">${pic(lens===3?'store':'sh-'+lens,desc,'ss-light','draggable="false"')}</button>
  <figcaption>${copy}</figcaption></figure><div class="ss-switch">${navBtn(-1)}<span>0${lens+1}　/　04</span>${navBtn(1)}</div>`)
  pan(0,0)
  transition?.kill()
  if(motion())transition=gs.fromTo(dlg.querySelector('figure'),{opacity:.65,y:6},{opacity:1,y:0,duration:.43,ease:'power2.out',clearProps:'opacity,transform'})
 }
 on(dlg,'close',()=>{if(!dlg.open){zooming=false;dlg.classList.remove('ss-lens')}})
 on(dlg,'click',e=>{
  if(!zooming)return
  const step=e.target.closest('[data-swipe]'),view=e.target.closest('.sh-glass')
  if(step)enlarge(lens+ +step.dataset.swipe)
  if(view){
   if(skipClick&&e.detail){skipClick=false;return}
   magnify=!magnify
   const rect=view.getBoundingClientRect()
   pan(e.detail?(rect.left+rect.width/2-e.clientX)*1.9:0,e.detail?(rect.top+rect.height/2-e.clientY)*1.9:0)
  }
  if(e.target===dlg)closeTray()
 })
 on(dlg,'pointerdown',e=>{
  const view=e.target.closest('.sh-glass')
  if(!view||!e.isPrimary)return
  skipClick=false
  if(!magnify)return
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,tx:panX,ty:panY,view};view.setPointerCapture(e.pointerId)
 })
 on(dlg,'pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return
  let dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(Math.abs(dx)+Math.abs(dy)>4){skipClick=true;drag.view.classList.add('dragging');pan(drag.tx+dx,drag.ty+dy)}
 })
 for(const ev of ['pointercancel','pointerup','lostpointercapture'])on(dlg,ev,()=>{drag?.view.classList.remove('dragging');drag=null})
 on(dlg,'keydown',e=>{if(zooming&&e.key.startsWith('Arrow')){
  e.preventDefault()
  if(magnify){pan(panX+({ArrowRight:-80,ArrowLeft:80}[e.key]||0),panY+({ArrowDown:-80,ArrowUp:80}[e.key]||0));return}
  enlarge(lens+(['ArrowUp','ArrowRight'].includes(e.key)?1:-1))
 }})
 on(page,'click',e=>{
  const d=e.target.closest('button')?.dataset
  if(!d)return
  if(d.scene!==undefined)choose(+d.scene)
  if(d.swipe)choose(focus+ +d.swipe)
  if(d.wide!==undefined)enlarge(+d.wide)
  if(d.taste!==undefined)taste(+d.taste)
  if(d.down)go(d.down)
 })
 function swipe(target,change){
  let begin=null
  on(target,'touchstart',e=>{begin=e.touches.length===1?e.touches[0]:null},{passive:true})
  on(target,'touchend',e=>{
   if(!begin||!e.changedTouches.length)return
   const x=e.changedTouches[0].clientX-begin.clientX,y=e.changedTouches[0].clientY-begin.clientY;begin=null
   if(Math.abs(x)>46&&Math.abs(x)>1.4*Math.abs(y))change(x<0?1:-1)
  },{passive:true})
  on(target,'touchcancel',()=>begin=null)
 }
 swipe(stage,d=>choose(focus+d));swipe(dlg,d=>{if(zooming&&!magnify)enlarge(lens+d)})
 swipe(q('.ss-taste'),d=>taste((selected+d+3)%3))
 if(gs&&st)gs.registerPlugin(st)
 size()
 // Stable in-page links for the store guide, event times and try-out checklist.
 const anchor=['visit','sessions','try'].includes(sub)?q('#'+sub):null
 if(anchor)requestAnimationFrame(()=>{if(anchor.isConnected)window.scrollTo({top:anchor.getBoundingClientRect().top+scrollY,behavior:'instant'})})
 let mm
 if(gs&&st){
  mm=gs.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const enter=(trigger,start='top 90%')=>({trigger,start,once:true})
   const scrub=(trigger,start,end)=>({trigger,start,end,scrub:.26,invalidateOnRefresh:true})
   if(!sub){
    intro=gs.timeline({defaults:{ease:'power3.out'}})
     .from(q('.sh-mask'),{opacity:0,y:28,duration:1.09,clearProps:'opacity,transform'},.05)
     .from(q('.sh-arc'),{opacity:0,y:12,duration:1,clearProps:'opacity,transform'},.14)
     .from(q('.sh-arc i'),{rotation:67,duration:1.52,ease:'power3.inOut',clearProps:'transform'},.035)
     .from(all('.ss-lead > *'),{opacity:0,y:21,duration:.92,stagger:.075,clearProps:'opacity,transform'},.12)
     .from([q('.sh-steer'),q('.sh-more'),q('.sh-count')],{opacity:0,duration:.63,clearProps:'opacity'},.55)
   }
   gs.fromTo(q('.ss-front'),{clipPath:'inset(8% 13% 4% 13% round 46% 46% 7% 7%)'},
    {clipPath:'inset(0% 0% 0% 0% round 5% 5% 5% 5%)',ease:'power2.out',scrollTrigger:scrub(q('#visit'),'top 98%','top 13%')})
   gs.from(q('.ss-front img'),{'--arc-zoom':1.15,ease:'sine.out',scrollTrigger:scrub(q('#visit'),'top bottom','center center')})
   for(const sel of ['.ss-guide','.ss-eventcopy','.ss-prepare','.ss-faq']){
    const part=q(sel)
    if(part)gs.from(part.children,{y:24,opacity:0,stagger:.073,duration:.83,ease:'power3.out',clearProps:'opacity,transform',scrollTrigger:enter(part)})
   }
   if(dune){
    const event=q('#sessions')
    gs.from(event,{'--arc-inset':'5%',ease:'power2.out',scrollTrigger:scrub(event,'top 98%','top 36%')})
    gs.from(dune,{xPercent:-14,rotation:6,ease:'none',scrollTrigger:scrub(event,'top bottom','bottom top')})
    gs.from(all('#ss-schedule .ss-time'),{y:16,opacity:.15,stagger:.042,duration:.65,ease:'power2.out',clearProps:'opacity,transform',scrollTrigger:enter(q('#ss-schedule'))})
   }
   gs.fromTo(q('.ss-taste'),{clipPath:'inset(0% 19% 0% 19% round 130px)'},{clipPath:'inset(0% 0% 0% 0% round 25px)',ease:'power2.out',scrollTrigger:scrub(q('.ss-taste'),'top bottom','top 33%')})
  },page)
 }
 unmount=()=>{ac.abort();cancelAnimationFrame(resizeID);halt();sequence?.scrollTrigger?.kill();sequence?.kill();mm?.revert();tasteFx?.kill();transition?.kill();dlg.classList.remove('ss-lens')}
}
return {view,mount,sync,times,get arrow(){return arrow},dispose(){unmount?.();unmount=null}}
})()
