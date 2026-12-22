const cueNotes=['凭本场有效票签到，圈好组号后再入席。','核票后只圈手记，不在屏上显示姓名、手机号和票号。','看不清示范的客人到座位再补看。','三席与三盘同时开始，长台从北往南依次为 1、2、3。','1 号先侧让，B1 见空再入座，A1 去空盘。','确认 1 号走完，再叫 2 号。','确认 2 号走完，再叫 3 号。','B 组完整试坐七分钟。延误时顺延复测。','A 组一次一人去绿拱下复测。手记留在本人手中。','店员先示范，大家在原处合签。再点本段可重播。','按组离开，不要求留资。入口有人接手后，店员再到右侧接待。','停在此处。收签到牌、检查四椅与通道，由店长确认后恢复。','演练已恢复日常。正式闭店操作需收起活动屏。'];
const $=sel=>document.querySelector(sel),base='06-制作源文件/assets/',V='01-主视觉与微信/',G='04-顾客视角/',M='03-现场屏与合签/',T='02-入场与手记/',short=matchMedia('(prefers-reduced-motion:reduce)').matches,sections=['活动主视觉','微信邀请','亲手合签','现场导播','顾客视角'],seats=['A1','A2','A3','B1','B2','B3'],main=$('main'),dlg=$('dialog');
let tab=0,old=0,wx=0,part=0,seat=0,live=false,stage=0,player=null,tween=null,seq=0,pos=0,manual=false,holding=false;
const btn=(title,act,n=0,on=false,dis=false)=>`<button class="${on?'on':''}" data-${act}="${n}" aria-pressed="${on}" ${dis?'disabled':''}>${title}</button>`,row=(labels,k,n,cls='pick')=>'<div class="'+cls+'">'+labels.map((v,j)=>btn(v,k,j,j==n)).join('')+'</div>',goLink=(s,t)=>`<button class="btn" data-jump="${t}">${s}　↗</button>`,head=(s,r)=>`<div class="line topline"><h1>${s}</h1>${r||''}</div>`,pic=(f,a)=>`<img alt="${a}" src="${f}" data-zoom>`,dl=(url,t)=>`<a download href="${url}">${t} ↓</a>`;
function cover(){return head('一弧试坐会 · 再读这一页',row(['一签一窗 · 精修','上版对照'],'old',old))+`<div class="stage"><div class="hero ${old?'':'light'}">${pic(old?base+'oldkv.jpg':V+'01-活动主视觉.jpg','X1 一签一窗活动主画面')}</div><aside class="stack"><span class="label">09B　 /　${old?'R2.1　上版 A':'R2.2　上海体验店'}</span><h2>${old?'从一枚书签，<br>走进一间书房。':'把两次坐感，<br>折成一枚书签。'}</h2><p>${old?'上一版把窗里的风景放到画面中央。细看标题、日期和邀请文案，再对照精修版。':'照平常的样子读一遍，调好 X1，再读同一句话。把两次的感受写在相邻两页里，离开前亲手合上。'}</p><div class="actions">${goLink('体验第 26 分钟',2)}${btn('看迎宾动效　→','jump',3)}</div><p class="fine rule">2027 年 8 月 14、15 日　 /　上海<br>6 人轮换 · 30 分钟 · 每人上椅约 7 分钟</p>${old?'':dl(V+'01-活动主视觉.jpg','保存 4K 主视觉')}</aside></div><div class="band">${pic(base+'ink.svg','横式字稿')}<div><small>字形　/　从书页边缘取一笔</small><p>「一」的笔势从左向右轻轻收起，「这」和「页」的末笔顺着它展开。读到最后一个字，视线正好落向窗边的椅子。</p></div>${pic(G+'02-指尖压痕.png','手指擦过书签底边')}</div>`}
function invite(){const list=[V+'02-微信邀请-1080.jpg',V+'03-微信横封.jpg',V+'04-方形预告.jpg',base+'oldwx.jpg'];
return head('微信邀请',row(['竖版邀请','横封','方形','上版对照'],'wx',wx))+`<div class="stage inv"><div><div class="poster">${pic(list[wx],'微信邀请图')}</div><div class="line under"><small>${['1080 × 1440','1920 × 1080','1080 × 1080','上版 A'][wx]}</small><div class="actions mini">${btn('缩略预览','mini')}${dl(list[wx],'保存图片')}</div></div></div><aside class="stack"><small>随文邀请　/　模拟发布</small><h2>有一把 X1，<br>想请你坐坐。</h2><p>光沿桌边，落在这一页。<br>照平常的坐法读一次，调好椅子再读一次。你可以写下哪里变了，也可以写「和刚才一样」。最后把这一页折成书签，夹进下一本书。</p><p class="fine">每场 6 人分组轮换，共 30 分钟。每人上椅约 7 分钟，还能摸摸网背和坐垫。没量过桌子也可以来。</p><p class="rule">8 月 14、15 日　 /　周六、周日<br>每天 10:30　14:00　15:30　17:00<br>维洛拉上海体验店 · 岸禾创意园 A1-101</p><p class="quote">8 月 2 日起，点随文「免费预约试坐」选场。</p><p class="fine">一人一席，以预约成功页为准。正式发布时另附 08C 活动链接。此处仅预览配文。</p></aside></div>`}
function paper(){return `<div class="hand" aria-label="用手指或鼠标向右滑动折叠手记"><div class="fold"><div class="right"></div><div class="fly"><div class="inside"><i class="ring" style="left:${seat<3?29.6:40.25}%"></i><i class="ring" style="left:${[53.5,59.2,64.8][seat%3]}%"></i></div><div class="front"></div></div></div></div>`}
function guest(){return head('第 26 分钟 · 亲手合签',row(['手记','签到牌正面','店员背面'],'part',part))+`<div class="stage inv">${part?'<div class="poster">'+pic(T+'A-T01-'+(part==1?'正':'背')+'.png','A5 签到牌')+'</div>':paper()}<aside class="stack">${part?`<small>T01　/　A5 双面</small><h2>${part==1?'取票后，先认组号。':'一张手记，两个位置。'}</h2><p>入口先核对本场预约票。字母定先后，数字指座位和托盘。无手机请店员协助。候补不占席。</p><div>${btn('返回手记　→','part',0)}</div>`:`<small>T02　/　手记原稿　 ·　模拟圈号</small><h2>${seats[seat]}　${['左窗阅读','右窗打字','东墙量桌'][seat%3]}</h2>${row(seats,'seat',seat,'actions mini')}<p class="fine">${seat<3?'先坐，再去西侧 '+(seat+1)+' 号盘。':'从西侧 '+(seat%3+1)+' 号盘开始，第二轮试坐。'}换位听店员提示，合签时留在原处。</p><div class="quote" id="hint" aria-live="polite">从左向右滑动，把两次感受合在一起。</div><div class="actions"><button class="btn" data-fold>合上手记　→</button><button data-jump="9">看现场演示</button></div><div class="fine rule">字朝里，左页向右。展开 105 × 148 mm，合签后 52.5 × 148 mm。书写自愿，记录归本人。</div>`}</aside></div>`}
function attachPaper(){
 let el=$('.hand'),t={x:0},startX=0,init=0,grab=false;
 function paint(){
 const x=t.x;$('.fly').style.transform='rotateY('+(x*180)+'deg)';$('.fold').style.transform='translateX('+(-25*x)+'%) rotateZ('+(-2*Math.sin(Math.PI*x))+'deg)';$('.right').style.setProperty('--sh',(7+85*Math.sin(Math.PI*x))+'%')
 }
 function roll(q){
 tween?.kill();const e=$('[data-fold]');e.textContent=q?'重新展开　←':'合上手记　→';e.dataset.closed=String(q);$('#hint').textContent=q?'轻轻压一道折痕。':'从左向右滑动，把两次感受合在一起。';
 tween=gsap.timeline().to(t,{x:q,duration:short?0:Math.max(.25,1.88*Math.abs(q-t.x)),ease:'power2.inOut',onUpdate:paint}).call(paint);if(q)tween.call(()=>{$('#hint').textContent='把这扇窗，夹在下一次想读的地方。'},[],short?0:'+=3')
 }
 el.onpointerdown=e=>{if(grab||e.button!==0)return;grab=true;tween?.kill();startX=e.clientX;init=t.x;el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{if(!grab)return;t.x=Math.min(1,Math.max(0,init+(e.clientX-startX)/(el.clientWidth*.39)));paint()};
 el.onpointerup=e=>{if(grab){grab=false;roll(Math.abs(e.clientX-startX)<6?(init>.5?0:1):(t.x>=.5?1:0))}};el.onpointercancel=()=>{grab=false;roll(init>=.5?1:0)};$('[data-fold]').onclick=()=>roll($('[data-fold]').dataset.closed==='1'?0:1)
}
const stills=[['1.5','00–04　重新读一遍','“先看一眼，刚才写下的感受。”'],['6.6','04–08　左页向右','“字朝里，跟我轻轻合上。”'],['9.5','08–11　留三秒','不说话。留手指压过纸边的声音。'],['14.5','11–20　抬起书签','“这扇窗，留给你。” 不用离席。']];
function director(){return head('现场导播',row(['活动屏','放回店内'],'live',+live))+`<div class="stage scrstage"><div><div class="scr ${live?'live':''}"><canvas width="1920" height="1080"></canvas></div><div class="control"><button data-play>播放</button><input aria-label="当前片段位置" type="range" min=0 max=18 step=.02 value=0><output>0 s</output><button data-re>重播</button><button data-full>全屏</button></div><div class="actions under"><button data-manual>分步排练</button>${dl(M+'01-迎宾-18秒循环.mp4','迎宾片')}　${dl(M+'02-合签-20秒单次.mp4','合签片')}</div></div><aside class="stack"><small>F6　/　27 英寸静音屏　·　手动切段</small><div class="steps"></div><div class="status fine" aria-live="polite"></div></aside></div><div class="strip">${stills.map(([v,a,b],j)=>`<button data-frame="${j}"><img src="${base}s9-${v}.jpg"><b>${a}</b><p>${b}</p></button>`).join('')}</div><p class="fine rule under">选择上方分镜可查看静帧。分步排练会等店员发令才合签。全屏时用 ← → 切段，空格播放或继续，Esc 退出。换位等上一对走完再叫下一对。</p>`}
function space(){return head('顾客眼里的这一页',goLink('排练合签',9))+`<div class="grid">${[[G+'01-签到递签.jpg','进门，认出窗','核本场票，圈字母和数字。台面为阅读距离示意，南口保留通道。'],[G+'04-迎宾入景.jpg','抬头，读同一句','看见拱窗和 X1。右后侧小屏静音，绿拱仍是示范的中心。'],[base+'room.jpg','在原位看示范','看座高、腰托和扶手。原位看不清，轮到试坐时补示范。'],[G+'05-合签入景.jpg','翻过左边这一页','六个人各自在原处跟随店员，不聚到屏幕前。'],[G+'02-指尖压痕.png','听一听纸声','指腹压过折痕，留出三秒钟。记录朝里，封面朝外。'],[G+'03-掌心的窗.png','窗，回到手心','愿意可以把书签举到眼前。内页不拍、不收，手记由本人带走。']].map(([f,h,p],j)=>`<div>${pic(f,h)}<h3><b>0${j+1}</b>${h}</h3><p>${p}</p></div>`).join('')}</div>`}


function sync(){
 if(!player||tab!==3)return;
 const anim=stage==0||stage==9,fin=stage===9&&player.time>=20,dt=player.time;
 $('input').value=dt;$('output').value=anim?dt.toFixed(1)+' / '+(stage?20:18)+' s':'静帧';
 $('[data-play]').textContent=player.active?'暂停':fin?'重播':manual&&dt>=4?'继续合签':'播放';
 for(let k of ['input','[data-play]','[data-re]'])$(k).disabled=!anim;
 document.querySelectorAll('[data-frame]').forEach((el,j)=>el.classList.toggle('on',stage===9&&j===(dt<4?0:dt<8?1:dt<11?2:3)));
 let n=manual&&stage===9&&dt===4&&!player.active?'请等大家拿好手记。店员发令后点「继续合签」。':stage===9?(fin?'合签已结束。保持封面，等到 27′ 再切至「带走」。':(dt<4?'看自己的记录，店员示意，不必起身。':dt<8?'店员将手记左页向右折，内页朝里。':dt<11?'安静三秒，让大家压好折痕。':'可以看看书签上的窗。不收手记，不要求展示。')):cueNotes[stage];if($('.status').textContent!==n)$('.status').textContent=n;
}
function call(j,t=0,auto=!short,step=false){
 if(!player||j<0||j>12||j===12&&stage<11)return;
 stage=j;manual=step;let dynamic=stage===0||stage===9;
 $('input').max=j===9?20:17.98;
 $('.steps').innerHTML=cue.map((r,n)=>btn('<b>'+r[0]+'</b> '+(n===12?'店长确认':r[1]),'cue',n,n===j,n===12&&stage<11)).join('');
 $('canvas').setAttribute('aria-label',cue[j][2]);player.show(j,t,false);if(dynamic&&auto)player.play(step?4:null);sync()
}
function play(){if(!player||![0,9].includes(stage))return;
 if(player.active)player.freeze();else if(manual&&player.time<4)player.play(4);else{manual=false;player.play()}sync()
}
async function draw(){
 const key=++seq;if(tween)tween.kill();if(player)player.freeze();player=null;
 $('nav').innerHTML=sections.map((s,j)=>btn(s,'jump',j,j===tab)).join('');
 main.innerHTML=[cover,invite,guest,director,space][tab]();
 main.classList.remove('backin');void main.offsetWidth;main.classList.add('backin');
 if(tab===2&&!part)attachPaper();
 if(tab===3){
 const controls=[...main.querySelectorAll("button:not([data-live]),input")];controls.forEach(e=>e.disabled=true);let mv=motion($('canvas'),base);await mv.ready;if(key!==seq)return;controls.forEach(e=>e.disabled=false);player=mv;mv.watch(sync);call(stage,0,!short);
 $('input').oninput=e=>{manual=false;player.freeze();player.paint(stage,+e.target.value);sync()}
 }
}
function jump(j){
 if(j===9){stage=9;tab=3;live=false}else {tab=j;if(j===3)stage=0;if(j===2)part=0}scrollTo(0,0);draw();if(innerWidth<950)$('nav .on').scrollIntoView({block:'nearest',inline:'nearest'})
}
document.addEventListener('click',e=>{
 if(dlg.open){dlg.close();return}let el=e.target.closest('button,[data-zoom]');if(!el)return;let d=el.dataset;
 if('zoom'in d){dlg.querySelector('img').src=el.src;dlg.showModal();return}
 if('jump'in d)jump(+d.jump);
 if('old'in d){old=+d.old;draw()}if('wx'in d){wx=+d.wx;draw()}
 if('mini'in d)el.textContent=$('.poster').classList.toggle('mini')?'恢复尺寸':'缩略预览';
 if('part'in d){part=+d.part;draw()}if('seat'in d){seat=+d.seat;draw()}
 if('live'in d){live=!!+d.live;$('.scr').classList.toggle('live',live);document.querySelectorAll('[data-live]').forEach((b,n)=>{b.classList.toggle('on',n==+live);b.setAttribute('aria-pressed',String(n==+live))})}
 if(!player)return;
 if('cue'in d)call(+d.cue);
 if('frame'in d)call(9,+stills[+d.frame][0],false);
 if('manual'in d){el.blur();call(9,0,true,true)}if('play'in d){el.blur();play()}if('re'in d){el.blur();call(stage,0,true)}
 if('full'in d)document.fullscreenElement?document.exitFullscreen():$('.scr').requestFullscreen()
});
document.addEventListener('keydown',e=>{if(tab!==3||!player||dlg.open||e.target.tagName==='INPUT'&&!document.fullscreenElement)return;
 if(e.key==='ArrowLeft')call(stage-1);if(e.key==='ArrowRight'&&stage<11)call(stage+1);if(e.code==='Space'&&(document.fullscreenElement||manual||e.target.tagName!=='BUTTON')){e.preventDefault();play()}
})
if(location.hash==='#fold'){tab=3;stage=9}else if(location.hash==='#live'){tab=3;live=true}draw();

