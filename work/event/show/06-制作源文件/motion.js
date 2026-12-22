const dirs=['一签一窗','纸上承弧','光落掌心'],ids=['A','B','C'];
const cue=[
 ['迎宾','循环','再读这一页','请带着平时的坐法来。','由店员核票，领一张手记。','room'],
 ['00:00','签到','先领一张手记','请向店员出示本场预约票。','圈好组号，留在原位。','blank'],
 ['05:00','示范','朝绿拱看一看','调座高　·　感受腰托　·　调扶手','看不清，到座位再试一次。','room'],
 ['08:00','首轮','A 先坐，B 先摸','1 左窗　　2 右窗　　3 东墙','B 组到长台，找到同号托盘。','read'],
 ['15:00','换位 1','请 1 号换位','左窗阅读席　与　1 号盘','请听店员提示，其他人留在原处。','read'],
 ['15:40','换位 2','请 2 号换位','右窗打字席　与　2 号盘','请听店员提示，其他人留在原处。','type'],
 ['16:20','换位 3','请 3 号换位','东墙量桌席　与　3 号盘','请听店员提示，其他人留在原处。','desk'],
 ['17:00','次轮','B 试坐，A 触样','1 左窗　　2 右窗　　3 东墙','A 组留在长台，感受网背和坐垫。','touch'],
 ['24:00','复测','还有哪里想再试？','B 留在座位，A 在长台等候。','需要复测，请示意店员。','type'],
 ['26:00','合签','把这一页合上','字朝里，左半页向右折。','留在原处，听一听纸页的声音。','fold'],
 ['27:00','带走','这一页，留给你','手记请带走，不必交回。','想问价格或尺寸，请询问店员。','sign'],
 ['30:00','整理','试坐区正在整理','请稍候，开放时店员会告知。','有问题，欢迎先问店员。','store'],
 ['确认后','日常','欢迎试坐 X1','请先向店员询问空席。','调座高　·　感受腰托　·　调扶手','hero']
]
const FLEN=20,WLEN=18;
function motion(canvas,base){
 const c=canvas.getContext('2d',{alpha:false}),I={},W=1920,H=1080,gold='#f3cb8e',paper='#fff6e6',pine='#10382f',ser='"Noto Serif SC",SimSun,serif',sans='"Noto Sans SC","Microsoft YaHei",sans-serif';
 const ready=Promise.all(['art.jpg','plate.png','inner.png','sign.png','read.jpg','type.jpg','desk.jpg','room.jpg','store.jpg','touch.jpg','hero.jpg','C.png','silk.svg','logo.svg','gold.svg','ink.svg','title.svg'].map(async src=>{let im=new Image();im.src=base+src;I[src.split('.')[0]]=im;await im.decode()}));
 const sat=x=>Math.max(0,Math.min(1,x)),ease=x=>.5-.5*Math.cos(Math.PI*sat(x)),mix=(a,b,t)=>a+(b-a)*t;
 let u={open:0,turn:0,close:0,air:0},v={fold:0,bright:0,quiet:0,settle:0};
 const first=gsap.timeline({paused:true}).to(u,{air:1,duration:18,ease:'none'},0).to(u,{open:1,duration:2.55,ease:'power1.inOut'},3.65).to(u,{turn:1,duration:2.55,ease:'power1.inOut'},9.12).to(u,{close:1,duration:2.35,ease:'power1.inOut'},15.45);
 const ritual=gsap.timeline({paused:true}).to(v,{bright:1,duration:3,ease:'sine.inOut'},.65).to(v,{fold:1,duration:4,ease:'power1.inOut'},4).to(v,{quiet:1,duration:1.1,ease:'sine.inOut'},11).to(v,{settle:1,duration:3.4,ease:'sine.inOut'},11);
 const save=()=>c.save(),restore=()=>c.restore(),rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},img=(f,x,y,w,h)=>c.drawImage(I[f],x,y,w,h),fade=(a,f)=>{if(a<=0)return;save();c.globalAlpha*=sat(a);f();restore()},
 txt=(s,x,y,n,col=paper,font=ser,w=500)=>{c.font=w+' '+n+'px '+font;c.fillStyle=col;c.fillText(s,x,y)},
 fit=(name,x,y,w,h,focus=.5)=>{const im=I[name],s=Math.max(w/im.width,h/im.height);save();c.beginPath();c.rect(x,y,w,h);c.clip();img(name,x+(w-im.width*s)*focus,y+(h-im.height*s)/2,im.width*s,im.height*s);restore()},
 ramp=(x,y,ex,ey,colors)=>{let t=c.createLinearGradient(x,y,ex,ey);colors.forEach(([k,v])=>t.addColorStop(k,v));return t},
 halo=(x,y,R,col)=>{let t=c.createRadialGradient(x,y,0,x,y,R);t.addColorStop(0,col);t.addColorStop(1,'rgba(246,202,116,0)');rect(x-R,y-R,R*2,R*2,t)};
 function arch(x,y,w,h){c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+w/2);c.arc(x+w/2,y+w/2,w/2,Math.PI,Math.PI*2);c.lineTo(x+w,y+h);c.closePath()}
 function cap(k,lt=false){
 img(lt?'logo':'silk',122,93,244,59);rect(424,101,1.5,43,lt?'#927245':gold);txt(k,476,139,34,lt?'#805229':gold,sans,400)
 }
 function bars(t){
 let d=new Path2D('M-30 986C295 966 434 878 771 966S1284 934 1355 1050Q1392 975 1949 962');
 save();c.lineWidth=2;c.strokeStyle='#efc38382';c.setLineDash([2160*sat(t),3160]);c.stroke(d);c.translate(0,12);c.strokeStyle='#efc3834a';c.stroke(d);restore()
 }
 function lum(x,o){
 save();c.globalCompositeOperation='screen';c.globalAlpha*=o;rect(0,0,W,H,ramp(x-280,120,x+560,450,[[0,'#ffde9800'],[.35,'#ffd97e22'],[.48,'#ffe8bb43'],[1,'#ffcd6500']]));restore()
 }
 function invite(t){img('art',0,0,W,H);let p=ease(t/5.3);lum(1800-2150*p,Math.sin(p*Math.PI)*.7);img('plate',0,0,W,H);let k=sat((t-.34)/2.6);halo(562+174*ease(k),446,94,'rgba(252,200,88,'+(.2*Math.sin(k*Math.PI))+')')}
 function second(t){
 rect(0,0,W,H,'#092f25');halo(1318,571,1030,'#ecd99124');cap('一 弧 试 坐 会     /     X1');
 let x=936,y=38,w=821,h=828;
 save();arch(x,y,w,h);c.strokeStyle=gold;c.lineWidth=2;c.stroke();arch(x+9,y+9,w-18,h-18);c.clip();fit('read',x,y,w,h,.5);lum(1608-751*ease((t-5)/6),.4);restore();
 let k=ease((t-4.82)/2);txt('光沿桌边，',110,437+18*(1-k),123);txt('落在这一页。',196,622+26*(1-k),123);
 txt('调好椅子，再读同一句话。',125,822,43,gold,sans,400);bars(ease((t-4.3)/2.8))
 }
 function third(t){
 fit('C',0,0,W,H);rect(0,0,1050,H,ramp(0,0,1050,0,[[0,'#f6ead5ce'],[.60,'#f7e7d1b7'],[1,'#f7eadd00']]));
 cap('一 弧 试 坐 会',true);let k=ease((t-10.5)/2);
 txt('这一页，',113,454+(1-k)*17,123,pine);txt('折起来带走。',113,643+(1-k)*22,123,pine);
 rect(126,755,98,3,'#855733');txt('请向店员出示本场预约票。',124,863,45,pine,sans,400)
 }
 // A pair of bowed paper edges, with self-shadow and a narrow gold foil cut.
 function turnSheet(p,under,next,dir=1){
 if(p<=.0001)return under();if(p>=.9999)return next();under();
 const x=W+340-(W+990)*p,bend=315*Math.sin(p*Math.PI),lift=106*Math.sin(p*Math.PI),sw=14+186*Math.sin(Math.PI*p);
 function edge(dist,off=0){let q=new Path2D(),x0=x+dist,h=bend+off;q.moveTo(x0-lift,-50);q.bezierCurveTo(x0+h,295,x0+h,712,x0+lift,1130);q.lineTo(2650,1130);q.lineTo(2650,-50);q.closePath();return q}
 function flip(){if(dir<0){c.translate(W,0);c.scale(-1,1)}}
 save();flip();c.shadowColor='#180d056b';c.shadowBlur=43;c.shadowOffsetX=-18;c.fillStyle='#ac7742';c.fill(edge(0));c.shadowColor='transparent';c.fillStyle=ramp(x-80,0,x+sw+bend+68,85,[[0,'#be925f'],[.38,'#ffe9c0'],[.58,'#fff8e7'],[.83,'#d2af82'],[1,'#392c22']]);c.fill(edge(2));c.lineWidth=2;c.strokeStyle='#ffdc98';c.stroke(edge(13,20));c.stroke(edge(21,23));c.clip(edge(sw,-Math.sin(p*Math.PI)*97));flip();next();restore()
 }
 function welcome(t){
 first.time(t,true);
 if(t<=6.2)return turnSheet(u.open,()=>invite(t),()=>second(t));
 if(t<11.7)return turnSheet(u.turn,()=>second(t),()=>third(t));
 turnSheet(u.close,()=>third(t),()=>invite(0),-1)
 }
 // Left leaf bends around a vertical crease. Each section is projected from
 // model space, with the opposite print visible only once its normal reverses.
 function leaf(ox,cy,w,f,heat=0,rest=0){
 let h=w*1480/525,b=Math.sin(Math.PI*f),theta=Math.PI*f;
 save();c.shadowColor='#34230d47';c.shadowBlur=48;c.shadowOffsetX=14;c.shadowOffsetY=20;
 rect(ox,cy-h/2,w,h,'#f0dbb5');if(f<.5){let rw=w*Math.cos(f*Math.PI);rect(ox-rw,cy-h/2,rw,h,'#efdbb2')}restore();
 c.drawImage(I.inner,525,0,525,1480,ox,cy-h/2,w,h);
 let q=.065+.48*b,spread=w*(.03+.87*b);rect(ox,cy-h/2,spread,h,ramp(ox,cy,ox+spread,cy,[[0,'rgba(47,27,8,'+q+')'],[1,'#37210900']]));
 if(f<=.0001){
 c.drawImage(I.inner,0,0,525,1480,ox-w,cy-h/2,w,h);rect(ox-w*.09,cy-h/2,w*.09,h,ramp(ox-w*.09,0,ox,0,[[0,'#2d190600'],[1,'#43351232']]));
 }else if(f>=.9999){
 img('sign',ox,cy-h/2,w,h);rect(ox,cy-h/2,8,h,'#091a1649');rect(ox+8,cy-h/2,2,h,'#f6edcd60');if(rest>0&&rest<1){save();c.beginPath();c.rect(ox,cy-h/2,w,h);c.clip();lum(ox+w-1400+2150*rest,.72*Math.sin(rest*Math.PI));restore()}
 }else{
 const n=151,px=w/n,depth=7.2*w,pts=[[ox,cy-h*.5,h]],mid=cy-h*.026*b;
 let x=0,z=0;
 for(let j=1;j<=n;j++){let a=theta+.49*b*(.5-(j-.5)/n);x-=px*Math.cos(a);z+=px*Math.sin(a);let sc=depth/(depth-z);pts.push([ox+x*sc,cy+(mid-cy)*(j/n)-h*.5*sc,h*sc]);}
 for(let j=0;j<n;j++){
 let [x,y,hh]=pts[j],[x2,y2,h2]=pts[j+1],face=x2>x,sw=525/n,dx=Math.min(x,x2),dw=Math.abs(x2-x)+.75;
 let k=face?j:n-1-j,src=face?I.sign:I.inner;
 c.drawImage(src,k*sw,0,sw,1480,dx,Math.min(y,y2),dw,Math.max(hh,h2));let light=b*(.084+.145*(1-Math.cos(j/n*Math.PI)));
 rect(dx,Math.min(y,y2),dw,Math.max(hh,h2),face?'rgba(255,206,127,'+light*.47+')':'rgba(52,36,9,'+light+')')
 }
 }
 if(heat){save();c.globalAlpha*=Math.min(1,heat*8)*sat((1-heat)*10);let cy2=cy-h/2+h*heat;rect(ox-2,cy-h/2,4,h*heat,'#ca8b3e');halo(ox,cy2,38,'#ffd375b0');restore()}
 }
 function fold(t,drag){
 ritual.time(t,true);let f=drag==null?v.fold:drag,k=v.quiet,a=v.settle;
 rect(0,0,W,H,'#0c3329');halo(1404,528,935,'#e5ca8c38');cap('一弧试坐会　 /　合签');
 let x=1410,y=74,w=320;
 arch(1080,66,660,920);c.strokeStyle='#e1be7954';c.lineWidth=2;c.stroke();arch(1092,78,636,895);c.strokeStyle='#e1be7933';c.stroke();
 let pos=x-127*ease(f),top=551;
 leaf(pos,top,254+14*a,f,t<4?ease((t-.35)/3.3):0,a);
 let k1=ease((t-2.45)/.88),k2=ease((t-3.3)/.67),k3=ease((t-11)/.8),k4=ease((t-11.7)/1.05);
 fade(1-k1,()=>{txt('再读一遍',116,435,114);txt('你的手记。',116,603,114);txt('留在原位，看看两次的感受。',126,808,48,gold,sans,400)});
 fade(k2*(1-k3),()=>{txt('左页向右，',116,433,115);txt('轻轻合上。',116,603,115);txt('字朝里，沿折痕压一压。',126,808,48,gold,sans,400)});
 fade(k4,()=>{txt('这扇窗，',115,421,115);txt('留给你。',115,591,115);txt('把它夹在下一次想读的地方。',126,807,46,gold,sans,400);img('gold',128,894,110,57)});
 }
 function stage(j){
 let a=cue[j],id=a[5];rect(0,0,W,H,pine);cap(j===12?'X1　 /　上海体验店':'一弧试坐会     /     '+a[1]);halo(1480,466,887,'#f6da952a');
 if(id==='blank'||id==='sign')leaf(id==='blank'?1435:1300,540,276,id==='sign'?1:0);
 else{save();arch(1100,70,690,925);c.lineWidth=2;c.strokeStyle=gold;c.stroke();arch(1113,83,664,898);c.clip();fit(id,1100,70,690,925);restore()}
 txt(a[2],116,485,Math.min(114,902/a[2].length));rect(124,563,130,3,gold);txt(a[3],123,695,53,paper,sans);txt(a[4],123,805,46,gold,sans,400);bars(1)
 }
 let cur=0,T=0,active=false,rid=0,st=0,progress=null,limit=WLEN,goTo=null;
 function paint(j,t,drag){cur=j;limit=j===9?FLEN:WLEN;T=j===9?Math.min(FLEN,t):t%WLEN;c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);c.imageSmoothingQuality='high';if(j===0)welcome(T);else if(j===9)fold(T,drag);else stage(j)}
 function freeze(){cancelAnimationFrame(rid);active=false}
 function frame(now){if(!active)return;let dt=Math.max(0,(now-st)/1000);if(goTo!==null&&dt>=goTo){paint(cur,goTo);freeze()}else{paint(cur,dt);if(cur===9&&dt>=FLEN)freeze();else rid=requestAnimationFrame(frame)}if(progress)progress()}
 function play(until=null){freeze();goTo=until;if(cur===9&&T>=FLEN-.0001)T=0;st=performance.now()-T*1000;active=true;rid=requestAnimationFrame(frame)}
 function show(j,t=0,auto=true){freeze();paint(j,t);if(auto&&(j===0||j===9))play()}
 return{show,paint,freeze,play,ready,watch(fn){progress=fn},get time(){return T},get active(){return active}}
}

