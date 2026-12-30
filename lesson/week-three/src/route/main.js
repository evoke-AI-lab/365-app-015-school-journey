import { $, $$, btn, ib, icon, esc, run, show, modal, dismiss, toast, page, cleanup, listen, clamp, touchWork, reduced, title } from '../shared/ui.js'
import { goods, shelves, orders, departments, begin, assess, validate, nextOrder, count, money, pack, price, edit, submit, verify } from './shop-model.js'
import { shopText as t, lang, local, titleOf, skuLine, heading, request, relative, deal, issueText, fieldName, advice, formula, evidence, num } from './words.js'
import { store, hand, belt, carry } from './store.js'
import { avatar, thumb } from './pack-art.js'
import { shoppingCard } from './receipt.js'
import {newWalk,mountWalking,mapMarkup} from './walk-controls.js'
import {freeCount,offerTag} from './sale-labels.js'
import {supply,copies,faceCopies,available,lookUp} from './stock-layout.js'
import {canPay,desk,facingShelf} from './market-layout.js'
let state=begin()
const order=()=>orders[state.index]
let view=newWalk(), expanded=false, inspectQty=1, examined='', spin=0, activeField='', warning=null, openReceipt=null
let chosenSlot, closeCells=[], walker, updateHand=()=>{}
const skin=g=>`<img class="shop-thumbnail" src="${thumb(g,lang())}" alt="">`
const action=(act,label,glyph='',cls='',attrs='')=>btn(act,label,glyph,'shop-btn '+cls,attrs)
const focusControl=()=>ib('stretch',expanded?t('showToolbar'):t('enlargeGame'),expanded?'Minimize':'Maximize','shop-expand',`aria-pressed="${expanded}"`)
function orderMenuButton(){
  return `<button type="button" class="shop-switch" data-act="orders" aria-haspopup="dialog"><span class="shop-round">${num(state.index)}<small> / ${orders.length}</small></span><b>${local(order().title)}</b>${state.index===0&&!state.receipts.length?`<small class="offer-flag">${t('promoEntry')}</small>`:''}${icon('ChevronDown',18)}</button>`
}
function requests(result){
  return `<div class="shop-needs" id="needs">${result.progress.map(({need,n,wrong,done},index)=>{
    const text=request(need), g=goods[need.id]
    return `<button type="button" class="shop-need ${done?'met':wrong?'wrong':''}" data-act="need:${index}" data-target="${view.want===index&&view.target===g.aisle}" data-section="${g.aisle}" aria-label="${esc(relative(need)+' · '+text+' × '+need.count+' · '+local(departments[g.aisle]))}">
      ${avatar(need.who)}<span><b>${relative(need)}<small class="step-bay" style="color:${departments[g.aisle][2]}">0${g.aisle===4?4:g.aisle+1}</small></b><span>${text}</span></span>
      <i>${done?icon('Check',16):wrong?'!':n+'/'+need.count}</i>
    </button>`
  }).join('')}</div>`
}
function shopping(result){
  if(view.zoom>=0){
    const row=result.progress[view.want]
    const progress=row?t(row.n>row.need.count?'shelfOver':'onShelfProgress',row.n,row.need.count,row.need.count-row.n):''
    return `<section id="shelfClose" data-aisle="${view.zoom}" class="shop-floor" aria-label="${local(departments[view.zoom])}">
      <canvas id="storeArt" aria-hidden="true"></canvas>
      <div class="shop-wish">
        ${row?`${avatar(row.need.who)}<span><b>${relative(row.need)} <small>${progress}</small></b><span>${request(row.need)}</span></span>`:result.issues.length?issueText(result.issues[0],state):t('allFound')}
      </div>
      <div class="shop-sections" role="group" aria-label="${t('findPacking')}">
        ${view.zoom===4?`<p class="shop-fruit-tip">${t('pickFruit')}</p>`:[0,1,2].map(k=>{
          const items=shelves[view.zoom].slice(k*6,k*6+6)
          return `<button type="button" data-act="group:${k}" aria-pressed="${view.group===k}"><span>${local(items[0].name)}</span><span>${local(items[3].name)}</span></button>`
        }).join('')}
      </div>
      <div id="goods" role="group" aria-label="${t('tapAnItemToInspect')}">
        ${shelves[view.zoom].slice(view.group*6,view.group*6+6).map(g=>`<button type="button" data-act="item:${g.id}" data-product="${g.id}" aria-label="${esc(t('pickUp')+' '+skuLine(g)+' · '+money(g.cents)+' '+deal(g))}"></button>`).join('')}
      </div>
      ${action('leave',t('exitShelf'),'ArrowLeft','solid','id="leaveShelf"')}
      <div class="shop-status" role="status" aria-live="polite"></div>
    </section>`
  }
  const done=result.progress.filter(x=>x.done).length
  const hint=matchMedia('(pointer:coarse)').matches?t('walkStart'):t('walkKeys')
  return `<section id="walking" aria-label="${t('label3dSupermarket')}" class="${view.walked?'experienced':''}">
    <div id="walkCanvas" role="img" aria-label="${t('lookHere')}"></div>
    <div class="walk-reticle" aria-hidden="true"></div>
    <aside id="walkList" class="walk-list ${view.list?'':'folded'}">
      <div class="shop-ticket-head">${orderMenuButton()}</div>
      <button type="button" data-act="list" id="listSwitch" aria-expanded="${view.list}" aria-controls="needs">
        <span>${t('familyList')} ${done}/${result.progress.length}</span>
        <b>${t('budget')}${money(order().budget)}</b>${icon('ChevronDown',17)}
      </button>
      ${requests(result)}
      ${state.index===0&&!count(state)&&!state.receipts.length?`<button type="button" data-act="deal-now" class="shop-feature">${icon('Ticket',18)}${t('discoverDeal')}${icon('ChevronRight',15)}</button>`:''}
    </aside>
    <div class="walk-controls">
      <button id="walkGuide" aria-describedby="walkTarget walkDistance" data-act="map" type="button" aria-label="${t(view.map?'hideMap':'showMap')}" aria-expanded="${view.map}">
        <i id="walkArrow"><svg viewBox="0 0 32 32" fill="currentColor" width="24" height="24" aria-hidden="true"><path d="M16 1L30 30L16 24L2 30Z"/></svg></i>
        <span><b id="walkTarget" data-goal="${t('targetLabel')}"></b><small id="walkDistance"></small></span>
      </button>
      ${focusControl()}
      <div id="walkMap" ${view.map?'':'hidden'}>${mapMarkup()}</div>
    </div>
    <button type="button" id="walkStick" aria-label="${t('walkControl')}">
      <span class="stick-arrows" aria-hidden="true">${Array.from({length:4},(_,i)=>`<i style="transform:rotate(${90*i}deg)">${icon('ChevronRight',24)}</i>`).join('')}</span>
      <span id="stickCap"></span>
    </button>
    <div class="walk-action">
      <div id="walkHint" ${view.walked?'hidden':''}>${icon('Move',22)}${hint}</div>
      <button type="button" id="walkerAct" hidden></button>
    </div>
    <button type="button" class="walk-carry" data-act="_tab:basket" aria-label="${t('openBasket')}">
      <canvas id="carryArt" aria-hidden="true"></canvas>
    </button>
    <div class="shop-status" role="status" aria-live="polite"></div>
  </section>`
}

