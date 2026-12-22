/* VELORA • X1 structural chapter */
window.X1Sequence=(()=>{
 const points=[0,92/264,133/264,177/264,214/264,1]
 const chapters=[
 ['整椅','舒适，<br>自有其结构。','从后脑到腰背，再到双腿。沿着身体的曲线，看看每一处支撑。'],
 ['拆解','一把椅子，<br>六处细节。','点选部件，看每一处如何支撑身体。'],
 ['头枕','轻靠，<br>贴合后脑。','头枕两侧向前收拢，织物沿着弧度包住圆润的边缘。'],
 ['腰背','承托背部，<br>也照顾腰间。','网布顺着椅框托住背部，独立腰托向前隆起，贴近腰间。'],
 ['坐垫','坐垫前缘，<br>顺势向下。','坐宽 50 cm，坐深 46 cm。前缘向下收圆，为双腿留出活动的空间。'],
 ['归位','合在一起，<br>回到日常。','座高和扶手高度都可以调节。带上书桌尺寸，找到适合自己的位置。']
 ]
 const info={
 head:['弧面头枕','两侧微微向前收拢，织物沿枕面包覆至圆润的边缘。'],
 back:['网布椅背','网布顺着椅框的弧度展开，细密网孔让空气流通。'],
 lumbar:['独立腰托','位于网背前方，向腰间隆起。试坐时，留意腰托与后腰的接触位置。'],
 seat:['织物坐垫','坐宽 50 cm，坐深 46 cm。坐面前缘向下弯曲，便于双腿自然垂落。'],
 right:['双侧扶手','扶手顶面距地 62–78 cm，可配合桌面高度调整前臂的位置。'],
 base:['五星脚架','五条支脚从中心向外延伸，脚轮沿地面滚动。']
 }
 const ids=Object.keys(info)
 const stops=[0,.296,.49,.653,.802,1]
 const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
 const ease=x=>x*x*(3-2*x)
 const ramp=(a,b,x)=>ease(clamp((x-a)/(b-a)))
 const partNames=['头枕','网背','腰托','坐垫','扶手','椅脚']
 const morph=(x,a,b)=>a+(b-a)*x
 // Maintain a continuous velocity through camera marks, with a wider shelf at full separation.
 const keys=[[0,0],[.234,84],[.296,92],[.353,95],[.49,133],[.653,177],[.802,214],[1,264]]
 const slope=[275,222,27,114,249,246,227,175]
 function arcFrameAt(v){
   let i=0
   while(i<keys.length-2&&v>keys[i+1][0])i++
   let [a,A]=keys[i],[b,B]=keys[i+1],l=b-a,t=clamp((v-a)/l)
   return clamp((A+(B-A)*ease(t)+l*t*(1-t)*((1-t)*slope[i]-t*slope[i+1]))/264)
 }
 const bow='<svg aria-hidden="true" viewBox="0 0 140 70" fill="currentColor"><path d="M0 3C33 0 31 41 72 41C99 41 116 25 140 23C114 34 100 51 70 51C28 51 32 17 0 3Z"/><path d="M8 22C36 68 78 67 125 40C91 73 36 86 8 22Z"/></svg>'
 const right=['head','back','right']
 const detail=(title,copy)=>'<h2>'+title.split('<br>').map(s=>'<span><em>'+s+'</em></span>').join('<br>')+'</h2><p>'+copy+'</p>'
 const view=()=>`<section id="structure" class="vx" aria-label="X1 三维结构解析">
 <div class="vx-stage">
  <div class="vx-orbit" aria-hidden="true">
    <svg viewBox="0 0 1440 800" preserveAspectRatio="none"><defs><linearGradient id="vx-straw"><stop stop-color="#d9b07f" stop-opacity=".05"/><stop offset=".48" stop-color="#e5bf87"/><stop offset="1" stop-color="#ffe2ae"/></linearGradient></defs>
    ${[0,1,2,3].map(i=>`<path d="M-90 ${622+17*i} C355 ${441+41*i} 465 ${932-i*17} 990 ${520+15*i}S1454 ${240+31*i} 1620 ${140+15*i}"/>`).join('')}
    </svg>
  </div>
  <div class="vx-light"></div>
  <div class="vx-art" aria-hidden="true"><canvas></canvas><img class="vx-fallback" src="structure/light/0.webp" alt=""></div>
  <div class="vx-labels" hidden>
    <svg class="vx-wires" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${ids.map(()=>'<path pathLength="1"/>').join('')}</svg>
    ${ids.map((key,i)=>`<button type="button" data-bone="${key}" aria-pressed="false" aria-label="${info[key][0]}"><span></span></button><span class="vx-name${right.includes(key)?' end':''}" data-mark="${key}" aria-hidden="true">${partNames[i]}</span>`).join('')}
  </div>
  <div class="vx-copy">
   <div class="vx-eyebrow">${bow} <span>X1</span><i></i>结构解析</div>
   <div class="vx-caption" aria-live="polite" aria-atomic="true">${detail(...chapters[0].slice(1))}</div>
   <a class="vx-sample" hidden href="#x1/features"><img alt=""><span></span><svg viewBox="0 0 22 16" width="21" height="16" fill="none" stroke="currentColor" aria-hidden="true"><path d="M1 8H20M14 2L20 8L14 14"/></svg></a>
   <button class="vx-restore" type="button" hidden>返回部件总览 <span aria-hidden="true">↩</span></button>
   <a class="vx-quiet" href="#x1/features">查看材质细节 <svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="M1 8H20M14 2L20 8L14 14"/></svg></a>
  </div>
  <div class="vx-bottom">
   <div class="vx-read"><span class="vx-counter"><b>01</b>　/　06</span><small>三维结构示意</small></div>
   <div class="vx-dock">
    <div class="vx-track" role="group" aria-label="选择结构视角"><i></i>${chapters.map(([label],i)=>`<button type="button" data-view3="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>
    <div class="vx-rail"><div><i></i><b></b></div><input type="range" min="0" max="1000" step="1" value="0" aria-label="拖动查看结构" aria-valuetext="整椅"></div>
   </div>
   <button type="button" class="vx-play"><svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M7 4 20 12 7 20Z"/></svg><span>播放拆解</span></button>
  </div>
 </div>
 </section>`
 function mount(section){
 const one=s=>section.querySelector(s),many=s=>Array.from(section.querySelectorAll(s)),stage=one('.vx-stage'),plate=one('.vx-art'),canvas=one('canvas'),overlay=one('.vx-labels')
 const sample=one('.vx-sample'),caption=one('.vx-caption'),restore=one('.vx-restore'),go=one('.vx-quiet'),meter=one('.vx-track'),counter=one('.vx-counter b'),play=one('.vx-play')
 const btns=many('[data-view3]'),aims=many('[data-bone]'),labels=many('[data-mark]'),wires=many('.vx-wires path'),orbit=one('.vx-orbit'),rail=one('.vx-rail'),slider=one('.vx-rail input')
 const {gsap:gs,ScrollTrigger:ST}=window,reduce=matchMedia('(prefers-reduced-motion: reduce)'),ac=new AbortController()
 const on=(el,type,fn,opts={})=>el.addEventListener(type,fn,{...opts,signal:ac.signal})
 let active=-1,p=0,over='',lock='',key='',object=null,tween=null,st=null,fx=null,ro=null,observer=null,manual=false,disposed=false,staticMode=false,auto=null,playing=false,drag=false
 let shown=-1,pts={},silent=false,boot=false,awaiting=null,uiProgress=0,renderKey='',w=0,h=0,layout=false
 const offset=()=>parseFloat(getComputedStyle(stage).top)||0
 section.arcFrameAt=arcFrameAt
 function updateText(i,tag,quiet=false){
   let next=tag||'v'+i
   if(key===next)return
   key=next
   const [title,desc]=tag?info[tag]:chapters[i].slice(1)
   if(fx)fx.kill()
   caption.innerHTML=detail(title,desc)
   restore.hidden=!tag;go.hidden=!!tag
   const detailIndex=ids.indexOf(tag)
   sample.hidden=detailIndex<0||i!==1
   go.dataset.target=String([0,0,0,2,3,0][i])
   if(!sample.hidden){
     sample.href=detailIndex<4?'#x1/features':(detailIndex===4?'#x1/fit':'#x1/specs')
     sample.dataset.target=String(detailIndex)
     sample.querySelector('img').src='assets/'+['contour','mesh','touch','cushion','arm','p-side'][detailIndex]+'.webp'
     sample.querySelector('span').textContent=['看头枕特写','看网面特写','看腰托特写','看坐垫特写','对照扶手高度','看整椅规格'][detailIndex]
   }
   if(gs&&!quiet&&active!==-1&&!reduce.matches){
     fx=gs.timeline({defaults:{ease:'power3.out',clearProps:'transform,opacity'}})
       .fromTo(many('.vx-caption em'),{yPercent:65,opacity:.4},{yPercent:0,opacity:1,duration:.46,stagger:.046},0)
       .fromTo(one('.vx-caption p'),{y:9,opacity:.35},{y:0,opacity:1,duration:.42},.065)
   }
 }
 function renderPins(){
   const narrow=w<530
   const targets=[.105,.305,.422,.627,.635,.858]
   for(let i=0;i<ids.length;i++){
     const id=ids[i],pt=pts[id]
     if(!pt)continue
     const b=aims[i],l=labels[i],end=right.includes(id),s=end?1:-1
     const [x,y]=pt,tx=end?.966:.034,ty=targets[i],terminal=tx-s*(narrow?41:63)/w
     const mx=x+(terminal-x)*.53
     b.style.transform='translate3d('+(x*w).toFixed(2)+'px,'+(y*h).toFixed(2)+'px,0) translate(-50%,-50%)'
     l.style.top=(ty*100)+'%'
     const path='M'+(1000*x)+' '+(1000*y)+' Q'+(mx*1000)+' '+(ty*1000)+' '+(1000*terminal)+' '+(1000*ty)
     wires[i].setAttribute('d',path)
   }
 }
 function captionAt(j,force=false){
   const frame=j/264,show=j>=72&&j<=100
   if(!show){over='';lock=''}
   const tag=lock||over
   const i=frame<.245?0:frame<.394?1:frame<.563?2:frame<.742?3:frame<.91?4:5
   if(overlay.hidden===show)overlay.hidden=!show
   if(show&&(j!==shown||force))renderPins()
   if(show&&(tag!==renderKey||shown<72||shown>100)){
     for(let m=0;m<ids.length;m++){
       const on=tag===ids[m]
       aims[m].setAttribute('aria-pressed',String(on))
       labels[m].classList.toggle('focused',on)
       wires[m].classList.toggle('focused',on)
     }
   }
   renderKey=tag
   updateText(i,tag,silent)
   if(active!==i){
     const was=active;active=i
     section.dataset.phase=i
     counter.textContent='0'+(i+1)
     slider.setAttribute('aria-valuetext',chapters[i][0])
     btns.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
     meter.style.setProperty('--active',i)
     if(was!==-1&&!reduce.matches&&gs)gs.fromTo(counter,{opacity:.3,y:4},{opacity:1,y:0,duration:.29,overwrite:true,clearProps:'transform,opacity'})
   }
   shown=j
 }
 function frameReady(j,anchors){
   if(disposed)return
   pts=anchors
   captionAt(j,true)
 }
 function paint(v,quiet=false){
   if(disposed)return
   p=clamp(v)
   const j=Math.round(p*264)
   let i=0
   while(i<4&&p>points[i+1])i++
   const f=(i+clamp((p-points[i])/(points[i+1]-points[i])))/5
   if(uiProgress!==f||shown<0){
     rail.style.setProperty('--progress',(f*100).toFixed(3)+'%')
     if(!drag)slider.value=Math.round(f*1000)
     uiProgress=f
   }
   const k=ramp(.06,.365,p)*(1-ramp(.77,.998,p))
   orbit.style.transform='translate3d('+(-4.7*k).toFixed(2)+'%,'+(4*k).toFixed(2)+'%,0) rotate('+(-7*k).toFixed(2)+'deg)'
   orbit.style.opacity=(.70-.42*k).toFixed(3)
   const near=ramp(.375,.462,p)*(1-ramp(.852,.952,p))
   plate.style.setProperty('--fade',(1.9+near*11.5).toFixed(1)+'%')
   if(object&&j!==object.requested){
     silent=quiet;object.draw(p);object.requested=j;silent=false
   }
 }
 function clear(){lock=over='';if(shown>=0)captionAt(shown)}
 function inspect(id,pin){
   if(overlay.hidden)return
   if(pin){pause();lock=lock===id?'':id;over=''}
   else over=id
   captionAt(shown)
 }
 on(restore,'click',clear)
 for(let i=0;i<6;i++)for(const b of [aims[i],labels[i]]){
   const id=ids[i]
   on(b,'pointerenter',e=>{if(e.pointerType==='mouse'&&!lock&&!playing)inspect(id,false)})
   on(b,'pointerleave',e=>{if(!lock&&over&&e.pointerType==='mouse')clear()})
   on(b,'click',()=>inspect(id,true))
 }
 on(plate,'click',e=>{
   if(!object||overlay.hidden)return
   const rect=plate.getBoundingClientRect(),hit=object.pick((e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height)
   if(hit)inspect(hit==='left'?'right':hit,true);else clear()
 })
 function size(){
   if(disposed)return
   if(plate.clientWidth<4||plate.clientHeight<4)return
   w=plate.clientWidth;h=plate.clientHeight
   plate.style.setProperty('--width',Math.min(w,h)+'px')
   if(object)object.resize(w,h)
 }
 function init(){
   if(disposed||object)return
   object=window.X1Film(plate,section,canvas,frameReady)
   size();paint(p,true)
   object.exact(p).then(()=>{if(!disposed)section.ready3d=true})
 }
 const driver={v:0}
 function iconMode(value){
   if(playing===value)return
   playing=value
   play.querySelector('span').textContent=value?'暂停播放':'播放拆解'
   play.querySelector('path').setAttribute('d',value?'M5 5H10V19H5Z M14 5H19V19H14Z':'M7 4 20 12 7 20Z')
 }
 function pause(){
   if(auto){auto.kill();auto=null}
   iconMode(false)
 }
 function configure(){
   pause();manual=drag=false
   st?.kill();tween?.kill();st=tween=null
   staticMode=reduce.matches||!gs||!ST||innerHeight<480||innerWidth>720&&innerHeight<530
   section.classList.toggle('vx-stop',staticMode)
   play.hidden=staticMode
   if(staticMode){paint(points[1],true);return}
   gs.registerPlugin(ST)
   driver.v=0
   tween=gs.to(driver,{v:1,ease:'none',duration:1,paused:true,onUpdate(){if(!manual&&!auto&&!drag)paint(arcFrameAt(driver.v))}})
   st=ST.create({id:'x1-camera',trigger:section,start:()=> 'top '+offset()+'px',
     end:()=>'+='+Math.max(1,section.offsetHeight-stage.offsetHeight*2),
     scrub:.52,animation:tween,invalidateOnRefresh:false})
   st.refresh();paint(arcFrameAt(st.progress),true)
 }
 function atScroll(t){
   const value=clamp(t),y=st.start+(st.end-st.start)*value
   window.scrollTo({top:y,behavior:'instant'})
   ST.update()
   st.getTween()?.progress(1)
   driver.v=value
   paint(arcFrameAt(value))
 }
 function travel(t,run=false){
   pause();manual=false;drag=false;clear();init()
   if(staticMode){paint(arcFrameAt(t),true);return}
   let from=clamp((scrollY-st.start)/(st.end-st.start))
   if(run&&from>.966)from=0
   if(run)iconMode(true)
   const cursor={k:from},length=Math.abs(t-from)
   const before=scrollY,outside=before<st.start-4||before>st.end+4
   const dest=st.start+(st.end-st.start)*t
   auto=gs.to(cursor,{k:t,duration:run?Math.max(2.6,13.6*length):Math.min(1.46,.49+1.06*length),ease:run?'none':'power2.inOut',
     onUpdate:()=>{
       if(disposed||!st)return
       if(outside&&!run){
         const z=before+(dest-before)*auto.ratio
         window.scrollTo({top:z,behavior:'instant'});ST.update()
         paint(arcFrameAt(clamp((z-st.start)/(st.end-st.start))))
       }else atScroll(cursor.k)
     },
     onComplete:()=>{atScroll(t);auto=null;iconMode(false)}
   })
 }
 btns.forEach((b,i)=>on(b,'click',()=>travel(stops[i])))
 on(play,'click',()=>playing?pause():travel(1,true))
 function scrub(){
   pause();manual=false;init()
   const z=+slider.value/200,i=Math.min(4,Math.floor(z)),frame=morph(z-i,points[i],points[i+1])
   if(staticMode){paint(frame,true);return}
   let lo=0,hi=1
   for(let k=0;k<17;k++){
     const mid=(lo+hi)*.5
     if(arcFrameAt(mid)<frame)lo=mid;else hi=mid
   }
   atScroll((lo+hi)*.5)
 }
 on(slider,'pointerdown',()=>{pause();drag=true})
 on(slider,'input',scrub)
 on(slider,'keydown',ev=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(ev.key))return
   ev.preventDefault()
   slider.value=+slider.value+(['ArrowLeft','ArrowDown'].includes(ev.key)?-10:10)
   scrub()
 })
 on(slider,'change',()=>drag=false)
 on(window,'pointerup',()=>drag=false)
 on(window,'pointercancel',()=>drag=false)
 const interrupt=()=>{manual=false;pause()}
 on(window,'wheel',interrupt,{passive:true})
 on(window,'touchstart',e=>{if(!play.contains(e.target))interrupt()},{passive:true})
 on(window,'pointerdown',e=>{if(!play.contains(e.target))interrupt()},{passive:true})
 on(document,'visibilitychange',()=>{if(document.hidden)pause()})
 on(window,'keydown',e=>{
   if(e.key==='Escape'){interrupt();clear()}
   if(!play.contains(e.target)&&['ArrowDown','ArrowUp','PageUp','PageDown','End','Home',' ','Enter','Tab'].includes(e.key))interrupt()
   if(!btns.includes(e.target)||!['ArrowRight','ArrowLeft'].includes(e.key))return
   e.preventDefault()
   const i=(btns.indexOf(e.target)+(e.key==='ArrowRight'?1:5))%6
   btns[i].focus({preventScroll:true});travel(stops[i])
 })
 on(reduce,'change',()=>{configure();size();ST?.refresh()})
 let oldWidth=innerWidth
 on(window,'resize',()=>{
   if(innerWidth!==oldWidth){pause();oldWidth=innerWidth}
   const shouldStop=reduce.matches||!gs||!ST||innerHeight<480||innerWidth>720&&innerHeight<530
   if(staticMode!==shouldStop)configure()
 },{passive:true})
 section.arcFrameAt=arcFrameAt
 section.seek3d=async k=>{
   pause();manual=true;init()
   if(Math.abs(k-p)>.01)clear()
   paint(k,true)
   await object.exact(p)
 }
 section.endPreview=interrupt
 configure()
 ro=new ResizeObserver(size);ro.observe(plate)
 if('IntersectionObserver'in window){
  observer=new IntersectionObserver(list=>{if(list[0].isIntersecting){observer.disconnect();init()}},{rootMargin:'980px 0px'})
  observer.observe(section)
 }else init()
 document.fonts.ready.then(()=>{if(!disposed)st?.refresh()})
 return ()=>{disposed=true;ac.abort();pause();fx?.kill();gs?.killTweensOf(counter);ro?.disconnect();observer?.disconnect();st?.kill();tween?.kill();object?.dispose();delete section.seek3d;delete section.arcFrameAt;delete section.endPreview}
 }
 return {view,mount}
})()
