const $=q=>document.querySelector(q),A='05-工作台源文件/assets/',modes=['排练样例','执行记录'],tabs=['当班总览','双人执行','六席记录','异常处置','服务交接','八场复盘'],lsKey=mode=>drillKey+mode;
let mode=0,tab=0,slot=0,issue=1,route=0,storeOK=true,error='',raw='',db,locked=false;
function load(){try{raw=localStorage.getItem(lsKey(mode))||'';db=raw?JSON.parse(raw):mode?stubs():seed()}catch{storeOK=false;db=mode?stubs():seed()}}
try{mode=sessionStorage.getItem(drillKey+'mode')==='1'?1:0;slot=Number(sessionStorage.getItem(drillKey+'slot')||0)}catch{}load()
const say={pre:'核对开场项',open:'锁定 X1',stop:'末场停招',arrive:'原票核验',wt:'候补已补',obs:'更改观察',step:'阶段确认',take:'S2接入口',service:'新增咨询',status:'变更接待',consent:'更新外联许可',issue:'登记异常',cap:'调整容量',resolve:'复核异常',close:'锁定闭场',resume:'店长确认'};
function apply(act,v){
 if(locked)return toast('其他页面已更新，请刷新查看');
 try{
 let z=structuredClone(db[slot]),post=z.closed?'会后':'场内';change(z,act,v,slot);
 let info=act==='pre'?tasks[v]+(z.pre.includes(+v)?' 已核':' 取消'):act==='obs'?seatNames[v.split('-')[0]]+' '+ob[v.split('-')[1]]+(z.seats[v.split('-')[0]].obs.includes(+v.split('-')[1])?' 是':' 否'):act==='issue'?issues[v][0]:act==='resolve'?issues[z.issues[v].k][0]:act==='step'?steps[v][1]:['arrive','wt'].includes(act)?seatNames[v]+(act==='wt'?(z.queue.at(-1).released?' 已让位':' 自然空席'):''):['status','consent'].includes(act)?v.replace(/^\d+/,j=>'S'+(+j+1)):act==='service'?z.served.at(-1).id+' '+z.served.at(-1).n+' '+v.split('-')[1]:v;
 z.log.push([stamp(),post+say[act],String(info)]);
 try{if((localStorage.getItem(lsKey(mode))||'')!==raw){locked=true;throw new Error()} }catch{if(locked)return toast('其他页面已有记录，刷新后再操作');storeOK=false}
 db[slot]=z;persist();render()
 }catch(e){toast(e.message)}
}
function persist(){try{let v=JSON.stringify(db);localStorage.setItem(lsKey(mode),v);raw=v;storeOK=true}catch{storeOK=false}}
function toast(t){$('#toast').textContent=t;$('#toast').hidden=false;clearTimeout(window.tid);window.tid=setTimeout(()=>$('#toast').hidden=true,3500)}
const B=(t,k,v='',on=false,dis=false,cls='')=>`<button type="button" class="${cls} ${on?'on':''}" data-action="${k}" data-val="${v}" ${dis?'disabled':''}>${t}</button>`,
H=(t,n=2)=>'<h'+n+'>'+t+'</h'+n+'>',small=t=>'<small>'+t+'</small>',p=s=>'<p>'+s+'</p>',pic=(f,cl='scene')=>'<img class="'+cl+'" src="'+A+f+'" alt="">',label=(t,b)=>'<div class="line">'+H(t,3)+(b||'')+'</div>',strip=(a,x)=>'<div class="strip">'+a.join('')+'</div>',sel=(id,list,n=0)=>'<select id="'+id+'">'+list.map(([t,v],i)=>'<option value="'+v+'" '+(i===n?'selected':'')+'>'+t+'</option>').join('')+'</select>',stats=list=>'<div class="stats">'+list.map(([k,v])=>'<div>'+small(k)+'<strong>'+v+'</strong></div>').join('')+'</div>',grid=(a,b)=>'<div class="grid"><div>'+a+'</div><aside>'+b+'</aside></div>',table=(hdr,rows)=>'<div class="scroll"><table><thead><tr>'+hdr.map(k=>'<th>'+k+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>',entry=(k,v)=>'<div class="entry">'+small(k)+p(v)+'</div>',pill=(t,n)=>B(t+'　↗','tab',n,false,false,'primary'),hint=t=>'<div class="hint">'+t+'</div>',flag=t=>'<div class="flag">'+t+'</div>';
const ds=z=>z.blocked?'暂停':z.ok?'已复位':z.closed?'整理中':steps[z.idx][1],services=z=>z.served.filter(q=>['待接','接待'].includes(q.status));
function home(z,r){
 const agg=aggregate(db);
 return '<div class="hero">'+pic('gate.jpg')+'<div>'+small(mode?'执行记录　/　上海体验店':'排练样例　/　以下统计均为虚构')+H('一弧试坐会<br>再读这一页',1)+p('2027 年 8 月 14、15 日　·　双窗书房')+strip([pill('进入本场',1),B('查看复盘','tab',5)])+'</div></div>'+
 stats([['已封场',agg.n+' / 8'],['已封场入场',agg.a+' 人次'],['仍待接或答复',db.reduce((s,x)=>s+services(x).length,0)+' 单'],['未复核异常',db.reduce((s,x)=>s+x.issues.filter(t=>!t.done).length,0)+' 项']])+
 label('八场值班表',small('每场 6 席　 /　现场两岗'))+
 table(['场号','日期','布场','S1 开窗','开场','封场','预计复位','状态','操作'],runs.map((q,j)=>[q.id,q.day,q.prep,q.open,q.at,q.end,q.reset,ds(db[j]),B('查看','pick',j,slot===j)]))+
 hint('排练样例已含八场虚构记录，可重开任一场演练。执行记录按场独立保存。此页只记匿名观察，不能核销、占位或联系顾客。')
}
function play(z,r){
 let k=z.idx,x=steps[k].slice();if(slot!==7){x[3]=x[3].replace('周日末场先双向遮 P01 招募面。','本场保留后续场次入口。').replace('周日末场撤牌收屏，20:00 复核入口与查票入口。','复核可用座椅与下一场入口。')}if(z.slow&&k===8)x[3]+='本轮保留七分钟。';if(z.slow&&k===9)x[3]+='复测后 26 分 30 秒合签。';
 let controls=k===1?strip(['开场有效 X1',sel('xo',Array.from({length:7},(_,i)=>[i+' 票',i]),6),B('锁定开场','open')]):k===11?strip([B(z.take?'S2 已接入口':'确认 S2 接入口','take','',z.take,z.take),pill('闭场复核',2)]):k===12?strip(['复位时刻','<input type="time" id="rst" value="'+r.reset+'">',B('店长确认复位','resume')]):k===13?pill('查看本场快照',2):strip([B('确认并进入 '+steps[k+1][1],'step',k+1,false,false,'primary'),B('去记席位','tab',2)]);
 let left='<div class="now">'+small(r.id+'　 /　'+r.day+'　　'+at(slot,k,z.slow)+'　计划节点')+H(x[1],1)+p('“'+x[4]+'”')+'</div>'+team.map((n,j)=>entry(n,x[2+j])).join('')+controls+
 (slot===7&&z.open===null?strip([B(z.stop?'已停招，已保留核票':'17:00 确认停招、遮牌并保留核票','stop','',z.stop,z.stop)]):'')+
 (z.open===null?label('开场前六项确认',small(z.pre.length+' / 6'))+tasks.map((v,j)=>B((z.pre.includes(j)?'✓　':'○　')+v,'pre',j,z.pre.includes(j),false,'check')).join(''):'')+
 (k===10||k===11?'<video aria-label="合签示范" controls muted playsinline preload="none" poster="'+A+'join.jpg" src="06-投屏与纸品/02-合签-20秒单次.mp4"></video>':'')+
 (k===0||k===1?'<video aria-label="迎宾示范" controls muted loop playsinline preload="none" poster="'+A+'kv.jpg" src="06-投屏与纸品/01-迎宾-18秒循环.mp4"></video>':'')+
 hint('仅手动核对节点，不替代现场时钟。入场与让位先在正式系统核定。场次结束后先整理，再由店长确认。')
 return grid(left,label('本场排程',small(z.slow?'延后 30 秒':'标准节奏'))+steps.map((v,j)=>'<div class="moment '+(j===k?'active':'')+'"><time>'+at(slot,j,z.slow)+'</time><span>'+v[1]+'</span><i>'+(k===j?'当前':j<k?'已过':'')+'</i></div>').join(''))
}
const ob=['现场三步','手机自记','中退','愿回答','能复述','求复测','已补试'];
function roster(z,r){
 let values=z.closed||count(z,'');let nxt=z.seats.filter(q=>q.kind).length;
 return stats([['开场有效 X1',z.open??'待锁'],['X1 签到',values[1]],['WT 实补',values[2]],['已用席位',nxt+' / '+z.cap]])+
 (z.idx===0?hint('先在双人执行中完成六项开窗准备。提前核验也要计入开场原票。'):z.closed?hint('已于 '+values[17]+' 封场。后续咨询进入会后记录，原快照保留。'):hint('先查正式回执，再记入场。候补只在 05′ 至 08′ 前、已确认能补听时开放。第 8 分钟以后仅记录仍有效且实际入场的原票。'))+
 table(['席位','位置','入场',...ob],z.seats.map((q,j)=>[q.n,z.cap===4?['可用位一','可用位二','另约'][j>>1]:['左窗','右窗','东墙'][j>>1],q.kind||((nxt===j&&j<z.cap&&!z.closed)?strip([B('X1','arrive',j),B('WT','wt',j,false,z.idx!==3)]):'待用'),...ob.map((v,t)=>q.kind?B(q.obs.includes(t)?'✓':'○','obs',j+'-'+t,q.obs.includes(t),!!z.closed):'—')]))+
 p('现场三步与手机自记独立观察。中退保留入场。未答不进愿答。先核愿答再勾能复述，先有请求再记补试。')+
 (z.closed?strip([pill('会后跟进',4),B('复盘','tab',5)]):strip([pill('回到双人执行',1),B('服务交接','tab',4)]))+
 (!z.closed&&z.idx===11?strip(['封场时刻','<input type="time" id="end" value="'+r.end+'">',B('锁定闭场快照','close','',false,!z.take,'primary')]):'')+
 label('本场操作记录',B('导出全场记录','log'))+table(['记录时间','动作','内容'],z.log.slice(-8).reverse())
}
function incidents(z,r){
 const a=issues[issue];
 return '<div class="filter">'+issues.map(([v],j)=>B(v,'issueView',j,issue===j)).join('')+'</div>'+grid(small('事件 '+pad(issue+1))+H(a[1])+entry('先做',a[2])+entry('分工与恢复',a[3])+hint(a[4])+entry('复核依据',a[5])+strip([B('登记到本场','issue',issue,false,false,'primary'),pill('回当班',1)]),
 pic(issue===5?'store.jpg':'room.jpg')+label('本场异常','')+(z.issues.map((q,j)=>'<div class="moment"><span>'+issues[q.k][0]+'</span>'+B(q.done?'已复核':'复核处理','resolve',j,false,q.done)+'</div>').join('')||p('本场暂无登记。'))+(!z.closed&&z.issues.some(q=>q.k===5)?strip([B('两椅限四席','cap',4,z.cap===4),B('替代已验收','cap',6,z.cap===6)]):'')+p('核票冲突、断网、故障、停场或权限事件均暂停推进。登记换位延误会重排下一轮。'))
}
function handoff(z){
 const row=routes[route],a=z.seats.map((q,j)=>[q.n,j]).filter(([n,j])=>z.seats[j].kind),active=z.served;
 return '<div class="filter">'+routes.map(([t],j)=>B(t,'route',j,j===route)).join('')+'</div>'+grid(H(row[1])+entry('对客说明',row[2])+entry('交给谁',row[3]),pic('consult.jpg'))+
 label(z.closed?'会后服务事件':'在店咨询',small('匿名服务号　 /　每场独立编号'))+
 (a.length?strip([sel('who',a),sel('topic',['尺寸','服务','选购'].map(n=>[n,n])),B('登记主动咨询','service','',false,false,'primary')]):p('尚无有效入场者。'))+hint('导出服务清单后，在 Excel 跟进表指定责任人、截止日和结果。企业与经销独立交接，不占个人席位。S 编号仅作本地索引。接待与外联许可分开，任何外联前在受控系统核实范围。')+
 table(['编号','席','时间','问题','状态','本次外联','操作'],active.map((q,j)=>[q.id,q.n,q.post?'会后':'现场',q.topic,q.status,q.consent,strip([...(q.status==='待接'?[B('接待','status',j+'-接待'),B('撤回','status',j+'-撤回')]:q.status==='接待'?[B('确认答复','status',j+'-完成')]:[]),...(q.status==='撤回'?[]:[B('同意','consent',j+'-同意'),B('拒绝','consent',j+'-拒绝'),B('停联','consent',j+'-撤回')])])]))+
 strip([B('导出服务清单','workorders'),B('导出事件','log'),pill('回到交接节点',1)])
}
function recap(z){
 let a=aggregate(db),sum=a.sum;
 return stats([['已核快照',a.n+' / 8'],['实到人次',a.a],['候补实补',sum(2)],['闭场待接',sum(16)+' 单']])+hint((mode?'执行记录':'排练模拟，非实绩')+'　仅汇总已封场快照。每场先按票去重，再合计分子和分母。无分母显示横线。')+
 grid(table(['闭场指标','分子','分母','比例'],a.metrics.map(([s,v,d])=>[s,v,d,a.rate(v,d)])),label('服务交接')+entry('当晚快照','曾发起 '+sum(10)+' 票，撤回 '+sum(11)+' 票，仍有效 '+sum(12)+' 票。撤回与有效可重叠。')+entry('会后新增与撤回','新发起 '+db.flatMap(x=>x.served).filter(q=>q.post).length+' 单，撤回 '+db.flatMap(x=>x.log).filter(q=>q[1]==='会后撤回'||q[1]==='会后变更接待'&&q[2].endsWith('撤回')).length+' 单。')+entry('当前待接','共 '+db.flatMap(x=>x.served).filter(q=>q.status==='待接').length+' 单。已接未完另记。')+entry('真实零售','选购只表示咨询。另查订单实付与累计退款，未核不报销售额。'))+
 label('逐场交接',strip([B('下载取数表','totals'),B('服务清单','workorders'),B('下载事件','log')]))+
 table(['场号','开场 X1','原票到场','实补','实到','现场三步','闭场待接','当前未结','快照'],db.map((q,j)=>{let v=q.closed;return [runs[j].id,v?.[0]??'—',v?.[1]??'—',v?.[2]??'—',v?v[1]+v[2]:'—',v?.[3]??'—',v?.[16]??'—',services(q).length,v?.[17]||'待封场']}))+
 p('取数表按场号把 E2:V9 复制到 Excel「场次」E8:V15，仅粘贴值。演练与执行分开存放。会后变化另记「跟进」。')
}

function render(){try{sessionStorage.setItem(drillKey+'mode',mode);sessionStorage.setItem(drillKey+'slot',slot)}catch{}document.body.dataset.mode=mode;
 let z=db[slot],r=runs[slot];
 $('nav').innerHTML=tabs.map((s,i)=>B(s,'tab',i,tab===i)).join('');
 $('#mode').innerHTML=strip(modes.map((s,i)=>B(s,'mode',i,mode===i)));
 $('#head').innerHTML=label(tab?tabs[tab]:'一弧试坐会　/　店长工作台',strip([sel('slot',runs.map((q,j)=>[q.id+'　'+q.day+'　'+q.at,j]),slot),...(!mode?[B('重练本场','again')]:[])]))+
 (z.blocked?flag('暂停推进，请到异常处置逐项复核。'):'')+(!storeOK?flag('浏览器未提供持久存储，请在离页前导出并同步纸单。'):'');
 $('main').innerHTML=[home,play,roster,incidents,handoff,recap][tab](z,r);
 $('footer').innerHTML='<span>'+modes[mode]+'　 /　单机观察，非核票系统</span><a href="01-现场手册与空表/VELORA-09C-双人执行手册.pdf" target="_blank">打印手册 ↗</a><a href="01-现场手册与空表/四张空表-按A4打印.html" target="_blank">现场空表 ↗</a><a href="00-开工与演练.txt" target="_blank">排练说明 ↗</a><a href="00-六张作品集图板.html" target="_blank">作品集图板 ↗</a>'+B('备份本机','backup')
}
function saveFile(name,data,mime='text/csv;charset=utf-8'){let node=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type:mime}));node.href=url;node.download=modes[mode]+'-'+name;node.click();setTimeout(()=>URL.revokeObjectURL(url),8000)}
function csv(name,rows){saveFile(name+'.csv','\ufeff'+rows.map(row=>row.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')).join('\r\n'))}
document.addEventListener('change',e=>{if(e.target.id==='slot'){slot=+e.target.value;render()}});
const prompts={open:'确认开场已停止新约，提前核验和开场后让位均计入原票基数？',arrive:'已在正式底表核对本人、当前版本和唯一回执？',wt:'已按序确认候补在场、能补听并完成体验？若无自然空位，必须先核实未到并单独确认原票失效。',close:'已核观察项、未结号和纸单？未选项按未记录完成计算。封场后只能追加事件。',resume:'店长已确认四椅、双卡、通道及人员，末场已收牌收屏？',take:'S2 明确说“我已接入口”，S1 复诵后再去 F6，确认交接？',resolve:'已按处置卡复核恢复条件，填妥事件单并由对应负责人确认？',cap:'已核实可用椅数并安排受影响来宾补试？',stop:'已停招，仍可查票核验，P01 双向已遮，P02 已撤？'};
document.addEventListener('click',e=>{
 let el=e.target.closest('button');if(!el)return;let {action:k,val:v}=el.dataset;
 if(k==='totals')return csv('闭场取数',[['场号','日期','开场',...fields],...db.map((q,j)=>[runs[j].id,runs[j].date,runs[j].at,...(q.closed||Array(18).fill(''))])]);
 if(k==='workorders')return csv('服务交接清单',[['服务代号','场号','需求','登记时刻','本次外联许可','席位','发起阶段','当前状态','责任人待指定','下次时点待定'],...db.flatMap((q,j)=>q.served.map(v=>[runs[j].id+'-'+v.id,runs[j].id,v.topic==='服务'?'配送质保':v.topic,v.created||(v.post?'模拟次日':runs[j].date),v.consent==='撤回'?'已撤回':v.consent,v.n,v.post?'会后':'现场',({'接待':'已接','撤回':'已撤回','完成':'已完成'})[v.status]||v.status,'','']))]);
 if(k==='log')return csv('逐场事件',[['场号','登记时间','事件','详情'],...db.flatMap((q,j)=>q.log.map(v=>[runs[j].id,...v]))]);
 if(k==='backup')return saveFile('值班留档.json',JSON.stringify({version:'09C.21',mode:modes[mode],time:stamp(),db},null,2),'application/json');
 if(k==='again'){if(mode||!confirm('仅重开当前排练场次。之前的模拟动作将清空。'))return;db[slot]=blank(slot);persist();tab=1}
 else if(k==='mode'){mode=+v;locked=false;tab=0;load()}
 else if(k==='pick'){slot=+v;tab=1}
 else if(k==='issueView')issue=+v;
 else if(k==='route')route=+v;
 else if(k==='tab')tab=+v;
 else{
 if(k==='open')v=$('#xo').value;if(k==='service')v=$('#who').value+'-'+$('#topic').value;if(k==='close')v=$('#end').value;if(k==='resume')v=$('#rst').value;
 if(prompts[k]&&!confirm(prompts[k]))return;
 if(k==='wt'){let z=db[slot];if(z.open+z.queue.filter(q=>!q.released).length>=z.cap&&!confirm('再次确认，正式系统已记录被让位的原票和唯一补入回执，原票确实未签到。'))return}
 if(k==='consent'&&v.endsWith('同意')&&!confirm('原系统已记录具体目的、渠道和时间？口头咨询不能直接视为允许外联。'))return;
 if(k==='status'&&v.endsWith('完成')&&!confirm('顾客已确认问题得到答复？'))return;
 return apply(k,v)
 }
 render();if(['tab','pick','mode','again'].includes(k)){scrollTo(0,0);$('nav .on').scrollIntoView({block:'nearest',inline:'nearest'})}
})
window.addEventListener('storage',e=>{if(e.key===lsKey(mode)){locked=true;toast('此页已停止写入，请刷新核对最新底表。')}})
render()
