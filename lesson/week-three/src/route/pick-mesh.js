// A tap tests the actual triangles in the rendered mesh. Use small world-space
// bounds for the broad phase, then the closest front face, including opaque
// trim, trays and price tickets. This runs on taps only, never on animation frames.
export function meshPicker(vertices,indices,zones,parts){
  const chunks=[]
  let zoneIndex=0
  for(let i=0;i<indices.length;){
    const a=zones[zoneIndex]
    const zone=a?.first===i?a:null
    const end=zone?zone.end:Math.min(indices.length,i+3*72,a?.first??Infinity)
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity,z0=Infinity,z1=-Infinity
    for(let j=i;j<end;j++){
      const k=indices[j]*8
      x0=Math.min(x0,vertices[k]);x1=Math.max(x1,vertices[k])
      y0=Math.min(y0,vertices[k+1]);y1=Math.max(y1,vertices[k+1])
      z0=Math.min(z0,vertices[k+2]);z1=Math.max(z1,vertices[k+2])
    }
    const moving=parts.some(b=>indices[i]*8<b.end&&indices[end-1]*8+8>b.first)
    const r=moving?.42:.0001
    chunks.push({i,end,zone,x0:x0-r,x1:x1+r,y0:y0-r,y1:y1+r,z0:z0-r,z1:z1+r})
    if(zone)zoneIndex++
    i=end
  }
  return (p,eye,ray)=>{
    let t=Infinity,emptyT=Infinity,visible=null,space=null
    const x=ray.x,y=ray.y,z=ray.z
    const ix=1/(x||1e-12),iy=1/(y||1e-12),iz=1/(z||1e-12)
    for(const c of chunks){
      const xa=(c.x0-p.x)*ix,xb=(c.x1-p.x)*ix
      const ya=(c.y0-eye)*iy,yb=(c.y1-eye)*iy
      const za=(c.z0-p.z)*iz,zb=(c.z1-p.z)*iz
      const start=Math.max(0,Math.min(xa,xb),Math.min(ya,yb),Math.min(za,zb))
      if(start>Math.min(t,Math.max(xa,xb),Math.max(ya,yb),Math.max(za,zb)))continue
      for(let k=c.i;k<c.end;k+=3){
        const a=indices[k]*8,b=indices[k+1]*8,d=indices[k+2]*8
        const ax=vertices[a],ay=vertices[a+1],az=vertices[a+2]
        const ux=vertices[b]-ax,uy=vertices[b+1]-ay,uz=vertices[b+2]-az
        const vx=vertices[d]-ax,vy=vertices[d+1]-ay,vz=vertices[d+2]-az
        const hx=y*vz-z*vy,hy=z*vx-x*vz,hz=x*vy-y*vx
        const det=ux*hx+uy*hy+uz*hz
        if(det<1e-10)continue
        const sx=p.x-ax,sy=eye-ay,sz=p.z-az
        const u=sx*hx+sy*hy+sz*hz
        if(u< -1e-10||u>det+1e-10)continue
        const qx=sy*uz-sz*uy,qy=sz*ux-sx*uz,qz=sx*uy-sy*ux
        const v=x*qx+y*qy+z*qz
        if(v< -1e-10||u+v>det+1e-10)continue
        const hit=(vx*qx+vy*qy+vz*qz)/det
        if(hit<.001||hit>=t)continue
        if(c.zone?.empty){
          if(hit<emptyT){emptyT=hit;space=c.zone}
        }else{t=hit;visible=c.zone}
      }
    }
    // An emptied spot may give feedback but never replaces a visible item.
    if(visible)return {zone:visible,t}
    return emptyT<t?{zone:space,t:emptyT}:null
  }
}
