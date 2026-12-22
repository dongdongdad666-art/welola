const blank=(i)=>({pre:[],idx:0,open:null,num:6,seats:seatNames.map(n=>({n,kind:'',obs:[]})),served:[],take:false,blocked:false,cap:6,slow:false,issues:[],closed:null,ok:false,rev:[],log:[],queue:[],stop:false});
const stamp=()=>new Date().toLocaleString('sv-SE',{timeZone:'Asia/Shanghai'}),uniq=a=>new Set(a).size;
function count(z,when){
 let all=z.seats.filter(s=>s.kind),amt=x=>all.filter(s=>s.kind===x).length,obs=k=>all.filter(s=>s.obs.includes(k)).length,ss=z.served.filter(q=>!q.post),tickets=fn=>uniq(ss.filter(fn).map(x=>x.n))
 return [z.open,amt('X1'),amt('WT'),...[0,1,2,3,4,5,6].map(obs),tickets(()=>true),tickets(q=>q.status==='撤回'),tickets(q=>q.status!=='撤回'),tickets(q=>['接待','完成'].includes(q.status)),tickets(q=>q.status==='完成'),tickets(q=>q.topic==='选购'),ss.filter(q=>q.status==='待接').length,when]
}
function at(i,ix,slow=false){let sec=runs[i].t*60+steps[ix][0]+(slow?([6,7].includes(ix)?(ix-5)*10:ix>=8&&ix<=10?30:0):0);return clock(Math.floor(sec/60))+(sec%60?':'+pad(sec%60):'')}
function seed(){
 return runs.map((r,i)=>{
 let z=blank(i),numbers=[[6,5,1],[5,4,0],[6,6,0],[4,4,1],[0,0,2],[6,5,0],[5,5,1],[6,6,0]][i];z.open=z.num=numbers[0];z.pre=tasks.map((_,k)=>k);z.take=true;z.idx=13;z.ok=true;z.stop=i===7;let n=numbers[1]+numbers[2];for(let k=0;k<n;k++){let s=z.seats[k];s.kind=k<numbers[1]?'X1':'WT';s.obs=[...(k<n-1?[0,3]:[]),...(k%2===0&&k<n-1?[1,4]:[]),...(k===0?[5,6]:[]),...(i===1&&k===n-1?[2]:[])]}
 const svc=(seat,status,topic)=>({n:seatNames[seat],status,topic,id:'S'+(z.served.length+1),consent:'未确认',post:false});
 z.served=[svc(0,'完成','尺寸')];if(n>=3)z.served.push(svc(1,'接待','选购'));if(!i)z.served.push(svc(0,'撤回','服务'),svc(2,'待接','服务'));
 z.closed=count(z,r.date+' '+r.end);z.log.push(['模拟 '+r.end,'封场','保留匿名快照']);if(i===0){z.served.at(-1).status='撤回';z.served.push({...svc(3,'待接','选购'),post:true});z.log.push(['模拟 08.15 10:00','会后撤回','S4'],['模拟 08.15 10:10','会后新增','S5'])}
 return z
 })
}
function aggregate(db){
 let lines=db.filter(z=>z.closed).map(z=>z.closed),sum=j=>lines.reduce((n,r)=>n+r[j],0),a=sum(1)+sum(2),rate=(v,d)=>d?(v/d*100).toFixed(1)+'%':'—'
 return {n:lines.length,lines,sum,a,rate,metrics:[['预约到场',sum(1),sum(0)],['现场完成三步',sum(3),a],['手机三步自记',sum(4),a],['能说出一处判断',sum(7),sum(6)],['完成补试',sum(9),sum(8)],['主动咨询',sum(10),a],['实际接待',sum(13),sum(10)],['确认完成',sum(14),sum(13)],['选购发起',sum(15),a]]}
}
const drillKey='velora.09c.sh.v21.',stubs=()=>runs.map((r,i)=>blank(i));
function change(z,act,value,slot){
 let k=+value,r=runs[slot],row=z.seats[k],a=z.seats.filter(s=>s.kind),x=a.filter(s=>s.kind==='X1').length,w=a.length-x,svc=z.served[k],ix=z.idx;
 let err=msg=>{throw new Error(msg)},ok=(cond,msg)=>{if(!cond)err(msg)};
 if(z.closed&&!['service','status','consent','resume','issue','resolve'].includes(act))err('闭场快照已锁定');
 const toggle=(arr,n)=>arr.includes(n)?arr.filter(q=>q!==n):arr.concat(n);
 switch(act){
 case 'pre':ok(z.open==null,'开场已锁定');z.pre=toggle(z.pre,k);break;
 case 'stop':z.stop=true;break;
 case 'open':ok(ix===1&&z.open===null&&z.pre.length===6&&!z.blocked,'先完成六项交接，并排除阻断');ok(slot!==7||z.stop,'末场先停招、保留查票并遮双向 P01');ok(Number.isInteger(k)&&k>=x&&k<=6,'开场预约须包含提前签到者，且不超过六席');z.open=k;z.idx=2;break;
 case 'step':ok(k===ix+1,'按计划逐段确认');ok(!z.blocked,'先处理阻断');ok(k!==1||z.pre.length===6,'仍有开场项未确认');ok(k!==2,'先锁开场');ok(k<12,'请按闭场流程复核');z.idx=k;break;
 case 'arrive':ok(ix>=1&&ix<=11&&!z.blocked,'尚未开窗或已暂停受理');ok(!row.kind&&a.length<z.cap,'席位已用或已达接待上限');ok(k===a.length,'按 A1、B1、A2、B2、A3、B3 顺序圈号');ok(z.open===null||x<z.open-z.queue.filter(t=>t.released).length,'没有有效原约余量，请核原票');row.kind='X1';break;
 case 'wt':ok(ix===3&&!z.blocked,'仅在满 5 分钟至第 8 分钟前，经核定可完整体验才可实补');ok(!row.kind&&k===a.length&&a.length<z.cap,'没有可用席');let released=z.open+w-z.queue.filter(t=>t.released).length>=z.cap;
 if(released)ok(x<z.open-z.queue.filter(t=>t.released).length,'不得让出已签到票');z.queue.push({released,n:row.n});row.kind='WT';break;
 case 'obs':{let [j,n]=value.split('-').map(Number);let q=z.seats[j];ok(q.kind&&ix>=4,'只记入场者的实际动作');if(n===4)ok(q.obs.includes(3),'先确认愿意回答');if(n===6)ok(q.obs.includes(5),'先记录复测请求');q.obs=toggle(q.obs,n);if(!q.obs.includes(3))q.obs=q.obs.filter(x=>x!==4);if(!q.obs.includes(5))q.obs=q.obs.filter(x=>x!==6);break}
 case 'take':ok(ix===11&&!z.blocked,'先到离店交接阶段');z.take=true;break;
 case 'service':{ok(!z.blocked,'先排除阻断，再登记服务');let [j,t]=value.split('-');let q=z.seats[+j];ok(q?.kind,'请选择已入场席位');let same=z.served.some(o=>o.topic===t&&o.n===q.n&&['待接','接待'].includes(o.status));ok(!same,'已有同席同类待办，先查原号');z.served.push({id:'S'+(z.served.length+1),n:q.n,topic:t,status:'待接',consent:'未确认',created:stamp(),post:!!z.closed});break}
 case 'consent':{let [j,v]=value.split('-');if(v==='同意')ok(!z.blocked&&z.served[+j].status!=='撤回','请核对状态后再记授权');z.served[+j].consent=v;break}
 case 'status':{let [j,v]=value.split('-'),q=z.served[+j];if(v==='接待')ok((z.take||z.closed)&&!z.blocked,'先由 S2 接过入口或闭场交接');ok(({待接:['接待','撤回'],接待:['完成'],完成:[],撤回:[]})[q.status].includes(v),'不允许跳过接单或重复变更');q.status=v;if(v==='撤回')q.consent='撤回';break}
 case 'issue':z.issues.push({k,done:false});if([0,3,5,8,9].includes(k))z.blocked=true;if(k===4)z.slow=true;break;
 case 'cap':z.cap=k;break;
 case 'resolve':z.issues[k].done=true;z.blocked=z.issues.some(q=>!q.done&&[0,3,5,8,9].includes(q.k));break;
 case 'close':ok(z.open!==null&&ix===11&&z.take&&!z.blocked,'交接入口，解决阻断后再封场');ok(/^([01]\d|2[0-3]):[0-5]\d$/.test(value)&&value>=r.end,'请核准实际闭场时刻，不早于本场计划结束');z.closed=count(z,r.date+' '+value);z.idx=12;break;
 case 'resume':ok(/^([01]\d|2[0-3]):[0-5]\d$/.test(value),'复位时刻有误');ok(z.closed&&ix===12&&!z.blocked,'仍有阻断或未封场');ok(value>=r.reset&&r.date+' '+value>=z.closed[17],'整理未完成或早于闭场');z.idx=13;z.ok=true;break;
 default:err('无效操作')
 }
}
