/* VELORA X1 / film entry — no preloading, no automatic audio on scroll. */
window.veloraFilm=(()=>{
  'use strict'
  const play='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 2.6 15.4 9 4 15.4Z"/></svg>'
  const entrance=extra=>{
    const b=document.createElement('button')
    b.className='vf-open '+extra
    b.type='button'
    b.setAttribute('aria-haspopup','dialog')
    b.setAttribute('aria-label','观看 X1 短片，24 秒')
    b.innerHTML=play+'<span>观看短片</span><small>00:24</small>'
    b.addEventListener('click',()=>open(b))
    return b
  }
  let deck=null,launch,mark,savedVersion='foley',closeCurrent
  function sync(stage,u,cur,w,h){
    if(deck!==stage){
      deck=stage
      launch=entrance('vf-intro')
      stage.querySelector('.arc-gate').append(launch)
      mark=entrance('vf-promo')
      stage.append(mark)
    }
    const ready=cur===0&&u>=.303&&u<.473
    if(mark.classList.contains('vf-on')!==ready){
      mark.classList.toggle('vf-on',ready)
      mark.inert=!ready
    }
    const portrait=w<=720||w/h<1.25
    mark.classList.toggle('vf-portrait',portrait)
    if(!portrait)mark.style.setProperty('--film-y',(h*.49+Math.min(w*.159,h*.269)*.70+h*.031).toFixed(1)+'px')
  }
  function open(trigger){
    closeCurrent?.()
    const y=window.scrollY
    const ctrl=new AbortController()
    const listen=(obj,event,fn)=>obj.addEventListener(event,fn,{signal:ctrl.signal})
    const theater=document.createElement('dialog')
    theater.className='vf-player'
    theater.setAttribute('aria-labelledby','vf-name')
    theater.innerHTML=`
    <div class="vf-head">
      <img src="assets/light.svg" alt="维洛拉 VELORA">
      <h2 id="vf-name">承弧<span>·</span>翻过这一页</h2>
      <button type="button" class="vf-close" aria-label="关闭影片" autofocus><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3 17 17M17 3 3 17"/></svg></button>
    </div>
    <div class="vf-screen"><video aria-label="维洛拉 X1 产品短片" controls playsinline preload="none" poster="assets/arc.webp"></video></div>
    <div class="vf-foot">
      <div class="vf-audio" role="group" aria-label="影片音轨">
        <button type="button" data-vf="voice">中文配音</button>
        <button type="button" data-vf="foley">纯拟音</button>
      </div>
      <button type="button" class="vf-again" aria-label="重播影片"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8.25 8.25 0 1 1 1.5 7M3.5 4.5v6h6"/></svg>重播</button>
      <a class="vf-go" href="#x1">探索 X1 <span>↗</span></a>
    </div>
    <div class="vf-note" role="status" hidden></div>`
    const video=theater.querySelector('video')
    const note=theater.querySelector('.vf-note')
    const options=theater.querySelectorAll('[data-vf]')
    let version='',token=0,done=false
    const text=video.addTextTrack('captions','简体中文','zh-CN')
    text.mode='hidden'
    if(window.VTTCue)for(const [a,b,label] of [[3.48,5.23,'维洛拉 X1'],[12.25,14.10,'落下最后一笔'],[16.51,17.94,'翻过这一页'],[20.49,21.97,'身体的弧度'],[22.09,23.7,'设计的尺度']]){
      text.addCue(new VTTCue(a,b,label))
    }
    const run=()=>video.play().catch(e=>{
      if(!done&&e.name==='NotAllowedError'){
        note.textContent='请点按画面上的播放键。';note.hidden=false
      }
    })
    function select(v){
      if(version===v&&!video.error)return
      const start=video.ended?0:video.currentTime||0
      const resume=!version||!video.paused||video.ended
      const current=++token
      savedVersion=version=v
      note.hidden=true
      for(const opt of options)opt.setAttribute('aria-pressed',String(opt.dataset.vf===v))
      video.onloadedmetadata=()=>{
        if(current===token&&!done&&start>0)video.currentTime=Math.min(start,video.duration-.025)
      }
      video.preload='metadata'
      video.src='assets/film-'+v+'.mp4'
      if(resume)run()
    }
    function exit(navigate=false){
      if(done)return
      done=true;token++;ctrl.abort();closeCurrent=null
      video.pause();video.removeAttribute('src');video.load()
      theater.close();theater.remove()
      document.documentElement.classList.remove('vf-lock')
      if(!navigate){
        window.scrollTo({top:y,behavior:'instant'})
        if(trigger.isConnected&&!trigger.inert)trigger.focus({preventScroll:true})
      }
    }
    closeCurrent=exit
    listen(theater.querySelector('.vf-close'),'click',()=>exit())
    listen(theater,'cancel',e=>{e.preventDefault();exit()})
    listen(theater,'click',e=>{
      if(e.target!==theater)return
      const r=theater.getBoundingClientRect()
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)exit()
    })
    listen(theater.querySelector('.vf-again'),'click',()=>{
      if(video.error)select(version)
      else{video.currentTime=0;run()}
    })
    listen(theater.querySelector('.vf-go'),'click',e=>{
      if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)exit(true)
    })
    for(const opt of options)listen(opt,'click',()=>select(opt.dataset.vf))
    listen(video,'playing',()=>{note.hidden=true})
    listen(video,'error',()=>{
      note.textContent='未载入影片，请检查本地视频文件或切换音轨。';note.hidden=false
    })
    listen(window,'hashchange',()=>exit(true))
    document.documentElement.classList.add('vf-lock')
    document.body.append(theater);theater.showModal();select(savedVersion)
  }
  return {sync}
})()

