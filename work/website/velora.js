'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const a='assets/',out=$('#main'),dlg=$('#tray'),escapeText=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const esc=escapeText;
const icons={
 menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',
 close:'<path d="M4 4l16 16M20 4L4 20"/>',
 store:'<path d="M19.5 10c0 5.5-7.5 12-7.5 12S4.5 15.5 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/>',
 cal:'<rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M7 2v5M17 2v5M3 10h18M7 14h3M14 14h3M7 17h3"/>',
 fit:'<path d="m2 16 14-14 6 6-14 14ZM6 12l3 3M10 8l3 3M14 4l3 3"/>',
 more:'<path d="M4 12h16M12 4v16"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="1.5"/><path d="M15 5V3H3v13h2"/>',
 check:'<path d="m4 12 5 5L20 6"/>'
};
function icon(k){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+icons[k]+'</svg>'}
function pic(name,alt,cls='',attrs=''){return '<img class="'+cls+'" alt="'+alt+'" src="assets/'+name+'.webp" '+attrs+'>'}
function art(name,alt='',cls=''){return '<img class="'+cls+'" src="assets/'+name+'.svg" alt="'+alt+'">'}
function to(path,title,kind='action'){return '<a href="#'+path+'" class="'+kind+'">'+title+'</a>'}
function btn(at,title,kind='action',rest=''){return '<button type="button" data-act="'+at+'" class="'+kind+'" '+rest+'>'+title+'</button>'}
const menu=[['home','首页'],['x1','X1 人体工学椅'],['store','上海体验店'],['business','企业采购']];
const modeMap={pre:'开售前',live:'首发周末',normal:'活动结束',pause:'暂停销售'};
const modeFromUrl=new URLSearchParams(location.search).get('mode');
let phase=Object.hasOwn(modeMap,modeFromUrl)?modeFromUrl:'live',failOnce=false;
let tour=0,route='',sub='',openNav=false,toastTime,activeBooking=null,bookDraft={},slotKey='',amending=false,busy=false,corpKind='company',corpDraft={company:{},dealer:{}},corpDone=null,masterCode=14;
const eventOn=()=>phase==='pre'||phase==='live';
const shopOn=()=>phase==='live'||phase==='normal';
const bookLabel=()=>eventOn()?'预约试坐':'到店体验';
function shopLink(label='查看商品并购买'){return shopOn()?to('shop',label):'<span class="offlabel">'+(phase==='pre'?'8 月 13 日开售':'暂停销售')+'</span>'}
function message(t){clearTimeout(toastTime);$('#message').textContent=t;$('#message').classList.add('on');toastTime=setTimeout(()=>$('#message').classList.remove('on'),3200)}
const city='上海岸禾创意园 A1-101';
function nav(id){
 const home=id==='home'||id==='store', links=menu.map(([k,s])=>'<a href="#'+k+'" '+(id===k?'aria-current="page"':'')+'>'+s+'</a>').join('');
 $('#navigation').innerHTML=`<div class="navframe"><a class="logo" href="#home">${home?'<picture><source media="(max-width:720px)" srcset="assets/logosmall.svg">'+art('light','维洛拉 VELORA')+'</picture>':(id==='x1'||id==='business')?'<picture><source media="(max-width:720px)" srcset="assets/logo-mini.svg">'+art('logo','维洛拉 VELORA')+'</picture>':art('logo','维洛拉 VELORA')}</a><nav aria-label="主菜单">${links}</nav><div class="navRight">${to('store'+(eventOn()?'/book':''),icon('cal')+(eventOn()&&activeBooking?'我的预约':bookLabel()),'booklink')}${btn('menu',icon('menu'),'menuicon','aria-label="展开导航" aria-expanded="false" aria-controls="mobileNav"')}</div></div>
 <nav id="mobileNav" hidden aria-label="手机导航">${links}${to('x1/fit','尺寸与适配','textlink')}${to('service','安装与售后','textlink')}</nav>`;
 $('#foot').innerHTML=`<div class="wrap"><div class="footmain"><div><a href="#home">${art('light','维洛拉 VELORA','footlogo')}</a><p>为家里的工作与休闲而设计。</p></div>
 <div><h3>探索 X1</h3>${to('x1','了解产品','')}${to('x1/fit','尺寸与适配','')}${to('shop','商品与价格','')}</div>
 <div><h3>体验与服务</h3>${to('store','上海体验店','')}${eventOn()?to('store/book','首发试坐预约',''):''}${activeBooking&&eventOn()?btn('ticket','我的预约',''):''}${to('service','安装与售后','')}</div>
 <div><h3>企业服务</h3>${to('business','企业采购','')}${to('business/dealer','经销合作','')}<a href="assets/velora-x1-spec.pdf" download>下载规格单</a></div></div>
 <div class="fine"><span>© 2027 VELORA 维洛拉　·　虚拟品牌设计项目</span>${btn('demo','原型设置　/　'+modeMap[phase],'demobtn')}</div></div>`
 window.arcNav?.mount(id)
}
function home(){return frontPage.markup(tour)}
function changeTour(i){frontPage.select(i)}
function product(){return x1Page.view()}
const texts=[['零售发货与配送','上海市区零售订单在付款后 3 个工作日内发货。X1 以拆装件配送，随箱附安装指引。'],['开箱与安装','先核对外箱上的 X1、米白和编号 ZX-X1-IV。按随箱清单检查配件，再依照附带的安装指引操作。'],['缺件或损坏','保留包装和外箱编号，拍下缺件或损坏的位置。在购买订单里联系店铺客服，并提供订单信息和照片。'],['整椅质保','整椅质保 3 年。遇到故障，请在购买订单里联系店铺客服，说明故障部位和发生时间。']];
function faq(rows){return rows.map(([h,p])=>`<details><summary>${h}${icon('more')}</summary><p>${p}</p></details>`).join('')}
function service(){return `<section class="wrap section service"><div><span class="over">X1　/　安装与售后</span><h1>从开箱到日常使用</h1>${faq(texts)}${to('x1','返回 X1 产品页','inline')}</div>${pic('room','安装完成的米白 X1')}</section>`}
function shop(){return `<section class="wrap section shop"><div>${pic('room','米白 X1 人体工学椅')}</div><div><span class="over">电商商品页　/　模拟跳转</span><h1>X1 人体工学椅</h1><p>米白 IVORY　 ·　 ZX-X1-IV　 ·　1 把</p><div class="price">¥ 2,999</div><p>${shopOn()?'上海市区零售订单付款后 3 个工作日内发货。拆装配送，整椅质保 3 年。':phase==='pre'?'2027 年 8 月 13 日开售。开放购买前可先预约试坐。':'商品暂停销售，仍可前往上海体验店试坐。'}</p><p class="notice">官网购买入口在此交给电商平台。这里是商品页演示，不下单、不收款。</p><div class="actions">${to('x1','返回 X1 产品页')}${to('store','查看门店','action quiet')}</div></div></section>`}
function storePage(){return Shanghai.view()}
function business(){return Workplace.view()+Trial.view()}
function field(n,l,h,value='',attributes='',wide=false){
 const key='f-'+n;
 return `<div class="field ${wide?'broad':''}"><label for="${key}">${l}</label><input spellcheck="false" id="${key}" name="${n}" value="${esc(value)}" autocomplete="off" placeholder="${h}" ${attributes} aria-describedby="e-${n}"><small class="err" id="e-${n}"></small></div>`
}
function err(form,bad){
 for(const input of form.querySelectorAll('input')){
  input.setAttribute('aria-invalid',bad[input.name]?'true':'false');
  const e=form.querySelector('#e-'+input.name);if(e)e.textContent=bad[input.name]||''
 }
 const first=form.querySelector('[aria-invalid="true"]');if(first)first.focus();return !!first
}
function dataOf(f){return Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,String(v).trim()]))}
function panel(title,body){
 dlg.classList.remove('ss-sheet');
 dlg.innerHTML=`<div class="trayhead"><h2 id="traytitle">${title}</h2>${btn('close',icon('close'),'xclose','aria-label="关闭"')}</div>`+body;
 if(!dlg.open)dlg.showModal();document.body.classList.add('locked');dlg.scrollTop=0;dlg.querySelector('.xclose').focus({preventScroll:true})
}
function settings(){ssSettings()}
function drawNav(){nav(route)}
function toggleMenu(open){$('#mobileNav').hidden=!open;openNav=open;let b=$('.menuicon');b.setAttribute('aria-expanded',open);b.setAttribute('aria-label',open?'收起导航':'展开导航');b.innerHTML=icon(open?'close':'menu');document.body.classList.toggle('showmenu',open)}
function render(){
 const before=route;window.arcNav?.dispose();window.arcScenes?.dispose();window.arcHome?.clear()
 frontPage.dispose();x1Page.dispose();Shanghai.dispose();Workplace.dispose();Trial.dispose();
 if(dlg.open)dlg.close();dlg.classList.remove('ss-sheet','ss-lens'); document.body.classList.remove('locked','showmenu');openNav=false;
 const [req,s]=location.hash.slice(1).split('/');route=['home','x1','store','business','service','shop'].includes(req)?req:'home';sub=s||'';
 document.body.dataset.route=route;drawNav();
 document.title=({home:'X1 人体工学椅',x1:'X1 产品与尺寸',store:'上海体验店',business:'企业采购',shop:'X1 商品页演示',service:'安装与售后'})[route]+' | VELORA 维洛拉';
 out.innerHTML=({home,store:storePage,business,x1:product,service,shop})[route]();
 if(route==='business'){if(['apply','dealer'].includes(sub)){corpDone=null;corpKind=sub==='dealer'?'dealer':'company'}}
 if(route==='home')frontPage.mount(out,tour);
 if(route==='service')$('details').open=true;
 const target=route==='business'?(['apply','dealer'].includes(sub)?'apply':sub==='guide'?'guide':''):'';
 window.scrollTo({top:0,behavior:'instant'});
 window.ScrollTrigger?.update(true);
 if(route==='x1')x1Page.mount(out,sub);
 if(route==='store')Shanghai.mount(out);
 if(route==='business'){Trial.mount();Workplace.mount(out,sub)}
 window.arcScenes?.mount(route,sub);window.arcHome?.reveal(before,route,sub)
 if(target)requestAnimationFrame(()=>{const node=document.getElementById(target);if(node)window.scrollTo({top:node.getBoundingClientRect().top+scrollY,behavior:'instant'})});
 if(route==='store'&&sub==='book'&&eventOn())bookingEntry()
 // Section offsets must be measured after the hash target and browser scroll have settled.
 const container=out.firstElementChild
 requestAnimationFrame(()=>{if(container===out.firstElementChild)window.ScrollTrigger?.refresh()})
}
function closeTray(){
 if($('#booking'))bookDraft=dataOf($('#booking'));
 if(dlg.open)dlg.close();document.body.classList.remove('locked')
}
dlg.addEventListener('close',()=>{if(!dlg.open){ssAfterClose();if($('#booking')&&$('#f-mobile'))bookDraft=dataOf($('#booking'));document.body.classList.remove('locked');if(route==='store'&&location.hash==='#store/book')history.replaceState(null,'','#store')}});
dlg.addEventListener('cancel',e=>{e.preventDefault();closeTray()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openNav)toggleMenu(false)});
document.addEventListener('change',e=>{if(e.target.id==='retry')failOnce=e.target.checked;if(e.target.id==='ss-race')ssConflict=e.target.checked;if(e.target.id==='ss-lost')ssLost=e.target.checked});
document.addEventListener('click',async e=>{
 const link=e.target.closest('a');if(link){if(link.hasAttribute('download'))return;if(route==='store'&&link.hash==='#store/book'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(openNav)toggleMenu(false);bookingEntry();return}if(openNav)toggleMenu(false);if(dlg.open)closeTray();if(link.hash&&link.hash===location.hash&&link.hash!=='#main'){e.preventDefault();render()}return}
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset,k=d.act;
 if(d.tour!==undefined)return changeTour(+d.tour);
 if(!k)return;
 if(k==='menu')toggleMenu(!openNav);
 if(k==='book')bookingEntry();
 if(k==='select-slot')bookingEntry(d.id);
 if(k==='save-seat')saveSeat();
 if(k==='close')closeTray();
 if(k==='ticket')ticket();
 if(k==='demo')settings();
 if(k==='copy'){
  try{await navigator.clipboard.writeText(city);message('已复制地址')}catch{const g=document.createElement('textarea');g.value=city;document.body.appendChild(g);g.select();const ok=document.execCommand('copy');g.remove();message(ok?'已复制地址':city)}
 }
 if(k.startsWith('phase-')){phase=k.slice(6);if(location.hash==='#store/book')history.replaceState(null,'','#store');render();message('当前演示　'+modeMap[phase])}
 if(k.startsWith('slot-'))applySlot(k.slice(5));
 if(k==='details')bookDetails();
 if(k==='back-slot'){bookDraft=dataOf($('#booking'));picker()}
 if(k==='demo-phone'){$('#f-name').value='小唐';$('#f-mobile').value='13800000000';err($('#booking'),{});$('#booking [type=submit]').focus({preventScroll:true})}
 if(k==='rebook'&&activeBooking){amending=true;bookDraft={name:activeBooking.name,mobile:activeBooking.mobile};slotKey='';picker()}
 if(k==='cancel')cancelAsk();
 if(k==='cancel-confirm')cancelNow();
});
document.addEventListener('submit',e=>{
 const f=e.target;e.preventDefault();

 if(f.id==='booking'){
  const u=dataOf(f),bad={};if(!u.name||/\d{8,}/.test(u.name))bad.name='请输入昵称';if(u.mobile!=='13800000000')bad.mobile='请使用模拟手机号 13800000000';
  if(err(f,bad))return;bookDraft=u;reviewBooking()
 }
 if(f.id==='confirm')submitBook(f);

})
window.addEventListener('hashchange',render);
if('scrollRestoration' in history)history.scrollRestoration='manual';
render();
