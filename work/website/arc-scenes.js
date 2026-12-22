/* VELORA / inner scenes. The existing pages own routes, selections and form state. */
window.arcScenes=(()=>{
  'use strict'
  let release
  function dispose(){release?.();release=null}
  function mount(id,sub){
    dispose()
    if(id!=='x1')return
    const root=document.getElementById('main'),q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
    const ctrl=new AbortController(),cleanups=[]
    const listen=(el,name,fn,options={})=>el.addEventListener(name,fn,{...options,signal:ctrl.signal})
    const add=(parent,child)=>{parent.append(child);cleanups.push(()=>child.remove());return child}
    const gs=window.gsap,st=window.ScrollTrigger
    let motion
    release=()=>{ctrl.abort();motion?.revert();cleanups.reverse().forEach(fn=>fn())}
    if(id==='x1')setupDiagram()
    if(gs&&st){
      gs.registerPlugin(st)
      motion=gs.matchMedia()
      motion.add('(prefers-reduced-motion: no-preference)',()=>{
        const scrub=(trigger,start,end)=>({trigger,start,end,scrub:.38,invalidateOnRefresh:true})
        const enter=trigger=>({trigger,start:'top 93%',once:true})
        if(id==='x1'){
          if(!sub||sub==='overview')gs.fromTo(q('.xp-gallery'),{
            clipPath:'inset(6% 10% 6% 10% round 48%)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'power3.inOut',duration:.95,clearProps:'clipPath'})
          gs.from(all('.arc-knob'),{opacity:0,stagger:.12,duration:.45,delay:.31,
            clearProps:'opacity',scrollTrigger:enter(q('.xp-sketch'))})
          gs.from(all('.xp-spec dl>div'),{x:16,opacity:.3,stagger:.045,duration:.62,clearProps:'opacity,transform',
            ease:'power3.out',scrollTrigger:enter(q('.xp-spec dl'))})
          gs.fromTo(q('.xp-life'),{clipPath:'inset(0 6% 0 6% round 74px)'},{
            clipPath:'inset(0 0% 0 0% round 0px)',ease:'sine.inOut',
            scrollTrigger:scrub(q('.xp-life'),'top bottom','top 25%')})
        }
      })
    }
    function setupDiagram(){
      const svg=q('.xp-blueprint'),figure=q('.xp-sketch'),form=q('#measure'),input=q('#clearance')
      const seat=q('#seat-range'),arm=q('#arm-range'),desk=q('.desk-drawing'),result=q('#fitresult')
      if(!svg||!form||!seat||!arm||!figure||!input||!result||!desk)return
      const ns='http://www.w3.org/2000/svg'
      const makeGroup=className=>{
        const el=document.createElementNS(ns,'g')
        el.setAttribute('class',className)
        return el
      }
      // Separate horizontal travel from the original SVG's vertical seat and arm adjustment.
      const carrier=makeGroup('arc-carrier'),armArt=q('#xarm'),seatArt=q('#xseat'),base=q('#xbase')
      svg.insertBefore(carrier,armArt)
      carrier.append(armArt,seatArt,base)
      cleanups.push(()=>{carrier.replaceWith(armArt,seatArt,base);svg.classList.remove('arc-pushed','arc-blocked')})
      const controls=add(figure,document.createElement('div'))
      controls.className='arc-fit-tools'
      controls.innerHTML='<div role="group" aria-label="试一试桌下净高示例">'+[60,72,80].map(n=>
        '<button type="button" data-gap="'+n+'" aria-label="用桌下净高 '+n+' 厘米演示" aria-pressed="false">'+n+' cm</button>'
      ).join('')+'</div><button type="button" class="arc-roll" aria-pressed="false">模拟推入</button>'
      const move=controls.querySelector('.arc-roll')
      const badge=add(figure,document.createElement('span'))
      badge.className='arc-fit-gap'
      badge.setAttribute('aria-hidden','true')
      const note=figure.querySelector('figcaption')
      const hint=document.createElement('span')
      hint.className='arc-fit-hint'
      note.prepend(hint)
      cleanups.push(()=>hint.remove())
      let pushed=false,drag=null
      function showPush(yes){
        pushed=yes
        hint.textContent=pushed?'请另核对桌腿间距、深度与横梁位置。':'上下拖动圆点，或选择桌下净高试推。'
        const h=Number(input.value),seatLow=h<=Number(seat.value),blocked=h<=Number(arm.value)
        const offset=seatLow?40:blocked?112:395
        carrier.style.setProperty('--arc-travel',offset+'px')
        svg.classList.toggle('arc-blocked',pushed&&blocked)
        svg.classList.toggle('arc-pushed',pushed)
        move.textContent=pushed?'拉回椅子':'模拟推入'
        move.setAttribute('aria-pressed',String(pushed))
        badge.hidden=!pushed
        if(pushed){
          const delta=Number(Math.abs(h-Number(arm.value)).toFixed(2))
          badge.dataset.warn=String(blocked)
          badge.dataset.high=String(h>=90)
          badge.textContent=seatLow?'座面受阻':delta===0?'扶手无余量':(blocked?'扶手高出 ':'扶手余量 ')+delta+' cm'
        }
      }
      function sync(auto=false){
        const h=Number(input.value)
        const measured=!!result.dataset.state&&input.getAttribute('aria-invalid')!=='true'
        const valid=measured&&h>=47&&h<=115&&desk.style.visibility==='visible'
        for(const button of controls.querySelectorAll('[data-gap]')){
          button.setAttribute('aria-pressed',String(valid&&Number(button.dataset.gap)===h))
        }
        move.disabled=!valid
        move.title=valid?'仅演示高度关系':'先选一个净高示例，或输入 47 至 115 厘米的净高并对照尺寸'
        showPush(auto&&valid)
      }
      listen(controls,'click',e=>{
        const target=e.target.closest('button')
        if(!target)return
        if(target===move){showPush(!pushed);return}
        input.value=target.dataset.gap
        input.dispatchEvent(new Event('input',{bubbles:true}))
        form.requestSubmit()
      })
      listen(form,'submit',()=>sync(true))
      listen(input,'input',()=>sync())
      sync()
      // Both touch and mouse operate the original ranges, so all labels, checks
      // and the drawing itself use exactly the same source of truth.
      const knobs=[]
      for(const [range,x,y] of [[arm,318,563],[seat,552,763]]){
        const knob=add(svg,makeGroup('arc-knob'))
        knob.setAttribute('aria-hidden','true')
        knob.innerHTML='<circle r="24" fill="transparent"/><circle class="arc-orbit" r="19"/><circle class="arc-knob-ink" r="14"/><path d="M-4 -3L0 -7L4 -3M-4 3L0 7L4 3"/>'
        const position=()=>{
          const size=Math.min(svg.clientWidth,svg.clientHeight)||380
          const scale=1430/size*(size<340 ? .87 : 1)
          knob.setAttribute('transform','translate('+x+' '+(y-(range.value-range.min)*10)+') scale('+scale+')')
        }
        knobs.push(position)
        listen(knob,'pointerdown',e=>{
          if(drag||e.button!==0||pushed)return
          e.preventDefault()
          drag={id:e.pointerId,y:e.clientY,v:Number(range.value)}
          knob.setPointerCapture(e.pointerId)
          knob.classList.add('arc-drag')
          range.dispatchEvent(new Event('input',{bubbles:true}))
        })
        listen(knob,'pointermove',e=>{
          if(!drag||e.pointerId!==drag.id)return
          const p=(drag.y-e.clientY)/Math.max(5,Math.min(svg.clientWidth,svg.clientHeight)/143)
          const v=Math.max(+range.min,Math.min(+range.max,Math.round(drag.v+p)))
          if(v!==Number(range.value)){
            range.value=String(v)
            range.dispatchEvent(new Event('input',{bubbles:true}))
          }
        })
        const finish=e=>{
          if(!drag||drag.id!==e.pointerId)return
          knob.classList.remove('arc-drag')
          drag=null
          range.dispatchEvent(new Event('change',{bubbles:true}))
        }
        for(const event of ['pointerup','lostpointercapture','pointercancel'])listen(knob,event,finish)
        listen(range,'input',()=>{position();sync()})
        listen(range,'focus',()=>sync())
        listen(range,'pointerdown',()=>sync())
        position()
      }
      const sizeKnobs=()=>knobs.forEach(fn=>fn())
      if('ResizeObserver'in window){
        const observer=new ResizeObserver(sizeKnobs)
        observer.observe(svg);cleanups.push(()=>observer.disconnect())
      }else listen(window,'resize',sizeKnobs,{passive:true})
    }
  }
  return {mount,dispose}
})()
