const silk='#fff6df',gold='#f1c987',green='#0a3026',ink='#16392f',song='"Noto Serif SC",SimSun,serif',sans='"Noto Sans SC","Microsoft YaHei",sans-serif',roman='Baskerville,"Baskerville Old Face","Times New Roman",serif';
const text=(x,y,n,txt,c=silk,l=0,font=sans,w=400,more='')=>`<span style='position:absolute;left:${x}px;top:${y}px;white-space:nowrap;color:${c};font:${w} ${n}px/1.2 ${font};letter-spacing:${l}px;${more}'>${txt}</span>`,
en=(x,y,n,txt,c=gold,l=0)=>text(x,y,n,txt,c,l,roman),
im=(f,x,y,w,h,plus='')=>`<img src="assets/${f}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;object-fit:cover;${plus}">`,
box=(x,y,w,h,c,st='')=>`<i style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${c};${st}"></i>`,
logo=(x,y,w,d=false)=>im(d?'logo.svg':'silk.svg',x,y,w,w*.24282),
eventName=(x,y)=>im('gold.svg',x,y+2,80,42)+text(x+108,y-2,37,'一弧试坐会',gold,9,song,500),
date=(x,y,c)=>en(x,y,94,'08.14',c,-2)+box(x+224,y+60,97,2,c)+en(x+348,y,94,'15',c,-2),
kvword=()=>logo(123,88,240)+eventName(125,273)+im('title.svg',112,379,778,145)+text(122,597,37,'把两次坐感，折成一枚书签。',silk,3,song,500)+date(119,768,gold)+box(593,801,1,60,'#e0b674aa')+text(629,789,33,'上海体验店',silk,4)+text(630,844,22,'2027  ·  周六 / 周日',gold,1)+text(126,918,27,'X1 人体工学椅',silk,2)+box(371,927,1,21,'#efc89088')+text(404,918,27,'30 分钟',silk,2)+box(553,927,1,21,'#efc89088')+text(588,918,27,'每场 6 席',silk,2),
back=()=>im('A.png',0,0,1920,1080),
vertical=h=>box(0,0,1080,h,green)+im('A.png',0,0,1080,908,'object-position:74.5% 50%')+box(0,0,345,890,'linear-gradient(90deg,#03261fc4,transparent)')+logo(59,57,224)+im('vert.svg',140,188,151,629)+im('gold.svg',51,192,75,39)+text(57,279,40,'一弧试坐会',gold,12,song,500,'writing-mode:vertical-rl')+en(57,696,35,'X1',silk)+box(57,780,44,1,gold),
invite=(h)=>vertical(h)+box(0,908,1080,h-908,'#f8f1df')+date(55,948,ink)+text(566,966,39,'维洛拉上海体验店',ink,1,song,600)+text(566,1033,30,'岸禾创意园 A1-101',ink,2)+text(65,1060,29,'2027　 周六、周日',ink,2)+box(64,1134,951,1.6,'#af9a75')+text(59,1167,45,'试坐 X1，把两次坐感折成一枚书签。',ink,1,song,600)+text(64,1245,34,'6 人轮换　·　共 30 分钟　·　每人上椅约 7 分钟',ink,0)+box(0,1323,1080,117,green)+text(64,1354,43,'免费预约试坐',silk,6,song,600)+text(528,1361,34,'8 月 2 日起，点随文链接选场',gold,0),
share=()=>back()+logo(110,95,278)+eventName(115,298)+im('title.svg',100,409,798,148)+text(112,652,48,'X1 免费试坐',silk,4,song,500)+en(104,801,83,'08.14 — 15',gold)+text(537,839,36,'上海',silk,6),
square=()=>vertical(1080)+box(0,908,1080,172,green)+en(51,933,80,'08.14 — 15',gold)+text(496,960,42,'上海　/　X1 免费试坐',silk,2,song,500);
const layouts=[['活动主视觉',1920,1080,()=>back()+kvword()],['微信邀请',1080,1440,()=>invite(1440)],['微信横封',1920,1080,share],['方形预告',1080,1080,square],['字版',1920,1080,kvword],['画版',1920,1080,back]];
const j=Number(new URLSearchParams(location.search).get('j')||0);let [kind,width,height,draw]=layouts[j];
document.body.innerHTML=`<main style="margin:auto;width:${width}px;height:${height}px;position:relative;overflow:hidden">${draw()}</main>`;
document.title='一签一窗　/　'+kind;const fit=()=>document.body.style.zoom=location.search.includes('proof')?1:Math.min(innerWidth/width,innerHeight/height);onresize=fit;fit()
