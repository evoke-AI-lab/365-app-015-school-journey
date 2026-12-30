import {shopLabels as labels} from '../../../../lib/i18n.ts'
import {money,offer} from './shop-model.js'
const say=(lang,key,...parts)=>labels[key][lang].replace(/\{(\d+)\}/g,(_,index)=>String(parts[index]))
export const reduction=(g,l)=>say(l,'percentTag',({10:'九',20:'八',25:'七五'})[g.pct],g.pct)
export function offerTag(g,l){
  if(g.pair)return say(l,'pairTicket')+g.pair/100
  if(g.free&&g.pct)return say(l,'bestTag',reduction(g,l))
  if(g.free)return say(l,'freeTag')
  return g.pct?reduction(g,l):''
}
export function description(g,l,long=false){
  if(g.pair)return say(l,'pairOffer',money(g.pair))
  if(g.free&&g.pct)return say(l,long?'bestOffer':'bestShort',reduction(g,l))
  if(g.free)return say(l,'freeOffer')
  if(g.pct)return say(l,'percentDescription',reduction(g,l),g.pct)
  return ''
}
export function freeCount(g,n,l){
  const d=offer(g,n)
  if(d.free)return say(l,'freeFor',n,n-d.free,d.free)
  if(g.free&&!g.pct)return say(l,g.shape==='fruit'?'fruitFree':'freeMore')
  return ''
}

