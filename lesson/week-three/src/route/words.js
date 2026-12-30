import { shopLabels as labels } from '../../../../lib/i18n.ts'
import { en } from '../shared/ui.js'
import {description} from './sale-labels.js'
import { offer, goods, families, orders, pack, money, assess, unitPrice, price } from './shop-model.js'
export const lang=()=>en()?1:0
export const local=piece=>piece[lang()]
export const shopText=(key,...values)=>local(labels[key]).replace(/\{(\d+)\}/g,(_,index)=>String(values[index]))
const tx=shopText
export const titleOf=g=>g.shape==='fruit'?local(g.name):local(g.brand)+' '+local(g.name)
export const skuLine=g=>g.shape==='fruit'?titleOf(g):titleOf(g)+' · '+pack(g)
export const deal=(g,long=false)=>description(g,lang(),long)
export const num=n=>String(n+1).padStart(2,'0')
export const heading=state=>num(state.index)+' · '+local(orders[state.index].title)
export const relative=need=>local(families[need.who])
export function request(need){
  const g=goods[need.id]
  if(need.choice==='unit')return local(g.name)+tx('lowestPricePer100G')
  if(need.choice==='any')return local(g.name)+' · '+pack(g)+tx('anyBrand')
  return skuLine(g)
}
export function issueText(issue,state){
  if(!issue)return tx('everythingMatchesAndFitsThe')
  const {reason,need,id}=issue
  const who=need?relative(need):''
  const g=id?goods[id]:null
  const w=need?goods[need.id]:null
  if(reason==='brand')return tx('wrongBrand',who,local(w.brand),local(g.brand))
  if(reason==='size')return tx('wrongPackSize',who,pack(w),pack(g))
  if(reason==='many')return tx('tooMany',who,need.count,local(w.name))
  if(reason==='extra')return tx('extraItem',titleOf(g))
  if(reason==='unit')return tx('anotherPackCostsLessPer')
  if(reason==='budget')return tx('overBudgetTryACheaper')
  if(reason==='missing'){
    const progress=assess(state).progress.find(p=>p.need===need)
    return tx('missingItem',who,need.count-(progress?.n||0),request(need))
  }
  return ''
}
export function fieldName(key,result){
  const g=result.compare&&goods[result.compare.id]
  return {
    total:tx('totalDue'),change:tx('change'),
    discount:tx('totalSaved'),unit:tx('per100g',g?local(g.name):''),
  }[key]
}
export function advice(result,error) {
  const {reason,field}=error
  if(reason==='blank')return tx('enterAnAmountWithUp')
  const clue={
    total: result.saved?tx('applyTheDealToEach'):tx('multiplyEachPackPriceBy'),
    change: tx('subtractTheTotalFromThe'),
    unit: tx('divideTheGramsBy100'),
    discount:tx('forEachPairSubtractThe'),
  }
  if(result.promotion&&(field==='total'||field==='discount')){
    clue[field]=tx(result.promotion+(field==='total'?'Total':'Saved'))
  }
  return fieldName(field,result)+(reason==='low'?tx('isTooLow'):tx('isTooHigh'))+clue[field]
}
export function formula(id,n){
  const g=goods[id]
  const d=offer(g,n)
  if(d.free)return tx('freeLine',n,d.free)+' · '+(n-d.free)+' × '+money(g.cents)
  if(d.kind==='percent')return n+' × '+money(g.cents)+' × '+(100-g.pct)+'%'
  const pairs=g.pair?Math.floor(n/2):0
  return pairs?pairs+' × '+money(g.pair)+(n%2?' + '+money(g.cents):''):n+' × '+money(g.cents)
}
// The classroom response has a 240-character limit. Keep every calculation
// together, then add only entire lines of evidence that still fit.
export function evidence(state){
  const order=orders[state.index],result=assess(state)
  const parts=[heading(state),tx('budget')+money(order.budget)]
  const append=line=>{
    if([...parts,line].join(' · ').length<=240)parts.push(line)
  }
  if(!state.complete){
    for(const [field,amount] of Object.entries(state.entries))if(amount)append(fieldName(field,result)+' $'+amount)
    for(const [id,n] of Object.entries(state.basket))append(n+' × '+skuLine(goods[id])+' @ '+money(goods[id].cents))
    if(!Object.keys(state.basket).length)for(const n of order.needs)append(relative(n)+' · '+request(n)+' × '+n.count)
  }else{
    append(tx('total')+money(result.total))
    if(result.saved)append(tx('saved')+money(result.saved))
    if(order.tender)append(tx('changeLabel')+money(order.tender)+' − '+money(result.total)+' = '+money(order.tender-result.total))
    if(result.compare)append(fieldName('unit',result)+' '+money(unitPrice(result.compare.id)))
    for(const [id,n] of Object.entries(state.basket))append(local(goods[id].brand)+' '+formula(id,n)+' = '+money(price(id,n).net))
  }
  return parts.join(' · ')
}
