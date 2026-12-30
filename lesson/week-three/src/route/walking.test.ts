import {expect,describe,it} from 'vitest'

const scene=()=>import('./'+'market-layout.js')
describe('Supermarket floor',()=>{
  it('walks without jumping, stops at the rack and slides along its face',async()=>{
    const {startPose,advance,canStand}=await scene()
    const p=startPose()
    const z=p.z
    for(let n=0;n<78;n++){
      const before={...p}
      advance(p,0,1,1/60)
      expect(Math.hypot(p.x-before.x,p.z-before.z)).toBeLessThan(.08)
      expect(canStand(p)).toBe(true)
    }
    expect(p.z-z).toBeGreaterThan(4)
    for(let n=0;n<110;n++)advance(p,1,0,1/60)
    expect(p.x).toBeLessThan(-1)
    expect(p.x).toBeGreaterThan(-1.3)
    const old=p.z
    for(let n=0;n<30;n++)advance(p,1,1,1/60)
    expect(p.z-old).toBeGreaterThan(.75)
    expect(canStand(p)).toBe(true)
  })
  it('bounds the speed even when glancing off a rounded corner after suspension',async()=>{
    const {advance,canStand}=await scene()
    const p={x:-5.858109840334775,z:1.108945267927651,yaw:0,bob:0}
    expect(advance(p,0,1,.8)).toBeLessThanOrEqual(.460001)
    expect(canStand(p)).toBe(true)
  })
  it('can round an end, turn back and walk up the second aisle to the checkout',async()=>{
    const {startPose,moveBy,canPay,canStand,closeShelf,route}=await scene()
    const p=startPose()
    expect(canPay(p)).toBe(false)
    expect(closeShelf(p)).toBe(-1)
    moveBy(p,0,4)
    expect(closeShelf({...p,yaw:-Math.PI/2})).toBe(0)
    expect(closeShelf({...p,yaw:Math.PI/2})).toBe(1)
    expect(route(p,2).via).toBe(true)
    moveBy(p,0,6)
    moveBy(p,4.8,0)
    moveBy(p,0,-5)
    expect(canStand(p)).toBe(true)
    expect(closeShelf({...p,yaw:Math.PI/2})).toBe(2)
    moveBy(p,0,5)
    moveBy(p,-4.8,0)
    moveBy(p,0,1)
    expect(canPay(p)).toBe(true)
    moveBy(p,0,3)
    expect(p.z).toBeLessThan(10.6)
  })
  it('clips sight lines through obstacles, limits reach and keeps taps local',async()=>{
    const {startPose,visible,moveBy,reach,groundGoal}=await scene()
    const p=startPose()
    expect(reach(p,{x:-4.2,z:3},0)).toBe(false)
    moveBy(p,0,4)
    expect(visible(p,{x:4,z:p.z},2)).toBe(false)
    expect(reach(p,{x:-4.2,z:p.z},0)).toBe(true)
    expect(groundGoal(p,{x:0,y:1,z:1})).toBe(null)
    expect(groundGoal(p,{x:0,y:-.08,z:1}).z-p.z).toBeLessThanOrEqual(3.36)
  })
  it('points around the till and produce stand from the back wall',async()=>{
    const {route,visible,canStand}=await scene()
    for(const p of [{x:6.25,z:12.66,yaw:.1},{x:-4,z:12.5,yaw:-.2}]){
      for(const id of (p.x>0?[0,1,2,3]:[0,1,2,3,4])){
        const q=route(p,id)
        expect(q.via).toBe(true)
        expect(canStand(q)).toBe(true)
        expect(visible(p,q)).toBe(true)
      }
    }
  })
  it('can guide a circular player at a rack corner and use perimeter cases',async()=>{
    const {route,visible,canStand,closeShelf}=await scene()
    const p={x:1,z:1,yaw:.1}
    expect(canStand(p)).toBe(true)
    const q=route(p,3)
    expect(q.via).toBe(true)
    expect(visible(p,q)).toBe(true)
    expect(closeShelf({x:-6.75,z:5,yaw:-Math.PI/2})).toBe(0)
  })
  it('casts selection rays at every front, back, end and perimeter product',async()=>{
    const {makeScene,pickAt}=await import('./'+'market-mesh.js')
    const {eyeHeight,canStand}=await scene()
    const mesh=makeScene({})
    expect(mesh.indices.length/3).toBeGreaterThan(40000)
    expect(mesh.zones.length).toBe(855)
    const ids=new Set(),positions=new Set()
    const departments=new Set()
    for(const zone of mesh.zones){
      positions.add(zone.g.id+'#'+zone.slot)
      if(zone.rack===4)continue
      const {x,z,nx,nz}=zone.frame
      const d=zone.plane?.77:1.25,depth=d+(zone.plane||0)
      const player={x:x-nz*zone.u+nx*depth,z:z+nx*zone.u+nz*depth}
      if(!canStand(player))continue
      const ray={x:-nx,z:-nz,y:(zone.base+zone.h*.48-eyeHeight)/d}
      const hit=pickAt(mesh,player,ray)
      expect(hit?.near).toBe(true)
      expect(hit.item).toBe(zone.g.id)
      expect(hit.slot).toBe(zone.slot)
      mesh.stock({[hit.item]:[hit.slot]})
      const again=pickAt(mesh,player,ray)
      expect(again?.empty).toBe(true)
      expect(again.item).toBeUndefined()
      mesh.stock({})
      expect(pickAt(mesh,player,ray)?.item).toBe(zone.g.id)
      ids.add(hit.item)
      departments.add(hit.id)
    }
    expect(ids.size).toBe(54)
    expect(positions.size).toBe(855)
    expect([...departments].sort()).toEqual([0,1,2,5,6,7])
  })
  it('points to stand 04 and removes each reachable fruit from its own tray',async()=>{
    const {makeScene,pickAt}=await import('./'+'market-mesh.js')
    const {eyeHeight,canStand,closeShelf}=await scene()
    const mesh=makeScene({})
    const tray=mesh.zones.filter((a:{rack:number})=>a.rack===4)
    expect(tray).toHaveLength(45)
    for(const a of tray){
      const x=a.frame.x+a.u,p={x,z:9.73,yaw:0,pitch:-.25}
      expect(canStand(p)).toBe(true)
      expect(closeShelf(p)).toBe(4)
      const ray={x:0,z:a.frame.z-a.plane-p.z,y:a.base+a.h*.51-eyeHeight}
      const hit=pickAt(mesh,p,ray)
      expect(hit?.item).toBe(a.g.id)
      expect(hit?.slot).toBe(a.slot)
      expect(hit?.near).toBe(true)
      mesh.stock({[a.g.id]:[a.slot]})
      expect(pickAt(mesh,p,ray).item).toBeUndefined()
      mesh.stock({})
      expect(pickAt(mesh,p,ray).slot).toBe(a.slot)
    }
  })
  it('selects the visible yoghurt, including oblique views and a low shelf lip',async()=>{
    const {makeScene,pickAt}=await import('./'+'market-mesh.js')
    const mesh=makeScene({})
    for(const [x,z,dx,dz,slot] of [
      [-6.35,4.585983333333333,.9141875,1.92,5],
      [-7.09,5.15735,1.6541875,1.92,3],
      [-6.35,7.07735,.9141875,0,3]
    ]){
      const hit=pickAt(mesh,{x,z},{x:dx,y:-1.0762242,z:dz})
      expect(hit?.item).toBe('ya')
      expect(hit?.slot).toBe(slot)
      expect(hit?.near).toBe(true)
    }
  })
  it('separates destination bearings from sight and reaches the till in about two seconds',async()=>{
    const {route,closeShelf,canPay,advance,startPose}=await scene()
    const p={x:-1.81,z:1.99,yaw:Math.PI,pitch:.055}
    expect(route(p,0).distance).toBeCloseTo(2.2,1)
    expect(closeShelf(p,0)).toBe(-1)
    expect(closeShelf({...p,yaw:Math.PI/2},0)).toBe(1)
    expect(closeShelf({...p,yaw:-Math.PI/2},0)).toBe(0)
    expect(closeShelf({...p,yaw:-Math.PI/2,pitch:.94},0)).toBe(-1)
    const q=startPose()
    let frames=0
    while(!canPay(q)&&frames<240){advance(q,0,1,1/60);frames++}
    expect(frames/60).toBeCloseTo(2.10,2)
  })
  it('lets a shopper facing an exact corner see the more exposed side',async()=>{
    const {route,canStand,advance,closeShelf,canPay}=await scene()
    expect(closeShelf({x:-5.621769987343599,z:.9317454806873142,yaw:.10977200452697145,pitch:-.075})).toBe(0)
    expect(closeShelf({x:-5.8802,z:7.68,yaw:Math.PI/2,pitch:-.075})).toBe(0)
    expect(closeShelf({x:6.8,z:10.1498,yaw:0,pitch:-.075})).toBe(4)
    for(let x=-8;x<=8;x+=.5)for(let z=-3.5;z<=13;z+=.5){
      if(!canStand({x,z}))continue
      for(const id of [0,1,2,3,4]){
        const p={x,z,yaw:0,pitch:-.075,bob:0}
        let reached=false
        for(let n=0;n<102;n++){
          p.yaw+=route(p,id).angle
          if(id===3?canPay(p):closeShelf(p)===id){reached=true;break}
          advance(p,0,1,.066)
        }
        expect(reached,JSON.stringify({x,z,id,p})).toBe(true)
      }
    }
  },15000)
  it('gives an unobstructed first bearing from a grid of shop positions',async()=>{
    const {route,visible,canStand,canPay}=await scene()
    for(let x=-8.35;x<8.55;x+=.53)for(let z=-3.66;z<13.21;z+=.53){
      const p={x,z,yaw:0}
      if(!canStand(p))continue
      for(const id of [0,1,2,3,4]){
        const q=route(p,id)
        const ignore=id===3&&canPay(p)?3:q.via?-1:id
        expect(visible(p,q,ignore),JSON.stringify({p,id,q})).toBe(true)
        if(q.via)expect(canStand(q)).toBe(true)
      }
    }
  })
})
