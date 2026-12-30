import { texture, label, rect, ellipse } from './pack-art.js'
import { goods, orders, assess, money, price } from './shop-model.js'
import { shopText as t, lang, skuLine, request, relative, heading, fieldName, deal, formula } from './words.js'

// A shopping list is useful before paying. It must not leak a worked answer.
export function shoppingCard(state){
  const paid=state.complete,o=orders[state.index],result=assess(state),items=Object.entries(state.basket)
  const canvas=document.createElement('canvas')
  const ink='#193b38',green='#0c7060',red='#ae4128',muted='#506561'
  const lines=[]
  if(paid){
    if(result.saved){
      lines.push([t('regularPrices'),money(result.total+result.saved)])
      lines.push([t('savedLabel'),money(result.saved)])
    }
    lines.push([t('totalDue'),money(result.total),true])
    if(o.tender)lines.push([t('change'),money(o.tender)+' − '+money(result.total)+' = '+money(o.tender-result.total)])
    if(result.compare){
      const g=goods[result.compare.id]
      lines.push([fieldName('unit',result),money(g.cents)+' ÷ '+g.amount/100+' = '+money(result.questions.unit)])
    }
    lines.push([t('budgetLeft'),money(o.budget)+' − '+money(result.total)+' = '+money(o.budget-result.total)])
  }else{
    if(o.tender)lines.push([t('cashPaid'),money(o.tender)])
    for(const key of Object.keys(result.questions))lines.push([fieldName(key,result),state.entries[key]?'$'+state.entries[key]:'$ __________'])
  }
  const W=1120,H=604+o.needs.length*60+items.length*132+lines.length*72
  canvas.width=W;canvas.height=H
  const c=canvas.getContext('2d')
  const left=(s,y,sz=34,col=ink,x=96,max=878,w=710)=>label(c,s,x,y,sz,col,max,w,'left')
  const right=(s,y,sz=34,col=ink,max=475)=>label(c,s,W-96,y,sz,col,max,760,'right')
  const rule=y=>{
    for(let i=85;i<W-86;i+=27)rect(c,i,y,15,3,'#b5cbc0')
  }
  rect(c,0,0,W,H,'#e2f1e3')
  rect(c,52,50,W-104,H-100,'#fffdf5',22)
  rect(c,52,50,W-104,158,green,22)
  rect(c,52,128,W-104,82,green)
  for(let i=0;i<24;i++)rect(c,78+41*i,53,21,11,'#89caa4')
  left(t('smartShopper'),109,37,'#b2f6d3')
  left(paid?t('shoppingReceipt'):t('shoppingWorksheet'),165,49,'#fff',96,717,850)
  right('DD365 · 015',111,31,'#fff')
  right('HKD',164,28,'#ffe587')
  left(heading(state),260,39,green,96,555)
  right(t('budget')+money(o.budget),260,36,ink,342)
  let y=332
  for(const need of o.needs){
    left(relative(need),y,29,muted,96,206)
    left(request(need),y,31,ink,320,616)
    right('× '+need.count,y,34,green,94)
    y+=60
  }
  rule(y-7)
  y+=38
  left(t('basket'),y,34,green)
  if(!paid)right(t('notYetPaid'),y,31,red)
  y+=90
  for(const [id,n] of items){
    const g=goods[id]
    c.drawImage(texture(g,lang()),97,y-53,76,107)
    left(skuLine(g),y-21,32,ink,201,611)
    left(paid?formula(id,n):money(g.cents)+' × '+n+(g.sale?' · '+deal(g):''),y+26,29,muted,201,paid?604:811)
    if(paid)right(money(price(id,n).net),y,35,green,193)
    y+=132
  }
  rule(y-11)
  y+=45
  for(const [key,value,total] of lines){
    left(key,y,total?42:33,total?green:ink,96,412)
    right(value,y,total?42:33,total?green:ink,498)
    y+=72
  }
  label(c,t('shoppingSimulationFictionalBrandsAnd'),W/2,H-99,26,muted,864,600)
  for(let i=0;i<31;i++)ellipse(c,67+i*33,H-46,10,10,'#e2f1e3')
  return canvas
}
