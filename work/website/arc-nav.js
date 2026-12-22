/* VELORA — a progressive enhancement of the existing four links. */
window.arcNav = (() => {
  const chevron = '<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1.4 1.7 6 6.2l4.6-4.5"/></svg>'
  const arrow = '<svg viewBox="0 0 20 14" aria-hidden="true"><path d="M1 7h17m-6-6 6 6-6 6"/></svg>'
  function branches(booking) {
    return {
      x1: ['X1   /   IVORY', [
        ['3D 结构拆解', '#x1/structure', 'p-side'],
        ['功能与材质', '#x1/features', 'touch'],
        ['尺寸与桌下适配', '#x1/fit', 'arm'],
        ['完整规格', '#x1/specs', 'p-front']
      ]],
      store: ['SHANGHAI', [
        ['浏览体验店', '#store', 'sh-0'],
        ...(booking ? [[booking.textContent.trim(), '#store/book', 'sh-1']] : []),
        ['到店前量尺寸', '#x1/fit', 'desk']
      ]],
      business: ['FOR TEAMS', [
        ['申请企业试用', '#business/apply', 'work'],
        ['经销合作', '#business/dealer', 'store'],
        ['下载规格单', 'assets/velora-x1-spec.pdf', 'p-side', true]
      ]]
    }
  }
  let cleanup
  function dispose() { cleanup?.(); cleanup = null }
  function mount(id) {
    dispose()
    const header = document.getElementById('navigation')
    const frame = header?.querySelector('.navframe')
    const rail = frame?.querySelector('nav')
    if (!rail) return
    const links = Array.from(rail.children)
    const right = frame.querySelector('.navRight')
    const logo = frame.querySelector('.logo')
    const desktop = matchMedia('(min-width:881px)')
    const ac = new AbortController()
    const on = (node, event, fn, options = {}) =>
      node.addEventListener(event, fn, {...options, signal:ac.signal})
    const data = branches(right.querySelector('.booklink[href="#store/book"]'))
    if (id === 'home' || id === 'store') {
      logo.querySelector('source')?.setAttribute('srcset', 'assets/logo-mini.svg')
      logo.querySelector('img').src = 'assets/logo.svg'
    }
    header.classList.add('arc-nav')
    rail.classList.add('an-rail')
    rail.id = 'an-main'
    const toggle = document.createElement('button')
    toggle.type = 'button'
    toggle.className = 'an-toggle'
    toggle.setAttribute('aria-controls', rail.id)
    toggle.innerHTML = '<i></i><i></i>'
    right.prepend(toggle)
    // The light copy is clipped to a moving, pill-shaped window. Even in
    // mid-transition, type remains light on green and dark on cream.
    const print = document.createElement('div')
    print.setAttribute('aria-hidden','true')
    print.className = 'an-print'
    const items = links.map(link => {
      const key = link.hash.slice(1)
      const branch = data[key]
      const unit = document.createElement('div')
      unit.className = 'an-item'
      rail.append(unit)
      link.classList.add('an-title')
      unit.append(link)
      let button, panel
      if (branch) {
        unit.classList.add('an-branch')
        button = document.createElement('button')
        button.type = 'button'
        button.className = 'an-caret'
        button.innerHTML = chevron
        button.setAttribute('aria-label', link.textContent + '子导航')
        button.setAttribute('aria-expanded','false')
        panel = document.createElement('div')
        panel.className = 'an-pop'
        panel.id = 'an-' + key
        panel.inert = true
        button.setAttribute('aria-controls', panel.id)
        unit.append(button, panel)
      }
      const shadow = document.createElement('div')
      shadow.className = unit.className
      shadow.innerHTML = '<span class="an-title"></span>' + (branch ? '<span class="an-caret">' + chevron + '</span>' : '')
      shadow.firstChild.dataset.label = link.textContent
      print.append(shadow)
      return {unit, link, button, panel, shadow, branch}
    })
    rail.append(print)
    const selected = items.find(t => t.link.hasAttribute('aria-current')) || items.find(t => t.link.hash === '#x1') || items[0]
    let active = selected, opened = null, delay = 0, raf = 0, ro, ready = 0
    let away = false, compact = false, parked = false, pivot = 0, moved = false
    // Replacing the header under a stationary cursor can generate a new
    // pointerenter. Wait for actual movement before reopening a preview.
    on(window,'pointermove',() => { moved = true },{passive:true,once:true})
    function measure() {
      if (!desktop.matches) return
      // Both rectangles share the translating rail, so its page offset cancels.
      const box = active.shadow
      print.style.setProperty('--an-l', box.offsetLeft + 'px')
      print.style.setProperty('--an-r', (print.clientWidth - box.offsetLeft - box.offsetWidth) + 'px')
      frame.style.setProperty('--an-to', (frame.clientWidth / 2 - right.offsetWidth - 32) + 'px')
    }
    function point(item) {
      if (active === item) return
      active = item
      measure()
    }
    function populate(item) {
      if (item.panel.firstChild) return
      const [tag, entries] = item.branch
      const gallery = entries.map((r,i) => '<img alt="" draggable="false" decoding="async" src="assets/' + r[2] + '.webp" class="an-pic an-' + r[2] + (i ? '' : ' an-lit') + '">').join('')
      const rows = entries.map(r => '<a href="' + r[1] + '"' + (r[3] ? ' download="维洛拉X1-企业试用规格单.pdf"' : '') + '>' + r[0] + arrow + '</a>').join('')
      item.panel.innerHTML = '<div class="an-pane"><div class="an-film" aria-hidden="true">' + gallery + '</div><div class="an-list"><small>' + tag + '</small>' + rows + '</div></div>'
      const pics = item.panel.querySelectorAll('img')
      const choices = [...item.panel.querySelectorAll('a')]
      choices.forEach((a,i) => {
        function show() { pics.forEach((img,j) => img.classList.toggle('an-lit',i===j)) }
        on(a,'pointerenter',show)
        on(a,'focus',show)
        on(a,'keydown',e => {
          let n
          if (e.key === 'ArrowDown') n = (i+1)%choices.length
          if (e.key === 'ArrowUp') n = i-1
          if (e.key === 'Home') n = 0
          if (e.key === 'End') n = choices.length-1
          if (n === undefined) return
          e.preventDefault()
          if (n < 0) item.button.focus()
          else choices[n].focus()
        })
      })
    }
    function close() {
      clearTimeout(delay)
      if (!opened) return
      opened.unit.classList.remove('an-open')
      opened.shadow.classList.remove('an-open')
      opened.panel.inert = true
      opened.button.setAttribute('aria-expanded','false')
      opened = null
    }
    function expand(item, focusFirst = false) {
      clearTimeout(delay)
      if (!item.panel || !desktop.matches || compact || parked) return
      if (opened !== item) {
        close()
        populate(item)
        point(item)
        opened = item
        item.panel.inert = false
        item.unit.classList.add('an-open')
        item.shadow.classList.add('an-open')
        item.button.setAttribute('aria-expanded','true')
      }
      if (focusFirst) item.panel.querySelector('a').focus({preventScroll:true})
    }
    function reset() { close(); point(selected) }
    for (const item of items) {
      const {unit, button, link} = item
      on(unit,'pointerenter',e => {
        if (e.pointerType === 'touch' || !desktop.matches || parked || compact) return
        clearTimeout(delay)
        point(item)
        if (!button) close()
        else if (opened !== item) delay = setTimeout(() => { if (moved) expand(item) },180)
      })
      on(unit,'focusin',() => {
        clearTimeout(delay)
        if (opened !== item) close()
        point(item)
      })
      on(unit,'keydown',e => {
        if (e.target !== link && e.target !== button) return
        if (e.key === 'ArrowDown' && button) {
          e.preventDefault()
          expand(item,true)
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          const i = items.indexOf(item)
          items[(i + (e.key === 'ArrowLeft' ? -1 : 1) + items.length) % items.length].link.focus()
        }
      })
      if (button) on(button,'click',() => opened === item ? close() : expand(item))
    }
    on(rail,'pointerleave',() => {
      clearTimeout(delay)
      if (rail.querySelector(':focus-visible')) return
      delay = setTimeout(reset,125)
    })
    on(rail,'focusout',e => { if (!rail.contains(e.relatedTarget)) reset() })
    on(document,'pointerdown',e => { if (!rail.contains(e.target)) reset() }, {passive:true})
    on(rail,'click',e => {
      const a = e.target.closest('a')
      if (!a) return
      if (opened?.panel.contains(a) && a.hasAttribute('download')) opened.button.focus({preventScroll:true})
      reset()
    })
    function fold(value) {
      if (value) reset()
      compact = value
      frame.classList.toggle('an-fold',value)
      rail.inert = value
      toggle.setAttribute('aria-expanded',String(!value))
      toggle.setAttribute('aria-label',value ? '展开主导航' : '收起主导航')
    }
    on(toggle,'click',e => {
      fold(!compact)
      pivot = scrollY
      if (!compact && !e.detail) selected.link.focus({preventScroll:true})
    })
    on(document,'keydown',e => {
      if (e.key !== 'Escape' || !desktop.matches || document.querySelector('dialog[open]')) return
      if (opened) {
        const back = opened.button
        const focus = rail.contains(document.activeElement)
        reset()
        if (focus) back.focus({preventScroll:true})
      } else if (away && !compact && !parked) {
        fold(true)
        toggle.focus({preventScroll:true})
      } else reset()
    })
    function update() {
      raf = 0
      const wide = desktop.matches, y = Math.max(0,scrollY)
      const afloat = wide && y > (away ? 42 : 92)
      // The X1 sticky chapter index and its scroll-scrubbed 3D stage own
      // the viewport from here. Never create a second scroll container.
      const dock = wide && id === 'x1' && document.querySelector('.xp-nav')
      const below = !!dock && dock.getBoundingClientRect().top < frame.offsetHeight + 16
      if (parked !== below) {
        parked = below
        if (parked) reset()
        frame.classList.toggle('an-park',parked)
      }
      if (away !== afloat) {
        away = afloat
        frame.classList.toggle('an-away',away)
        fold(away && !rail.querySelector(':focus-visible'))
        pivot = y
      }
      if (!away || parked) { pivot = y; return }
      if (Math.abs(y-pivot) < 16) return
      const down = y > pivot
      pivot = y
      if (compact !== down && !rail.querySelector(':focus-visible')) fold(down)
    }
    function schedule() { if (!raf) raf = requestAnimationFrame(update) }
    function resize() { measure(); schedule() }
    on(window,'scroll',schedule,{passive:true})
    on(window,'resize',resize)
    on(desktop,'change',() => {reset();resize()})
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(measure)
      ro.observe(rail)
      ro.observe(frame)
    }
    fold(false)
    resize()
    ready = requestAnimationFrame(() => frame.classList.add('an-ready'))
    cleanup = () => {
      ac.abort()
      clearTimeout(delay)
      cancelAnimationFrame(raf)
      cancelAnimationFrame(ready)
      ro?.disconnect()
      header.classList.remove('arc-nav')
      frame.classList.remove('an-ready','an-away','an-fold','an-park')
      frame.style.removeProperty('--an-to')
      rail.classList.remove('an-rail')
      rail.inert = false
      rail.removeAttribute('id')
      links.forEach(a=>a.classList.remove('an-title'))
      rail.replaceChildren(...links)
      toggle.remove()
    }
  }
  return {mount,dispose}
})()