function inspect(g,slot){
  if(state.complete){show('checkout');return}
  const stock=state.basket[g.id]||0
  const max=supply-stock
  chosenSlot=slot
  inspectQty=Math.min(1,max)
  examined=g.id
  spin=.18
  modal(titleOf(g),`<div class="shop-hand">
    <div class="shop-pack" style="--pack:${g.light}">
      <canvas id="inHand" role="img" aria-label="${esc(skuLine(g))}"></canvas>
      ${ib('spin:-1',t('turnLeft'),'ChevronLeft')+ib('spin:1',t('turnRight'),'ChevronRight')}
    </div>
    <div class="shop-info">
      <div class="shop-size"><b>${g.shape==='fruit'?t('eachFruit'):pack(g)}</b><strong>${money(g.cents)}</strong></div>
      ${g.sale?`<p class="shop-promo">${g.free&&!g.pct?t('freeDealSoon'):deal(g,true)}</p>`:''}
      ${g.free?`<p class="shop-free-count" id="shopBonus">${freeCount(g,stock+inspectQty,lang())||t('noStack')}</p>`:''}
      <div class="shop-ticket-requests">${order().needs.filter(n=>goods[n.id].kind===g.kind).map(need=>`<p>${avatar(need.who)}<span>${relative(need)} · ${request(need)} × ${need.count}</span></p>`).join('')||`<p>${t('noOneRequestedThisType')}</p>`}</div>
      <div class="shop-amount"><span>${t('quantity')}<small>${t(g.shape==='fruit'?'fruitRemaining':'savedOne',max)}</small>${stock?`<small>${t('alreadyInBasket')}${stock}</small>`:''}</span>
      <div class="shop-stepper">${ib('quantity:-1',t('oneLess'),'Minus','','disabled')}<output id="handQty">${inspectQty}</output>${ib('quantity:1',t('oneMore'),'Plus','',max<2?'disabled':'')}</div></div>
      ${action('add',max?t('addToBasket'):t('noStock'),'Basket','solid shop-wide',max?'data-first':'disabled')}
    </div>
  </div>`,true)
  const canvas=$('#inHand')
  updateHand=()=>hand(canvas,lang(),g,spin)
  const stopPainting=paintOnResize(canvas,updateHand)
  let start
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start={x:e.clientX,angle:spin}}
  canvas.onpointermove=e=>{if(start){spin=start.angle+(e.clientX-start.x)/77;updateHand()}}
  canvas.onlostpointercapture=()=>{start=null}
  $('#sheet').addEventListener('close',stopPainting,{once:true})
}
function flight(id){
  if(reduced())return
  const target=$('#carryArt')?.getBoundingClientRect()
  const dest=target?.width?target:$('[data-act="_tab:basket"]')?.getBoundingClientRect()
  if(!dest?.width)return
  const image=document.createElement('img')
  image.src=thumb(goods[id],lang())
  image.alt=''
  image.className='shop-flier'
  $('#studio').append(image)
  const dx=dest.x+dest.width*.5-innerWidth*.5,dy=dest.y+dest.height*.5-innerHeight*.5
  const fly=image.animate([{transform:'rotate(-12deg) scale(1.5)'},{transform:`translate(${dx*.42}px,${dy*.48-70}px) rotate(12deg) scale(1.05)`},{transform:`translate(${dx}px,${dy}px) scale(.14)`,opacity:.5}],{duration:500,easing:'cubic-bezier(.32,.05,.42,.96)'})
  fly.onfinish=()=>image.remove()
  fly.oncancel=()=>image.remove()
}
function menu(){
  const stamps=state.receipts.map(r=>r.index),batch=state.index>=12?1:0
  const title=i=>{
    if(i<12)return [t('brands'),t('changeLabelLabel'),t('pairDeal'),t('unitPrice'),t('budgetLabelLabel'),t('allSkills')][i%6]
    if(i===24)return t('takeFruit')
    const items=orders[i].needs.map(n=>goods[n.id])
    if(items.some(g=>g.free&&g.pct))return t('oneDealSkill')
    return items.some(g=>g.free)?t('freeOffer'):t('discountSkill')
  }
  const sections=[t('originalOrders'),t('newOffers')]
  modal(t('familyOrders'),`<div class="shop-menu-head">${icon('Badge')} ${t('completed')} ${stamps.length} / ${orders.length}</div>
    <div class="order-batch">${sections.map((s,k)=>`<button type="button" data-act="batch:${k}" aria-pressed="${batch===k}">${k?icon('Ticket',18):''}<span>${s} <small>${k?'13–25':'01–12'}</small></span></button>`).join('')}</div>
    ${sections.map((_,k)=>`<div class="shop-levels" data-family="${k}" ${batch===k?'':'hidden'}>${orders.map((o,i)=>Number(i>=12)===k?`<button type="button" data-act="level:${i}" aria-pressed="${state.index===i}"><span class="shop-round">${num(i)}</span><span><b>${local(o.title)}</b><small>${money(o.budget)} · ${title(i)}</small></span>${stamps.includes(i)?icon('Badge',23):icon('ChevronRight',17)}</button>`:'').join('')}</div>`).join('')}
    <div class="actions">${state.receipts.length?action('history',t('receiptBook'),'Ticket'):''}${action('repeat',t('replayThisOrder'),'RefreshCw')}</div>`,true)
}
function fresh(index,force=false){
  if(!force&&!state.complete&&count(state)){
    modal(t('switchOrders'),`<p>${t('theBasketAndCalculationsWill')}</p><div class="actions">${action('_save',t('saveFirst'),'Save')+action('_close',t('cancel'))+action('agree:'+index,t('start'),'Play','solid')}</div>`)
    return
  }
  state=begin(index,state.receipts)
  clearView()
  show('shop',true)
}
function clearView(){
  view=newWalk()
  suggest()
  warning=null
  activeField=''
  openReceipt=null
}
function history(){
  modal(t('receiptBook'),`<div class="shop-levels">
    ${[...state.receipts].reverse().map(r=>`<button type="button" data-act="archive:${r.index}">${icon('Ticket',22)}<span><b>${heading(r)}</b><small>${money(assess(r).total)}</small></span>${icon('Download',17)}</button>`).join('')}
  </div>`,true)
}
function line(g,n,editable=false,final=false){
  return `<li class="shop-line" data-sku="${g.id}">${skin(g)}<div><strong>${skuLine(g)}</strong>
    <small>${final?formula(g.id,n):money(g.cents)+(editable?'':' × '+n)}</small>
    ${g.sale&&!final?`<em>${deal(g)}${editable&&g.free&&n>1?' · '+freeCount(g,n,lang()):''}</em>`:''}</div>
    ${editable?`<div class="shop-stepper">${ib('adjust:'+g.id+':-1',t('removeOne')+' '+titleOf(g),'Minus')}<output>${n}</output>${ib('adjust:'+g.id+':1',t('addOne')+' '+titleOf(g),'Plus','',n>=supply?'disabled':'')}</div>
        ${ib('adjust:'+g.id+':-9',t('returnToShelf')+' '+titleOf(g),'Trash2','shop-return')}`:final?`<b>${money(price(g.id,n).net)}</b>`:''}
  </li>`
}

