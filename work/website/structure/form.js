/* VELORA X1 • studio construction. World dimensions in cm, Y up, +Z forward.
   All motion uses the named rigid assemblies, with the assembled model at the common origin. */
window.X1Geometry=function(T,mat){
 const groups={},names=['base','left','right','back','head','lumbar','seat']
 for(const k of names){groups[k]=new T.Group();groups[k].name=k}
 const {PI,sin,cos,pow,abs,sign,sqrt}=Math,tau=PI*2,vec=T.Vector3,sp=(v,k)=>sign(v)*pow(abs(v),k)
 function mesh(o,geo,m,x=0,y=0,z=0){let a=new T.Mesh(geo,m);a.position.set(x,y,z);o.add(a);return a}
 function cyl(o,m,x,y,z,rt,rb,h,axis='y',seg=48){
  let a=mesh(o,new T.CylinderGeometry(rt,rb,h,seg),m,x,y,z)
  if(axis==='z')a.rotation.x=PI/2;if(axis==='x')a.rotation.z=-PI/2
  return a
 }
 function box(o,m,x,y,z,w,h,d,r=.12){return mesh(o,new T.RoundedBoxGeometry(w,h,d,2,r),m,x,y,z)}
 function tube(o,m,pts,r,closed=false){
  const path=new T.CatmullRomCurve3(pts.map(v=>Array.isArray(v)?new vec(...v):v),closed)
  return mesh(o,new T.TubeGeometry(path,Math.max(16,Math.min(180,pts.length*3)),r,8,closed),m)
 }
 const kit={box,cyl,tube,mesh}
 // Upholstery shells use curved cross sections; arc-length UVs keep thread size consistent.
 function textile(o,m,fn,nu=85,nv=72,flip=false,repeat=10){
  const verts=[],uv=[],index=[],geom=new T.BufferGeometry(),U=[],V=[];
  function arclength(n,func){
   let d=0,arr=[],prev=null
   for(let j=0;j<=n;j++){const p=func(j/n);if(prev)d+=Math.hypot(...p.map((a,i)=>a-prev[i]));arr.push(d/repeat);prev=p}
   return arr
  }
  const u=arclength(nu,t=>fn(.5-.5*cos(PI*t),.5)),v=arclength(nv,t=>fn(.5,t))
  for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){
   verts.push(...fn(.5-.5*cos(PI*i/nu),j/nv));uv.push(u[i],v[j])
   if(i<nu&&j<nv){
    let a=i*(nv+1)+j,b=a+nv+1;
    if(!flip)index.push(a,b,a+1,a+1,b,b+1)
    else index.push(a,a+1,b,a+1,b+1,b)
   }
  }
  geom.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geom.setIndex(index);geom.computeVertexNormals()
  const n=geom.attributes.normal
  for(let i=0;i<=nu;i++){
   let a=i*(nv+1),b=a+nv,h=new vec().fromBufferAttribute(n,a).add(new vec().fromBufferAttribute(n,b)).normalize()
   for(let k of [a,b]) n.setXYZ(k,h.x,h.y,h.z)
  }
  for(let i=0;i<=nv;i++){n.setXYZ(i,-1,0,0);n.setXYZ(nu*(nv+1)+i,1,0,0)}
  for(let i=1;i<nu;i++)for(let j=0;j<=nv;j++){let a=i*(nv+1)+j,q=abs(i/nu-.5)*2,k=pow(Math.min(1,Math.max(0,(q-.72)/.28)),1.19);if(!k)continue;let v=new vec().fromBufferAttribute(n,a).lerp(new vec(sign(i/nu-.5),0,0),k).normalize();n.setXYZ(a,v.x,v.y,v.z)}
  return mesh(o,geom,m)
 }
 function piping(o,m,fn,u,r){
  tube(o,m,Array.from({length:70},(_,i)=>fn(u,i/70)),r,true)
 }
 // Separate bound edges and individual guiding stitches.
 function turn(o,m,fn,u,radius=.057,pitch=.39){
  let a=fn(u,0),rem=0,ps=[],idx=[]
  for(let j=1;j<=680;j++){
   let b=fn(u,j/680),d=Math.hypot(...b.map((n,i)=>n-a[i]))
   if(rem+d>=pitch){
    const mid=new vec(...b),axis=new vec(...b).sub(new vec(...a)).normalize()
    const x=axis.clone().cross(new vec(1,0,0)).normalize(),y=x.clone().cross(axis).normalize()
    const k=ps.length/3
    for(let i=0;i<4;i++)for(let h=0;h<5;h++){
      const th=h*tau/5,v=mid.clone().addScaledVector(axis,[-.41,-.23,.23,.41][i]*pitch)
      let width=radius*(i==0||i==3?.26:1)
      v.addScaledVector(x,width*cos(th));v.addScaledVector(y,width*sin(th))
      ps.push(...v.toArray())
      if(i<3){let l=k+i*5+h,t=k+i*5+(h+1)%5;idx.push(l,l+5,t,t,l+5,t+5)}
    }
    rem-=pitch
   }
   a=b;rem+=d
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(idx);g.computeVertexNormals();mesh(o,g,m)
 }
 const fall=(v,center,b)=>Math.exp(-(((v-center)/b)**2))
 // Waterfall edge, raised side bolsters and a recessed stitched border.
 function seat(u,v){
  const a=PI*(u-.5),ang=(v-.5)*tau,t=sp(sin(a),.445),c=pow(Math.max(0,cos(a)),.445)
  const depth=sp(-sin(ang),.785),profile=sp(cos(ang),.865)
  const q=abs(2*u-1),ripple=sin(151*v+2.72*sin(39*v))+sin(227*v+.8*sin(51*v))*.36
  const trench=.169*fall(q,.621,.016)+.048*ripple*fall(q,.62,.052),pad=5.84-.56*fall(t,0,.43)+.34*fall(abs(t),.73,.26)
  return [25*t*(1-.044*abs(depth*c)**4)-trench*t*.40-.37*t*c*c,39.91+2.29*t**4-.67*depth*c+(.78-depth*depth)*.43*c*c+(pad-trench)*c*profile,7+(23-trench)*c*depth]
 }
 let s=groups.seat
 textile(s,mat.cloth,seat,170,144)
 for(let u of [.19,.81]){piping(s,mat.piping,seat,u,.155);turn(s,mat.stitch,seat,u+(u>.5?-.012:.012),.064)}
 // Shoulder under the cushion and a narrow reveal around the pan.
 for(const [y,w,d,h,m] of [[35.2,45.5,39.4,2.55,mat.cream],[34.52,42.3,37,2.14,mat.ivory]]){
  const fn=(u,v)=>{let a=PI*(u-.5),b=(v-.5)*tau,c=pow(Math.max(.00001,cos(a)),.45);return [w*.5*sp(sin(a),.45),y+sp(cos(b),.69)*h*.5*c+.38*abs(sin(a))**4,4.5-d*.5*c*sp(sin(b),.64)]}
  textile(s,m,fn,46,36)
 }
 function lumbar(u,v){
  const a=(u-.5)*PI,b=(v-.5)*tau,t=sp(sin(a),.68),c=pow(Math.max(0,cos(a)),.729)
  let high=sp(sin(b),.78),front=sp(cos(b),.83)
  return [17.73*t*(1+.032*high*c),60.74+.63*t*t+10.74*c*high,-13.43+3.64*t*t+6.7*c*front-.86*high*c-.54*high*high*c]
 }
 let l=groups.lumbar
 textile(l,mat.waist,lumbar,104,98,false,10.2)
 for(let u of [.112,.888])piping(l,mat.piping,lumbar,u,.064)
 box(l,mat.cream,0,60.5,-18.05,13,9,2.5,1.2)
 box(l,mat.ivory,0,60.5,-19,10,6,1.5,.68)
 cyl(l,mat.cream,0,60.5,-19.9,2.71,2.71,1.28,'z')
 cyl(l,mat.seam,0,60.5,-20.6,1.79,1.79,.12,'z')
 // Head pillow flares up and toward the viewer at both ends.
 function head(u,v,under=false){
  const a=(u-.5)*PI,b=(v-.5)*tau,t=sp(sin(a),.396),c=pow(Math.max(0,cos(a)),.39)
  const high=sp(sin(b),.71),front=sp(cos(b),.77)
  const width=under?15.99:15.57
  return [width*t*(1+.015*high*c*c),107.52+1.64*t*t+(1.1*t*t+7.50)*c*high,
    (under?-24.32:-21.47)+4.94*t*t-1.04*high*c-2.14*high*high*c+(under?1.45:4.05)*front*c]
 }
 let h=groups.head
 textile(h,mat.ivory,(u,v)=>head(u,v,true),90,64)
 textile(h,mat.purl,head,94,78)
 for(let u of [.16,.84]){piping(h,mat.piping,head,u,.093);turn(h,mat.stitch,head,u+(u>.5?-.014:.014),.04,.342)}
 box(h,mat.cream,0,106.5,-25,10,5.7,2.5,1.2)
 cyl(h,mat.cream,0,106.5,-25.4,1.52,1.52,10.65,'x')
 const args={T,mat,kit,groups}
 window.X1Back(args);window.X1Lower(args)
 return groups
}
// Consolidate meshes into indexed buffers, retaining all UVs, per-vertex materials and baked visibility.
window.X1Buffers=function(T,mat){
 const groups=window.X1Geometry(T,mat),out={}
 for(let [name,group] of Object.entries(groups)){
  group.updateMatrixWorld(true)
  let buffers={}
  group.traverse(obj=>{
   if(!obj.isMesh)return
   const g=obj.geometry,m=obj.material,key=m===mat.net?'net':'solid'
   if(!buffers[key])buffers[key]={p:[],n:[],uv:[],idx:[],id:[]}
   const a=buffers[key],first=a.p.length/3,attr=g.attributes,iM=new T.Matrix3().getNormalMatrix(obj.matrixWorld),vec=new T.Vector3()
   for(let i=0;i<attr.position.count;i++){
    vec.fromBufferAttribute(attr.position,i).applyMatrix4(obj.matrixWorld)
    a.p.push(vec.x,vec.y,vec.z)
    if(attr.normal){vec.fromBufferAttribute(attr.normal,i).applyNormalMatrix(iM);a.n.push(vec.x,vec.y,vec.z)}else a.n.push(0,1,0)
    if(attr.uv)a.uv.push(attr.uv.getX(i),attr.uv.getY(i));else a.uv.push(0,0)
    a.id.push(m.userData.index)
   }
   if(g.index)for(let i of g.index.array)a.idx.push(first+i)
   else for(let i=0;i<attr.position.count;i++)a.idx.push(first+i)
   g.dispose()
  })
  out[name]=buffers
 }
 return out
}
window.X1MaterialNames=['ivory','cream','seam','gold','metal','rubber','cloth','pad','net','piping','waist','chamfer','stitch','purl','porcelain']
window.X1Palette=function(T){return Object.fromEntries(window.X1MaterialNames.map((k,i)=>{let m=new T.MeshStandardMaterial();m.userData.index=i;return [k,m]}))}
