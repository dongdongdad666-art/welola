/* VELORA X1 — continuous back membrane, sculpted frame and suspension.
   Construction in cm. The surface, welt and front rail follow one shared contour. */
window.X1Back=function({T,groups,mat,kit}){
 const parent=groups.back,{mesh,cyl,box}=kit,V=T.Vector3,
   {sqrt,cos,sin,PI,abs,sign,pow}=Math, tau=2*PI
 const vec=p=>new V(...p),sp=(v,n)=>sign(v)*pow(abs(v),n)
 const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
 const byY=(y,stops)=>{
  let i=1
  while(i<stops.length-1&&y>stops[i][0])i++
  const [a,p,dp]=stops[i-1],[b,q,dq]=stops[i],u=(y-a)/(b-a)
  return p+(q-p)*smooth(u)+(b-a)*u*(1-u)*(dp*(1-u)-dq*u)
 }
 function surface(pos,idx,m,uv){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  if(uv)geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(idx);geo.computeVertexNormals()
  return mesh(parent,geo,m)
 }
 // A rounded rectangular extrusion with a stable front face through compound curves.
 function rail(path,front,shape,material,exponent=.53,closed=false,sides=16){
  const n=path.length,pts=[],idx=[],B=typeof front==='function'?null:vec(front)
  for(let i=0;i<n;i++){
   const before=path[i?i-1:closed?n-1:0],after=path[i<n-1?i+1:closed?0:n-1]
   const tangent=after.clone().sub(before).normalize()
   const lateral=(B?B.clone():front(path[i],tangent)).cross(tangent).normalize(),depth=tangent.clone().cross(lateral)
   const [w,d,dx=0,dz=0]=shape(path[i],i/(n-1))
   const p=path[i].clone().addScaledVector(lateral,dx).addScaledVector(depth,dz)
   for(let j=0;j<sides;j++){
    const a=j*tau/sides
    pts.push(...p.clone().addScaledVector(lateral,w*sp(cos(a),exponent))
     .addScaledVector(depth,d*sp(sin(a),exponent)).toArray())
    if(i<n-1||closed){
     const a=i*sides+j,b=i*sides+(j+1)%sides,c=(a+sides)%(sides*n),d=(b+sides)%(sides*n)
     idx.push(a,b,c,b,d,c)
    }
   }
  }
  if(!closed)for(let j=1;j<sides-1;j++){
   const k=(n-1)*sides
   idx.push(0,j+1,j,k,k+j,k+j+1)
  }
  return surface(pts,idx,material)
 }
 const span=(points,w,d,m=mat.ivory,front=[0,0,1],n=36,p=.53,sides=16)=>{
  const path=new T.CatmullRomCurve3(points.map(vec)).getSpacedPoints(n)
  return rail(path,front,typeof w==='function'?w:()=>[w,d],m,p,false,sides)
 }
 // Outline of the elastic net viewed from the front. The top and bottom transition
 // to half ellipses, preserving a tangent where the net meets the side rails.
 const width=y=>y<51?21.45*sqrt(Math.max(0,1-((51-y)/7.5)**2)):
   y>90?22.9*sqrt(Math.max(0,1-((y-90)/8.35)**2)):
   byY(y,[[51,21.45,0],[59.5,22.15,0],[76.5,18.45,0],[90,22.9,0]])
 const center=y=>byY(y,[[43.5,-22.46,.1],[51,-20.75,.37],[60.25,-18.12,0],[70,-20.22,-.31],[82,-23.15,-.23],[91,-25.6,-.39],[98.35,-27.7,0]])
 const bow=(x,y)=>center(y)+(x/22)**2*(4.38-.65*smooth((y-72)/19))
 const rows=[]
 for(let j=0;j<19;j++)rows.push(51-7.5*cos(j*PI/38))
 for(let j=0;j<52;j++)rows.push(51+39*j/52)
 for(let j=0;j<=22;j++)rows.push(90+8.35*sin(j*PI/44))
 const edge=[],pos=[],uv=[],faces=[],slices=60
 let v=0
 rows.forEach((y,i)=>{
  if(i)v+=Math.hypot(y-rows[i-1],center(y)-center(rows[i-1]))
  const r=width(y)
  edge.push(new V(r,y,bow(r,y)))
  for(let j=0;j<=slices;j++){
   const x=(j/slices*2-1)*Math.max(r,.002)
   pos.push(x,y,bow(x,y))
   uv.push((x+.019*x*x*x/484)/10,v/10)
   if(i&&j){
    const a=(i-1)*(slices+1)+j-1,b=a+slices+1
    faces.push(a,a+1,b,b,a+1,b+1)
   }
  }
 })
 surface(pos,faces,mat.net,uv)
 const outline=edge.slice().reverse().concat(edge.slice(1,-1).map(p=>new V(-p.x,p.y,p.z)))
 // A return behind the membrane holds the mesh. The two fine concentric
 // beads are the folded textile edge and the shallow moulded retaining lip.
 rail(outline,[0,0,1],({x,y})=>{
  const side=smooth((abs(x)-9)/10)*smooth((y-44)/7)*smooth((98-y)/8)
  return [.532+.16*side,.91+.32*side,.33+.15*side,-.852-.32*side]
 },mat.ivory,.53,true,20)
 rail(outline,[0,0,1],()=>[.112,.112,-.135,.003],mat.cream,.8,true,10)
 rail(outline,[0,0,1],()=>[.055,.055,-.237,.023],mat.seam,1,true,8)
 rail(outline,[0,0,1],()=>[.075,.075,.098,.063],mat.stitch||mat.ivory,1,true,8)
 // The uprights grow from the hinge bosses into the shoulder arch. The
 // continuous sweep avoids separate blunt ends at the two upper corners.
 const flank=[[23.08,46.3,-19.38],[22.89,48.95,-19.03]]
 for(let y=51;y<90;y+=1.5){
  const x=width(y)
  flank.push([x+1.43,y,bow(x,y)-2.49])
 }
 flank.push([24.3,90,-24.15],[24.04,91.73,-24.81],[23.18,93.3,-25.33],
    [21.65,94.78,-25.93],[19.47,96.09,-26.81],[17.31,97.18,-27.4],
    [15.59,98.75,-27.62],[14.43,101.33,-26.73],[13.11,104.53,-24.78],
    [11.88,106.27,-23.85],[10.11,106.96,-23.94],[7.4,106.83,-24.84],
    [5.3,106.51,-25.52],[2.67,106.5,-25.98])
 const mirror=(pts,mid)=>pts.concat([mid],pts.slice().reverse().map(([x,y,z])=>[-x,y,z]))
 const shell=mirror(flank,[0,106.5,-26.1])
 span(shell,({x,y})=>{
   const shoulder=smooth((y-89)/12),collar=smooth((y-101)/6)
   const seat=smooth((55-y)/9)
   return [1.395-.42*shoulder-.14*collar+.24*seat,2.285-.56*shoulder-.47*collar+.09*seat]
 },0,mat.ivory,[0,0,1],211,.495,24)
 // Profile-of-revolution details. Round over both edges of the satin
 // hinge insert so grazing light reads as a rim rather than a flat disc.
 function turned(x,y,z,axis,outline,m,segments=56){
   const g=new T.LatheGeometry(outline.map(([t,r])=>new T.Vector2(r,t)),segments)
   const obj=mesh(parent,g,m,x,y,z)
   if(axis==='z')obj.rotation.x=PI*.5
   else obj.rotation.z=-axis*PI*.5
   return obj
 }
 for(const a of [-1,1]){
  const side=pts=>pts.map(([x,y,z])=>[x*a,y,z])
  // Two tapered mounts support the small cross axle at the top.
  span(side([[6.56,98.26,-28.23],[6.43,99.12,-28.1],[6.2,99.72,-27.88],
     [5.96,101.22,-27.27],[5.94,104.17,-26.01],[5.96,106.44,-25.47]]),
     ({y})=>[.7+.5*smooth((100.3-y)/2),.73+.28*smooth((y-99)/3)],0,mat.ivory,[0,0,1],30,.57)
  const axle=(pts,m)=>turned(a*5.94,106.5,-25.42,a,pts,m,40)
  axle([[-.91,0],[-.91,1.47],[-.83,1.59],[-.7,1.65],[.47,1.65],[.59,1.59],[.66,1.47],[.66,0]],mat.ivory)
  axle([[.65,0],[.65,1.32],[.705,1.26],[.71,0]],mat.cream)
  // The rear branches are set back from the translucent fabric. Their
  // width flares gradually toward each join with the horizontal bridge.
  span(side([[13.96,86.69,-26.98],[13.55,85.39,-26.96],[12.32,83.45,-26.81],[10.2,79.77,-25.83],
    [7.42,72.35,-23.95],[5.79,65.82,-22.83],[5.21,60.65,-22.15],
    [6.04,55.28,-23.02],[9.14,48.17,-23.73],[10.94,46.06,-23.37],[11.34,45.02,-23.18]]),
    ({y})=>[1.13+.79*smooth((y-74)/12)+.5*smooth((51-y)/6),1.14-.21*smooth((y-81)/4)],0,mat.ivory,[0,0,1],50,.62)
  const pin=(points,m)=>turned(0,46.5,-19.26,a,points,m,64)
  pin([[20.12,0],[20.12,2.91],[20.21,3.1],[20.47,3.33],[22.16,3.58],
     [24.21,3.62],[24.56,3.56],[24.78,3.46],[24.91,3.29],[24.92,0]],mat.ivory)
  pin([[24.88,0],[24.88,3.29],[24.92,3.36],[25.11,3.36],[25.19,3.32],[25.19,0]],mat.cream)
  pin([[25.07,0],[25.07,3.25],[25.125,3.38],[25.22,3.42],[25.45,3.42],[25.57,3.38],
     [25.63,3.29],[25.63,3.1],[25.52,3.015],[25.51,0]],mat.gold)
  pin([[25.53,0],[25.53,3.02],[25.61,3.045],[25.65,2.98],[25.65,0]],mat.seam)
  pin([[25.62,0],[25.62,2.885],[25.66,2.92],[25.74,2.94],[25.81,2.91],
     [25.86,2.82],[25.886,2.68],[25.91,1.78],[25.93,.6],[25.93,0]],mat.ivory)
  const ring=mesh(parent,new T.TorusGeometry(3.175,.044,8,64),mat.chamfer||mat.gold,a*25.629,46.5,-19.26)
  ring.rotation.y=PI*.5
 }
 // Bowed upper and lower braces run all the way into the back of the moulding.
 span(mirror([[23.94,87.89,-23.64],[21.41,87.78,-24.19],[15.15,86.84,-26.7],
   [8.6,86.15,-27.45]],[0,85.98,-27.81]),
   ({x})=>[1.36+.39*smooth(abs(x)/20),1.23-.15*smooth((abs(x)-19)/4)],0,mat.ivory,[0,0,1],51,.62)
 span(mirror([[22.53,46.72,-19.48],[18.76,46.08,-21.45],[13.6,45.33,-22.77],
    [7.78,44.64,-23.68]],[0,44.35,-24.15]),1.31,1.44,mat.ivory,[0,0,1],44,.58)
 // One uninterrupted under-seat yoke. The horizontal section normal follows
 // the tangent in plan, then settles onto the hinge axis at both ends.
 const yoke=mirror([[23.02,46.45,-19.34],[23.06,43.59,-19.39],[23,40.5,-18.72],
    [22.54,38.04,-17.5],[21.61,36.03,-15.35],[20.2,34.94,-12.32],
    [18.6,34.42,-8.32],[17.24,34.04,-6.25],[15.32,33.92,-5.01],
    [12.19,33.91,-4.72],[6.91,33.93,-4.69]],[0,33.93,-4.68])
 span(yoke,({y})=>[1.48+.82*smooth((y-35)/11),1.725+.09*smooth((y-35)/9)],0,mat.ivory,
   (p,t)=>{
    const u=smooth((p.y-35.8)/5.5)
    return new V(t.z*(1-u)+sign(p.x)*u,0,-t.x*(1-u)).normalize()
   },116,.48,20)
 // Needle-thin reveal around the lumbar contact plate.
 box(parent,mat.cream,0,60.5,-21.93,13.36,6.58,3.31,1.46)
 box(parent,mat.ivory,0,60.5,-20.28,11.56,5.47,1.76,.84)
 const post=(p,m)=>turned(0,60.5,0,'z',p,m,48)
 post([[-20.27,0],[-20.27,2.6],[-19.62,2.71],[-19.22,2.7],
    [-18.63,2.46],[-18.07,2.37],[-17.9,2.32],[-17.9,0]],mat.cream)
 post([[-18.03,0],[-18.03,2.35],[-17.97,2.45],[-17.86,2.49],
    [-17.42,2.49],[-17.25,2.41],[-17.18,2.25],[-17.18,0]],mat.ivory)
 post([[-17.21,0],[-17.21,1.51],[-17.09,1.48],[-16.96,1.33],[-16.96,0]],mat.cream)
 post([[-17,0],[-17,1.18],[-16.965,1.18],[-16.93,1.098],[-16.93,0]],mat.ivory)
}