function topBar(){
  return `<div class="shop-ticket-head">${orderMenuButton()}<span class="shop-allowance">${t('budgetLabel')} <b>${money(order().budget)}</b></span>${focusControl()}</div>`
}
function basket(result,beforePay=false){
  const entries=Object.entries(state.basket)
  const ready=!result.issues.length
  const issue=result.issues[0]
  const route=issue?.need?'need:'+order().needs.indexOf(issue.need):'_tab:shop'
  const fixable=issue&&['brand','size','many','extra','unit','budget'].includes(issue.reason)
  const next=!ready?(beforePay&&fixable?'_tab:basket':route):'_tab:checkout'
  const nextLabel=ready?t('goToCheckout'):beforePay&&fixable?t('editBasket'):t('backToShelves')
  return `<div class="shop-page">
    ${topBar()}
    <div class="shop-content shop-basket">
      <section class="shop-panel">
        <h2>${icon(beforePay?'Till':'Basket',27)}${beforePay?t('beforeCheckout'):t('basket')}<i>${count(state)}</i></h2>
        <div id="basketCheck" class="shop-check ${ready?'correct':''}"><span id="checkStatus">${icon(ready?'CircleCheck':'Info')}${issueText(issue,state)}</span></div>
        <div id="basketLines">
          ${entries.length?`<ul class="shop-lines">${entries.map(([id,n])=>line(goods[id],n,!state.complete)).join('')}</ul>`:
            `<div class="shop-empty">${icon('Basket',70)}<strong>${t('yourBasketIsEmpty')}</strong><span>${t('tapARequestToFind')}</span></div>`}
        </div>
        <div id="shopNext">
          ${ready&&!state.complete?action('_tab:shop',t('backToShelves'),'ArrowLeft'):''}
          ${action(next,state.complete?t('viewReceipt'):nextLabel,ready?'Till':'Store','solid','id="checkGo"')}
        </div>
      </section>
      <aside class="shop-panel shop-list" id="checkFields">
        <h2>${t('familyList')}</h2>${requests(result)}
        ${order().discount?`<p class="shop-hint">${t(result.promotion==='noStack'?'noStack':state.index>=12?'enterDeal':'pairIdenticalItemsAnyRemaining')}</p>`:''}
      </aside>
    </div>
  </div>`
}
function till(result){
  if(state.complete)return success(result)
  if(result.issues.length)return basket(result,true)
  const keys=Object.keys(result.questions)
  if(!keys.includes(activeField))activeField=keys[0]
  return `<div class="shop-page">
    ${topBar()}
    <div class="shop-content shop-till">
      <section class="shop-panel shop-belt">
        <h2 id="checkStatus">${icon('Till',25)}${t('checkout')}<small>${count(state)} ${t('items')}</small></h2>
        <canvas id="conveyor" aria-hidden="true"></canvas>
        <ul class="shop-lines">${Object.entries(state.basket).map(([id,n])=>line(goods[id],n)).join('')}</ul>
        ${action('_tab:basket',t('editBasket'),'Basket','shop-edit')}
      </section>
      <section class="shop-panel shop-register">
        <h2>${t('doTheMaths')}${order().tender?`<span class="shop-cash">${t('cashPaid')} <b>${money(order().tender)}</b></span>`:''}</h2>
        <div id="checkFields">${keys.map(key=>`<label class="shop-field ${key===activeField?'chosen':''}"><span>${fieldName(key,result)}</span>
        <i>$</i><input type="text" id="amount-${key}" data-money="${key}" value="${esc(state.entries[key]||'')}" inputmode="none" autocomplete="off" spellcheck="false" maxlength="7" placeholder="—" aria-describedby="shopFeed"></label>`).join('')}</div>
        <p id="shopFeed" role="status" class="${warning?'wrong':''}">${warning?advice(result,warning):t('chooseAnAmountAndUse')}</p>
        <div class="shop-keypad">${['7','8','9','del','4','5','6','erase','1','2','3','next','0','.'].map(k=>{
          const glyph=({del:'ArrowLeft',next:'ArrowRight'})[k]
          const key=({del:t('backspace'),erase:t('clear'),next:t('nextField')})[k]||k
          return glyph?ib('key:'+k,key,glyph,'shop-key '+k):action('key:'+k,key,'','shop-key key-'+(k==='.'?'dot':k))
        }).join('')}</div>
        ${action('check',t('checkAmounts'),'Check','solid shop-wide','id="checkGo"')}
      </section>
    </div>
  </div>`
}
function success(result){
  const all=state.receipts.length===orders.length
  const o=order(),g=result.compare&&goods[result.compare.id]
  return `<div class="shop-page">
    ${topBar()}
    <div class="shop-content shop-finish">
      <section class="shop-panel shop-praise">
        <div class="shop-medallion">${icon('Badge',68)}</div>
        <h2 id="checkStatus">${all?t('allOrdersComplete'):t('paidInFull')}</h2>
        <div class="shop-happy">${o.needs.map(n=>avatar(n.who)).join('')}</div>
        <p>${t('everyoneGotWhatTheyAsked')}<br>${t('completed')} ${state.receipts.length} / ${orders.length}</p>
        ${action('next',all?t('playAgain'):t('nextOrder'),'ArrowRight','solid shop-wide','id="checkGo"')}
        <div class="shop-links">${action('_export',t('exportReceipt'),'Download')+action('history',t('receiptBook'),'Ticket')}</div>
      </section>
      <section class="shop-panel shop-receipt" id="checkFields">
        <h2>${icon('Ticket',26)}${t('receipt')}</h2>
        <ul class="shop-lines">${Object.entries(state.basket).map(([id,n])=>line(goods[id],n,false,true)).join('')}</ul>
        <div class="shop-totals">
          ${result.saved?`<p>${t('regularPrices')}<b>${money(result.total+result.saved)}</b></p><p>${t('savedLabel')}<b>−${money(result.saved)}</b></p>`:''}
          <p class="shop-total">${t('totalLabel')}<b>${money(result.total)}</b></p>
          ${o.tender?`<p>${t('change')}<b>${money(o.tender)} − ${money(result.total)} = ${money(o.tender-result.total)}</b></p>`:''}
          ${g?`<p>${fieldName('unit',result)}<b>${money(g.cents)} ÷ ${g.amount/100} = ${money(result.questions.unit)}</b></p>`:''}
          <p>${t('budgetLeft')}<b>${money(o.budget-result.total)}</b></p>
        </div>
      </section>
    </div>
  </div>`
}
function render(key){
  const result=assess(state)
  return key==='shop'?shopping(result):key==='basket'?basket(result):till(result)
}
function selectField(key){
  activeField=key
  for(const input of $$('[data-money]'))input.closest('label').classList.toggle('chosen',input.dataset.money===key)
}
function numberInput(input,raw){
  const value=raw.normalize('NFKC').replace(/[，,]/g,'.')
  const key=input.dataset.money
  input.value=/^\d{0,4}(?:\.\d{0,2})?$/.test(value)?value:(state.entries[key]||'')
  if(input.value)state.entries[key]=input.value
  else delete state.entries[key]
  warning=null
  const feedback=$('#shopFeed')
  if(feedback){feedback.classList.remove('wrong');feedback.textContent=t('checkTheAmountsWhenReady')}
}
function keypress(key){
  const fields=$$('[data-money]'),i=fields.findIndex(x=>x.dataset.money===activeField)
  const input=fields[i]
  if(!input)return
  if(key==='next'){fields[(i+1)%fields.length].focus({preventScroll:true});return}
  const val=input.value
  // A button tap can blur the field before its click reaches us. Keep track
  // of the automatic retry selection so the next digit replaces the answer.
  const selected=(warning?.field===activeField&&input.dataset.retry==='yes')||
    (input.selectionStart===0&&input.selectionEnd===val.length)
  const base=selected?'':val
  numberInput(input,key==='del'?val.slice(0,-1):key==='erase'?'':key==='.'&&!base?'0.':base+key)
  input.setSelectionRange(input.value.length,input.value.length)
}
function checkout(){
  const error=verify(state)
  if(error?.field){
    const feed=$('#shopFeed')
    warning=error
    feed.classList.add('wrong')
    feed.textContent=advice(assess(state),error)
    const field=$('#amount-'+error.field)
    field.focus({preventScroll:true})
    field.select()
    field.dataset.retry='yes'
    selectField(error.field)
    return
  }
  if(error){show('basket');return}
  state=submit(state)
  warning=null
  show('checkout',true)
  if(!reduced()){
    const wing=$('.shop-praise')
    for(let i=0;i<20;i++){
      const el=document.createElement('i')
      el.className='shop-confetti'
      el.style.cssText=`left:${(i*37)%97}%;background:${['#ffc446','#f47556','#53dbc6','#fff4ad'][i%4]}`
      wing.append(el)
      const anim=el.animate([{transform:'rotate(0deg)',opacity:1},{transform:`translate(${Math.sin(i)*46}px,330px) rotate(${i*71}deg)`,opacity:0}],{duration:1000+(i%4)*180,delay:i*15,easing:'ease-out'})
      anim.onfinish=()=>el.remove()
    }
  }
}

