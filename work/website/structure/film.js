/* VELORA X1 • Cycles studio. The viewport, movement, markers, and picking
   share the very same camera and rigid assembly transforms. */
window.X1Film=function(plate,section,canvas,onFrame){
 const frames=window.X1Positions,N=frames.length-1,cache=new Map()
 const ctx=canvas.getContext('2d',{alpha:true,desynchronized:false})
 const small=matchMedia('(max-width:720px)').matches
 canvas.width=canvas.height=1120
 let dead=false,last=-1,requested=-1,dir=1,scheduled=0,settle=0,w=1,h=1,active=null,pts={}
 const memory=small?12:20,limit=small?3:4,lead=small?6:10
 const loading=new Map(),waiters=new Map(),failed=new Set(),ahead=[]
 const keys=['head','back','lumbar','right','seat','base']
 const clamp=x=>Math.max(0,Math.min(1,x))
 const index=k=>Math.round(clamp(k)*N)
 // Only the picture actually on the canvas owns the labels and picking pose.
 function project(){
  if(dead||last<0)return
  const positions=frames[last],scale=Math.min(w,h),next={}
  for(const key of keys){
   const [x,y]=positions[key]
   next[key]=[clamp(.5+(x-.5)*scale/w),clamp(.5+(y-.5)*scale/h)]
  }
  pts=next
  onFrame?.(last,pts)
 }
 function blit(j){
  if(dead||j===last)return
  const img=cache.get(j)
  if(!img)return
  ctx.globalCompositeOperation='copy'
  ctx.drawImage(img,0,0)
  ctx.globalCompositeOperation='source-over'
  if(last<0)section.dataset.render='cycles'
  last=j
  section.dataset.frame=j
  project()
 }
 function closest(){
  scheduled=0
  if(dead||requested===last)return
  if(cache.has(requested)){blit(requested);return}
  if(failed.has(requested)){
   // A missing file should hold the closest good picture, without
   // alternating between equally distant neighbours as they decode.
   for(let d=1;d<=lead;d++){
    if(last>=0&&Math.abs(requested-last)<=d)return
    for(const j of [requested-dir*d,requested+dir*d]){
     if(cache.has(j)){blit(j);return}
    }
   }
   return
  }
  // Advance through available frames without overshooting or bouncing back.
  const step=Math.sign(requested-last)
  for(let d=1;d<=lead;d++){
   if(last>=0&&d<Math.abs(requested-last)&&cache.has(requested-step*d)){
    blit(requested-step*d);return
   }
  }
 }
 function repaint(){
  if(!scheduled&&last!==requested)scheduled=requestAnimationFrame(closest)
 }
 function resolveWaiters(j){
  const list=waiters.get(j)
  if(!list)return
  waiters.delete(j)
  for(const done of list)done()
 }
 function complete(j,img,ok){
  if(dead)return
  loading.delete(j)
  if(ok)cache.set(j,img)
  else failed.add(j)
  if(j===requested&&waiters.has(j)&&ok)blit(j)
  else if(Math.abs(requested-j)<=lead)repaint()
  resolveWaiters(j)
  // Keep the active window (including the reverse trail) ahead of older
  // decoded images. An obsolete request never evicts a frame in that window.
  if(cache.size>memory)for(const n of cache.keys()){
   if(n!==last&&n!==requested&&!ahead.includes(n)){cache.delete(n);break}
  }
  pump()
 }
 function start(j,urgent){
  if(j<0||j>N||cache.has(j)||failed.has(j)||loading.has(j))return
  const img=new Image()
  loading.set(j,img)
  img.decoding='async'
  img.fetchPriority=urgent?'high':'auto'
  img.src='structure/light/'+j+'.webp'
  img.decode().then(()=>complete(j,img,true),()=>complete(j,img,false))
 }
 function pump(){
  if(dead||loading.size>=limit)return
  start(requested,true)
  for(const j of waiters.keys()){
   if(loading.size>=limit)return
   start(j,true)
  }
  // Leave one slot free for a new foreground target during a fling.
  for(const j of ahead){
   if(loading.size>=limit-1)return
   start(j,false)
  }
 }
 function plan(speed){
  clearTimeout(settle)
  ahead.length=0
  if(speed>2){
   // Skip intervening frames during big jumps. Refill around the final
   // pose once the gesture settles, even if no more draw calls arrive.
   if(speed<=lead)ahead.push(requested+dir*speed,requested+dir*speed*2)
   settle=setTimeout(()=>plan(1),72)
  }else{
   if(speed===2)ahead.push(requested+dir*2)
   for(let d=1;d<=lead;d++){
    ahead.push(requested+dir*d)
    if(!(d%2))ahead.push(requested-dir*d/2)
   }
  }
  pump()
 }
 function draw(k){
  if(dead)return pts
  const j=index(k)
  if(j!==requested){
   const speed=requested<0?1:Math.abs(j-requested)
   dir=(requested<0?j===N:j<requested)?-1:1
   requested=j
   plan(speed)
   if(cache.has(j))blit(j)
   else repaint()
  }
  return pts
 }
 // CPU raycasting on actual meshes. The 3D picking model is built only when first needed.
 function pick(u,v){
  if(last<0)return
  const T=window.X1T
  if(!T)return
  if(!active){
   const mat=X1Palette(T),groups=X1Geometry(T,mat),cam=new T.PerspectiveCamera(17,1,1,1500)
   const scene=new T.Scene();for(const [id,g] of Object.entries(groups)){scene.add(g);g.traverse(m=>m.userData.group=id)}
   for(let m of Object.values(mat))m.side=T.DoubleSide
   active={mat,groups,cam,scene,ray:new T.Raycaster()}
  }
  const {mat,groups,cam,scene,ray}=active
  const {aimY,aimZ,az,el,height,poses}=window.X1Pose(last/N),V=T.Vector3
  const deg=Math.PI/180,dist=height/2/Math.tan(8.5*deg)
  cam.position.set(dist*Math.sin(az*deg)*Math.cos(el*deg),aimY+dist*Math.sin(el*deg),aimZ+dist*Math.cos(az*deg)*Math.cos(el*deg))
  cam.lookAt(0,aimY,aimZ);cam.updateMatrixWorld()
  for(let [key,[x,y,z,a=0,b=0,c=0,piv=[0,0,0]]] of Object.entries(poses)){
   let item=groups[key];item.rotation.set(a*deg,b*deg,c*deg,'YXZ')
   let origin=new V(...piv)
   item.position.set(x,y,z).add(origin).sub(origin.applyQuaternion(item.quaternion))
  }
  scene.updateMatrixWorld(true)
  const side=Math.min(w,h)
  ray.setFromCamera({x:(u-.5)*2*w/side,y:(.5-v)*2*h/side},cam)
  return ray.intersectObjects(scene.children,true)[0]?.object?.userData.group
 }
 async function exact(k){
  const j=index(k)
  if(dead||failed.has(j))return
  if(cache.has(j)){if(j===requested)blit(j);return}
  await new Promise(done=>{
   if(!waiters.has(j))waiters.set(j,[])
   waiters.get(j).push(done)
   pump()
  })
 }
 function resize(width,height){
  if(dead||width<=0||height<=0)return
  w=width;h=height
  project()
 }
 function dispose(){
  dead=true;cancelAnimationFrame(scheduled);clearTimeout(settle)
  for(const j of waiters.keys())resolveWaiters(j)
  for(const img of loading.values())img.removeAttribute?.('src')
  loading.clear();cache.clear()
  if(active){active.scene.traverse(o=>o.geometry?.dispose());for(const m of Object.values(active.mat))m.dispose();active=null}
 }
 return {draw,resize,pick,dispose,exact,lastFrame:()=>last}
}
