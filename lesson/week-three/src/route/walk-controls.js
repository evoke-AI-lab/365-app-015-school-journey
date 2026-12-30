import {$,listen,cleanup,reduced,toast,icon} from '../shared/ui.js'
import {shopText as t,local,lang} from './words.js'
import {departments,goods} from './shop-model.js'
import {createMarket} from './market-engine.js'
import {startPose,canPay,closeShelf,route,walkSpeed,wrap,advance,groundGoal,clamp,distance} from './market-layout.js'

export const newWalk=()=>({p:startPose(),target:0,want:0,group:0,zoom:-1,walked:false,list:innerHeight>460,map:true})
const title=id=>id===3?t('checkout'):local(departments[id])
const compact=id=>id===3?t('checkout'):['01 '+t('drinks'),'02 '+t('breakfast'),'03 '+t('pantry'),'', '04 '+t('freshStand')][id]
export const mapMarkup=()=>`<svg class="walk-map" viewBox="0 0 180 164" aria-hidden="true">
  <path d="M8 6H172V158H8Z" fill="#fff7df"/>
  <path d="M12 9H168V15H12ZM10 19H17V144H10ZM163 19H170V144H163Z" fill="#acd2c5"/>
  <rect id="map3" x="50" y="22" width="37" height="16" rx="4" fill="#cc4535"/>
  <path d="M62 28H75L73 34H64Z M65 29L68 25M72 29L70 25" stroke="#fff" fill="#fff"/>
  <rect id="map4" x="110" y="23" width="42" height="16" rx="4" fill="#658921"/>
  <text x="131" y="36" font-size="13" font-weight="860" text-anchor="middle" fill="#fff">04</text>
  ${departments.slice(0,3).map((d,i)=>`<g><rect id="map${i}" x="${33+44*i}" y="57" width="26" height="58" rx="5" fill="${d[2]}"/><text x="${46+i*44}" y="91" font-size="14" font-weight="860" text-anchor="middle" fill="#fff">0${i+1}</text></g>`).join('')}
  <path d="M71 155H109" stroke="#278576" stroke-width="5" stroke-linecap="round"/>
  <g id="mapPlayer"><path d="M0 0L-15 -22Q0 -31 15 -22Z" fill="#327bde65"/><path d="M0 -10L8 7L0 4L-8 7Z" stroke="#15408b" fill="#1672e4" stroke-width="4" stroke-linejoin="round"/><path d="M0 -10L8 7L0 4L-8 7Z" stroke="#fff" fill="#187de8" stroke-width="2" stroke-linejoin="round"/></g>
</svg>`
let engine
export function mountWalking(view,{examine,browse,pay,picked}){
 const p=view.p,stage=$('#walkCanvas'),stick=$('#walkStick'),pad=$('#stickCap'),act=$('#walkerAct'),map=$('#mapPlayer')
 const pointer=$('#walkArrow'),path=$('#walkGuide'),note=$('#walkDistance'),tag=$('#walkTarget')
 const bag=$('.walk-carry')
 if(!engine||engine.lang!==lang()){
   engine?.release()
   engine=createMarket(lang())
 }
 engine.attach(stage,picked)
 const down=new Set()
 const lowMotion=reduced()
 let look=null,held=null,side=0,ahead=0,goal=null,raf=0,last=0,needPaint=true
 let lastAction='',lastTarget=-1,alive=true,at=-1,sway=0
 function redraw(moving=false){
   const till=canPay(p)
   const facing=closeShelf(p)
   at=till&&facing!==view.target?3:facing
   const id=view.target,way=route(p,id)
   if(lastTarget!==id){
     $('#map'+lastTarget)?.classList.remove('here')
     $('#map'+id).classList.add('here')
     tag.textContent=compact(id)
     path.dataset.destination=String(id)
     lastTarget=id
   }
   const ready=at===id
   if(at===3&&$('#toast')?.textContent===t('tillHeading'))$('#toast').hidden=true
   const turnNeeded=!ready&&!way.via&&id!==3&&way.distance<=2.42&&Math.abs(way.angle)>.57
   const info=ready?(id===3?t('nearbyTill'):t('withinReach')):turnNeeded?t(way.angle>0?'turnRight':'turnLeft'):way.via?t('wayAround'):Math.max(.1,way.distance).toFixed(1)+' m'
   if(note.textContent!==info)note.textContent=info
   pointer.style.transform=`rotate(${way.angle}rad)`
   path.classList.toggle('reachable',ready)
   map.setAttribute('transform',`translate(${90+p.x*9.1} ${125.7-p.z*8.78}) rotate(${p.yaw*180/Math.PI})`)
   if(lastAction!==at){
     act.hidden=at<0
     if(at>=0)act.innerHTML=icon(at===3?'Till':'ZoomIn',22)+(at===3?t('walkPay'):t('lookShelf',title(at)))
     $('#walkHint').hidden=view.walked||at>=0
     lastAction=at
   }
   stage.dataset.x=p.x.toFixed(3)
   stage.dataset.z=p.z.toFixed(3)
   stage.dataset.yaw=p.yaw.toFixed(4)
   stage.dataset.pitch=p.pitch.toFixed(4)
   stage.dataset.near=String(at)
   stage.dataset.target=String(id)
   stage.dataset.walking=moving?'yes':'no'
   if(bag&&!lowMotion)bag.style.transform=`translateY(${sway*95}px) rotate(${sway*45}deg)`
   engine.draw(p,moving,sway,lowMotion)
 }
 const busy=()=>$('#sheet').open||document.hidden||document.querySelector('dd365-desk[open],dialog[open]')
 function refresh(){
   needPaint=true
   if(!raf&&alive){last=performance.now();raf=requestAnimationFrame(tick)}
 }
 function stop(){
   down.clear();held=look=goal=null;side=ahead=0;sway=0
   pad.style.transform=''
   stick.classList.remove('held')
   cancelAnimationFrame(raf);raf=0
   if(alive&&stage.isConnected)redraw()
 }
 function tick(now){
   raf=0
   if(!alive)return
   if(busy()){stop();return}
   const dt=Math.max(.005,Math.min(.09,(now-last)/1000))
   last=now
   const key=k=>Number(down.has(k))
   const turn=key('arrowright')-key('arrowleft'),tilt=key('pageup')-key('pagedown')
   p.yaw=wrap(p.yaw+turn*1.98*dt)
   p.pitch=clamp(p.pitch+tilt*1.33*dt,-1.03,.95)
   let x=side+key('d')-key('a'),z=ahead+key('w')-key('s')+key('arrowup')-key('arrowdown')
   if(goal){
     const d=distance(p,goal)
     if(d<.037)goal=null
     else{
       const yaw=Math.atan2(goal.x-p.x,goal.z-p.z)-p.yaw
       const scale=Math.min(1,d/(walkSpeed*dt))
       x=Math.sin(yaw)*scale;z=Math.cos(yaw)*scale
     }
   }
   const fine=down.has('shift')&&!goal
   const length=advance(p,fine?x*.36:x,fine?z*.36:z,dt)
   if(goal&&(length<.001||distance(p,goal)<.04))goal=null
   if(length&&!view.walked){view.walked=true;$('#walkHint').hidden=true}
   if(length&&!lowMotion)sway=Math.sin(p.bob)*.018
   else sway=0
   const active=down.size>Number(down.has('shift'))||held||goal||needPaint
   if(!active)sway=0
   redraw(!!active)
   needPaint=false
   if(active)raf=requestAnimationFrame(tick)
 }
 function focusTarget(id){
   view.target=id
   redraw()
 }
 function walk(x,z){
   goal={x,z};refresh()
 }
 function reach(){
   stop()
   if(at===3)return pay()
   if(at>=0)return browse(at)
   walk(p.x+Math.sin(p.yaw)*.86,p.z+Math.cos(p.yaw)*.86)
 }
 function consumeTap(e){
   // Touch browsers may target their follow-up click at a NEW layer shown
   // on pointerup (including the backdrop or the add button). Consume only
   // that click. Every new press, even a very quick one, cancels the guard.
   const finish=()=>{
     clearTimeout(timer)
     window.removeEventListener('click',after,true)
     window.removeEventListener('pointerdown',finish,true)
   }
   const after=event=>{
     finish()
     if((event.pointerType||event.detail)&&Math.hypot(event.clientX-e.clientX,event.clientY-e.clientY)<26){
       event.preventDefault()
       event.stopImmediatePropagation()
     }
   }
   const timer=setTimeout(finish,550)
   window.addEventListener('click',after,true)
   window.addEventListener('pointerdown',finish,true)
 }
 function tap(e){
   consumeTap(e)
   const {hit,ray}=engine.hit(p,e.clientX,e.clientY)
   if(hit){
     if(hit.id===3){
       if(canPay(p)){stop();pay()}else{focusTarget(3);toast(t('tillHeading'))}
     }else if(hit.id<=2||hit.id===4||hit.item||hit.empty){
       if(hit.near){
         stop()
         if(hit.empty){toast(t('emptySlot'));return}
         if(hit.item)examine(goods[hit.item],hit.slot)
         else browse(hit.id)
       }else{
         focusTarget(hit.aisle??hit.id)
         toast(t('comeCloser'))
       }
     }
     return
   }
   const q=groundGoal(p,ray)
   if(q)walk(q.x,q.z)
 }
 function deflect(e){
   const dx=(e.clientX-held.x)/held.r,dz=(held.y-e.clientY)/held.r
   const m=Math.hypot(dx,dz),f=m<.115?0:(.52+.48*Math.min(1,m))/Math.max(1,m)
   side=dx*f;ahead=dz*f
   pad.style.transform=`translate(${held.r*side}px,${-held.r*ahead}px)`
   if(f)held.moved=true
   refresh()
 }
 listen(stick,'pointerdown',e=>{
   if(held||e.button!==0)return
   e.preventDefault();goal=null
   const r=stick.getBoundingClientRect()
   held={id:e.pointerId,x:r.left+r.width/2,y:r.top+r.height/2,r:r.width*.313}
   stick.setPointerCapture(e.pointerId);stick.classList.add('held')
   deflect(e)
 })
 listen(stick,'pointermove',e=>{if(held?.id===e.pointerId)deflect(e)})
 for(const kind of ['pointerup','pointercancel','lostpointercapture'])listen(stick,kind,e=>{
   if(held?.id!==e.pointerId)return
   const step=!held.moved&&kind==='pointerup'
   side=ahead=0;held=null;pad.style.transform=''
   stick.classList.remove('held')
   if(step)walk(p.x+Math.sin(p.yaw)*.78,p.z+Math.cos(p.yaw)*.78)
 })
 listen(stick,'click',e=>{if(!e.detail)walk(p.x+Math.sin(p.yaw)*.78,p.z+Math.cos(p.yaw)*.78)})
 listen(stage,'pointerdown',e=>{
   if(look||e.button!==0)return
   e.preventDefault()
   stage.setPointerCapture(e.pointerId)
   look={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:p.yaw,pitch:p.pitch}
 })
 listen(stage,'pointermove',e=>{
   if(look?.id!==e.pointerId)return
   const dx=e.clientX-look.x,dy=e.clientY-look.y
   if(!look.drag&&Math.hypot(dx,dy)<6)return
   look.drag=true
   p.yaw=wrap(look.yaw+dx*3.5/Math.min(790,stage.clientWidth))
   p.pitch=clamp(look.pitch-dy*2.13/Math.min(740,stage.clientHeight),-1.03,.95)
   refresh()
 })
 for(const kind of ['pointerup','pointercancel','lostpointercapture'])listen(stage,kind,e=>{
   if(look?.id!==e.pointerId)return
   const use=!look.drag&&kind==='pointerup'&&Math.hypot(e.clientX-look.x,e.clientY-look.y)<9
   look=null
   if(use&&!busy())tap(e)
 })
 listen(stage,'contextmenu',e=>e.preventDefault())
 listen(act,'click',reach)
 const keys=new Set(['w','a','s','d','arrowright','arrowleft','arrowup','arrowdown','pageup','pagedown','e','shift'])
 listen(document,'keydown',e=>{
   const k=e.key.toLowerCase()
   if(!keys.has(k)||e.defaultPrevented||busy()||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,[contenteditable]'))return
   if(k==='shift'){down.add(k);return}
   e.preventDefault()
   if(k==='e'){if(!e.repeat)reach();return}
   goal=null
   if(!down.has(k)){down.add(k);refresh()}
 })
 listen(document,'keyup',e=>down.delete(e.key.toLowerCase()))
 listen(window,'blur',stop)
 listen(document,'visibilitychange',stop)
 const shortWindow=matchMedia('(max-height:460px)')
 function fit(){
   if(shortWindow.matches&&view.list)$('#listSwitch').click()
 }
 listen(shortWindow,'change',fit)
 fit()
 const ro=new ResizeObserver(()=>redraw())
 ro.observe(stage)
 cleanup(()=>{alive=false;ro.disconnect();stop()})
 redraw()
 return {focusTarget}
}
