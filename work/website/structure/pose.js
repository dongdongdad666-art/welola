// Movement travels along a single timeline, with matched velocity at the shot marks.
window.X1Pose=(p)=>{
 const {PI,sin,cos,min,max}=Math
 const smooth=(a,b)=>{let f=max(0,min(1,(p-a)/(b-a)));return f*f*f*(10+f*(6*f-15))}
 const travel=(a,b,c,d)=>smooth(a,b)-smooth(c,d)
 const drift=(a,b)=>{let f=max(0,min(1,(p-a)/(b-a)));return f*f*(3-2*f)}
 const open=travel(.069,.332,.823,.998),turn=drift(.0,.337)-drift(.792,1)
 const neck=travel(.365,.502,.497,.667),waist=travel(.497,.667,.657,.809),seat=travel(.657,.809,.808,.991)
 const close=travel(.36,.495,.803,.966)
 const head=travel(.125,.335,.838,.978),spine=travel(.076,.318,.842,.994),arms=travel(.07,.31,.839,.997),pad=travel(.111,.326,.818,.971),lum=travel(.123,.332,.837,.981)
 const baseY=-53*seat-30*waist
 const poses={
 base:[0,baseY,0],
 seat:[0,17*pad-31*waist,8*pad+11*seat,(3*pad+5*seat),(-9+19*drift(.684,.886))*seat,0,[0,41,6]],
 back:[0,29*spine+50*seat-20*neck,-27*spine+9*waist],
 head:[0,29*spine+24*head+25*waist+50*seat,-27*spine+3*head+13*neck,-5*head,(13-23*drift(.403,.598))*neck,0,[0,108,-20]],
 lumbar:[0,31*lum+42*seat,19*lum+8*waist,0,(16+16*drift(.522,.78))*waist,0,[0,61,-13]]
 }
 for(let k of [-1,1])poses[k<0?'left':'right']=[k*(37*arms+96*close),12*arms,6*arms-15*close,0,k*9*arms,k*-4*arms,[k*29.5,55,5]]
 const az=29+24*turn-4.2*waist-18*neck-13*seat-8*drift(.825,1)+2.7*sin(p*PI*2.2)
 const el=5.3+6.7*turn-6.3*waist-11.4*neck+8*seat
 const aimY=57.4+24.4*open+16.1*waist+77.8*neck-23.7*seat
 const aimZ=-1-7*open-4*waist-25*neck+32*seat
 // Log magnification avoids a rush at the end of a long dolly-in.
 const height=(141+58*open)*Math.exp(-.65*waist-1.47*neck-1.035*seat+.18*sin(PI*neck)*sin(PI*waist)+.117*sin(PI*waist)*sin(PI*seat))
 return {poses,open,close,waist,neck,seat,baseY,az,el,aimY,aimZ,height}
}
