const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const paths={
 git:'M9 22v-4c-4 1-4-2-6-2m12 6v-4a4 4 0 0 0-1-3c4-.5 7-2 7-7a6 6 0 0 0-1.5-4A5 5 0 0 0 19 1s-2 0-4 1.5a14 14 0 0 0-6 0C7 1 5 1 5 1a5 5 0 0 0-.5 3A6 6 0 0 0 3 8c0 5 3 6.5 7 7a4 4 0 0 0-1 3',
 ext:'M6 18 18 6M6 6h12v12',down:'M12 3v18m-7-7 7 7 7-7',up:'M12 21V3m-7 7 7-7 7 7',
 menu:'M3 7h18M3 17h18',book:'M12 6C9 4 5 4 2 5v14q5-1.5 10 1 5-2.5 10-1V5c-3-1-7-1-10 1v14',
 uni:'M2 8 12 3l10 5H2Zm3 3v7m5-7v7m4-7v7m5-7v7M2 21h20',
 layers:'M2 7l10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
 waves:'M2 8q4-6 10-2t10-2M2 14q4-6 10-2t10-2M2 20q4-6 10-2t10-2',
 chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
 chart:'M4 20v-6m5 6V8m5 12V4m5 16V10',switch:'M3 7h17m-5-5 5 5-5 5M21 17H4l5-5m-5 5 5 5',
 reset:'M3 10a9 9 0 1 1 1 7M3 4v6h6',play:'M6 4 19 12 6 20Z',pause:'M8 5v14m8-14v14',step:'M4 5 14 12 4 19ZM19 5v14',
 download:'M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5',copy:'M8 8h13v13H8zM4 16H3V3h13v1'
}
function icon(k){
 if(k==='laurel')return '<svg viewBox="0 0 18 24" fill="currentColor"><path d="M7 8Q6 3 12 1Q12 6 7 8M5 12Q0 9 3 4Q6 7 5 12M6 13Q6 8 11 8Q10 12 6 13M7 17Q1 17 1 11Q6 12 7 17M9 17Q7 13 12 12Q12 16 9 17M12 21Q6 23 4 18Q9 17 12 21M14 20Q10 18 14 15Q16 18 14 20"/><path d="M7 7Q2 17 17 22" fill="none" stroke="currentColor"/></svg>'
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(k==='pause'?3.5:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
}
all('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const repo='https://github.com/DeVs2611/adaptive-kv-cache-dissertation/'
all('[data-repo]').forEach(a=>a.href=repo+a.dataset.repo)
$('.motif').innerHTML=Array.from({length:14},(_,i)=>'<b style="top:'+(-12+5*i)+'%"></b>').join('')
// The exploded plates share an isometric projection. Each edge has its own refraction gradient.
const svgGrad=(id,colors,d='x2="100%" y2="30%"')=>'<linearGradient id="'+id+'" '+d+'>'+colors.split(' ').map((color,i,a)=>'<stop offset="'+(i/(a.length-1))+'" stop-color="'+color+'"/>').join('')+'</linearGradient>'
let defs=svgGrad('glass','#f9fbff #dcd8ff #c8c2ff #f5f6ff #a99afb')+
svgGrad('tint','#c4ccff #8173f3 #9577ee #6756db #b8adff')+
svgGrad('edge','#9482fa #ebe8ff #afa2fe #7666ef #d7e1ff #7763ed #5646cd #a49cff #705ae3','')+
svgGrad('edge2','#5239c8 #9481ff #5244da #4234cb #aa94ff #4833cf #3931af #8260ee #5239bd','')+
svgGrad('line','#e2ddff #9e87eb #b1a1ed #e8e6ff')+
svgGrad('shine','#ffffff #cfcaff #ffffff #f6faff #bfcaff')+
'<filter id="blur" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="17"/></filter>'
const palettes=[['#fafaff #e8e7ff #c6c0ff','#c7c1ff #9a8ee8 #ddd9ff #aca1fa #9287e8'],['#e1dfff #c9c4ff #a697ff','#9184e2 #8b76eb #c4afff #a28bff #786ad7'],['#cab9ff #ab99ff #8877f8','#885be0 #745ee6 #ad9eff #8371fe #6146c9'],['#ab89fc #8159ee #633ae2','#7037cd #542bc5 #9461ff #6736ec #4724ab'],['#c4fff4 #77ebe7 #39bcd5','#38bcca #1aadc6 #90ffff #3fd4de #258ab9']]
palettes.forEach(([a,b],i)=>defs+=svgGrad('c'+i,a)+svgGrad('s'+i,b,''))
// Rounded diamond, with a separate front wall.
function slab(w,t,r,face,edge,opacity=1){
 let h=w*.515,u=r*.515, top='M-'+(w-r)+' -'+u+' L-'+r+' -'+(h-u)+' Q0 -'+h+' '+r+' -'+(h-u)+' L'+(w-r)+' -'+u+' Q'+w+' 0 '+(w-r)+' '+u
 let front='L'+r+' '+(h-u)+' Q0 '+h+' -'+r+' '+(h-u)+' L-'+(w-r)+' '+u
 let wall='M-'+(w-r/2)+' 0 L'+(w-r/2)+' 0 v'+t+' q0 '+u/2+' -'+r/2+' '+u+' L'+r+' '+(h-u+t)+' Q0 '+(h+t)+' -'+r+' '+(h-u+t)+' L-'+(w-r)+' '+(u+t)+' q-'+r/2+' -'+u/2+' -'+r/2+' -'+u+'Z'
 return '<g opacity="'+opacity+'"><path d="'+wall+'" fill="url(#'+edge+')" stroke="#efebff" stroke-width=".8"/><path d="M'+(w-r)+' '+u+front+'" transform="translate(0 '+(t-3)+')" fill="none" stroke="white" opacity=".5"/><path d="'+top+front+' Q-'+w+' 0 -'+(w-r)+' -'+u+'Z" fill="url(#'+face+')" stroke="url(#shine)" stroke-width="'+(w>100?2.8:1.2)+'"/></g>'
}
let wires='',plates='',guides=''
for(let side of [-1,1]){
 for(let i=0;i<9;i++){
 let x=245+(i*57%115),y=119+i*47,p='M'+x+' '+y+' l-61 31.4 h-56 l-85 44'
 if(i>=5)p='M'+x+' '+y+' l-51 -26 h-45 l-114 -59'
 wires+='<g transform="scale('+side+' 1)"><path d="'+p+'" fill="none" stroke="url(#line)" stroke-width="1.3"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="#f9f8ff" stroke="#b8adf5" stroke-width="1.6"/><circle r="3" fill="'+(i%3?'#9670fd':'#38c9ce')+'"><animateMotion path="'+p+'" begin="-'+(i*.84)+'s" dur="'+(3.4+i%4)+'s" repeatCount="indefinite"/></circle></g>'
 }
}
let tiles=[0,1,0,2,0, 1,3,2,0,1, 2,1,4,1,3, 0,3,1,2,0, 1,0,2,0,1]
for(let level=3;level>=0;level--){
 let y=164+level*84, inside=''
 for(let row=0;row<5;row++)for(let col=0;col<5;col++){
 let i=row*5+col,c=level?((i+level)%4):tiles[i],a=(row-col)*40,b=(col+row-4)*20.6-11
 if(level&&[6,19,15].includes(i+level))c=4
 let height=level?8:12
 inside+='<g transform="translate('+a+' '+b+')"><g class="tile" style="--d:-'+((row*3+col*7)%22)*.31+'s">'+slab(39,height,6,'c'+c,'s'+c)+'</g></g>'
 }
 let dark=level===3||level===1
 plates+='<g transform="translate(0 '+y+')"><g class="plate p'+level+'"><g class="float" style="--d:-'+level*.65+'s"><ellipse cy="43" rx="170" ry="80" fill="#5339cb" opacity=".28" filter="url(#blur)"/>'+slab(231,24,23,dark?'tint':'glass',dark?'edge2':'edge',level?.93:1)+'<g opacity="'+(level?.8:1)+'">'+inside+'</g>'+[0,1,2].map(i=>'<circle cx="'+(-171+i*12)+'" cy="'+(45+i*6.2)+'" r="3.1" fill="'+(i===0?'#79ffff':'white')+'"/>').join('')+'</g></g></g>'
}
for(let x of [-208,-143,143,208])guides+='<path d="M'+x+' '+(165+(222-Math.abs(x))*.515)+'v271" stroke="#9e8af4" stroke-width="1.6" stroke-dasharray="4 5"/>'
$('#art').innerHTML='<svg id="stack" viewBox="0 0 700 630" xmlns="http://www.w3.org/2000/svg"><defs>'+defs+'</defs><g transform="translate(350 0)">'+wires+guides+plates+'</g></svg>'
const sequence='ABACADBECAFB'
const explanation={
 LRU:'Least recently used. Replace the block that has gone longest without a request.',
 FIFO:'First in, first out. Replace the block that entered the cache first, even if it was used again.',
 LFU:'Least frequently used. Replace the block with the fewest uses. Break ties by oldest access.'
}
let policy='LRU',timer
const seek=$('#seek'), size=$('#size'), run=$('#run')
seek.max=sequence.length
$('#stream').innerHTML=[...sequence].map((c,i)=>'<button aria-label="Request '+(i+1)+', block '+c+'">'+c+'</button>').join('')
function simulate(){
 const n=+seek.value, count=+size.value
 const slots=Array(count).fill(null)
 let hits=0,status='Ready. Press play or step through the requests.',current=-1,hit=false
 for(let t=0;t<n;t++){
  const c=sequence[t]
  current=slots.findIndex(s=>s?.c===c)
  hit=current>=0
  if(hit){
   slots[current].freq++;slots[current].last=t;hits++
   status='Hit · '+c+' is already in the cache.'
  }else{
   current=slots.indexOf(null)
   if(current<0){
    const compare=(a,b)=>policy==='FIFO'?a.born-b.born:policy==='LFU'?(a.freq-b.freq||a.last-b.last):a.last-b.last
    current=slots.indexOf([...slots].sort(compare)[0])
    status='Miss · '+policy+' evicts '+slots[current].c+' to make room for '+c+'.'
   }else status='Miss · Load '+c+' into an empty slot.'
   slots[current]={c,born:t,last:t,freq:1}
  }
 }
 $('#explain').textContent=explanation[policy]
 $('#sizeOut').textContent=count+' blocks'
 $('#counter').textContent=n+' / '+sequence.length
 $('#hits').textContent=hits+(hits===1?' hit':' hits')+' · '+(n-hits)+((n-hits)===1?' miss':' misses')
 $('#slots').innerHTML=slots.map((s,i)=>'<div class="'+(s?i===current?hit?'hit':'active':'':'empty')+'">'+(s?.c||'·')+'</div>').join('')
 $('#notice').textContent=status
 all('#stream button').forEach((b,i)=>b.className=i===n-1?'now':i<n?'past':'')
 $('#step').disabled=n===sequence.length
 if(n===sequence.length)stopPlay()
}
function stopPlay(){
 clearInterval(timer);timer=null
 run.innerHTML='<i>'+icon('play')+'</i>'+(+seek.value===sequence.length?'Replay':'Play')
}
function jump(n){seek.value=n;stopPlay();simulate()}
$('#reset').onclick=()=>jump(0)
$('#step').onclick=()=>jump(+seek.value+1)
all('#stream button').forEach((b,i)=>b.onclick=()=>jump(i+1))
all('#policies button').forEach(b=>b.onclick=()=>{
 policy=b.textContent
 all('#policies button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 simulate()
})
run.onclick=()=>{
 if(timer)return stopPlay()
 if(+seek.value===sequence.length)jump(0)
 run.innerHTML='<i>'+icon('pause')+'</i>Pause'
 timer=setInterval(()=>{seek.value++;simulate()},950)
}
seek.oninput=()=>jump(seek.value);size.oninput=simulate
jump(4)

// Compute means from matched runs. The additional WildChat rows never enter the primary comparison.
const capacity=$('#capacity'),workload=$('#workload'),metric=$('#metric')
const barNodes=new Map()
function chart(){
 const filter=workload.value,cap=500*capacity.value,key=+metric.value,high=key===4
 const data=runs.filter(r=>(filter==='all'?r[0]!=='extended':filter===r[0])&&(!cap||r[1]===cap))
 const methods=[...new Set(data.map(r=>r[2]))]
 const rows=methods.map(m=>{
  let subset=data.filter(r=>r[2]===m)
  return [m,subset.reduce((s,r)=>s+r[key],0)/subset.length]
 }).sort((a,b)=>(high?-1:1)*(a[1]-b[1]))
 const fmt=x=>high?(x*100).toFixed(2)+'%':x.toFixed(3)
 const max=Math.max(...rows.map(r=>r[1]))||1
 $('#capOut').textContent=cap?cap.toLocaleString('en-GB')+' blocks':'All'
 capacity.setAttribute('aria-valuetext',$('#capOut').textContent)
 $('#measure').textContent=metric.selectedOptions[0].text+' · '+(high?'higher':'lower')+' is better'
 const old=new Map([...barNodes].map(([name,node])=>[name,node.getBoundingClientRect().top]))
 $('#bars').replaceChildren()
 for(const [name,mean] of rows){
  let row=barNodes.get(name)
  if(!row){
   row=document.createElement('div');row.className='bar'+(name.startsWith('Fixed')?' fixed':'')
   row.innerHTML='<span>'+name+'</span><div class="track"><div class="fill"></div></div><b></b>'
   barNodes.set(name,row)
  }
  $('#bars').append(row)
  row.querySelector('b').textContent=fmt(mean)
  row.querySelector('.fill').style.width=(mean/max*100)+'%'
 }
 if(!reduce.matches)for(const [name] of rows){
  const row=barNodes.get(name),delta=old.get(name)-row.getBoundingClientRect().top
  if(delta&&Math.abs(delta)<580)row.animate([{transform:'translateY('+delta+'px)'},{transform:'none'}],{duration:430,easing:'cubic-bezier(.2,.7,.2,1)'})
 }
 const best=rows.filter(r=>Math.abs(r[1]-rows[0][1])<1e-9).map(r=>r[0])
 $('#insight').textContent=(best.length>1?'Joint leaders · ':'Leader · ')+best.join(', ')+' ('+fmt(rows[0][1])+') across '+data.length+' runs.'+(filter==='extended'?' Separate 1,000-request evaluation.':'')
}
;[metric,workload,capacity].forEach(el=>el.oninput=chart)
$('#extended').onclick=()=>{workload.value='extended';metric.value=3;capacity.value=0;chart();$('.explorer').scrollIntoView({block:'start'})}
chart()
$('#cite').onclick=async()=>{
 const citation='Srivastava, Dev (2026). Adaptive KV-Cache Policy Selection for Conversational Large Language Model Workloads. MSc Computer Science dissertation, University of Warwick. '+new URL('Dev_Srivastava_Dissertation.pdf',location.href)
 try{await navigator.clipboard.writeText(citation);$('#cite').textContent='Citation copied';setTimeout(()=>$('#cite').innerHTML='Copy citation <i>'+icon('copy')+'</i>',2200)}
 catch{$('#citation').hidden=false;$('#citation').textContent=citation}
}
const toggle=$('#toggle')
function menu(v){toggle.setAttribute('aria-expanded',v);$('#menu').classList.toggle('open',v)}
toggle.onclick=()=>menu(toggle.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
let paused=reduce.matches, offstage=false
function playback(){
 document.body.classList.toggle('paused',paused)
 $('#stack')[paused||offstage?'pauseAnimations':'unpauseAnimations']()
 $('#pause').innerHTML='<i>'+icon(paused?'play':'pause')+'</i>'
 $('#pause').title=paused?'Play animation':'Pause animation'
 $('#pause').setAttribute('aria-label',$('#pause').title)
}
$('#pause').onclick=()=>{paused=!paused;playback();schedule()}
playback()
new IntersectionObserver(([entry])=>{
 offstage=!entry.isIntersecting
 document.body.classList.toggle('offstage',offstage)
 playback()
}).observe($('#art'))
const hero=$('.hero'),art=$('#art'),layers=all('.plate'),headers=all('nav a'),sections=headers.map(a=>$(a.hash))
const clamp=v=>Math.min(1,Math.max(0,v)),ease=v=>1-(1-clamp(v))**3
const reveals=all('.reveal, .stats, .steps article, .panel, .coverarea')

const progress=$('#progress')
function layoutTop(node){
 let y=0
 for(let el=node;el;el=el.offsetParent)y+=el.offsetTop
 return y
}
// Three keyframes for the same thirty blocks. Interpolation follows native scroll.
const scene=$('#scene'),sceneLabel=$('.sceneLabel'),articles=all('.steps article')
const layouts=[],blocks=[]
const colours=[1,2,4,1,3,2]
for(let i=0;i<30;i++){
 const r=Math.floor(i/5),c=i%5
 const col=i%6,row=Math.floor(i/6)
 const pos1=[91+c*71+Math.cos(r*1.3+c*.7)*17,53+r*51+Math.sin(c*1.4+r)*12,.92]
 const pos2=[250+(col-row-.5)*34,177+(row+col-4.5)*18-([1,14,23].includes(i)?39:0),1.08]
 const pos3=[80+c*85,238-r*19+(c===2?-36:0),1.12]
 layouts.push([pos1,pos2,pos3])
 const node=document.createElementNS('http://www.w3.org/2000/svg','g')
 const color=colours[r]
 node.innerHTML=slab(30,13,6,'c'+color,'s'+color)
 blocks.push(node)
}
scene.append(...blocks)
let points,sceneStart,sceneEnd,previous=-1
function measureScene(){
 const axis=innerWidth>800?.52:.69
 points=articles.map(el=>layoutTop(el)+el.offsetHeight*.5-innerHeight*axis)
 sceneStart=layoutTop($('.journey'))-innerHeight
 sceneEnd=layoutTop($('#simulator'))
}
function drawScene(y,motion){
 if(y<sceneStart-60||y>sceneEnd+60)return
 const t=clamp((y-points[0])/(points[1]-points[0]))+clamp((y-points[1])/(points[2]-points[1]))
 const phase=Math.round(t)
 if(phase!==previous){
  sceneLabel.textContent=['Six request streams','One shared cache state','Five possible policies'][phase]
  previous=phase
  articles.forEach((el,i)=>el.classList.toggle('lit',i===phase))
  const order=i=>phase===2?-i:phase===1?(i%6+Math.floor(i/6)):i
  scene.append(...blocks.map((node,i)=>[node,order(i)]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]))
 }
 const a=t>=1?1:0
 blocks.forEach((node,i)=>{
  let u=motion?clamp((t-a)*1.23-i*.0078):phase-a
  u=u*u*(3-2*u)
  let [x,v,s]=layouts[i][a].map((n,j)=>n+(layouts[i][a+1][j]-n)*u)
  v-=Math.sin(Math.PI*u)*25
  node.setAttribute('transform','translate('+x+' '+v+') scale('+s+')')
 })
}

let pending=false,geometry=[],sectionsY=[],pageLength=0
function measure(){
 geometry=reveals.map(el=>{
  return [el,layoutTop(el)]
 })
 measureScene()
 sectionsY=sections.map(layoutTop)
 pageLength=document.documentElement.scrollHeight-innerHeight
 schedule()
}
function frame(){
 pending=false
 const y=scrollY,h=innerHeight,motion=!reduce.matches
 drawScene(y,motion)
 const active=y>=pageLength-4?headers.length-1:Math.max(0,sectionsY.findLastIndex(t=>t<=y+Math.min(h*.35,260)))
 headers.forEach((a,i)=>a.classList.toggle('current',i===active))
 progress.style.transform='scaleX('+clamp(y/pageLength)+')'
 const k=motion&&!paused?clamp((y-Math.max(0,hero.offsetHeight-innerHeight))/hero.offsetHeight):0
 art.style.transform='translate3d(0,'+(-k*78)+'px,0) scale('+(1-.09*k)+')'
 layers.forEach((l,i)=>l.style.transform='translate3d(0,'+((1.5-i)*k*44)+'px,0)')
 for(const [el,top] of geometry){
  let u=motion?ease((y+h-top-10)/Math.min(320,h*.38)):1
  if(el.classList.contains('stats')){
   const fraction=motion?ease((y+h-top)/85):1

   u=fraction
  }
  const shift=(1-u)*(el.classList.contains('panel')?75:46)

  el.style.opacity=u
  el.style.transform=u===1?'none':'translate3d(0,'+shift+'px,0)'
  if(el.classList.contains('panel'))el.style.scale=String(.956+.044*u)
  if(el.classList.contains('coverarea'))el.style.rotate=(-14*(1-u))+'deg'
 }
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(frame)}}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',measure)
reduce.addEventListener('change',()=>{paused=reduce.matches;playback();measure()})
document.fonts.ready.then(measure)
new ResizeObserver(measure).observe(document.querySelector('main'))
measure()
