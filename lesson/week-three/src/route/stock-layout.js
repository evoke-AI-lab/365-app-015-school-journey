// Physical copies, not just a counter. Per SKU, 0–2 face the main lane,
// 3–5 the opposite lane, 6 an end cap and 7–14 the themed wall cases.
// Numeric positions form part of the v2 save format. Keep them stable.
export const supply=15
export const rackLines=[
  [[12,13,14,15,16,17],[3,4,5,9,10,11],[0,1,2,6,7,8]],
  [[9,10,11,0,1,2],[6,7,8,15,16,17],[12,13,14,3,4,5]],
]
const caps=[
  [[3,12,4],[6,9,15],[2,1,0]],
  [[10,13,16],[5,11,14],[8,7,17]],
]
export function rackLine(area,nx,nz,row,col){
  if(nz)return {which:caps[nz>0?1:0][row][col],slots:[6]}
  const main=nx===(area===2?-1:1)
  const which=rackLines[main?0:1][row][col]
  return {which,slots:main?[0,1,2]:[3,4,5]}
}
// Each wall has six different assortments. The same pack never replaces
// an identical neighbour on the shelf as a shopper removes it.
const cabinets=[[0,1,2,3],[3,4,5,0],[2,5,1,4],[5,2,0,1],[4,0,3,5],[1,3,4,2]]
export function wallLine(cabinet,row,col){
  const family=cabinets[cabinet][row]
  const n=cabinets.slice(0,cabinet).filter(a=>a.includes(family)).length
  return {which:3*family+(col+cabinet)%3,slots:[7+2*n,8+2*n]}
}
export const copies=(state,id)=>state.picked?.[id]||[]
export const lookUp=(state,id)=>supply-copies(state,id).length
export function available(state,id,slots){
  return slots.filter(s=>!copies(state,id).includes(s))
}
export function takeCopies(state,id,number,from){
  const taken=copies(state,id)
  if(number<=taken.length)return taken.slice(0,number)
  // Exact taps are never allowed to fall through to a different copy.
  if(from!==undefined&&(!Number.isInteger(from)||from<0||from>=supply||taken.includes(from)))return null
  const anchor=from??taken.at(-1)??1
  const bay=s=>s<3?0:s<6?1:s===6?2:3+Math.floor((s-7)/2)
  const fruit=['ga','aa','ea'].includes(id)
  const cost=s=>fruit?Math.hypot(s%5-anchor%5,1.5*(Math.floor(s/5)-Math.floor(anchor/5))):
    Math.abs(s-anchor)+(bay(s)===bay(anchor)?0:20)
  const candidates=available(state,id,Array.from({length:supply},(_,s)=>s))
  candidates.sort((a,b)=>cost(a)-cost(b))
  return taken.concat(candidates.slice(0,number-taken.length))
}


export function faceCopies(g,area){
  if(g.shape==='fruit')return Array.from({length:supply},(_,s)=>s)
  if(area?.rack>=5){
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){
      const goods=wallLine(area.cabinet,i,j)
      if(goods.which===g.place)return goods.slots
    }
  }
  if(area?.nz&&area.rack<=2){
    for(let row=0;row<3;row++)for(let j=0;j<3;j++){
      const facing=rackLine(g.aisle,0,area.nz,row,j)
      if(facing.which===g.place)return facing.slots
    }
  }
  const primary=!area?.nx||area.rack>2||area.nx===(g.aisle===2?-1:1)
  return primary?[0,1,2]:[3,4,5]
}

