/* Shanghai appointment prototype | local, no network requests */
const hours=['10:30','14:00','15:30','17:00']
const slots=[14,15].flatMap(d=>hours.map((h,j)=>({id:d+'-'+j,d,h,free:(d===14?[4,1,0,3]:[2,4,5,3])[j]})))
const slot=k=>slots.find(v=>v.id===k)
function slotText(k,full=false){
 const s=slot(k);if(!s)return ''
 const [hour,minute]=s.h.split(':').map(Number)
 const until=String(hour+(minute>=30?1:0)).padStart(2,'0')+':'+(minute>=30?'00':'30')
 return '8 月 '+s.d+' 日（周'+(s.d===14?'六':'日')+'）'+s.h+(full?' – '+until:'')
}
let ssConflict=false,ssLost=false,ssSending=false,ssWarn='',ssExitFocus=null
// The cover remains mounted while the right leaf changes pages.
let ssMotion=null,ssReturnArea=null
const ssCurves='<svg class="ss-engraved" aria-hidden="true" viewBox="0 0 420 220" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".8"><path d="M-46 28C117 30 97 273 293 101Q378 23 475 26"/><path d="M-31 51C113 47 123 266 306 113Q390 35 477 34"/><path d="M-40 67C91 53 137 269 316 127Q391 58 481 42"/></svg>'
function ssMoveTime(e){
 if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!e.target.matches('.ss-picker .ss-time'))return
 const options=[...e.currentTarget.querySelectorAll('.ss-picker .ss-time')]
 const index=options.indexOf(e.target),first=options.findIndex(o=>!o.disabled)
 let next=index
 if(e.key==='Home')next=first
 else if(e.key==='End')next=options.findLastIndex(o=>!o.disabled)
 else if(e.key==='ArrowUp'||e.key==='ArrowDown'){
  const other=index<hours.length?hours.length:0,col=index%hours.length
  const row=options.slice(other,other+hours.length)
  const nearest=row.map((o,i)=>i).filter(i=>!row[i].disabled).sort((a,b)=>Math.abs(a-col)-Math.abs(b-col))[0]
  if(nearest!==undefined)next=other+nearest
 }else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  const delta=e.key==='ArrowLeft'?-1:1
  do{next=(next+delta+options.length)%options.length}while(next!==index&&options[next].disabled)
 }else return
 e.preventDefault()
 if(next>=0&&next!==index)options[next].focus()
}
function sheet(step,title,body){
 const first=!dlg.open,turn=first||!dlg.classList.contains('ss-sheet')
 const gs=window.gsap,runs=!!gs&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 const previous=turn?0:Number(dlg.dataset.step)
 const names=['选择场次','填写资料',amending?'确认改期':'确认预约']
 const rail=!step?'':`<ol class="ss-steps" aria-label="预约进度">${names.map((v,i)=>`<li ${i+1===step?'aria-current="step"':''} class="${i+1<=step?'past':''}"><b>${i+1<step?icon('check'):'0'+(i+1)}</b>${v}</li>`).join('')}</ol>`
 ssMotion?.progress(1).kill()
 if(first){
  ssExitFocus=document.activeElement
  ssReturnArea=ssExitFocus?.closest('[data-actionarea]')
 }
 if(turn){
  dlg.className='ss-sheet'
  dlg.innerHTML=`<aside class="ss-scenery" aria-hidden="true">
   ${art('light','','ss-signature')}${ssCurves}
   <div class="ss-window">${[0,1,2].map(i=>pic('sh-'+i,'','ss-frame','draggable="false"')).join('')}</div>
   <footer><span>上海体验店</span><small>${city}</small></footer></aside>
   <div class="ss-pane"><div class="ss-head"><span class="ss-label"></span>${btn('close',icon('close'),'xclose','aria-label="关闭"')}</div><div class="ss-sheetbody"></div></div>`
 }
 const q=s=>dlg.querySelector(s)
 const frame=q('.ss-frame:nth-child('+(step||1)+')'),last=q('.ss-frame.is-live')
 last?.classList.remove('is-live')
 frame.classList.add('is-live')
 dlg.dataset.step=step
 q('.ss-head .ss-label').textContent='上海体验店　 /　'+(amending?'更改预约':'首发试坐会')
 const content=q('.ss-sheetbody')
 content.innerHTML=`<h2 id="traytitle" tabindex="-1">${title}</h2>${rail}${body}`
 content.onkeydown=step===1?ssMoveTime:null
 if(first)dlg.showModal()
 document.body.classList.add('locked')
 dlg.scrollTop=0;q('#traytitle').focus({preventScroll:true})
 if(!runs)return
 const tl=ssMotion=gs.timeline({defaults:{ease:'power3.out',duration:.52,clearProps:'opacity,transform'}})
 if(turn)tl.fromTo(dlg,{opacity:.12,y:26},{opacity:1,y:0,duration:.48},0)
 if(last!==frame&&q('.ss-window').offsetWidth){
  if(last)tl.fromTo(last,{opacity:1},{opacity:0,duration:.65,ease:'power3.in'},0)
  tl.fromTo(frame,{opacity:last?0:1,scale:1.065},{opacity:1,scale:1,duration:.78},0)
 }
 tl.from(content.children,{opacity:0,x:turn||!step?0:step<previous?-13:13,y:turn||!step?12:0,stagger:.021,duration:.4},turn ? .08 : 0)
 const pass=q('.ss-pass')
 if(pass)tl.from(pass,{scale:.975,duration:.58,clearProps:'transform'},.04)
}
function selectedTime(){
 return slot(slotKey)?.free&&activeBooking?.key!==slotKey
}
function applySlot(key){
 if(!slot(key)?.free||activeBooking?.key===key)return
 slotKey=key
 for(const b of dlg.querySelectorAll('.time'))b.setAttribute('aria-pressed',String(b.dataset.id===key))
 const el=$('#ss-selection')
 if(el){
  el.textContent=slotText(slotKey,true)
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   el.animate?.([{opacity:.25,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:300,easing:'ease-out'})
 }
 const submit=dlg.querySelector('[data-act="details"]')
 if(submit)submit.disabled=false
 const warn=dlg.querySelector('.ss-warning')
 if(warn)warn.remove()
 ssWarn=''
}
function picker(){
 if(!eventOn())return panel('日常到店','<p>首发试坐会已结束。每日 10:00–20:00 可直接来店体验。</p>'+to('store','查看门店'))
 const chosen=selectedTime()
 const warning=ssWarn?`<div class="ss-warning" role="alert">${ssWarn}</div>`:''
 const keep=amending&&activeBooking?`<p class="ss-retained">新场次确认前，仍为你保留 ${slotText(activeBooking.key)} 的席位。</p>`:''
 sheet(1,amending?'选择新的场次':'预约一次试坐',`
 <p class="ss-lede"><b>2027 年 8 月</b><span>免费试坐 30 分钟，每场 6 席，每人限约一席。</span></p>
 <p class="ss-maddr">${icon('store')}${city}</p>
 ${keep}${warning}
 <div class="ss-picker" role="group" aria-label="可选场次，可用方向键移动焦点，按回车选定">${Shanghai.times(14)+Shanghai.times(15)}</div>
 <div class="ss-chosen"><span id="ss-selection" role="status">${chosen?slotText(slotKey,true):'选择合适的时段'}</span><small>模拟余位</small></div>
 <div class="ss-bottom">${amending?btn('ticket','保留原预约','ss-textbtn'):''}${btn('details','填写预约信息'+Shanghai.arrow,'ss-submit',chosen?'':'disabled')}</div>`)
}
function bookingEntry(key){
 if(ssSending){message('正在核实席位，请稍候');return}
 if(!eventOn())return picker()
 if(activeBooking&&(!key||key===activeBooking.key))return ticket()
 amending=!!activeBooking
 if(amending){bookDraft={name:activeBooking.name,mobile:activeBooking.mobile};slotKey=''}
 if(key&&slot(key)?.free){slotKey=key;ssWarn=''}
 else if(!selectedTime())slotKey=''
 picker()
}
function ssLine(){return '<div class="ss-attending">'+icon('cal')+'<b>'+slotText(slotKey,true)+'</b>'+btn('back-slot','重选','ss-textbtn')+'</div>'}
function bookDetails(){
 if(!selectedTime())return picker()
 sheet(2,'填写预约信息',`${ssLine()}<form novalidate id="booking" autocomplete="off">
 <div class="ss-linenote"><span>仅用于本地试坐演示</span>${btn('demo-phone','填入示例','ss-textbtn')}</div>
 ${field('name','昵称','例如小唐',bookDraft.name,'maxlength="15"')}
 ${field('mobile','手机号（模拟）','13800000000',bookDraft.mobile,'inputmode="numeric" maxlength="11"')}
 <p class="ss-help">请使用示例号码 13800000000，无需填写真实信息。</p>
 <div class="ss-bottom">${btn('back-slot','上一步','ss-textbtn')}<button class="ss-submit" type="submit">核对预约${Shanghai.arrow}</button></div></form>`)
}
function reviewBooking(){
 if(!selectedTime())return picker()
 sheet(3,amending?'核对改期信息':'核对预约信息',`
 <dl class="ss-checklist">
 <div><dt>到店时间</dt><dd>2027 年 ${slotText(slotKey,true)}</dd></div>
 <div><dt>门店地址</dt><dd>${city}</dd></div>
 <div><dt>预约人</dt><dd>${esc(bookDraft.name)}　·　138****0000</dd></div>
 <div><dt>预约席位</dt><dd>1 人　·　免费</dd></div>
 </dl>
 <p class="ss-help">${amending?'确认改期后，原场次的席位会释放。':''}请按时到店并出示预约凭证。迟到 5 分钟后，席位可能交给现场候补。</p>
 <form id="confirm"><p class="formerror" role="alert"></p><div class="ss-bottom">${btn('details','修改信息','ss-textbtn')}<button class="ss-submit" type="submit">${amending?'确认改期':'确认预约'}</button></div></form>`)
}
function ticket(){
 const u=activeBooking
 amending=false;ssWarn=''
 if(!u||!eventOn())return sheet(0,'我的预约',`<p class="ss-lede">${!eventOn()?'专场试坐会已经结束，营业时间内可直接来店体验。':'当前预览中还没有预约。选一个适合的时间，到店试试 X1。'}</p><div class="ss-bottom">${eventOn()?btn('book','查看场次','ss-submit'):to('store','查看日常门店','ss-submit')}</div>`)
 slotKey=u.key
 sheet(0,'试坐预约凭证',`<div class="ss-success">${icon('check')} 已为你保留一席</div>
 <article class="ss-pass">${ssCurves}
 <div class="ss-ticketstamp"><span>VELORA　 /　 SHANGHAI</span><span>模拟凭证</span></div>
 <strong>${u.code}</strong>
 <div class="ss-separator"></div>
 <b>2027 年 ${slotText(u.key,true)}</b>
 <span>${city}</span><span>${esc(u.name)}　·　1 人</span></article>
 <p class="ss-help">签到时出示凭证。迟到 5 分钟后席位可能转给候补。<br>本页为模拟预约，刷新后将重置。</p>
 <div class="ss-bottom">${btn('rebook','改期','ss-textbtn')}${btn('cancel','取消预约','ss-textbtn')}${btn('save-seat','保存凭证','ss-submit')}</div>
 <p class="ss-saved" role="status"></p>`)
}
function cancelAsk(){
 if(!activeBooking)return ticket()
 sheet(0,'取消这次预约？',`<p class="ss-lede">取消后，${slotText(activeBooking.key)} 的席位会重新开放。</p><div class="ss-bottom">${btn('cancel-confirm','确认取消','ss-textbtn')}${btn('ticket','保留预约','ss-submit')}</div>`)
}
function cancelNow(){
 if(!activeBooking)return ticket()
 slot(activeBooking.key).free++;activeBooking=null;slotKey='';amending=false;bookDraft={};ssWarn=''
 drawNav();Shanghai.sync()
 sheet(0,'预约已取消',`<p class="ss-lede">原席位已释放。你仍可选择其他场次，或在营业时间直接到店试坐。</p><div class="ss-bottom">${btn('close','关闭','ss-textbtn')}${btn('book','重新选时段','ss-submit')}</div>`)
}
function submitBook(f){
 if(ssSending||busy||!f.isConnected)return
 if(!selectedTime())return picker()
 ssSending=true
 const chosen=slot(slotKey),draft={...bookDraft},modify=amending
 const button=f.querySelector('[type=submit]')
 f.querySelector('.formerror').textContent=''
 f.setAttribute('aria-busy','true');button.textContent='正在核实席位…'
 f.querySelectorAll('button').forEach(b=>b.disabled=true)
 const fail=failOnce;failOnce=false
 setTimeout(()=>{
  ssSending=false
  const open=dlg.open&&dlg.contains(f)
  const notify=(fn,t)=>{if(open)fn();else message(t)}
  if(fail){
    if(!open){message('提交超时，请重新进入预约');return}
    f.setAttribute('aria-busy','false');f.querySelectorAll('button').forEach(b=>b.disabled=false)
    f.querySelector('.formerror').textContent='提交超时，已保留本次填写。请重试。';button.textContent='重新提交';button.focus();return
  }
  if(ssConflict&&chosen.id==='14-1'&&chosen.free===1){ssConflict=false;chosen.free=0}
  if(!chosen.free){
    slotKey='';bookDraft=draft
    ssWarn='这个时段刚刚满额，资料已保留。'+(chosen.id==='14-1'&&slot('15-1').free&&activeBooking?.key!=='15-1'?'周日 14:00 还有余位，请自行选择。':'请另选时段。')
    Shanghai.sync();return notify(picker,'场次刚刚满额，资料已保留。请重选。')
  }
  if(activeBooking&&!modify)return notify(ticket,'你已有一个席位，可在「我的预约」查看')
  if(activeBooking)slot(activeBooking.key).free++
  chosen.free--
  activeBooking={...draft,key:chosen.id,code:activeBooking?.code||'X1-'+String(masterCode++).padStart(3,'0'),source:'WEB'}
  amending=false;slotKey=chosen.id;ssWarn=''
  drawNav();Shanghai.sync()
  const lost=ssLost;ssLost=false
  if(!open){message('已保留席位，可从「我的预约」找回凭证');return}
  if(lost)return sheet(0,'核实预约结果',`<p class="ss-lede">暂未收到回执。请先查看「我的预约」，无需重复提交。</p><div class="ss-bottom">${btn('ticket','查看我的预约','ss-submit')}</div>`)
  ticket()
 },560)
}
function saveSeat(){
 const u=activeBooking;if(!u)return
 const c=document.createElement('canvas');c.width=1200;c.height=1510
 const g=c.getContext('2d'),cream='#faf6ec',wood='#dfc395'
 g.fillStyle=cream;g.fillRect(0,0,1200,1510)
 // Draw the ticket as vectors so saving also works from an offline file URL.
 const ink=g.createRadialGradient(940,160,60,940,160,1350)
 ink.addColorStop(0,'#365848');ink.addColorStop(.63,'#193d33');ink.addColorStop(1,'#103128')
 g.fillStyle=ink;g.beginPath();g.roundRect(54,54,1092,1402,56);g.fill()
 g.save();g.clip();g.strokeStyle='#d8ad6b99';g.lineWidth=2
 for(let i=0;i<4;i++){
  g.beginPath();g.moveTo(1160,235+31*i)
  g.bezierCurveTo(861,285+36*i,1195,826+28*i,569+57*i,729+12*i);g.stroke()
 }
 g.restore()
 g.fillStyle=cream
 for(const x of [54,1146]){g.beginPath();g.arc(x,802,30,0,Math.PI*2);g.fill()}
 g.save();g.translate(128,137);g.fillStyle=cream;g.fill(new Path2D('M1.5 1.611C24.18 17.075 17.995 49.033 42.737 56.25C60.263 61.405 78.82 53.157 101.5 28.415C52.015 58.312 41.706 42.848 32.428 19.137C27.273 6.765 15.933 0.58 1.5 1.611ZM10.778 38.724C11.181 40.135 11.58 41.506 11.969 42.843C17.548 62.034 21.111 74.29 6.655 96.456H19.026C19.179 96.059 19.33 95.665 19.479 95.275C24.373 82.514 27.701 73.837 41.706 75.838C60.263 78.93 78.82 71.714 96.345 45.941C50.985 79.961 24.18 63.466 10.778 38.724Z'));g.restore()
 const label=(text,x,y,size,color=cream,family='Arial, "Microsoft YaHei", sans-serif')=>{g.font='400 '+size+'px '+family;g.fillStyle=color;g.fillText(text,x,y,926)}
 label('VELORA   维洛拉',262,203,54)
 label('试坐预约凭证',123,392,73,cream,'VeloSong, SimSun, serif')
 label('上海体验店     /     模拟凭证',127,486,36,wood)
 label(u.code,118,701,184,cream,'"Times New Roman",serif')
 g.strokeStyle='#decdafaa';g.lineWidth=2;g.beginPath();g.setLineDash([13,10]);g.moveTo(126,802);g.lineTo(1074,802);g.stroke()
 label('2027 年 '+slotText(u.key,true),124,932,46)
 label(city,124,1042,45)
 label(u.name+'　 /　 1 席',124,1149,42)
 label('签到时请出示凭证。迟到 5 分钟后席位可能转给候补。',124,1340,33,wood)
 const link=document.createElement('a');link.href=c.toDataURL('image/png');link.download='维洛拉上海体验店-'+u.code+'-模拟凭证.png';document.body.appendChild(link);link.click();link.remove()
 $('.ss-saved').textContent='已生成模拟凭证，图片中不含手机号。'
}
function ssSettings(){
 panel('原型设置',`<p>预览门店与购买入口。预约仅在当前页面模拟，刷新重置。</p><div class="modetabs">${Object.entries(modeMap).map(([k,t])=>btn('phase-'+k,t,'mode','aria-pressed="'+(k===phase)+'"')).join('')}</div>
 <label class="tick"><input type="checkbox" id="retry" ${failOnce?'checked':''}>下一次提交模拟超时，保留资料重试</label>
 <label class="tick"><input type="checkbox" id="ss-race" ${ssConflict?'checked':''}>模拟周六 14:00 最后一席在确认时被占</label>
 <label class="tick"><input type="checkbox" id="ss-lost" ${ssLost?'checked':''}>下一次预约成功后模拟回执丢失</label>
 <p class="meta">试坐预约请使用示例资料。模拟数据不会上传。</p>${btn('close','完成')}`)
}
function ssAfterClose(){
 if(dlg.open)return
 ssMotion?.progress(1).kill();ssMotion=null
 delete dlg.dataset.step
 dlg.classList.remove('ss-sheet','ss-lens')
 if(ssExitFocus){
  let prev=ssExitFocus;ssExitFocus=null
  // The slot grid and the nav are rebuilt when a booking changes.
  if(!prev.isConnected||prev.disabled||prev===document.body){
   const id=prev.dataset.id
   const original=id&&slot(id)?$('#ss-schedule [data-id="'+id+'"]:enabled'):null
   const held=id&&$('#ss-schedule .held:enabled')
   const button=ssReturnArea?.isConnected&&ssReturnArea.querySelector('button')
   prev=original||held||button||$('.booklink')||$('.ss-lead [data-act=book]')
  }
  ssReturnArea=null
  prev?.focus({preventScroll:true})
 }
}