// ResizeObserver can run while the till reflows on rotation. Paint on the next
// frame, once layout is stable, without forcing a second layout inside the observer.
function paintOnResize(element,draw){
  let frame=0,width=element.clientWidth,height=element.clientHeight
  draw()
  const observer=new ResizeObserver(()=>{
    if(width===element.clientWidth && height===element.clientHeight)return
    cancelAnimationFrame(frame)
    frame=requestAnimationFrame(()=>{
      if(!element.isConnected)return
      width=element.clientWidth
      height=element.clientHeight
      draw()
    })
  })
  observer.observe(element)
  return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
}
function mountShop(){
  const studio=$('#studio')
  studio.classList.toggle('browsing',view.zoom>=0)
  if(view.zoom>=0){
    const scene=$('#storeArt')
    const close={turn:.44,lift:.12,far:0,place:view.zoom,target:view.zoom,moving:false,group:view.group,picked:state.picked,face:view.face}
    cleanup(paintOnResize(scene,()=>{
      const blocks=store(scene,lang(),close,state.basket)
      closeCells=blocks
      for(const b of blocks){
        const el=$('[data-product="'+b.id+'"]')
        if(el)el.style.cssText=`left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px`
      }
    }))
    listen(document,'keydown',e=>{
      if(e.key==='Escape'&&!$('#sheet').open&&!e.defaultPrevented)leaveShelf()
    })
    return
  }
  const carryArt=$('#carryArt')
  cleanup(paintOnResize(carryArt,()=>carry(carryArt,lang(),state)))
  walker=mountWalking(view,{
    examine:inspect,picked:state.picked,
    browse:id=>{
      $('#toast').hidden=true
      view.zoom=id
      view.face=facingShelf(view.p)
      const g=goods[order().needs[view.want]?.id]
      view.group=g?.aisle===id?g.group:0
      show('shop');$('#leaveShelf').focus({preventScroll:true})},
    pay:()=>show('checkout',true),
  })
}
function leaveShelf(){
  $('#toast').hidden=true
  view.zoom=-1
  show('shop')
  $('#walkerAct')?.focus({preventScroll:true})
}
function suggest(){
  const result=assess(state)
  const next=result.progress.find(x=>!x.done)
  view.want=next?order().needs.indexOf(next.need):-1
  view.target=next?goods[next.need.id].aisle:result.issues.length?goods[order().needs[0].id].aisle:3
}

