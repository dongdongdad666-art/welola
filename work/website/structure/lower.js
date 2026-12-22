/* VELORA X1 — centimetres, floor at Y=0, knees toward +Z. */
window.X1Lower = function X1Lower({T, groups, mat, kit}) {
  const pi = Math.PI, {sin,cos} = Math
  const satin=mat.chamfer||mat.metal, thread=mat.stitch||mat.piping||mat.cream
  const group = (parent,name,x=0,y=0,z=0) => {
    const g = new T.Group()
    g.name = name
    g.position.set(x,y,z)
    parent.add(g)
    return g
  }

  // Each ring closes on the first vertex, so curved surfaces have no normal seam.
  function loft(parent,m,name,n,sections,point,texture) {
    const pos=[], uv=[], faces=[], N=sections.length
    for (let i=0;i<N;i++) {
      for (let j=0;j<n;j++) {
        const p=point(sections[i],j,n)
        pos.push(...p)
        uv.push(...(texture ? texture(p,sections[i],j,n) : [j/n,i/(N-1)]))
        if (i>0) {
          const a=(i-1)*n+j, b=(i-1)*n+(j+1)%n
          faces.push(a,b,a+n,a+n,b,b+n)
        }
      }
    }
    // Fan from each ring centre to avoid skinny triangles and the asymmetrical
    // highlight that an edge fan gives the end of a machined part.
    for(const end of [0,1]){
      const off=end?(N-1)*n:0, centre=pos.length/3
      const p=[0,0,0],tex=[0,0]
      for(let j=off;j<off+n;j++){
        for(let a=0;a<3;a++)p[a]+=pos[3*j+a]/n
        for(let a=0;a<2;a++)tex[a]+=uv[2*j+a]/n
      }
      pos.push(...p);uv.push(...tex)
      for(let j=0;j<n;j++){
        const a=off+j,b=off+(j+1)%n
        if(end)faces.push(centre,a,b)
        else faces.push(centre,b,a)
      }
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geo.setIndex(faces)
    geo.computeVertexNormals()
    const part=kit.mesh(parent,geo,m)
    if (part) part.name=name
    return part
  }
  // Radial profiles are pairs of axis coordinate and radius.
  function turn(g,m,name,axis,x,y,z,rows,n=36) {
    return loft(g,m,name,n,rows,([v,r],j,N)=>{
      const a=j*2*pi/N, u=r*cos(a), w=r*sin(a)
      if (axis==='x') return [x+v,y+u,z+w]
      if (axis==='z') return [x+u,y+w,z+v]
      return [x+u,y+v,z-w]
    })
  }
  function rounded(j,n,a,b,r) {
    const k=n/4, q=Math.floor(j/k)
    const theta=(q+j%k/(k-1))*pi*.5
    r=Math.min(r,a*.995,b*.995)
    return [(a-r)*(q===0||q===3?1:-1)+r*cos(theta),(b-r)*(q<2?1:-1)+r*sin(theta)]
  }
  // A section gives height, centre X/Z, width, depth and corner radius.
  function shell(g,m,name,rows,n=20) {
    return loft(g,m,name,n,rows,([y,x,z,w,d,r],j,N)=>{
      const [a,b]=rounded(j,N,w*.5,d*.5,r)
      return [x+a,y,z-b]
    })
  }
  const base=groups.base
  // Countersunk fixing, visible when the frame separates from its mounting plate.
  function fixing(parent,x,y,z,sz=1){
    const socket=group(parent,'Mount fixing',x,y,z)
    socket.scale.setScalar(sz)
    turn(socket,mat.seam,'Annular recess','y',0,0,0,
      [[-.11,.66],[.007,.74],[.04,.66],[.044,.25]],20)
    turn(socket,satin,'Flush shoulder','y',0,0,0,
      [[.018,.51],[.055,.572],[.121,.552],[.155,.478],[.16,.274]],24)
    turn(socket,mat.seam,'Drive socket','y',0,0,0,
      [[.146,.244],[.162,.224],[.165,.18]],6)
  }
  // A continuous bevel follows the tapered edge from the shoulder to the caster cup.
  const spokes=[
    [1.4, 16.15,12.12,4.55,.65],
    [2.25,16.53,11.89,4.85,.67],
    [3.4, 16.62,11.75,4.85,.66],
    [4.1, 16.57,11.57,4.68,.64],
    [5.3, 16.4,11.43,4.46,.62],
    [7.2, 16.09,11.19,4.24,.58],
    [9.0, 15.75,10.94,4.11,.55],
    [12,  15.14,10.55,3.96,.53],
    [17,  14.01,9.83, 3.71,.5],
    [21,  12.98,9.14, 3.56,.47],
    [24,  12.11,8.59, 3.48,.45],
    [27.4,11.03,7.99, 3.26,.46],
    [28.55,10.7,7.71, 3.18,.46],
    [28.98,10.57,7.41,3.17,.46],
    [29.27,10.48,6.94,3.16,.38],
    [29.6,10.39,6.79,3.13,.3],
    [30.5,10.08,6.78,3.1,.31],
    [30.94,9.83,6.78,2.85,.39],
    [31.24,9.48,6.79,2.35,.44],
    [31.41,9.09,6.83,1.68,.47],
    [31.5,8.63,6.97,.97,.33],
    [31.53,8.27,7.29,.34,.13]
  ]
  for(let i=0;i<5;i++) {
    const leg=group(base,'Star / '+(i+1))
    leg.rotation.y=i*pi*2/5+.548
    loft(leg,mat.ivory,'Tapered spar',20,spokes,([z,top,low,w,r],j,n)=>{
      const [x,v]=rounded(j,n,w*.5,(top-low)*.5,r)
      return [x*(1-.036*v), (top+low)*.5+v,z]
    })
    const swivel=group(leg,'Caster swivel',0,0,30.08)
    swivel.rotation.y=[-.44,.07,-.38,.09,.48][i]
    turn(swivel,mat.ivory,'Socket','y',0,0,0,
      [[6.2,1.14],[6.23,1.33],[6.32,1.42],[6.53,1.45],[7.27,1.43],[8.16,1.28]],28)
    turn(swivel,mat.seam,'Dust seal','y',0,0,0,
      [[6.04,1.12],[6.07,1.25],[6.2,1.28],[6.25,1.16]],24)
    turn(swivel,satin,'King pin','y',0,0,0,
      [[5.0,.75],[5.07,.82],[5.86,.82],[5.94,1.12],[6.05,1.2],[6.15,.95]],24)
    const wheels=group(swivel,'Twin roller',0,2.8,.59)
    turn(wheels,mat.cream,'Axle carrier','x',0,0,0,
      [[-1.31,2.16],[-1.01,2.42],[-.72,2.54],[-.64,2.63],[-.5,2.71],
       [.5,2.71],[.64,2.63],[.72,2.54],[1.01,2.42],[1.31,2.16]])
    for(const s of [-1,1]){
      const wheel=group(wheels,'Roller')
      if(s<0)wheel.rotation.y=pi
      turn(wheel,mat.seam,'Roller joint','x',0,0,0,[[.59,2.45],[.68,2.62],[.91,2.62],[1.03,2.4]],28)
      turn(wheel,mat.rubber,'Rounded tread','x',0,0,0,
        [[.74,2.35],[.74,2.55],[.76,2.65],[.81,2.72],[.88,2.77],[.98,2.8],
        [1.56,2.8],[1.98,2.799],[2.08,2.78],[2.17,2.73],[2.22,2.65],[2.25,2.57],[2.25,2.48],[2.24,2.45]],40)
      turn(wheel,mat.seam,'Cap shadow','x',0,0,0,[[2.19,2.33],[2.23,2.46],[2.26,2.42],[2.27,2.34]],40)
      turn(wheel,mat.ivory,'Convex wheel face','x',0,0,0,
        [[2.21,2.21],[2.25,2.35],[2.3,2.36],[2.35,2.34],[2.395,2.29],[2.413,2.2],[2.45,1.67],[2.48,.84],[2.49,.35]],40)
    }
  }
  turn(base,mat.ivory,'Star hub','y',0,0,0,
    [[10.96,2.59],[11.03,2.88],[11.34,3.3],[11.78,3.65],[12.12,3.86],
      [15.58,3.74],[16.0,3.58],[16.36,3.33],[16.57,3.02],[16.66,2.72],[16.68,2.15]],48)
  turn(base,mat.seam,'Hub reveal','y',0,0,0,[[16.58,2.46],[16.65,2.67],[16.78,2.66],[16.93,2.37]],44)
  turn(base,satin,'Barrel foot','y',0,0,0,[[16.77,2.42],[16.8,2.74],[16.91,2.8],[17.02,2.79],[17.07,2.64]],44)
  turn(base,mat.ivory,'Lift barrel','y',0,0,0,
    [[16.98,2.5],[17.01,2.64],[17.09,2.72],[17.21,2.76],[21.53,2.73],[21.72,2.68],[21.83,2.59],[21.93,2.38],[21.94,1.78]],48)
  turn(base,satin,'Piston collar','y',0,0,0,[[21.89,1.94],[21.94,2.28],[22.07,2.22],[22.19,2.07],[22.24,1.66]],44)
  turn(base,mat.seam,'Piston lip','y',0,0,0,[[22.17,1.53],[22.22,1.7],[22.33,1.68],[22.35,1.5]],44)
  turn(base,mat.metal,'Piston','y',0,0,0,[[22.18,1.33],[22.22,1.48],[29.86,1.48],[29.88,1.37]],48)
  turn(base,mat.cream,'Lift bearing','y',0,0,0,
    [[27.66,1.82],[27.73,2.18],[27.89,2.38],[28.08,2.53],[28.36,2.62],[28.53,3.01],[28.84,3.45],[29.38,3.63]],40)

  shell(base,mat.cream,'Tilt shell',[
    [28.32,0,4.2,10.1,16.3,2.84],[28.42,0,4.2,11.65,18.4,3.65],
    [28.74,0,4.1,12.8,19.96,3.8],[29.36,0,4.12,14.16,21.41,4.15],
    [30.52,0,4.25,15.6,23.82,4.26],[31.69,0,4.16,16.87,25.08,4.77],
    [32.12,0,4.1,16.92,25.43,4.8],[32.26,0,4.1,16.61,25.17,4.63]
  ],28)
  shell(base,mat.seam,'Underpan reveal',[[32.2,0,4.1,16.12,24.88,4.4],[32.46,0,4.1,16.09,24.84,4.36]])
  shell(base,mat.ivory,'Saddle',[
    [32.41,0,4.1,16.55,25.23,4.66],[32.54,0,4.1,17.08,25.62,4.88],
    [32.88,0,4.19,18.0,26.04,4.96],[33.98,0,4.35,21.2,28.06,4.64],
    [34.5,0,4.4,22.74,29.32,4.44],[34.8,0,4.4,23.0,29.6,4.4],[35.12,0,4.4,22.6,29.1,4.4]
  ],28)
  shell(base,mat.cream,'Load plate',[
    [35.06,0,4.4,20.3,27.6,3.77],[35.13,0,4.4,20.6,27.9,3.9],
    [35.26,0,4.4,20.54,27.84,3.85],[35.34,0,4.4,20.31,27.59,3.74]
  ])
  for(const side of [-1,1]){
    for(const z of [-6.1,14.9])fixing(base,side*7.2,35.34,z,.95)
    shell(base,mat.rubber,'Pan isolator',[
      [35.31,side*7.24,4.4,2.42,13.6,1.15],[35.48,side*7.24,4.4,2.36,13.56,1.12],
      [35.59,side*7.24,4.4,2.13,13.28,1.02]
    ],16)
  }
  turn(base,mat.cream,'Tilt pivot','x',0,30.4,14.2,
    [[-8.4,1.22],[-8.3,1.55],[-8.02,1.77],[-7.7,1.83],[7.7,1.83],[8.02,1.77],[8.3,1.55],[8.4,1.22]])
  turn(base,mat.seam,'Tilt collar','x',0,30.4,14.2,[[8.1,1.47],[8.23,1.54],[8.73,1.51],[8.82,1.4]])
  turn(base,mat.ivory,'Tilt endcap','x',0,30.4,14.2,
    [[8.42,1.38],[8.52,1.62],[8.77,1.78],[10.85,1.78],[11.02,1.74],[11.15,1.62],[11.18,1.38]])
  turn(base,satin,'Tilt bevel','x',0,30.4,14.2,[[11.08,1.52],[11.13,1.65],[11.24,1.61],[11.28,1.45]])
  turn(base,mat.ivory,'Tilt centre','x',0,30.4,14.2,[[11.23,1.28],[11.29,1.43],[11.36,1.37],[11.4,.43]])
  turn(base,satin,'Adjustment shaft','x',0,30.6,13.48,
    [[-15.35,.61],[-15.15,.72],[-7.1,.72],[-7.01,.55]],24)
  turn(base,mat.ivory,'Lever sleeve','x',0,30.6,13.48,
    [[-10.25,.84],[-10.19,1.07],[-10.08,1.16],[-8.53,1.22],[-8.28,1.43],[-8.11,1.48]],24)
  const lever=group(base,'Lift control',-14.3,30.6,13.48)
  lever.rotation.y=.29
  loft(lever,mat.ivory,'Adjustment paddle',20,[
    [-7.17,-1.37,4.4,.26],[-7.07,-1.35,5.62,.42],[-6.72,-1.32,5.96,.51],
    [-6.27,-1.26,6.06,.54],[-5.3,-1.08,6.04,.54],[-3.86,-.66,5.63,.58],[-2.55,-.29,4.72,.66],
    [-1.6,-.07,3.44,.74],[-.56,0,2.19,.85],[.48,0,1.92,.94],[.72,0,1.56,.81]
  ],([x,y,d,h],j,N)=>{const [a,b]=rounded(j,N,h,d/2,.28);return [x,y+a,b]})

  // Two independent plug-in arm assemblies. All offsets remain in chair space.
  for(const sign of [-1,1]){
    const arm=sign===1 ? groups.right : groups.left
    const body=group(arm,'Armrest',sign*29.45)
    const arc=[
      [8.2,33.35,-.94,1.48,5.12,.39],[8.38,33.35,-.94,1.82,5.84,.42],
      [8.65,33.35,-.94,2.01,6.08,.44],[14,33.35,-.94,2.08,6.2,.48],
      [18.3,33.46,-.94,2.16,6.29,.49],[21,33.57,-.94,2.28,6.35,.51],
      [23.35,33.69,-.94,2.43,6.36,.53],[25,33.78,-.93,2.5,6.34,.54]
    ]
    // The elbow is swept normal to the curved centreline, avoiding pinches where
    // the horizontal support turns up into the telescoping column.
    for(let i=1;i<=14;i++){
      const t=i/14,a=t*pi/2
      arc.push([25+4.45*sin(a),33.78+3.71*(1-cos(a)),-.93+.85*t,
        2.5+1.45*t,6.34-.48*t,.54+.54*t,Math.atan2(3.71*sin(a),4.45*cos(a))])
    }
    arc.push([29.45,37.56,-.066,3.91,5.81,1.06,pi/2],[29.45,37.63,-.05,3.76,5.67,1.02,pi/2])
    loft(arm,mat.ivory,'Curved arm bracket',24,sign<0?arc.slice().reverse():arc,([x,y,z,h,d,r,t=0],j,N)=>{
      const [a,b]=rounded(j,N,h/2,d/2,r)
      return [sign*(x-a*sin(t)),y+a*cos(t),z+b]
    })
    for(const u of [12.25,17.05])fixing(arm,sign*u,34.29+(u-10)*.04,-.94,.86)
    const centre=y=>(y-38)*.251
    const column=(material,name,rows)=>shell(body,material,name,
      rows.map(([y,w,d,r,advance=0])=>[y,0,centre(y)+advance,w,d,r]),24)
    column(mat.seam,'Lower seam',[[37.56,3.54,5.54,1.09],[37.88,3.59,5.49,1.06]])
    column(satin,'Sleeve lip',[[37.62,3.56,5.53,1.04],[37.67,3.81,5.77,1.06],[37.76,3.81,5.77,1.06],[37.79,3.61,5.54,1.04]])
    column(mat.ivory,'Arm sleeve',[
      [37.77,3.63,5.53,1.04],[37.81,3.78,5.67,1.045],[37.96,3.93,5.83,1.06],
      [38.22,4,5.86,1.07],[39.94,4.04,5.93,1.09],[43.4,4.12,6.05,1.14],
      [48.3,4.21,6.13,1.16],[52.85,4.31,6.21,1.12],[55.1,4.36,6.29,1.08],
      [55.33,4.28,6.24,1.08],[55.43,4.1,6.08,1.06]
    ])
    column(mat.seam,'Upper seam',[[55.38,4.01,5.91,1],[55.73,4.05,5.98,1]])
    column(mat.ivory,'Flared pad mount',[
      [55.63,4.12,6.14,1],[55.72,4.29,6.3,1.04],[55.92,4.37,6.36,1.04],
      [57.3,4.45,6.57,1.2],[58.58,4.67,7.37,1.38,.14],[59.29,4.94,8.41,1.63,.43],
      [59.76,5.4,10.07,2.15,.85],[60.06,5.89,12.05,2.19,1.46],[60.37,6.13,13.61,2.41,1.93]
    ])
    for(const cy of [39.32,53.92]){
      const key=group(body,'Height button',sign*2.02,cy,centre(cy))
      key.rotation.x=Math.atan(.251)
      if(sign<0) key.rotation.y=pi
      function face(m,name,rows){
        loft(key,m,name,16,rows,([x,h,w,r],j,N)=>{
          const [a,b]=rounded(j,N,h*.5,w*.5,r);return [x,a,b]
        })
      }
      const delta=cy<45?-.055:.15
      key.position.x+=sign*delta
      face(mat.cream,'Key recess',[[-.14,2.64,2.26,.4],[.025,2.63,2.25,.4],[.057,2.53,2.13,.35]])
      face(mat.seam,'Key reveal',[[.034,2.45,2.08,.39],[.068,2.44,2.06,.37]])
      face(mat.ivory,'Key cap',[[.04,2.3,1.94,.32],[.093,2.31,1.93,.31],[.13,2.22,1.85,.27],[.143,2.05,1.67,.26]])
    }
    const inset=group(body,'Front key',0,54.04,centre(54.04)+3.12)
    inset.rotation.x=Math.atan(.251)
    for(const [m,profile] of [
      [mat.cream,[[-.14,1.21,2.34,.24],[.046,1.22,2.33,.24],[.064,1.1,2.19,.21]]],
      [mat.ivory,[[.04,.95,2.02,.2],[.122,.96,2,.21],[.145,.85,1.88,.19]]]
    ])loft(inset,m,'Press surface',16,profile,([z,w,h,r],j,N)=>[...rounded(j,N,w*.5,h*.5,r),z])
    const pad=group(body,'Arm cap',0,0,9)
    shell(pad,mat.cream,'Sliding cradle',[
      [60.12,0,-1.94,6.27,13.98,2.5],[60.24,0,-1.76,6.6,14.52,2.55],
      [60.56,0,-1.17,6.81,16.28,2.6],[60.74,0,-.9,6.92,16.8,2.59],
      [60.82,0,-.87,6.91,16.78,2.6]
    ],24)
    shell(pad,satin,'Cradle track',[[60.81,0,-.82,6.58,16.54,2.56],[61,0,-.72,6.61,16.72,2.54]],24)
    shell(pad,mat.ivory,'Arm pad pan',[
      [60.93,0,-.47,6.92,17.26,2.81],[61.08,0,-.31,7.49,18.9,3.19],
      [61.31,0,-.22,8.14,20.53,3.72],[61.47,0,-.13,8.57,21.62,3.98],
      [61.59,0,-.05,8.8,22.46,4.24],[61.75,0,0,9.04,22.78,4.32],
      [61.88,0,0,9.06,22.93,4.39],[62.21,0,0,8.54,22.26,4.18]
    ],32)
    // A bias-cut cover wraps the low waterfall nose. A soft groove appears just
    // above the welt rather than leaving a hard cut at the fabric-to-pan joint.
    function cover([y,hw,hd,p],j,N){
      const a=2*pi*j/N, v=cos(a), w=-sin(a)
      const signed=t=>Math.sign(t)*Math.pow(Math.abs(t),p)
      const z=hd*signed(w),x=hw*signed(v)*(1+.0026*z)
      const bend=.00325*z*z+.115*(z/13)**3
      const relief=.012*cos(8*a)*Math.min(1,hw/3)+.018*sin(5*a)*Math.min(1,hw/4)
      return [x,y-bend+relief,z]
    }
    function cap(name,m,rows,n=64){
      loft(pad,m,name,n,rows,cover,([x,y,z])=>[(x+.15*y)/10,(z+.8*x)/10])
    }
    cap('Folded fabric edge',mat.piping||mat.cream,[
      [61.91,4.36,11.51,.7],[61.985,4.62,12.02,.7],[62.04,4.78,12.24,.7],
      [62.13,4.87,12.37,.7],[62.235,4.86,12.38,.7],[62.305,4.79,12.33,.7],
      [62.36,4.63,12.18,.7]
    ])
    cap('Woven arm pad',mat.pad||mat.cloth,[
      [62.21,4.48,12.03,.7],[62.26,4.7,12.29,.7],[62.36,4.88,12.61,.7],
      [62.48,4.96,12.79,.7],[62.59,4.97,12.85,.7],[62.66,4.925,12.82,.7],
      [62.72,4.973,12.885,.7],[62.87,5.012,12.97,.7],[63.16,5.015,13,.7],
      [63.46,4.997,12.99,.7],[63.81,4.94,12.91,.7],[64.19,4.824,12.73,.71],
      [64.63,4.609,12.38,.72],[65.01,4.302,11.92,.74],[65.34,3.861,11.18,.76],
      [65.69,3.234,9.83,.78],[65.96,2.54,8.49,.8],[66.18,1.79,6.24,.82],
      [66.28,.97,3.62,.84],[66.32,.36,1.4,.85]
    ])
    const welt=Array.from({length:60},(_,i)=>cover([62.657,4.977,12.884,.7],i,60))
    const threadLine=new T.CatmullRomCurve3(welt.map(p=>new T.Vector3(...p)),true)
    kit.mesh(pad,new T.TubeGeometry(threadLine,132,.039,5,true),thread)
  }
}
