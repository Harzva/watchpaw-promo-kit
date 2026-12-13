// Offline interaction sample. No sender, model, persistence, pet record or account access.
(() => {
  'use strict'
  const el=id=>document.getElementById(id)
  const canvas=el('sky'), hits=el('hits'), input=el('draft'), sample=el('sample')
  const dialog=el('questions'), list=el('list'), clear=el('clear'), status=el('status')
  const data=window.WATCHPAW_QUESTIONS, orbit=data.slice(0,12)
  const byId=new Map(data.map(row=>[row.id,row]))
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  const buttons=new Map()
  let scene=null, active=null, inserted='', selecting=false, composing=false, timer=0
  function announce(text) { status.textContent=text }
  function preview(item, glow=false) {
    if (!item) return
    active=item
    sample.dataset.idea=item.id
    sample.setAttribute('aria-label','填入问题，'+item.prompt)
    sample.style.setProperty('--accent',item.accent)
    const image=el('sampleIcon')
    image.src=item.iconSrc
    image.hidden=false
    image.onerror=()=>{image.hidden=true}
    el('label').textContent=item.prompt
    clearTimeout(timer)
    sample.classList.toggle('glow',glow)
    if (glow) timer=setTimeout(()=>sample.classList.remove('glow'),1450)
  }
  function sync(){
    const focused=document.activeElement
    scene?.setFocused(dialog.open || composing || Boolean(input.value) || focused===input ||
      buttons.size>0 && hits.contains(focused) || focused===sample || selecting)
    clear.disabled=!input.value
    input.style.height='auto'
    input.style.height=Math.min(input.scrollHeight,112)+'px'
  }
  function replace(text){
    if(composing) return false
    const old=input.value, start=input.selectionStart,end=input.selectionEnd,dir=input.selectionDirection
    if(old && old!==text && (!text || old!==inserted)) {
      const ok=confirm(text?'用这个问题替换当前草稿？':'清空当前草稿？')
      if(!ok || old!==input.value){
        if(dialog.open)dialog.close()
        input.focus({preventScroll:true})
        if(old===input.value) input.setSelectionRange(start,end,dir)
        return false
      }
    }
    if(dialog.open)dialog.close()
    // In the app this is chooseSuggestion(text), never a second composer.
    input.value=text
    inserted=text
    input.focus({preventScroll:true})
    input.setSelectionRange(text.length,text.length)
    sync()
    announce(text?'已填入草稿，尚未发送。':'草稿已清空。')
    return true
  }
  function choose(item) {
    if(!item || !replace(item.prompt))return
    preview(item,true)
    scene?.highlight(item.id)
  }
  function buttonFor(item) {
    const button=document.createElement('button')
    button.type='button'
    button.setAttribute('aria-label',item.app+'，'+item.prompt)
    button.dataset.idea=item.id
    button.style.cssText='pointer-events:none;position:absolute;left:0;top:0;display:block;width:44px;height:44px;padding:0;background:transparent;border:0;border-radius:14px'
    button.addEventListener('focus',()=>{preview(item,true);sync()})
    button.addEventListener('click',()=>choose(item))
    hits.append(button)
    buttons.set(item.id,button)
  }
  for(const item of orbit)buttonFor(item)
  function position(points) {
    for(const {id,x,y,z} of points) {
      const button=buttons.get(id)
      button.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%)'
      button.style.zIndex=String(Math.round(100+z*100))
    }
  }
  function begin(){
    if(scene || !window.createMikaNebula)return
    try {
      scene=window.createMikaNebula(canvas,orbit,{
        desktopScale:1.25, reduced:media.matches, featured:['water','weight','care'],onProject:position,
        onArrive(id) {
          if(input.value || dialog.open || composing || hits.contains(document.activeElement))return
          preview(byId.get(id),true)
        }
      })
      sync()
    } catch {
      hits.hidden=true
      el('stage').hidden=true
      announce('星云加载失败，仍可从问题列表选择。')
    }
  }
  function pickAt(event){
    const rect=canvas.getBoundingClientRect()
    return scene?.hit(event.clientX-rect.left,event.clientY-rect.top)
  }
  canvas.addEventListener('pointermove',ev=>{
    if(ev.pointerType==='mouse')canvas.style.cursor=pickAt(ev)?'pointer':'default'
  })
  canvas.addEventListener('pointerdown',()=>{selecting=true;sync()})
  document.addEventListener('pointerup',()=>{selecting=false;sync()})
  document.addEventListener('pointercancel',()=>{selecting=false;sync()})
  canvas.addEventListener('click',ev=>choose(byId.get(pickAt(ev))))
  sample.addEventListener('click',()=>choose(active))
  input.addEventListener('input',()=>{inserted='';sync()})
  input.addEventListener('compositionstart',()=>{composing=true;sync()})
  input.addEventListener('compositionend',()=>{composing=false;sync()})
  document.addEventListener('focusin',sync)
  document.addEventListener('focusout',()=>queueMicrotask(sync))
  document.addEventListener('keydown',ev=>{
    if(ev.isComposing || composing)return
    if(ev.key==='Escape' && hits.contains(document.activeElement)) input.focus()
  })
  clear.addEventListener('click',()=>{ if(replace('')){input.blur();sync()} })
  const search=document.createElement('input')
  search.type='search'
  search.placeholder='搜索 '+data.reduce((n,item)=>n+item.questions.length,0)+' 个问题'
  search.setAttribute('aria-label','搜索照护问题')
  list.append(search)
  const entries=[]
  for(const item of data)for(const question of item.questions) {
    const row=document.createElement('button'), img=document.createElement('img'), text=document.createElement('span')
    row.type='button'
    row.dataset.idea=item.id
    img.alt=''
    img.src=item.iconSrc
    text.textContent=question.zh
    row.append(img,text)
    row.addEventListener('click',()=>choose({...item,prompt:question.zh}))
    list.append(row)
    entries.push([row,item.app+' '+question.zh])
  }
  function filter(){
    const q=search.value.trim()
    let count=0
    for(const [row,text] of entries) {
      const match=text.includes(q)
      row.style.display=match?'':'none'
      if(match)count++
    }
    el('empty').textContent='没有找到匹配的问题'
    el('empty').style.display=count?'none':'block'
  }
  search.addEventListener('input',filter)
  el('all').addEventListener('click',()=>{
    search.value='';filter()
    dialog.showModal();dialog.scrollTop=0;sync()
  })
  el('close').addEventListener('click',()=>dialog.close())
  dialog.addEventListener('close',sync)
  media.addEventListener('change',()=>scene?.setReduced(media.matches))
  window.addEventListener('pagehide',()=>{clearTimeout(timer);scene?.destroy();scene=null})
  window.addEventListener('pageshow',begin)
  preview(orbit[0])
  begin()
})()
