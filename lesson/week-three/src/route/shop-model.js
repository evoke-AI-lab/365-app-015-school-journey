import { shopLabels as labels } from '../../../../lib/i18n.ts'
import {supply,takeCopies} from './stock-layout.js'
// All prices, comparisons and accepted answers are in integer Hong Kong cents.
// Baskets never contain editable prices or computed totals.
export const departments = [
  [...labels.coldDrinks,'#007868','#c7f1dc'],
  [...labels.breakfastLabel,'#be5232','#ffe5ab'],
  [...labels.pantryLabel,'#355c91','#cbe8fb'],
  [...labels.checkout,'#d84132','#ffede1'],
  [...labels.freshStand,'#61851a','#e6f6b1'],
]
export const families = {
  mum: [...labels.mum], dad: [...labels.dad], gran: [...labels.gran],
  boy: [...labels.littleBrother], girl: [...labels.bigSister],
}
const types = {
  g: [...labels.juicyOrange,4,'pc','fruit'],
  a: [...labels.redApple,4,'pc','fruit'],
  e: [...labels.greenPear,4,'pc','fruit'],
  l: [...labels.lemonade,0,'mL','flask'],
  y: [...labels.berryYogurt,0,'g','cup'],
  t: [...labels.peachTea,0,'mL','tea'],
  s: [...labels.soyaMilk,0,'mL','carton'],
  b: [...labels.wheatLoaf,1,'g','loaf'],
  h: [...labels.goldenHoney,1,'g','jar'],
  n: [...labels.nuts,1,'g','pouch'],
  f: [...labels.flakes,1,'g','box'],
  p: [...labels.spaghetti,2,'g','tall'],
  k: [...labels.tomatoKetchup,2,'g','sauce'],
  d: [...labels.pumpkinSoup,2,'g','tin'],
  u: [...labels.oliveOil,2,'mL','oil'],
  m: [...labels.milk,0,'mL','carton'],
  j: [...labels.orangeJuice,0,'mL','bottle'],
  o: [...labels.oats,1,'g','box'],
  c: [...labels.cookies,1,'g','pouch'],
  v: [...labels.corn,2,'g','tin'],
  r: [...labels.rice,2,'g','sack'],
}
// Original store identities. The headings are printed separately from pack sizes
// so a second size of the same brand remains a real decision.
const stock = [
  ['ma',...labels.mooVale,1000,1850,'#1974bc','#a5ddfc','#fbffed'],
  ['mb',...labels.mooVale,500,1050,'#037fa1','#8ae4e8','#f7fff4'],
  ['mc',...labels.petalCow,1000,1680,'#b63655','#ff8f9e','#fff3cd'],
  ['ja',...labels.sunnyPip,250,650,'#c73f22','#ff9514','#fff3b9'],
  ['jb',...labels.sunnyPip,500,1150,'#ae351c','#f87716','#ffe78b',2000],
  ['jc',...labels.zestBoat,500,1250,'#14664d','#72cb78','#ffe168'],
  ['oa',...labels.dawnOak,400,2200,'#147461','#8ad6a3','#fff2c6'],
  ['ob',...labels.dawnOak,600,2700,'#15547f','#8ac7da','#ffedb1'],
  ['oc',...labels.oatBloom,400,1840,'#7f3963','#ef95b3','#ffe7c2'],
  ['ca',...labels.lunaChip,150,1400,'#613ea1','#b09aff','#ffda63',2300],
  ['cb',...labels.lunaChip,300,2340,'#994324','#ec8b4e','#fff0b6'],
  ['cc',...labels.cubCrumb,150,1250,'#a62748','#ea5562','#ffe88f'],
  ['va',...labels.cobIsle,200,900,'#0d745a','#6ab75a','#ffde47',1500],
  ['vb',...labels.cobIsle,400,1520,'#1d6398','#78bfde','#ffe355'],
  ['vc',...labels.fieldHut,200,850,'#ae4322','#f9784b','#ffe698'],
  ['ra',...labels.riceCloud,1000,2500,'#323f85','#99adee','#fff4e2'],
  ['rb',...labels.riceCloud,2000,4400,'#106980','#6cd8de','#fffbf0'],
  ['rc',...labels.heronRow,1000,2400,'#a23b4b','#f5878a','#fff3da'],
  ['la',...labels.packLA,330,800,'#986008','#ffe139','#fffcec',0,true,0],
  ['lb',...labels.packLB,600,1200,'#057248','#bbeb47','#fffde1',0,false,25],
  ['lc',...labels.packLC,330,750,'#1269ad','#97edf8','#fff987',0,false,0],
  ['ya',...labels.packYA,120,1000,'#af225d','#fe8cba','#fff2fb',0,false,20],
  ['yb',...labels.packYB,200,1450,'#633290','#e4b5ff','#fff7fa',0,false,0],
  ['yc',...labels.packYC,120,950,'#bb3c36','#ffb38e','#fff1eb',0,true,0],
  ['ta',...labels.packTA,500,1250,'#a54335','#ff9b6d','#ffeed5',0,false,20],
  ['tb',...labels.packTB,300,850,'#934183','#ffacce','#fff8cc',0,false,0],
  ['tc',...labels.packTC,500,1100,'#5d6422','#ecd479','#fff7de',0,true,0],
  ['sa',...labels.packSA,250,600,'#32744d','#b1de82','#ffffd7',0,true,25],
  ['sb',...labels.packSB,500,1000,'#28807c','#96e1c8','#fffcde',0,false,20],
  ['sc',...labels.packSC,250,500,'#a55825','#ffc072','#fffddd',0,false,0],
  ['ba',...labels.packBA,300,1600,'#884419','#f1b75b','#fff1ca',0,true,0],
  ['bb',...labels.packBB,500,2000,'#a43d22','#ff953f','#fff1c6',0,false,25],
  ['bc',...labels.packBC,300,1350,'#1f6895','#b8e4ff','#fff1c6',0,false,0],
  ['ha',...labels.packHA,250,3200,'#814410','#ffbd20','#fff7c4',0,false,25],
  ['hb',...labels.packHB,400,4200,'#773c27','#f78b25','#ffe5a3',0,false,0],
  ['hc',...labels.packHC,250,2900,'#b84059','#ffd472','#fff6e7',0,false,10],
  ['na',...labels.packNA,100,1800,'#943726','#ff945e','#ffeddc',0,true,0],
  ['nb',...labels.packNB,200,3000,'#a8521b','#f7ce67','#fff3db',0,false,20],
  ['nc',...labels.packNC,100,1500,'#1e6762','#86dcce','#fff5c8',0,false,0],
  ['fa',...labels.packFA,200,2400,'#24458b','#5ebcfa','#fff5bc',0,false,20],
  ['fb',...labels.packFB,350,3500,'#6b3da3','#b5a7ff','#fff6dd',0,false,0],
  ['fc',...labels.packFC,200,2100,'#aa4420','#ffcc3d','#fff6be',0,true,0],
  ['pa',...labels.packPA,400,1400,'#186844','#81d67c','#fff1bd',0,true,0],
  ['pb',...labels.packPB,600,1800,'#174881','#88aff1','#fff0c5',0,false,20],
  ['pc',...labels.packPC,400,1200,'#bd4922','#ee9c55','#ffefaf',0,false,0],
  ['ka',...labels.packKA,300,1600,'#a92124','#f87054','#ffeecf',0,false,25],
  ['kb',...labels.packKB,500,2100,'#8c1d29','#f65445','#fff6e8',0,false,0],
  ['kc',...labels.packKC,300,1450,'#147455','#9dd75f','#fff0cf',0,true,0],
  ['da',...labels.packDA,300,1800,'#9c4b18','#f7b543','#fff3df',0,true,20],
  ['db',...labels.packDB,500,2400,'#9d3c21','#ff8c56','#fff4b1',0,false,25],
  ['dc',...labels.packDC,300,1600,'#246248','#aadb8a','#fffcee',0,false,0],
  ['ua',...labels.packUA,250,3800,'#465c20','#afcf4b','#f2f6cc',0,false,20],
  ['ub',...labels.packUB,500,6400,'#0b514d','#82be59','#f4f7c5',0,false,25],
  ['uc',...labels.packUC,250,3400,'#303f81','#869ada','#f7f4c0',0,false,0],
  ['ga',...labels.juicyOrange,1,450,'#cb480b','#ff9611','#fff2ab',0,true,0],
  ['aa',...labels.redApple,1,500,'#9f1437','#f73037','#ffd1a4',0,false,20],
  ['ea',...labels.greenPear,1,650,'#659318','#c3dc32','#ffffb5'],
]
export const goods = Object.fromEntries(stock.map(([id,zh,en,amount,cents,dark,light,paper,pair=0,free=false,pct=0])=>{
  const kind=id[0], [z,e,aisle,unit,shape]=types[kind]
  return [id,{id,kind,brand:[zh,en],name:[z,e],aisle,unit,shape,amount,cents,dark,light,paper,pair,free,pct,sale:!!(pair||free||pct)}]
}))
export const shelves = departments.map((_,a)=>Object.values(goods).filter(x=>x.aisle===a))
for(const shelf of shelves)shelf.forEach((g,i)=>{g.place=i;g.group=Math.floor(i/6)})
const need = (who,id,count=1,choice='exact') => ({who,id,count,choice})
const task = (zh,en,budget,tender,needs,discount=false) => ({title:[zh,en],budget,tender,needs,discount})
export const orders = [
  task(...labels.breakfastRun,2800,0,[need('mum','ma'),need('boy','ja')]),
  task(...labels.parkPicnic,6000,10000,[need('girl','mb',2),need('dad','ca'),need('boy','jb',2)]),
  task(...labels.theThirdTin,5000,5000,[need('gran','va',3),need('boy','cc'),need('mum','jc')],true),
  task(...labels.oatShowdown,5000,5000,[need('gran','ob',1,'unit'),need('mum','mc')]),
  task(...labels.dinnerFor54,5400,10000,[need('dad','mc',1,'any'),need('gran','rc',1,'any'),need('girl','ja',2)]),
  task(...labels.familyParty,12500,15000,[need('gran','ra'),need('mum','ob',1,'unit'),need('girl','ca',3),need('dad','va',2),need('boy','jb',2)],true),
  task(...labels.twoKindsOfMilk,3800,0,[need('mum','ma'),need('gran','mc')]),
  task(...labels.filmNight,6000,10000,[need('mum','ma'),need('boy','cc',2),need('dad','va',2)]),
  task(...labels.campingTrip,7300,10000,[need('boy','jb',3),need('gran','ra'),need('girl','ca')],true),
  task(...labels.bagsOfRice,7000,10000,[need('dad','rb',1,'unit'),need('girl','mb',2)]),
  task(...labels.makeItFit,4400,5000,[need('mum','oc',1,'any'),need('girl','mc',1,'any'),need('gran','vc',1,'any')]),
  task(...labels.weekendStockUp,12500,15000,[need('gran','rc',1,'any'),need('dad','oa'),need('mum','va',3),need('girl','jb',3),need('boy','ca',2)],true),
  task(...labels.lemonPicnic,3500,5000,[need('boy','la',3),need('girl','ya',2)],true),
  task(...labels.logoTrap,4500,5000,[need('mum','la',1),need('gran','lc',1),need('dad','lb',1),need('boy','yb',1)],true),
  task(...labels.berryBrunch,5000,5000,[need('girl','yc',2),need('boy','ba',2),need('mum','tb',2)],true),
  task(...labels.soySale,4500,5000,[need('gran','sa',3),need('boy','sb',2),need('girl','sc',2)],true),
  task(...labels.peachParty,5500,10000,[need('dad','ta',1),need('girl','tc',3),need('mum','bc',1)],true),
  task(...labels.honeyToast,7500,10000,[need('mum','bb',1),need('dad','ha',1),need('gran','hc',1)],true),
  task(...labels.trailMix,6500,10000,[need('boy','na',2),need('gran','nb',1),need('girl','nc',1)],true),
  task(...labels.cerealRace,8000,10000,[need('boy','fa',1),need('dad','fb',1),need('girl','fc',2)],true),
  task(...labels.pastaParty,6500,10000,[need('dad','pa',3),need('mum','ka',1),need('gran','pb',1)],true),
  task(...labels.sauceQuiz,5000,5000,[need('boy','kc',2),need('girl','kb',1),need('dad','pc',1)],true),
  task(...labels.pumpkinFeast,7500,10000,[need('mum','da',3),need('dad','db',1),need('gran','dc',1)],true),
  task(...labels.oilGifts,16000,20000,[need('boy','ua',1),need('gran','ub',1),need('mum','uc',1),need('dad','hb',1)],true),
  task(...labels.fruitBox,2500,5000,[need('boy','ga',3),need('girl','aa',2),need('gran','ea',1)],true),
]
export const money = cents => '$'+(cents/100).toFixed(2)
export const pack = g => g.amount+'\u00a0'+g.unit
export const unitPrice = id => goods[id].cents*100/goods[id].amount
// Calculate each competing offer over the full line, independently.
// The best one wins. A leftover single never receives a second discount.
export function offer(g,n){
  const free=Math.floor(n/2)
  const percent=g.pct?Math.round(g.cents*g.pct/100)*n:0
  if(g.free&&free&&free*g.cents>=percent)return {kind:'free',free,saved:free*g.cents}
  if(g.pct)return {kind:'percent',free:0,saved:percent}
  if(g.pair&&free)return {kind:'pair',free:0,saved:free*(2*g.cents-g.pair)}
  return {kind:'single',free:0,saved:0}
}
export function price(id,n) {
  const g=goods[id],regular=g.cents*n,{saved}=offer(g,n)
  return {regular,saved,net:regular-saved}
}
export function parseMoney(s) {
  if(typeof s!=='string')return null
  const raw=s.normalize('NFKC').trim()
  if(!/^\d{1,4}(?:\.\d{1,2})?$/.test(raw))return null
  const [whole,fraction='']=raw.split('.')
  return Number(whole)*100+Number(fraction.padEnd(2,'0'))
}
export const begin = (index=0,receipts=[]) => ({
  schema:'smart-shopper-v2',index,basket:{},picked:{},entries:{},complete:false,receipts
})
export const paid = state => state.complete
export const receipt = state => state.receipts.find(x=>x.index===state.index)
export const nextOrder = state => begin((state.index+1)%orders.length,state.receipts)
export const count = state => Object.values(state.basket).reduce((sum,n)=>sum+n,0)
export function edit(state,id,delta,from) {
  if(state.complete || !Object.hasOwn(goods,id) || !Number.isInteger(delta))return state
  const basket={...state.basket}
  const n=Math.max(0,Math.min(supply,(basket[id]||0)+delta))
  if(n===(basket[id]||0))return state
  const slots=takeCopies(state,id,n,from)
  if(!slots)return state
  const picked={...state.picked}
  if(n){
    basket[id]=n
    picked[id]=slots
  }else{
    delete basket[id]
    delete picked[id]
  }
  return {...state,basket,picked,entries:{}}
}
export function mismatch(need,id) {
  const g=goods[id], wanted=goods[need.id]
  if(g.kind!==wanted.kind)return 'extra'
  if(need.choice==='unit')return unitPrice(id)>unitPrice(need.id)?'unit':''
  if(need.choice==='exact'&&g.brand[0]!==wanted.brand[0])return 'brand'
  if(g.amount!==wanted.amount)return 'size'
  return ''
}
export function assess(state) {
  const order=orders[state.index], issues=[], skus=Object.keys(state.basket)
  // Allocate the most restricted requests first. A carton can belong to one person only.
  const remaining={...state.basket}
  const progress=order.needs.map(need=>({need,n:0,done:false,wrong:false}))
  const priority={exact:0,unit:1,any:2}
  for(const row of [...progress].sort((a,b)=>priority[a.need.choice]-priority[b.need.choice])){
    for(const id of skus){
      if(!remaining[id]||mismatch(row.need,id))continue
      const n=Math.min(row.need.count-row.n,remaining[id])
      row.n+=n
      remaining[id]-=n
    }
    row.done=row.n===row.need.count
  }
  for(const row of progress){
    if(row.done)continue
    const need=row.need
    const id=skus.find(id=>remaining[id]&&goods[id].kind===goods[need.id].kind)
    if(id){
      row.wrong=true
      issues.push({id,reason:mismatch(need,id),need})
      remaining[id]-=Math.min(remaining[id],need.count-row.n)
    }else issues.push({reason:'missing',need})
  }
  let total=0, saved=0
  for(const id of skus){
    if(remaining[id]){
      const row=progress.find(x=>!mismatch(x.need,id))
      if(row){
        row.wrong=true
        row.done=false
        row.n+=remaining[id]
        issues.push({id,reason:'many',need:row.need})
      }else issues.push({id,reason:'extra'})
    }
    const line=price(id,state.basket[id])
    total+=line.net
    saved+=line.saved
  }
  if(total>order.budget)issues.push({reason:'budget'})
  const questions={}
  const compare=order.needs.find(x=>x.choice==='unit')
  if(compare)questions.unit=unitPrice(compare.id)
  if(order.discount)questions.discount=saved
  questions.total=total
  if(order.tender)questions.change=order.tender-total
  const discounts=skus.map(id=>goods[id])
  const free=discounts.some(g=>g.free),pct=discounts.some(g=>g.pct)
  const promotion=discounts.some(g=>g.pct&&g.free)?'noStack':free&&pct?'mathMixed':free?'mathFree':pct?'mathPercent':''
  return {progress,total,saved,issues,questions,compare,promotion}
}
export function verify(state){
  const {issues,questions}=assess(state)
  if(issues.length)return issues[0]
  for(const [field,expected] of Object.entries(questions)) {
    const n=parseMoney(state.entries[field])
    if(n===null)return {field,reason:'blank'}
    if(n!==expected)return {field,reason:n<expected?'low':'high'}
  }
  return null
}
export function submit(state){
  if(state.complete||verify(state))return state
  const {index,basket,entries}=state
  return {...state,complete:true,receipts:[...state.receipts.filter(r=>r.index!==index),{index,basket,entries}]}
}
function object(x){return !!x&&typeof x==='object'&&!Array.isArray(x)}
function exact(x,fields){return object(x)&&fields.length===Object.keys(x).length&&fields.every(k=>Object.hasOwn(x,k))}
function draft(x){
  if(!Number.isInteger(x.index)||x.index<0||x.index>=orders.length||!object(x.basket)||!object(x.entries))return false
  if(!Object.entries(x.basket).every(([id,n])=>Object.hasOwn(goods,id)&&Number.isInteger(n)&&n>=1&&n<=supply))return false
  const {questions,issues}=assess(x)
  if(issues.length&&Object.keys(x.entries).length)return false
  return Object.entries(x.entries).every(([field,v])=>Object.hasOwn(questions,field)&&typeof v==='string'&&/^\d{0,4}(?:\.\d{0,2})?$/.test(v))
}
export function validate(x){
  if(x?.schema==='smart-shopper-v1'){
    // A v1 basket held quantities only. Reserve a deterministic set of real
    // copies for it; a v2 file must supply its entire checked slot ledger.
    if(!exact(x,['schema','index','basket','entries','complete','receipts'])||!draft(x)||!Array.isArray(x.receipts))return null
    if([x,...x.receipts].some(r=>!r||r.index>=12||!object(r.basket)||Object.entries(r.basket).some(([id,n])=>!('mjocvr'.includes(id[0]))||n>9)))return null
    const picked=Object.fromEntries(Object.entries(x.basket).map(([id,n])=>[id,takeCopies(x,id,n)]))
    x={...x,picked,schema:'smart-shopper-v2'}
  }
  if(!exact(x,['schema','index','basket','picked','entries','complete','receipts'])||x.schema!=='smart-shopper-v2'||typeof x.complete!=='boolean'||!draft(x))return null
  if(!exact(x.picked,Object.keys(x.basket)))return null
  for(const [id,slots] of Object.entries(x.picked)){
    if(!Array.isArray(slots)||slots.length!==x.basket[id]||new Set(slots).size!==slots.length)return null
    if(slots.some(s=>!Number.isInteger(s)||s<0||s>=supply))return null
  }
  if(!Array.isArray(x.receipts)||x.receipts.length>orders.length||new Set(x.receipts.map(r=>r?.index)).size!==x.receipts.length)return null
  for(const r of x.receipts){
    if(!exact(r,['index','basket','entries'])||!draft(r)||verify(r))return null
  }
  if(x.complete){
    const r=receipt(x)
    if(!r||verify(x)||JSON.stringify([x.basket,x.entries])!==JSON.stringify([r.basket,r.entries]))return null
  }
  return x
}
