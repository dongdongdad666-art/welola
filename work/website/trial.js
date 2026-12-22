/* VELORA · X1 / 企业试用与经销合作. Drafts live only in the current document. */
window.Trial=(()=>{
 'use strict'
 const right='<svg viewBox="0 0 25 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M1 8H23M16 1L23 8L16 15"/></svg>'
 const paper='<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="M14 3v6h6M5 3h9l6 6v12H5zM9 12h7M9 16h5"/></svg>'
 const demo={
  company:{org:'松石工作室',city:'上海',person:'陈先生',mark:'TEST-B01',amount:'30',when:'10 月交付',sample:true},
  dealer:{org:'叶岸办公',city:'杭州',person:'王女士',mark:'TEST-D01',region:'杭州'}
 }
 const company=()=>corpKind==='company'
 const action=(k,label,cls='',attrs='')=>'<button type="button" data-trial="'+k+'" class="'+cls+'" '+attrs+'>'+label+'</button>'
 const stat=(key,value)=>'<div><dt>'+key+'</dt><dd>'+esc(value)+'</dd></div>'
 const row=(name,label,ph='',attrs='')=>field(name,label,ph,corpDraft[corpKind][name]??'',attrs)
 const curves=()=>'<svg class="tr-etch" viewBox="0 0 570 160" fill="none" stroke="currentColor" stroke-width=".9" preserveAspectRatio="none" aria-hidden="true">'+[0,1,2,3].map((_,i)=>'<path d="M-10 '+(82+i*21)+' C236 '+(204-i*13)+' 330 '+(-86+i*32)+' 587 '+(53+i*12)+'"/>').join('')+'</svg>'
 const view=()=>`<section class="tr" id="apply" aria-labelledby="tr-title">
   <div class="tr-layout wrap">
    <aside class="tr-book">
     <div class="tr-front">
      <div class="tr-picture">${['work','bf-team','touch','arc'].map((src,i)=>pic(src,'','tr-photo tr-p'+i,'loading="lazy" aria-hidden="true" draggable="false"')).join('')}</div>
      <div class="tr-edition" aria-hidden="true">${art('light','')}</div>
      <div class="tr-band">${curves()}<span class="tr-sign"></span><p class="tr-summary"></p></div>
     </div>
    </aside>
    <div id="businessPanel" class="tr-right">
     <div class="tr-menu" role="group" aria-label="企业服务类别">${action('company','企业采购')}${action('dealer','经销合作')}</div>
     <div class="tr-inner"></div>
    </div>
   </div>
  </section>`
 let root,q,controller,step=0,timer,waiting=false,fx,swap,number=1
 const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
 const animated=()=>window.gsap&&!reduced()
 function sync(){
  const draft=corpDraft[corpKind]
  if(!draft||!root||waiting)return
  for(const el of root.querySelectorAll('#tr-form input')){
   draft[el.name]=el.type==='checkbox'?el.checked:el.value
  }
 }
 function remember(){
  sync()
  const d=corpDraft[corpKind]
  for(const key in d)if(typeof d[key]==='string')d[key]=d[key].trim()
 }
 function progress(){
  const words=company()?['项目需求','联系信息','核对申请']:['合作意向','联系信息','核对咨询']
  return `<ol class="tr-steps" aria-label="填写进度">${words.map((name,i)=>`<li ${i===step?'aria-current="step"':''} class="${i<=step?'tr-past':''}"><b>${step>i?icon('check'):'0'+(i+1)}</b>${name}</li>`).join('')}</ol>`
 }
 function first(){
  const d=corpDraft[corpKind]
  return `<div class="tr-inputs">
   ${row('org','单位名称',company()?'例如松石工作室':'例如叶岸办公','maxlength="48"')}
   ${row('city',company()?'项目城市':'所在城市',company()?'例如上海':'例如杭州','maxlength="28"')}
   ${company()?`<div class="tr-amount">
    <label for="f-amount">计划采购数量（把）</label><div class="tr-count">${action('less','−','','aria-label="减少一把"')}
    <input id="f-amount" inputmode="numeric" maxlength="6" name="amount" placeholder="至少 10" value="${esc(d.amount)}" aria-describedby="e-amount">
    ${action('more','+','','aria-label="增加一把"')}</div><small class="err" id="e-amount"></small>
   </div>${row('when','计划交付时间','例如 10 月交付','maxlength="30"')}`:
    `<div class="tr-region">${row('region','意向合作地区','例如杭州、宁波','maxlength="45"')}</div>`}
  </div>
  ${company()?`<label class="tr-check"><input type="checkbox" name="sample" ${d.sample!==false?'checked':''}><span>希望先试用 1 把 X1 样椅</span></label>`:''}`
 }
 function contacts(){
  const d=corpDraft[corpKind]
  return `<div class="tr-intent">
    <div><strong>${esc(d.org)}</strong><small>${esc(d.city)}　/　${company()?Number(d.amount)+' 把　/　'+esc(d.when):'合作地区　'+esc(d.region)}</small></div>
    ${action('project','修改','tr-link')}
   </div>
   <div class="tr-inputs">${row('person','联系人','例如陈先生','maxlength="24"')}${row('mark','联系标记（模拟）',demo[corpKind].mark,'maxlength="8" autocapitalize="characters"')}</div>
   <p class="tr-tip">请将标记填为 ${demo[corpKind].mark}，无需填写真实联系方式。</p>`
 }
 function summary(d,final){
  return `<dl class="tr-record">
   ${stat('项目单位',d.org+'　/　'+d.city)}
   ${company()?stat('采购计划','X1 米白　·　'+Number(d.amount)+' 把　/　'+d.when)+stat('样椅需求',d.sample?'先试用 1 把':'无需试用'):stat('合作地区',d.region)}
   ${final?stat('申请编号',d.code):stat('联系人',d.person+'　/　'+d.mark)}
  </dl>`
 }
 function receipt(){
  const d=corpDone
  return `<div class="tr-receipt">
   <div class="tr-stamp"><div class="tr-success">${icon('check')}<span>模拟回执　 /　 ${company()?(d.sample?'样椅试用':'企业采购'):'经销合作'}</span></div>
   <h2 tabindex="-1" id="tr-title">${company()?'已收到您的需求':'已收到您的咨询'}</h2></div>
   ${summary(d,true)}
   <div class="tr-arrange">企业销售将在下一个工作日内联系您，${company()?(d.sample?'确认样椅试用安排、交期和报价。':'确认采购数量、交期和报价。'):'沟通样品支持与合作政策。'}</div>
   <p class="tr-note" role="status">本次为模拟提交，不会实际联系或发货。</p>
   <div class="tr-cta">${action('again','填写另一份需求','tr-link')}${action('save',paper+'保存回执','tr-go')}</div>
  </div>`
 }
 function sheet(){
  const c=company(),filled=step===2,d=corpDraft[corpKind]
  const title=c?['申请样椅试用','填写联系信息','核对采购需求']:['咨询经销合作','填写联系信息','核对合作意向']
  const sub=c?['计划采购 10 把及以上，可申请 1 把样椅试用。','企业销售会根据项目需求与您沟通具体安排。','请核对以下信息，样椅、报价及交期由销售确认。']:
   ['填写合作地区，了解样品支持与合作政策。','请留下项目联系人的模拟信息。','请核对以下信息，具体合作政策由销售确认。']
  const label=filled?(c?(d.sample?'申请样椅试用':'提交采购需求'):'提交经销咨询'):step===0?'填写联系信息':c?'核对申请':'核对咨询'
  return `<div class="tr-intro"><h2 tabindex="-1" id="tr-title">${title[step]}</h2><p>${sub[step]}</p></div>
  ${progress()}
  <form id="tr-form" novalidate autocomplete="off">
   <div class="tr-entry">${step===0?first():step===1?contacts():summary(d,false)}</div>
   <p class="tr-error" role="alert"></p>
   <div class="tr-cta">${step===0?action('example','填入示例','tr-link'):action('back','上一步','tr-link')}
    ${step===1?action('example','填入示例','tr-link'):''}
    <button type="submit" data-trial="${filled?'submit':'next'}" class="tr-go">${label}${right}</button>
   </div>
   <p class="tr-note" role="status">模拟申请，请使用示例资料。信息仅保留在当前页面。</p>
  </form>`
 }
 function front(index){
  const info=company()?
   [['X1　人体工学椅','米白　 /　 整椅质保 3 年'],['试一把样椅','对照桌面和扶手，试试腰背支撑。'],['确认采购安排','样椅试用、批量报价与交付时间。'],['联系与交付','试用与采购安排以销售确认为准。']]:
   [['X1　经销合作','区域合作　 /　 样品支持'],['合作地区','确认地区和项目联系人。'],['合作意向','样品、政策与供货安排。'],['联系与合作','合作安排以销售确认为准。']]
  if(company()&&corpDraft.company.sample===false){
   info[1]=['采购需求','联系销售，沟通数量与交付安排。']
   info[2][1]='批量报价与交付时间。'
  }
  q('.tr-sign').textContent=info[index][0];q('.tr-summary').textContent=info[index][1]
  swap?.progress(1).kill()
  const next=q('.tr-p'+index),prev=q('.tr-photo.live')
  if(prev===next)return
  const finish=()=>{prev?.classList.remove('live');next.classList.add('live');next.removeAttribute('style')}
  if(!prev||!animated())return finish()
  swap=gsap.fromTo(next,{opacity:0,scale:1.055,zIndex:1},{opacity:1,scale:1,zIndex:1,ease:'power3.out',duration:.7,onComplete:finish})
 }
 function draw(dir=0){
  const inner=q('.tr-inner')
  fx?.kill();fx=null
  const done=!!corpDone
  root.dataset.trPage=done?'done':step
  const menu=q('.tr-menu')
  for(const button of menu.children)button.setAttribute('aria-pressed',button.dataset.trial===corpKind)
  inner.innerHTML=done?receipt():sheet()
  front(done?3:step)
  if(dir&&animated()){
   fx=gsap.fromTo(inner,{opacity:.18,x:dir*12},{opacity:1,x:0,duration:.44,ease:'power3.out',clearProps:'opacity,transform'})
  }else inner.removeAttribute('style')
  if(dir){
   q('#tr-title').focus({preventScroll:true})
   const y=q('.tr-right').getBoundingClientRect().top
   if(y<-2||y>innerHeight*.32)window.scrollTo({top:Math.max(0,y+scrollY-(innerWidth<881?22:82)),behavior:reduced()?'instant':'smooth'})
  }
  window.ScrollTrigger?.refresh()
 }
 function clearError(el){
  el.removeAttribute('aria-invalid')
  const tip=q('#e-'+el.name)
  if(tip)tip.textContent=''
 }
 function validate(){
  const d=corpDraft[corpKind],bad={}
  const required=step===1?{person:'填写联系人'}:{org:'填写单位名称',city:company()?'填写项目城市':'填写所在城市',...(company()?{when:'填写计划交付时间'}:{region:'填写意向合作地区'})}
  for(const [n,t] of Object.entries(required)){
   if(!d[n])bad[n]=t
   else if(/\d{9,}|@/.test(d[n]))bad[n]='请使用模拟内容'
  }
  if(!step&&company()&&(!/^\d{1,6}$/.test(d.amount)||Number(d.amount)<10))bad.amount='计划采购至少 10 把'
  if(step===1&&!/^TEST-[A-Z]\d{2}$/i.test(d.mark))bad.mark='请填写 '+demo[corpKind].mark
  for(const el of root.querySelectorAll('#tr-form input')){
   clearError(el)
   if(bad[el.name]){el.setAttribute('aria-invalid','true');q('#e-'+el.name).textContent=bad[el.name]}
  }
  const first=q('[aria-invalid=true]')
  if(first){first.focus();return false}
  if(step===0&&company())d.amount=String(Number(d.amount))
  return true
 }
 function example(){
  const d=corpDraft[corpKind]
  for(const el of root.querySelectorAll('#tr-form input')){
   const v=demo[corpKind][el.name]
   if(el.type==='checkbox')el.checked=v
   else el.value=v
   clearError(el)
  }
  if(!step){d.person=demo[corpKind].person;d.mark=demo[corpKind].mark}
  remember()
  q('.tr-note').textContent='已填入模拟资料，可修改后继续。'
  if(animated())gsap.fromTo(q('.tr-entry'),{opacity:.4,y:4},{opacity:1,y:0,duration:.32,clearProps:'opacity,transform'})
 }
 function toggleBusy(locked){
  waiting=locked
  q('#tr-form').setAttribute('aria-busy',locked)
  for(const b of root.querySelectorAll('button'))b.disabled=locked
 }
 function send(){
  const button=q('[data-trial=submit]')
  q('.tr-error').textContent=''
  button.textContent='正在提交…';toggleBusy(true)
  timer=setTimeout(()=>{
   if(!root?.isConnected)return
   toggleBusy(false)
   if(failOnce){
    failOnce=false;button.textContent='重新提交'
    q('.tr-error').textContent='提交超时，资料已保留。请重试。'
    button.focus();return
   }
   corpDone={...corpDraft[corpKind],kind:corpKind,code:'X1-'+(company()?'B':'D')+String(number++).padStart(3,'0')}
   draw(1)
  },580)
 }
 function submit(e){
  e.preventDefault()
  if(waiting||corpDone)return
  remember()
  if(step===2){send();return}
  if(validate()){step++;draw(1)}
 }
 function select(kind){
  if(!root||!['company','dealer'].includes(kind)||waiting)return
  remember();corpKind=kind;corpDone=null;step=0;draw()
 }
 function click(e){
  const key=e.target.closest('[data-trial]')?.dataset.trial
  if(waiting||!key)return
  if(key==='company'||key==='dealer'){
   if(key!==corpKind){select(key);q('[data-trial='+key+']').focus({preventScroll:true})}
  }else if(key==='again'){
   corpDone=null;corpDraft[corpKind]={};step=0;draw(-1)
  }else if(key==='example')example()
  else if(key==='less'||key==='more'){
   const input=q('#f-amount')
   input.value=String(Math.min(999999,Math.max(10,/^\d+$/.test(input.value)?Number(input.value)+(key==='more'?1:-1):10)))
   clearError(input);sync()
  }else if(key==='back'||key==='project'){
   remember();step=key==='project'?0:Math.max(0,step-1);draw(-1)
  }else if(key==='save'&&corpDone)save(corpDone)
 }
 function dispose(){
  if(!root)return
  remember();controller?.abort();clearTimeout(timer);waiting=false
  swap?.kill();fx?.kill();swap=fx=null
  root=null;step=0
 }
 function mount(){
  dispose()
  root=document.getElementById('apply');if(!root)return
  q=s=>root.querySelector(s)
  controller=new AbortController()
  const opt={signal:controller.signal}
  root.addEventListener('submit',submit,opt)
  root.addEventListener('input',e=>{if(e.target.matches('input')){clearError(e.target);sync()}},opt)
  root.addEventListener('click',click,opt)
  if(corpDone&&corpDone.kind!==corpKind)corpDone=null
  draw()
 }
 // Canvas vectors keep the simulated document downloadable from an offline file URL.
 function save(d){
  const canvas=document.createElement('canvas');canvas.width=1320;canvas.height=1640
  const g=canvas.getContext('2d'),paper='#f9f5ed',pine='#193a30',gold='#e8ca95',serif='VeloSong, SimSun, serif'
  const label=(s,x,y,size,color=pine,max=1000,family='Arial, "Microsoft YaHei", sans-serif')=>{
   g.fillStyle=color;g.font='400 '+size+'px '+family;g.fillText(String(s),x,y,max)
  }
  const c=d.kind==='company'
  g.fillStyle=paper;g.fillRect(0,0,1320,1640)
  const gradient=g.createLinearGradient(70,20,1240,580)
  gradient.addColorStop(0,pine);gradient.addColorStop(1,'#305949')
  g.fillStyle=gradient;g.beginPath();g.roundRect(54,54,1212,482,[42,210,32,32]);g.fill()
  g.save();g.clip()
  g.strokeStyle='#e7c78994';g.lineWidth=2
  for(let i=0;i<5;i++){
   g.beginPath();g.moveTo(560,600+i*8);g.bezierCurveTo(855,528+26*i,997,54+30*i,1280,210+40*i);g.stroke()
  }
  g.restore()
  g.save();g.translate(130,120);g.scale(.83,.83);g.fillStyle=paper
  g.fill(new Path2D('M1.5 1.611C24.18 17.075 17.995 49.033 42.737 56.25C60.263 61.405 78.82 53.157 101.5 28.415C52.015 58.312 41.706 42.848 32.428 19.137C27.273 6.765 15.933 0.58 1.5 1.611ZM10.778 38.724C11.181 40.135 11.58 41.506 11.969 42.843C17.548 62.034 21.111 74.29 6.655 96.456H19.026C19.179 96.059 19.33 95.665 19.479 95.275C24.373 82.514 27.701 73.837 41.706 75.838C60.263 78.93 78.82 71.714 96.345 45.941C50.985 79.961 24.18 63.466 10.778 38.724Z'));g.restore()
  label('VELORA   维洛拉',242,180,48,paper)
  label(c?(d.sample?'企业样椅试用':'企业采购'):'经销合作',122,375,86,paper,840,serif)
  label('模拟回执    /    '+d.code,128,466,39,gold)
  const rows=[['单位名称',d.org],['项目城市',d.city],...(c?[['采购计划','X1 米白　·　'+Number(d.amount)+' 把'],['样椅需求',d.sample?'先试用 1 把':'无需试用'],['计划交付',d.when]]:[['合作地区',d.region]])]
  let y=650
  for(const [k,v] of rows){
   label(k,119,y,34,'#5a685f')
   g.textAlign='right';label(v,1201,y,40,pine,830);g.textAlign='left'
   g.strokeStyle='#c2c6b9';g.lineWidth=1.6;g.beginPath();g.moveTo(120,y+40);g.lineTo(1200,y+40);g.stroke()
   y+=c?123:178
  }
  label('下一步',120,1321,52,pine,980,serif)
  label('企业销售将在下一个工作日内联系您，'+(c?(d.sample?'确认试用、交期和报价。':'确认采购数量、交期和报价。'):'沟通样品支持与合作政策。'),122,1402,34,pine,1080)
  label('作品集模拟回执　 /　 不会实际联系或发货',122,1550,31,'#72624c')
  const a=document.createElement('a');a.download='维洛拉-'+d.code+'-模拟回执.png'
  a.href=canvas.toDataURL('image/png');document.body.append(a);a.click();a.remove()
  q('.tr-note').textContent='已生成模拟回执图片，不含联系人与联系标记。'
 }
 return {view,mount,dispose,select}
})()
