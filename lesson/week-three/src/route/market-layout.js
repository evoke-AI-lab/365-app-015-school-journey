// World units are metres. +z is towards the checkout, +x to the entrance's right.
export const roomBounds={x0:-8.85,x1:8.85,z0:-4,z1:14.2,ceiling:4.6}
export const radius=.29, eyeHeight=1.5, pickDistance=2.72, walkSpeed=4.6
export const startPose=()=>({x:-2.4,z:-1.12,yaw:0,pitch:-.075,bob:0})
export const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
export const wrap=t=>Math.atan2(Math.sin(t),Math.cos(t))
export const racks=[-4.8,0,4.8].map((x,i)=>({id:i,x,z:4.45,x0:x-.79,x1:x+.79,z0:1.22,z1:7.68}))
export const desk={id:3,x:-2.4,z:11.35,x0:-4.44,x1:-.36,z0:10.64,z1:12.06}
export const fixtures=[
  {id:4,x0:2.38,x1:6.8,z0:10.44,z1:12.12},
  {id:5,x0:-8.85,x1:-8.08,z0:-1.65,z1:12.83},
  {id:6,x0:8.04,x1:8.85,z0:-1.65,z1:12.83},
  {id:7,x0:-8.85,x1:8.85,z0:13.41,z1:14.2},
  {id:8,x0:-7.91,x1:-5.85,z0:-4,z1:-3.15},
  {id:9,x0:5.85,x1:7.91,z0:-4,z1:-3.15},
]
export const obstacles=[...racks,desk,...fixtures]
export const distance=(p,b)=>Math.hypot(b.x-p.x,b.z-p.z)
export const nearest=(p,b)=>({x:clamp(p.x,b.x0,b.x1),z:clamp(p.z,b.z0,b.z1)})
export const gap=(p,b)=>distance(p,nearest(p,b))
export function canStand(p){
  const m=roomBounds
  return Number.isFinite(p.x)&&Number.isFinite(p.z)&&p.x>=m.x0+radius-1e-7&&p.x<=m.x1-radius+1e-7&&
    p.z>=m.z0+radius-1e-7&&p.z<=m.z1-radius+1e-7&&obstacles.every(b=>gap(p,b)>=radius-1e-7)
}
// Sub-stepping prevents tunnelling, including after a suspended animation frame.
// Project along the contact normal to preserve movement parallel to a shelf.
export function moveBy(p,dx,dz){
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.115))
  const m=roomBounds
  const sx=dx/steps,sz=dz/steps,limit=sx*sx+sz*sz
  function slide(ox,oz,f){
    p.x=clamp(ox+sx*f,m.x0+radius,m.x1-radius)
    p.z=clamp(oz+sz*f,m.z0+radius,m.z1-radius)
    for(const b of obstacles){
      if(p.x<b.x0-radius||p.x>b.x1+radius||p.z<b.z0-radius||p.z>b.z1+radius)continue
      const q=nearest(p,b),x=p.x-q.x,z=p.z-q.z,d=Math.hypot(x,z)
      if(d<radius&&d>0){p.x=q.x+x*radius/d;p.z=q.z+z*radius/d}
    }
    return (p.x-ox)**2+(p.z-oz)**2
  }
  for(let n=0;n<steps;n++){
    const x=p.x,z=p.z
    // Rounding a corner can introduce a small sideways component. Limit
    // the travelled distance without cutting back through the obstacle.
    if(slide(x,z,1)>limit+1e-11){
      let lo=0,hi=1
      for(let j=0;j<10;j++){
        const f=(lo+hi)/2
        if(slide(x,z,f)<=limit)lo=f
        else hi=f
      }
      slide(x,z,lo)
    }
  }
}
export function advance(p,side,forward,dt){
  const v=walkSpeed*clamp(dt,0,.1)/Math.max(1,Math.hypot(side,forward))
  const s=Math.sin(p.yaw),c=Math.cos(p.yaw),x=p.x,z=p.z
  moveBy(p,v*(side*c+forward*s),v*(forward*c-side*s))
  const length=Math.hypot(p.x-x,p.z-z)
  p.bob+=length*5.4
  return length
}
// Ray/slab tests use the same bounds as the collision solver.
export function intersection(p,dx,dz,b,padding=0){
  // A ray exactly along an edge is inside that axis' slab. Substituting
  // a tiny positive velocity would miss a right or rear edge entirely.
  const flatX=Math.abs(dx)<1e-9,flatZ=Math.abs(dz)<1e-9
  if((flatX&&(p.x<b.x0-padding-1e-8||p.x>b.x1+padding+1e-8))||
     (flatZ&&(p.z<b.z0-padding-1e-8||p.z>b.z1+padding+1e-8)))return Infinity
  const x0=flatX?-Infinity:(b.x0-padding-p.x)/dx,x1=flatX?Infinity:(b.x1+padding-p.x)/dx
  const z0=flatZ?-Infinity:(b.z0-padding-p.z)/dz,z1=flatZ?Infinity:(b.z1+padding-p.z)/dz
  const a=Math.max(Math.min(x0,x1),Math.min(z0,z1),0)
  return Math.min(Math.max(x0,x1),Math.max(z0,z1))>=a-1e-9?a:Infinity
}
export function visible(p,q,ignore=-1,margin=0){
 return !obstacles.some(b=>b.id!==ignore&&intersection(p,q.x-p.x,q.z-p.z,b,margin)<.9999)
}
export function reach(p,q,id){
  return distance(p,q)<=pickDistance&&visible(p,q,id)
}
export const canPay=p=>p.z<=desk.z0+.04&&gap(p,desk)<=2.12
// Each perimeter case also carries both product families of its department.
export const perimeter=[
 {x:-8.85,z:5.1,nx:1,nz:0,length:18.2,n:7,seed:0,id:5},
 {x:8.85,z:5.1,nx:-1,nz:0,length:18.2,n:7,seed:1,id:6},
 {x:0,z:14.2,nx:0,nz:-1,length:17.7,n:8,seed:2,id:7},
]
export const cases=perimeter.flatMap(wall=>{
 const {nx,nz,n,seed}=wall
 const len=nx?14.48:wall.length,cx=nx?nx*.49:0
 return Array.from({length:n},(_,k)=>{
   const u=cx+(k-(n-1)/2)*len/n
   const x=wall.x-nz*u+nx*.76,z=wall.z+nx*u+nz*.76
   const gaps=[[2],[4],[2,5]][seed]
   const cabinet=k-gaps.filter(j=>j<k).length
   return {wall,x,z,u,width:len/n,cabinet,aisle:gaps.includes(k)?-1:[0,2,1][seed]}
 })
})
// A bearing is a direction to walk, never permission to browse a nearby
// shelf behind the player. Require the centre of the camera to hit a case.
export function facingShelf(p){
  const ray=lookRay({...p,pitch:p.pitch||0},0,0)
  const hit=aimShelf(p,ray)
  if(!hit||distance(hit,p)>2.48)return null
  const y=eyeHeight+hit.t*ray.y
  if(y<.16||y>2.39)return null
  if(hit.id>=5&&hit.id<=7){
    const unit=cases.find(a=>a.wall.id===hit.id&&a.aisle>=0&&distance(hit,a)<a.width*.5)
    if(unit)return {id:unit.aisle,rack:hit.id,cabinet:unit.cabinet,nx:unit.wall.nx,nz:unit.wall.nz}
  }
  if(hit.id===4)return {id:4,rack:4,nx:0,nz:-1}
  if(hit.id>2)return null
  const r=racks[hit.id]
  // A bearing to a corner meets both planes. Use the face that the shopper
  // sees more squarely, regardless of tiny floating-point differences.
  const sx=Math.abs(hit.x-r.x)>.78999?Math.sign(hit.x-r.x):0
  const sz=Math.abs(hit.z-r.z)>3.22999?Math.sign(hit.z-r.z):0
  const nx=sx&&(!sz||ray.x*sx<ray.z*sz)?sx:0
  const nz=nx?0:sz
  if(ray.x*nx+ray.z*nz>-.16)return null
  return {id:hit.id,rack:hit.id,nx,nz}
}
export function closeShelf(p){return facingShelf(p)?.id??-1}
export function lookRay(p,nx,ny){
  const c=Math.cos(p.yaw),s=Math.sin(p.yaw),cp=Math.cos(p.pitch),sp=Math.sin(p.pitch)
  const z=cp-ny*sp
  return {x:nx*c+z*s,y:sp+ny*cp,z:z*c-nx*s}
}
export function groundGoal(p,r){
 if(r.y>-.04)return null
 const scale=Math.min(-eyeHeight/r.y,3.35/Math.hypot(r.x,r.z))
 return {x:p.x+r.x*scale,z:p.z+r.z*scale}
}
export function aimShelf(p,r){
 let id=-1,t=Infinity
 for(const b of obstacles){
   const d=intersection(p,r.x,r.z,b)
   if(d>=t)continue
   const y=eyeHeight+d*r.y
   if(y<0||y>(b.id===3?2.69:b.id<=2?2.63:2.75))continue
   t=d;id=b.id
 }
 return id<0?null:{id,t,x:p.x+r.x*t,z:p.z+r.z*t}
}
// A visibility graph of real, traversable corners. This returns one bearing
// only. No route is executed, and the camera never rotates itself.
// Distance from a finite segment to each rectangular obstacle. A square
// expansion around a corner would trap a circular player beside the corner.
function clear(p,q,ignore=-1){
 const dx=q.x-p.x,dz=q.z-p.z,v=dx*dx+dz*dz||1
 const limit=radius-.004
 for(const b of obstacles){
   if(b.id===ignore||Math.max(p.x,q.x)+limit<b.x0||Math.min(p.x,q.x)-limit>b.x1||
      Math.max(p.z,q.z)+limit<b.z0||Math.min(p.z,q.z)-limit>b.z1)continue
   if(intersection(p,dx,dz,b)<1||gap(q,b)<limit)return false
   for(const x of [b.x0,b.x1])for(const z of [b.z0,b.z1]){
     const u=clamp(((x-p.x)*dx+(z-p.z)*dz)/v,0,1)
     if((p.x+u*dx-x)**2+(p.z+u*dz-z)**2<limit**2)return false
   }
 }
 return true
}
const turns=obstacles.flatMap(b=>
 [b.x0-.51,b.x1+.51].flatMap(x=>[b.z0-.51,b.z1+.51].map(z=>({x,z})))
).filter(canStand)
const links=turns.map((a,i)=>turns.flatMap((b,j)=>i!==j&&clear(a,b)?[{j,d:distance(a,b)}]:[]))
export function route(p,id){
 const b=id===3?desk:id===4?fixtures[0]:racks[id]
 const goal=a=>id===3?{x:clamp(a.x,b.x0+.35,b.x1-.35),z:b.z0-.74}:nearest(a,b)
 const ignore=id===3?-1:id
 const direct=goal(p)
 const result=(q,via,d)=>({...q,via,distance:d,angle:wrap(Math.atan2(q.x-p.x,q.z-p.z)-p.yaw)})
 if(id===3&&canPay(p))return result(desk,false,gap(p,desk))
 if(clear(p,direct,ignore))return result(direct,false,distance(p,direct))
 const costs=turns.map(q=>clear(p,q)?distance(p,q):Infinity)
 const first=turns.slice(),seen=new Set()
 let best=Infinity,next=null
 for(;;){
   let idx=-1,cost=best
   for(let j=0;j<turns.length;j++)if(!seen.has(j)&&costs[j]<cost){idx=j;cost=costs[j]}
   if(idx<0)break
   seen.add(idx)
   const q=turns[idx],end=goal(q),total=cost+distance(q,end)
   if(total<best&&clear(q,end,ignore)){best=total;next=first[idx]}
   for(const {j,d} of links[idx]){
     if(cost+d>=costs[j])continue
     costs[j]=cost+d
     first[j]=first[idx]
   }
 }
 return next?result(next,true,best):result(direct,false,distance(p,direct))
}
