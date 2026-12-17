// Policy boundaries from the saved rule and ML controller decision logs.
// Each pair gives requests already processed and the policy used next.
;(() => {
const samples = [
  {
    "stream": "zipf_test_0_s5754141",
    "capacity": 500,
    "length": 1000,
    "changes": [
      [
        [
          0,
          "FIFO"
        ],
        [
          100,
          "Utility"
        ]
      ],
      [
        [
          0,
          "FIFO"
        ]
      ],
      [
        [
          0,
          "FIFO"
        ]
      ],
      [
        [
          0,
          "FIFO"
        ],
        [
          150,
          "LFU"
        ],
        [
          290,
          "Utility"
        ],
        [
          860,
          "LFU"
        ]
      ]
    ]
  },
  {
    "stream": "phase_change_test",
    "capacity": 1000,
    "length": 425,
    "changes": [
      [
        [
          0,
          "FIFO"
        ],
        [
          100,
          "Utility"
        ]
      ],
      [
        [
          0,
          "FIFO"
        ],
        [
          210,
          "LFU"
        ],
        [
          300,
          "FIFO"
        ]
      ],
      [
        [
          0,
          "FIFO"
        ]
      ],
      [
        [
          0,
          "FIFO"
        ],
        [
          150,
          "LFU"
        ],
        [
          250,
          "FIFO"
        ]
      ]
    ]
  }
]
const policies=[
 ['FIFO','First in, first out. Evict the block that entered the cache first, even if it was just reused.'],
 ['LRU','Least recently used. Evict the block whose last access was furthest in the past. A new hit moves it to the back of the eviction queue.'],
 ['LFU','Least frequently used. Evict the block with the fewest accesses. If counts tie, remove the one used less recently.'],
 ['Utility','Combine recency, frequency, priority and simulated importance into a score. Evict the block with the lowest score.'],
 ['H2O-inspired','Evict the block with the lowest simulated attention score. Break ties using frequency, then access order. This approximates H2O in the simulator.']
]
const controllers=[
 ['Rule-based','Apply hand-written thresholds to recent workload and cache statistics. Review every 100 requests and at the end of a shorter final window.'],
 ['Logistic regression','Multinomial logistic regression weights 69 features to estimate the probability that each policy will work best. It recommends the most likely one.'],
 ['Random forest','Average the probabilities from many decision trees trained on different samples. Each tree can pick up a different combination of workload signals.'],
 ['Gradient boosting','Histogram gradient boosting builds trees in sequence. Each tree corrects earlier prediction errors, refining the scores for all five policies.']
]
const root=document.getElementById('comparison')
const get=selector=>root.querySelector(selector)
const choice=[1,3], sample=get('#example'), slider=get('#position'), play=get('#playComparison')
const lanes=[...root.querySelectorAll('.lane')]
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
let point=1, playing=false, frameId, lastTime, trace=samples[0]
const format=n=>n.toLocaleString('en-GB')
function animate(node,frames,ms){
 if(!reduced.matches)node.animate(frames,{duration:ms,easing:'cubic-bezier(.2,.75,.25,1)'})
}
function update(){
 const n=Math.floor(point)
 slider.value=n
 get('#readout').textContent='Request '+format(n)+' / '+format(trace.length)
 slider.setAttribute('aria-valuetext',get('#readout').textContent)
 root.style.setProperty('--position',100*(n-.5)/trace.length+'%')
 lanes.forEach(lane=>{
  const segments=[...lane.querySelectorAll('.interval')]
  const current=segments.find(s=>+s.dataset.end>=n)
  if(!current.classList.contains('in-use')){
   segments.forEach(s=>s.classList.toggle('in-use',s===current))
   const badge=lane.querySelector('strong')
   badge.textContent=current.textContent
   animate(badge,[{opacity:.2,transform:'translateY(5px)'},{opacity:1,transform:'none'}],260)
   animate(current,[{filter:'brightness(1.28)'},{filter:'brightness(1)'}],410)
  }
 })
 if(!playing)play.textContent=n===trace.length?'Replay':'Play'
}
function stop(){
 cancelAnimationFrame(frameId)
 playing=false
 play.textContent=point>=trace.length?'Replay':'Play'
}
function tick(time){
 if(!playing)return
 point=Math.min(trace.length,point+Math.min(time-lastTime,80)*trace.length/12000)
 lastTime=time
 update()
 if(point>=trace.length)stop()
 else frameId=requestAnimationFrame(tick)
}
function build(){
 stop()
 trace=samples[sample.selectedIndex]
 slider.max=trace.length
 const switches=trace.changes[choice[1]]
 const fixed=policies[choice[0]][0]
 const name=controllers[choice[1]][0]
 const count=switches.length-1
 const summary=count===0?'kept FIFO throughout this run. A controller can review its choice without switching.':('switched '+(count===1?'once':count+' times')+' — '+switches.map(s=>s[1]).join(' → ')+'.')
 get('#takeaway').textContent='The fixed policy stayed on '+fixed+' for all '+format(trace.length)+' requests. '+(choice[1]===0?'The rule-based controller':name)+' '+summary
 ;[[[0,fixed]],switches].forEach((events,k)=>{
  const strip=lanes[k].querySelector('.timeline')
  strip.replaceChildren()
  events.forEach(([start,policy],i)=>{
   const end=events[i+1]?.[0]??trace.length
   const part=document.createElement('span')
   part.className='interval'
   part.textContent=policy
   part.title=policy+' · Requests '+(start+1)+'–'+end
   part.setAttribute('aria-label',part.title)
   part.dataset.end=end
   part.style.flexGrow=end-start
   strip.append(part)
  })
  animate(strip,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],550)
 })
 update()
}
;[policies,controllers].forEach((options,k)=>{
 const group=root.querySelectorAll('.choices')[k]
 const caption=group.nextElementSibling
 function choose(i){
  choice[k]=i
  ;[...group.children].forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
  caption.textContent=options[i][1]
  animate(caption,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],340)
 }
 options.forEach(([name],i)=>{
  const btn=document.createElement('button')
  btn.textContent=name
  btn.setAttribute('aria-label',(k?'Adaptive controller: ':'Fixed policy: ')+name)
  btn.onclick=()=>{choose(i);build()}
  group.append(btn)
 })
 choose(choice[k])
})
sample.onchange=()=>{point=1;build()}
slider.oninput=()=>{stop();point=+slider.value;update()}
play.onclick=()=>{
 if(playing)return stop()
 if(point>=trace.length)point=1
 playing=true
 play.textContent='Pause'
 lastTime=performance.now()
 frameId=requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()}).observe(root)
build()
})()