function mount(key){
  const studio=$('#studio')
  studio.classList.toggle('market-enlarged',expanded)
  studio.dataset.shopPage=key
  document.title=title()+' · DD365 015'
  // The loading panel is still above the work area until Classroom's bundle
  // load event. Only the persistent portal bar consumes viewport height.
  const portalBar=studio.closest('.shell')?.querySelector(':scope > .bar')
  const adapt=()=>{
    const top=portalBar?.getBoundingClientRect().height||0
    studio.style.setProperty('--shop-offset',Math.ceil(top)+'px')
    studio.style.setProperty('--shop-view',Math.round(window.innerHeight)+'px')
  }
  if(portalBar)cleanup(paintOnResize(portalBar,adapt))
  else adapt()
  listen(window,'resize',adapt)
  if(window.visualViewport)listen(visualViewport,'resize',adapt)
  const e=$('.investigate [data-act="_tab:basket"]')
  if(e&&count(state)){
    const badge=document.createElement('i')
    badge.className='shop-nav-count'
    badge.textContent=String(count(state))
    e.append(badge)
  }
  if(key==='shop')mountShop()
  if(key==='checkout'&&!state.complete&&!canPay(view.p)){
    queueMicrotask(()=>{view.zoom=-1;show('shop',true);toast(t('tillHeading'))})
  }
  if($('#conveyor')){
    const canvas=$('#conveyor')
    cleanup(paintOnResize(canvas,()=>belt(canvas,lang(),state)))
    for(const input of $$('[data-money]')){
      listen(input,'focus',()=>selectField(input.dataset.money))
      listen(input,'pointerdown',()=>{delete input.dataset.retry})
      listen(input,'input',()=>numberInput(input,input.value))
      listen(input,'keydown',e=>{
        if(e.key!=='Enter')return
        e.preventDefault()
        const last=$$('[data-money]').at(-1)
        if(input===last)checkout()
        else keypress('next')
      })
    }
    listen(document,'keydown',e=>{
      if(e.defaultPrevented||$('#sheet').open||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,[contenteditable]'))return
      if(/^[0-9.]$/.test(e.key)||e.key==='Backspace'){
        e.preventDefault()
        keypress(e.key==='Backspace'?'del':e.key)
        touchWork()
      }
    })
  }
}
function act(a,arg,rest,button,event){
  switch(a){
    case 'stretch':
      expanded=!expanded
      show(page(),true)
      break
    case 'orders':menu();break
    case 'deal-now':fresh(12);break
    case 'batch':
      $$('.shop-levels[data-family]').forEach(el=>{el.hidden=el.dataset.family!==arg})
      $$('.order-batch button').forEach(el=>el.setAttribute('aria-pressed',String(el===button)))
      break
    case 'level':
      if(Number(arg)===state.index)dismiss()
      else fresh(Number(arg))
      break
    case 'agree':fresh(Number(arg),true);break
    case 'repeat':fresh(state.index);break
    case 'next':fresh(nextOrder(state).index,true);break
    case 'history':history();break
    case 'archive':{
      // The shared exporter revokes its blob when this same dialog closes.
      // Finish closing the history first, so it cannot revoke the fresh preview.
      const archived=state.receipts.find(x=>x.index===Number(arg))
      $('#sheet').addEventListener('close',()=>{
        openReceipt=archived
        $('#studio [data-act="_export"]').click()
      },{once:true})
      dismiss()
      break
    }
    case 'list':
      view.list=!view.list
      $('#walkList').classList.toggle('folded',!view.list)
      $('#listSwitch').setAttribute('aria-expanded',String(view.list))
      break
    case 'map':
      view.map=!view.map
      $('#walkMap').hidden=!view.map
      $('#walkGuide').setAttribute('aria-expanded',String(view.map))
      $('#walkGuide').setAttribute('aria-label',t(view.map?'hideMap':'showMap'))
      break
    case 'need':{
      if(state.complete){show('checkout');break}
      view.want=Number(arg)
      const aisle=goods[order().needs[view.want].id].aisle
      $$('.shop-need').forEach(el=>{el.dataset.target=String(el===button)})
      if(page()!=='shop'||view.zoom>=0){
        view.zoom=-1
        view.target=aisle
        show('shop',true)
      }else walker.focusTarget(aisle)
      if(innerWidth<700){
        view.list=false
        $('#walkList').classList.add('folded')
        $('#listSwitch').setAttribute('aria-expanded','false')
      }
      toast(t('wayTo',local(departments[aisle])))
      break
    }
    case 'leave':leaveShelf();break
    case 'group':
      if(Number(arg)>=0&&Number(arg)<3){
        $('#toast').hidden=true
        view.group=Number(arg)
        show('shop')
        $('[data-act="group:'+arg+'"]')?.focus({preventScroll:true})
      }
      break
    case 'item':{
      const g=goods[arg],cell=closeCells.find(c=>c.id===arg)
      if(g?.aisle!==view.zoom||!cell)break
      const slots=faceCopies(g,view.face)
      const free=available(state,arg,slots)
      let slot=free.includes(slots[1])?slots[1]:free[0]
      if(event?.detail&&cell.centres?.length&&free.length){
        const rect=$('#storeArt').getBoundingClientRect()
        const x=event.clientX-rect.left,y=event.clientY-rect.top
        if(y<cell.ticket){
          const gap=a=>a.y===undefined?Math.abs(a.x-x):Math.hypot(a.x-x,a.y-y)
          slot=cell.centres.reduce((a,b)=>gap(a)<gap(b)?a:b).slot
          if(!free.includes(slot)){toast(t('emptySlot'));break}
        }
      }
      if(!free.length){toast(t(lookUp(state,arg)?'emptySlot':'stockLimit'));break}
      inspect(g,slot)
      break
    }
    case 'spin':spin+=Number(arg)*Math.PI/3;updateHand();break
    case 'quantity':{
      const max=lookUp(state,examined)
      inspectQty=clamp(inspectQty+Number(arg),1,max)
      $('#handQty').value=String(inspectQty)
      const bonus=$('#shopBonus')
      if(bonus)bonus.textContent=freeCount(goods[examined],(state.basket[examined]||0)+inspectQty,lang())||t('noStack')
      $('[data-act="quantity:-1"]').disabled=inspectQty<=1
      $('[data-act="quantity:1"]').disabled=inspectQty>=max
      break
    }
    case 'add':{
      const id=examined
      const next=edit(state,id,inspectQty,chosenSlot)
      if(next===state){dismiss();toast(t('emptySlot'));break}
      state=next
      suggest()
      warning=null
      show('shop')
      flight(id)
      const issue=assess(state).issues.find(x=>x.id===id)
      const note=issue?issueText(issue,state):titleOf(goods[id])+' × '+inspectQty+t('added')
      $('.shop-status').textContent=note
      toast(note)
      break
    }
    case 'adjust':{
      const before=state.basket[arg]||0
      state=edit(state,arg,rest[0]==='-9'?-supply:Number(rest[0]))
      suggest()
      warning=null
      show('basket')
      const back=before-(state.basket[arg]||0)
      if(back>0)toast(t('basketUpdate',back))
      break
    }
    case 'key':keypress(arg);break
    case 'check':checkout();break
  }
}
run({
  start:'shop',
  tabs:()=>[['shop',t('explore'),'Store'],['basket',t('basket'),'Basket'],['checkout',state.complete?t('receiptLabel'):t('checkoutLabel'),state.complete?'Ticket':'Till']],
  render,mount,action:act,
  before:key=>{
    warning=null
    if(key==='shop')view.zoom=-1
    if(key==='checkout'&&!state.complete&&!canPay(view.p)){
      view.target=3
      view.zoom=-1
      if(page()){
        show('shop',true)
        toast(t('tillHeading'))
      }
      return false
    }
  },
  save:()=>state,validate,
  load(value,historyStep){
    state=value
    if(!historyStep){
      clearView()
      // Saved calculations and paid receipts were written at the register.
      if(value.complete||Object.keys(value.entries).length)Object.assign(view.p,{x:desk.x,z:desk.z0-1.5})
    }else suggest()
    warning=null
    return value.complete||Object.keys(value.entries).length?'checkout':'shop'
  },
  reset(){state=begin();clearView()},
  output(){
    const archive=openReceipt
    openReceipt=null
    return shoppingCard(archive?{...archive,complete:true}:state)
  },
  outputLabel:()=>t('shoppingListAndReceipt'),
  reading:()=>evidence(state),
  help:()=>({
    intro:t('readEachRequestShopWithin'),
    steps:[
      [t('walkAround'),t('moveHint')+' '+t('keyHint')],
      [t('explore'),t('tapARequestOrSwipe')],
      [t('pickItems'),t('tapAnItemToRead')],
      [t('compare'),t('compareDifferentWeightsByCost')],
      [t('pay'),t('leaveForTill')+' '+t('stayWithinBudgetSubtractThe')],
    ],
    limit:t('theFamiliesBrandsAndPrices'),
    sources:[],credit:t('originalShopPackagingAndOrders'),
  }),
})
