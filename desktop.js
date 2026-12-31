'use strict'
const panes = new Map()
let layer = 20
function button(parent,label,action,title=label){
  const b=document.createElement('button')
  b.textContent=label
  b.title=title
  b.setAttribute('aria-label',title)
  b.onclick=action
  parent.append(b)
  return b
}
function raise(w){
  for(const p of panes.values()){
    p.classList.toggle('front',p===w)
    p.tab.classList.toggle('active',p===w)
  }
  w.style.zIndex=++layer
}
function place(w,x,y){
  w.style.inset='auto'
  w.style.left=Math.max(0,Math.min(innerWidth-w.offsetWidth,x))+'px'
  w.style.top=Math.max(0,Math.min(innerHeight-165,y))+'px'
}
function snap(w,right){
  if(innerWidth<681)return
  w.classList.remove('full')
  w.style.width='49vw'
  w.style.height='calc(100dvh - 125px)'
  place(w,right?innerWidth/2+3:4,8)
}
async function reopen(file){
  let project
  try{
    if(file.blob.size>16*1024*1024)throw Error()
    project=JSON.parse(await file.blob.text())
    if(project?.format!=='OpenDesk'||project.version!==1||![1,2,4].includes(project.app)||
      typeof project.name!=='string'||project.name.length>80||!project.data||typeof project.data!=='object')throw Error()
  }catch{
    alert('Cannot open this project. Choose an OpenDesk v1 file up to 16 MB.')
    return
  }
  launch(project.app,project)
}
function launch(i,project=null){
  if(project&&panes.has(i)){
    if(!confirm('Replace the open '+apps[i][0]+' window? Save unsaved work first.'))return
    const old=panes.get(i)
    old.unmount?.()
    old.remove()
    old.tab.remove()
    panes.delete(i)
  }
  closeMenu()
  $('#context').hidden=true
  if(panes.has(i)){
    const w=panes.get(i)
    if(!w.open)w.show()
    raise(w)
    return
  }
  const w=document.createElement('dialog')
  const title=apps[i][0]
  w.setAttribute('aria-label',title)
  w.innerHTML='<div class="bar"><strong></strong></div><div class="content"></div>'
  const bar=w.firstChild, body=w.lastChild
  bar.firstChild.textContent=title
  w.tab=button($('#tray'),title,()=>launch(i),'Restore '+title)
  panes.set(i,w)
  document.body.append(w)
  button(bar,'◧',()=>snap(w,false),'Snap left').className='snap'
  button(bar,'◨',()=>snap(w,true),'Snap right').className='snap'
  button(bar,'−',()=>{w.close();w.tab.classList.remove('active')},'Minimize')
  button(bar,'□',()=>w.classList.toggle('full'),'Maximize or restore')
  button(bar,'×',()=>{
    if(w.unmount&&!confirm('Close this studio? Unsaved work will be lost.'))return
    w.unmount?.();w.close();w.remove();w.tab.remove();panes.delete(i)},'Close')
  w.onpointerdown=()=>raise(w)
  w.onfocusin=()=>raise(w)
  let drag
  bar.onpointerdown=e=>{
    if(e.target.closest('button')||w.classList.contains('full'))return
    drag=[e.clientX-w.offsetLeft,e.clientY-w.offsetTop]
    bar.setPointerCapture(e.pointerId)
  }
  bar.onpointermove=e=>{if(drag)place(w,e.clientX-drag[0],e.clientY-drag[1])}
  bar.onpointerup=e=>{
    if(drag&&(e.clientX<14||e.clientX>innerWidth-14))snap(w,e.clientX>14)
    drag=null
  }
  bar.onlostpointercapture=()=>drag=null
  if(i===0)editor(body)
  else if(i>=1&&i<=6){
    w.style.width='min(850px,95vw)'
    body.classList.add('studio')
    body.textContent='Opening studio…'
    import('./studios/apps.js?v=4').then(({mount})=>{
      if(w.isConnected){body.replaceChildren();w.unmount=mount(body,i,project)}
    }).catch(()=>body.textContent='Studio could not load. Check your connection and reload.')
  }
  else if(i===9)game(body)
  else if(i===13||i===14)files(body,i===14)
  else if(i===15)appearance(body)
  else if(i>=10)body.innerHTML='<p>Choose '+title+' on the original Toolbox site.</p><a href="https://pchandv.github.io/toolbox/" target="_blank" rel="noopener">Open Toolbox ↗</a>'
  else body.textContent=apps[i][2]+'. Planned application · Preview only.'
  w.show()
  w.style.margin='0'
  const offset=(panes.size-1)%5*32
  place(w,(innerWidth-w.offsetWidth)/2+offset,Math.min(90+offset,Math.max(5,innerHeight-w.offsetHeight-120)))
  raise(w)
}
window.addEventListener('resize',()=>{
  for(const w of panes.values())if(w.open&&!w.classList.contains('full'))place(w,w.offsetLeft,w.offsetTop)
})
function game(body){
  body.replaceChildren()
  const turn=document.createElement('p'),board=document.createElement('div')
  turn.textContent='X plays first'
  board.style='display:grid;grid-template-columns:repeat(3,1fr)'
  body.append(turn,board)
  const cells=Array(9).fill('')
  let player='X',done=false
  cells.forEach((_,j)=>{
    const b=button(board,'',()=>{
      if(done||cells[j])return
      b.textContent=cells[j]=player
      done=['012','345','678','036','147','258','048','246'].some(s=>[...s].every(k=>cells[k]===player))
      turn.textContent=done?player+' wins':cells.includes('')?(player=player==='X'?'O':'X')+' to play':'Draw'
    },'Cell '+(j+1))
    b.style='height:72px;font-size:26px'
  })
  button(body,'Restart',()=>game(body))
}
// Local copies only. Never request access to the host file system.
function storeFile(action){
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open('opendesk.files',1)
    open.onupgradeneeded=()=>open.result.createObjectStore('files',{keyPath:'id',autoIncrement:true})
    open.onerror=()=>reject(open.error)
    open.onsuccess=()=>{
      const db=open.result,tx=db.transaction('files','readwrite')
      let req
      try{req=action(tx.objectStore('files'))}catch(e){db.close();reject(e);return}
      tx.oncomplete=()=>{db.close();resolve(req.result)}
      tx.onabort=()=>{db.close();reject(tx.error)}
    }
  })
}
async function modify(action){
  try{
    await storeFile(action)
    for(const i of [13,14])panes.get(i)?.refresh()
    return true
  }catch{alert('Storage unavailable or full. Download important files to keep a copy.');return false}
}
function editor(body){
  body.innerHTML='<input aria-label="File name" value="Note.txt"><textarea aria-label="Note" placeholder="Start typing…"></textarea><p>Save a copy before leaving this page.</p>'
  const [name,area,status]=body.children
  area.value=note
  area.oninput=()=>{note=area.value;status.textContent='Unsaved changes'}
  button(body,'Save copy',async()=>{
    const value=area.value
    if(await modify(s=>s.add({name:name.value.trim()||'Note.txt',blob:new Blob([value],{type:'text/plain'}),bin:false}))&&area.value===value)status.textContent='Copy saved in File Explorer'
  })
  button(body,'Download .txt',()=>download(note,name.value||'Note.txt'))
}
function download(data,name){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(typeof data==='string'?new Blob([data],{type:'text/plain'}):data)
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function files(body,bin){
  const w=body.parentNode
  body.innerHTML='<p>Open .odesk projects here. Download a backup before clearing browser data.</p>'
  if(!bin){
    const field=document.createElement('input')
    field.type='file'
    field.multiple=true
    field.setAttribute('aria-label','Import files')
    field.onchange=async()=>{
      for(const f of Array.from(field.files))await modify(s=>s.add({name:f.name,blob:f,bin:false}))
      field.value=''
    }
    body.append(field)
  }
  button(body,bin?'File Explorer':'Recycle Bin',()=>launch(bin?13:14))
  const list=document.createElement('div')
  body.append(list)
  w.refresh=async()=>{
    try{
      const rows=(await storeFile(s=>s.getAll())).filter(f=>f.bin===bin).reverse()
      list.textContent=rows.length?'':bin?'Recycle Bin is empty.':'No files yet.'
      for(const f of rows){
        const row=document.createElement('div'),label=document.createElement('b')
        row.className='file'
        label.textContent=f.name+' · '+f.blob.size+ ' bytes'+(f.saved?' · '+new Date(f.saved).toLocaleString():'')
        row.append(label)
        list.append(row)
        if(!bin){
          if(/\.odesk$/i.test(f.name))button(row,'Open project',()=>reopen(f))
          button(row,'Download',()=>download(f.blob,f.name))
          if(/\.txt$/i.test(f.name)&&f.blob.size<2000000)button(row,'Open in Notepad',async()=>{
            const value=await f.blob.text()
            if(note&&note!==value&&!confirm('Replace the current Notepad draft?'))return
            launch(0)
            const editor=panes.get(0)
            editor.querySelector('input').value=f.name
            editor.querySelector('textarea').value=note=value
            editor.querySelector('p').textContent='Save edits as a new copy.'
          })
        }
        button(row,bin?'Restore':'Move to bin',()=>modify(s=>s.put({...f,bin:!bin})))
        if(bin)button(row,'Delete forever',()=>{
          if(confirm('Permanently remove this browser copy of '+f.name+'?'))modify(s=>s.delete(f.id))
        })
      }
    }catch{list.textContent='Browser storage is unavailable.'}
  }
  w.refresh()
}
const walls={Coast:'',Aurora:'radial-gradient(ellipse at 75% 100%,#bf689e,transparent 55%),linear-gradient(125deg,#101738,#5d418b)',Forest:'linear-gradient(145deg,#0c302f,#16716c 65%,#497e54)',Dusk:'linear-gradient(130deg,#2e274f,#984758 67%,#b46837)'}
function setWall(name){
  document.body.toggleAttribute('data-wall',!!walls[name])
  document.body.style.setProperty('--wall',walls[name]||'')
  pref('wall',name)
}
function setTheme(name){document.body.dataset.theme=name;pref('theme',name)}
function appearance(body){
  body.innerHTML='<h3>Colour theme</h3>'
  button(body,'Light',()=>setTheme('light'))
  button(body,'Night',()=>setTheme('night'))
  body.insertAdjacentHTML('beforeend','<h3>Desktop wallpaper</h3><p>Applies to Dock and Taskbar layouts.</p>')
  for(const [name,background] of Object.entries(walls)){
    const b=button(body,name,()=>setWall(name))
    b.className='swatch'
    b.style.background=background||'linear-gradient(135deg,#103449,#4da69f,#ef906f)'
  }
}
setWall(readPref('wall','Coast'))
setTheme(readPref('theme','light'))
const contextBox=$('#context')
for(const i of [0,13,14,15])button(contextBox,apps[i][0],()=>launch(i))
document.addEventListener('contextmenu',e=>{
  if(e.target.closest('dialog,input,button,a,nav'))return
  e.preventDefault()
  closeMenu()
  contextBox.hidden=false
  contextBox.style.left=Math.max(0,Math.min(e.clientX,innerWidth-contextBox.offsetWidth))+'px'
  contextBox.style.top=Math.max(0,Math.min(e.clientY,innerHeight-contextBox.offsetHeight))+'px'
})
document.addEventListener('pointerdown',e=>{if(!contextBox.contains(e.target))contextBox.hidden=true})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){contextBox.hidden=true;closeMenu()}
})
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(console.warn)
