import {fruitRings,fruitHeight,fruitStem} from './fruit-profiles.js'
import {faceCopies} from './stock-layout.js'
import {offerTag} from './sale-labels.js'
import {ringsFor,volume,dimensions,filling} from './package-shapes.js'
import { shopLabels as labels } from '../../../../lib/i18n.ts'
// A small perspective renderer for a fixed indoor space. Geometry, picking and
// textures share the same camera in both browsers, with no GPU requirements.
import { departments, shelves, goods, pack, money } from './shop-model.js'
import { artwork, texture, label, ellipse, rect, curve } from './pack-art.js'
const pi=Math.PI
const pitchOf=(w,h)=>Math.min(1.19,Math.max(.76,((w/(h-45))*3.36-.54)/3))
const shift=(pitch)=>pitch*3+1.34
const clamp=(n,min,max)=>Math.max(min,Math.min(n,max))
const mix=(a,b,x)=>a+(b-a)*x
const around=(x,y,z,w,d,n=20)=>Array.from({length:n},(_,i)=>[x+w*Math.cos(i*pi*2/n),y,z+d*Math.sin(i*pi*2/n)])
export function prepare(canvas,w,h,ratio){
  const density=ratio||Math.min(2.25,Math.max(2,window.devicePixelRatio||1))
  const width=Math.round(w*density),height=Math.round(h*density)
  if(canvas.width!==width||canvas.height!==height){ canvas.width=width; canvas.height=height }
  const c=canvas.getContext('2d')
  c.setTransform(density,0,0,density,0,0)
  c.clearRect(0,0,w,h)
  return c
}
function gradient(c,a,b,stops){
  const g=c.createLinearGradient(...a,...b)
  stops.forEach(([t,col])=>g.addColorStop(t,col))
  return g
}
function poly(c,ps,fill,stroke='',width=1) {
  c.beginPath()
  for(const [x,y] of ps)c.lineTo(x,y)
  c.closePath()
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
// Texture a projected quad by a strip mesh. Narrow surfaces use a single affine
// transform. Wide overhead signs are subdivided to follow the vanishing point.
export function surface(c,tex,[a,b,e,d],steps=1) {
  // On a rotated box the visible side or back can run right to left.
  // Reorder its UVs, leaving the projected geometry in exactly the same place.
  const winding=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])
  if(winding<0){
    const oldA=a,oldD=d
    a=b;b=oldA;d=e;e=oldD
  }
  const mid=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t)]
  if(steps>1){
    const width=tex.width/steps
    for(let i=0;i<steps;i++){
      const u=i/steps,v=(i+1)/steps
      const A=mid(a,b,u),B=mid(a,b,v),D=mid(d,e,u),E=mid(d,e,v)
      draw(A,B,D,E,i*width,width)
    }
  }else draw(a,b,d,e,0,tex.width)
  function draw(A,B,D,E,x,w){
    const dx=(B[0]-A[0]+E[0]-D[0])*.5
    const dy=(B[1]-A[1]+E[1]-D[1])*.5
    const h1=(D[0]-A[0]+E[0]-B[0])*.5
    const h2=(D[1]-A[1]+E[1]-B[1])*.5
    c.save()
    c.transform(dx,dy,h1,h2,A[0]+(B[0]-A[0]-dx)*.5,A[1]+(D[1]-A[1]-h2)*.5)
    c.imageSmoothingQuality='high'
    c.drawImage(tex,x,0,w,tex.height,0,0,1.005,1.002)
    c.restore()
  }
}
function camera(c,w,h,focus,scale,offset,lift,xc=.5,yc=.5,distance=4.8){
  const yaw=Math.atan2(-offset,distance), cos=Math.cos(yaw), sin=Math.sin(yaw)
  const depth=Math.hypot(distance,offset), pitch=Math.atan2(-lift,depth)
  const cv=Math.cos(pitch),sv=Math.sin(pitch), focal=scale*Math.hypot(depth,lift)
  const eye=[focus[0]+offset,focus[1]+lift,focus[2]-distance]
  function project([x,y,z]){
    x-=eye[0];y-=eye[1];z-=eye[2]
    const vz=z*cos+x*sin
    const k=focal/Math.max(.01,vz*cv+y*sv)
    return [w*xc+(x*cos-z*sin)*k,h*yc-(y*cv-vz*sv)*k]
  }
  function face(ps,fill,stroke,width){poly(c,ps.map(project),fill,stroke,width)}
  function skin(ps,tex,steps=1){surface(c,tex,ps.map(project),steps)}
  function panel(x,y,z,w,h,col,steps=1){
    const corners=[[x,y+h,z],[x+w,y+h,z],[x+w,y,z],[x,y,z]]
    if(col instanceof HTMLCanvasElement)skin(corners,col,steps)
    else face(corners,col)
    return corners.map(project)
  }
  function plane(x,y,z,w,d,col){face([[x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d]],col)}
  function wall(x,y,z,d,h,col){face([[x,y,z],[x,y,z+d],[x,y+h,z+d],[x,y+h,z]],col)}
  function box(x,y,z,w,h,d,front,top,side,bottom=side){
    if(eye[0]<x)wall(x,y,z,d,h,side)
    if(eye[0]>x+w)wall(x+w,y,z,d,h,side)
    if(eye[1]>y+h)plane(x,y+h,z,w,d,top)
    if(eye[1]<y)plane(x,y,z,w,d,bottom)
    panel(x,y,z,w,h,front)
  }
  return {c,eye,project,face,skin,panel,plane,wall,box}
}
function shadow(cam,x,y,z,w,d){
  for(const [f,col] of [[1.35,'#16302718'],[1.12,'#16262a25'],[.93,'#1d231f45']]){
    cam.face(around(x+.035,y+.001,z+.05,w*f,d*f),col)
  }
}
function item(cam,g,lang,x,y,z,w,h,turn=0){
  const {c,eye,face,skin,project}=cam
  const cs=Math.cos(turn), sn=Math.sin(turn)
  const at=(u,v,d)=>[x+u*cs+d*sn,y+v,z+d*cs-u*sn]
  const pts=list=>list.map(([u,v,d])=>at(u,v,d))
  const front=(l,t,r,b,d)=>pts([[l,t,d],[r,t,d],[r,b,d],[l,b,d]])
  const poly3=(v,col)=>face(pts(v),col)
  const radius=w/2, depth=['box','tall'].includes(g.shape)?w*.31:w*.43
  const eyeX=(eye[0]-x)*cs-(eye[2]-z)*sn
  const eyeZ=(eye[0]-x)*sn+(eye[2]-z)*cs
  const side=eyeX>0?1:-1
  const sign=eyeZ<0?1:-1
  const isTin=g.shape==='tin'
  if(g.shape==='fruit'){
    const theta=Math.atan2(eyeX,-eyeZ),rings=fruitRings[g.id],apple=g.id==='aa'
    const point=([v,r],angle)=>{
      const bump=apple?1+.027*Math.sin(angle*5)*Math.abs(v-.42)*1.8:1
      return at(r*radius*Math.sin(angle)*bump,v*h,-Math.cos(angle)*r*radius*bump)
    }
    const [u,v]=project(at(0,h*.5,0))
    const sz=Math.abs(project(point([.5,1],theta+pi/2))[0]-u)
    const surf=c.createRadialGradient(u-sz*.33,v-sz*.46,sz*.03,u,v,sz*1.12)
    surf.addColorStop(0,g.paper);surf.addColorStop(.34,g.light);surf.addColorStop(.67,g.light);surf.addColorStop(1,g.dark)
    const arc=(r,start,end)=>Array.from({length:17},(_,k)=>point(r,theta+start+(end-start)*k/16))
    for(let i=1;i<rings.length;i++){
      const a=rings[i-1],b=rings[i]
      const front=arc(a,-pi/2,pi/2),rim=arc(b,pi/2,-pi/2)
      face([...front,...rim],surf,surf,.56)
      if(eye[1]>y+b[0]*h&&b[1]<a[1])face([...arc(a,pi/2,pi*1.5),...arc(b,pi*1.5,pi/2)],surf,surf,.56)
    }
    if(sz>12){
      for(let i=0;i<33;i++){
        const a=i*2.399963,v=(i*17%31)/43+.116
        if(Math.cos(a-theta)<.18)continue
        const top=rings.findIndex(r=>r[0]>=v),before=rings[top-1],after=rings[top]
        const r=mix(before[1],after[1],(v-before[0])/(after[0]-before[0]))
        const pt=project(point([v,r],a))
        ellipse(c,...pt,Math.max(.6,sz*.008),sz*.011,apple?'#ffd9b053':'#53341536')
      }
      ellipse(c,u-.42*sz,v-.42*sz,sz*.08,sz*.155,'#ffffff4d',.48)
    }
    const stem=h*fruitStem(g)
    poly3([[-w*.03,stem,0],[w*.018,stem,0],[w*.125,stem+w*.238,0],[w*.061,stem+w*.238,0]],'#6b4020')
    poly3([[w*.066,stem+w*.177,0],[w*.106,stem+w*.177,0],[w*.125,stem+w*.238,.043*w],[w*.061,stem+w*.238,.043*w]],'#896224')
    const leaf=[[.075,.153,0],[.271,.319,.035],[.53,.302,.074],[.361,.152,.17],[.236,.127,.145]]
    poly3(leaf.map(([a,b,d])=>[a*w,stem+b*w,d*w]),'#4f9d2a')
    poly3([[.075,.153,0],[.271,.319,.035],[.53,.302,.074]].map(([a,b,d])=>[a*w,stem+b*w,d*w]),'#88c637')
    return
  }
  if(ringsFor(g)){
    // A lathed mesh with a stepped neck, wide shoulders and a projecting lid.
    const rings=ringsFor(g)
    const theta=Math.atan2(eyeX,-eyeZ)
    const point=(r,a)=>at(Math.sin(a)*r[1]*radius,h*r[0],-Math.cos(a)*r[1]*radius)
    const metal=['#869993','#f6fff9','#94a7a1','#f8fff6','#879596']
    const glass=[g.dark,filling(g),g.light,filling(g),g.dark]
    const cap=[g.dark,g.light,g.dark,g.dark,'#192c345e']
    const ring=(r,off,i)=>point(r,theta+off+i*2*pi/24)
    for(let k=1;k<rings.length;k++){
      const a=rings[k-1],b=rings[k]
      const left=project(point(b,theta-pi/2)),right=project(point(b,theta+pi/2))
      const colors=isTin||b[2]==='rim'?metal:(b[2]==='lid'?cap:glass)
      const grad=gradient(c,left,right,colors.map((col,i)=>[i/(colors.length-1),col]))
      const strip=Array.from({length:13},(_,i)=>ring(a,-pi/2,i))
      const edge=Array.from({length:13},(_,i)=>ring(b,-pi/2,i))
      face([...strip,...edge.reverse()],grad,grad,.6)
    }
    const top=rings[rings.length-1]
    if(eye[1]>y+h){
      face(Array.from({length:24},(_,i)=>ring(top,0,i)),isTin?'#dee5d6':g.light,isTin?'#8b968c':g.dark,.85)
      if(isTin){
        face(around(x,y+h+.001,z,radius*.73,radius*.73),'#c1c7bc','#eef4e6',1)
        face(around(x,y+h+.002,z,radius*.23,radius*.15),'#87948e','#f7fff0',1.2)
      }
    }
    // Cylindrical packaging follows the bottle surface and turns with the object.
    const atLabel=rings.findIndex(r=>r[2]==='wrap')
    const band=rings[atLabel-1],rim=rings[atLabel]
    for(let i=-7;i<7;i++){
      const a=theta+i*pi/14,b=theta+(i+1)*pi/14
      const u=((a+pi*.5)%(2*pi)+2*pi)%(2*pi)
      const back=u>=pi
      const mat=texture(g,lang,back)
      const crop=Math.max(0,Math.min(1-1/14,(u%pi)/pi))
      const p=[point(rim,a),point(rim,b),point(band,b),point(band,a)].map(project)
      const [m,n,,r]=p
      c.save()
      c.transform(n[0]-m[0],n[1]-m[1],r[0]-m[0],r[1]-m[1],m[0],m[1])
      c.imageSmoothingQuality='high'
      c.drawImage(mat,mat.width*crop,0,mat.width/14,mat.height,0,0,1.09,1.002)
      c.restore()
    }
    const left=project(point(rim,theta-pi/2)),right=project(point(rim,theta+pi/2))
    const sheen=gradient(c,left,right,[[0,'#142e454a'],[.24,'#ffffff39'],[.5,'#ffffff00'],[.76,'#09272609'],[1,'#4c282560']])
    face([...Array.from({length:13},(_,i)=>ring(band,-pi/2,i)),...Array.from({length:13},(_,i)=>ring(rim,-pi/2,12-i))],sheen)
    return
  }
  const carton=g.shape==='carton',loaf=g.shape==='loaf',pouch=g.shape==='pouch'||g.shape==='sack'
  const top=carton?h*.79:loaf?h*.75:pouch?h*.925:h
  const d=depth*(pouch?.64:1),r=radius
  const s=side*r, f=-sign*d, b=sign*d
  if(Math.abs(eyeX)>r){
    const panel=pts([[s,top,f],[s,top,b],[s,0,b],[s,0,f]])
    skin(panel,texture(g,lang,true))
    face(panel,'#12293648')
  }
  if(eye[1]>y+top)poly3([[-r,top,-d],[r,top,-d],[r,top,d],[-r,top,d]],g.light)
  if(Math.abs(eyeZ)>d){
    const panel=front(-r,top,r,0,f)
    skin(panel,texture(g,lang,sign<0),2)
    const l=project(at(-r,0,f)),rgt=project(at(r,0,f))
    const base=project(at(0,0,f)),topEdge=project(at(0,top,f))
    face(panel,gradient(c,base,topEdge,[[0,'#171d3145'],[.20,'#2a252804'],[.71,'#ffffff00'],[1,'#fff9e529']]))
    face(panel,gradient(c,l,rgt,[[0,'#341f3021'],[.08,'#ffffff16'],[.5,'#ffffff00'],[.95,'#102f4211'],[1,'#12253a2c']]))
  }
  if(carton){
    poly3([[s,top,f],[s,top,b],[s,h*.94,0]],g.dark)
    poly3([[-r,top,f],[r,top,f],[r,h*.94,0],[-r,h*.94,0]],g.light)
    face(front(-r,h,r,h*.94,0),g.dark)
    face(front(-r,h*.99,r,h*.983,0),'#ffffff99')
    if(g.amount===1000&&sign>0){
      const plug=(k)=>Array.from({length:18},(_,i)=>{
        const a=pi*i/9
        return at(-r*.37+Math.cos(a)*r*.24,h*.866+Math.sin(a)*h*.033+k,f*.55+Math.sin(a)*d*.21-k)
      })
      face(plug(0),g.dark)
      face(plug(.018*h),'#fafcf3','#dadfcb',.8)
    }
  }
  if(loaf){
    poly3([[-r,top,f],[r,top,f],[r*.27,h*.86,0],[-r*.27,h*.86,0]],g.light)
    poly3([[-r,h,f],[r,h,f],[r*.27,h*.86,0],[-r*.27,h*.86,0]],g.paper)
    face(front(-r*.46,h*.895,r*.46,h*.85,0),g.dark)
  }
  if(pouch){
    poly3([[-r,top,f],[r,top,f],[r*1.06,h*.97,0],[-r*1.06,h*.97,0]],g.light)
    face(front(-r*1.06,h,r*1.06,h*.96,0),g.dark)
    for(let i=0;i<12;i++)face(front(-r+i*r/6,h,r*(i/6-.97),h*.96,0),'#ffffff45')
    poly3([[-r,top,f],[-r*.76,.45*h,f],[-r,.02*h,f]],'#ffffff38')
    poly3([[r,top,f],[r*.79,.55*h,f],[r,.02*h,f]],'#18203324')
  }
}

function environment(cam,width,focus){
  const {c,panel,plane,wall,box}=cam
  const start=Math.floor(focus)-12
  const bg=gradient(c,[0,0],[0,c.canvas.height*.6],[[0,'#f8efd9'],[.42,'#e3efd9'],[1,'#8eaca0']])
  rect(c,0,0,c.canvas.width,c.canvas.height,bg)
  plane(start,0,-3.6,26,12,'#cdc5a9')
  plane(start,4.4,-2.5,26,12,'#fff8e6')
  for(let i=-4;i<9;i++){
    for(let x=start;x<start+24;x++){
      const z=i*.84
      const col=(x+i)%2?'#f9e8c7':'#fff6de'
      plane(x,0,z,.99,.829,col)
    }
  }
  for(let x=start;x<start+24;x+=2){
    box(x,4.29,-.6,1.25,.1,.24,'#d0dfc9','#ffffff','#e8e8d6','#fffffa')
    box(x,4.29,2.2,1.25,.1,.28,'#e9e6d2','#ffffff','#ddd9bb','#fff')
    box(x,4.29,4.6,1.25,.1,.38,'#d9e1d3','#ffffff','#ddd9bb','#fff')
  }
  panel(start,0,7,26,4.5,'#cde5d3')
  panel(start,2.97,6.99,26,.86,'#3d8c79')
  panel(start,2.93,6.98,26,.07,'#f9b159')
  const colors=['#849da8','#e5ab6f','#f6dda6','#69aba5','#e4c587','#d78b6c','#f2b7a7']
  for(let i=0;i<10;i++){
    const x=start+i*2.52
    panel(x,.15,6.2,2.31,2.5,'#7e9e91')
    for(let j=0;j<4;j++){
      const y=.32+j*.53
      for(let k=0;k<10;k++){
        const col=colors[(i*3+j*2+Math.floor(k/3))%colors.length]
        panel(x+.08+k*.218,y,6.11,.199,.39,col)
        panel(x+.08+k*.218,y+.09,6.10,.199,.13,'#ffffff78')
      }
      panel(x,y-.105,6.05,2.31,.105,'#f8f5e6')
    }
    panel(x,2.52,6.11,2.31,.23,'#fffff3')
    panel(x+.8,2.59,6.1,.71,.07,'#e47457')
  }
  for(let x=Math.floor(focus/4)*4-8;x<focus+8;x+=4){
    plane(x,0,1.7,3.85,3.74,'#3073641a')
    box(x,.02,3.4,.23,3.97,.34,'#f9eed9','#edefd9','#c3d6c4')
    panel(x,2.35,3.39,.23,.67,'#fb994e')
    box(x+1,2.89,2.2,1.46,.55,.09,'#f6a850','#fff2ca','#b86937')
    panel(x+1.16,3.06,2.18,1.11,.17,'#fff6cc')
    for(let j=0;j<2;j++)panel(x+1.13+j*1.19,3.44,2.2,.016,.86,'#70887b')
  }
  // The facing end caps at both limits leave a tiled aisle between the bays.
  for(const x of [-2.14*width,4.1*width]){
    wall(x,.2,-1.1,5,2.7,'#699788')
    for(let i=0;i<4;i++)plane(x-.39,.5+i*.59,-1.15,.78,5,'#fcfff4')
  }
}
function sign(a,lang) {
  const d=departments[a]
  return artwork('sign'+a+lang,1250,144,(c,w,h)=>{
    rect(c,0,0,w,h,d[2])
    for(let i=0;i<28;i++)rect(c,i*47,0,28,11,'#ffffff57')
    ellipse(c,116,74,68,68,'#ffffff18')
    ellipse(c,116,74,52,52,'#fffdf5')
    label(c,'0'+(a+1),116,74,62,d[2],92,800)
    label(c,d[lang],625,73,80,'#fffcf4',729,750)
    for(const x of [989,1063,1137]){
      c.save()
      c.translate(x,73)
      curve(c,'M-21 32 Q-38 -15 17 -29 Q34 18 -21 32',d[3])
      curve(c,'M-21 31 L5 -9',null,d[2],5)
      c.restore()
    }
    rect(c,0,135,w,9,'#102f3442')
  })
}
function ticket(g,lang,small){
  return artwork('price'+g.id+lang+small,555,128,(c,w,h)=>{
    rect(c,0,0,w,h,'#fffdf5')
    rect(c,0,0,11,h,g.dark)
    const col='#192f34'
    const name=g.brand[lang]+' · '+pack(g)
    label(c,name,26,30,45,col,501,680,'left')
    label(c,money(g.cents),26,89,64,col,g.sale?244:310,760,'left')
    if(g.sale){
      rect(c,286,55,260,66,'#c03425',12)
      label(c,offerTag(g,lang),416,89,g.free?40:46,'white',244)
    }else{
      for(let i=0;i<16;i++)rect(c,387+i*8,72,2+(i*7)%4,33,'#455a54')
    }
  })
}
function size(g) {
  if(g.shape==='fruit')return [.472,.472*fruitHeight(g)]
  return ({
    ma:[.44,.92],mb:[.38,.71],mc:[.44,.91],ja:[.36,.70],jb:[.415,.93],jc:[.42,.91],
    oa:[.49,.81],ob:[.53,.94],oc:[.49,.81],ca:[.49,.74],cb:[.5,.90],cc:[.49,.74],
    va:[.44,.51],vb:[.52,.7],vc:[.44,.51],ra:[.51,.75],rb:[.56,.91],rc:[.51,.75],
  })[g.id]||[dimensions[g.kind][1]*1.96,dimensions[g.kind][0]*1.81*volume(g)]
}
function bay(cam,lang,a,cx,pitch,basket,view,blocks){
  const {c,eye,box,plane,panel,wall,project}=cam
  const span=pitch*3,l=cx-span/2,r=cx+span/2
  const tint=departments[a][2]
  const wood='#da9957',light='#ffdc9a',dark='#915332'
  for(let j=0;j<4;j++)plane(l-.09-j*.04,0,-.10-j*.065,span+.18+j*.08,1.19+j*.1,'#46534116')
  box(l-.055,.025,-.01,span+.11,.31,.92,'#435854','#5b756e','#384f4c')
  box(l,.27,.83,span,2.37,.13,'#718a7f','#dbe8df','#486c61')
  for(let j=0;j<26;j++)panel(l+j*span/26,.28,.825,span/26-.012,2.33,'#abc2ad')
  for(let i=0;i<3;i++){
    const y=[.27,1.41,2.56][i]
    panel(l,y+.075,.815,span,.24,'#4a675e49')
  }
  for(const x of [l-.084,r]){
    box(x,.03,-.065,.084,2.9,1.04,wood,light,dark)
    panel(x+.011,.15,-.066,.014,2.66,'#f8c789')
  }
  for(let row=1;row>=0;row--){
    const y=row===0?1.64:.50
    box(l,y-.248,-.11,span,.248,1,'#5d7b72','#fff4d5','#a27046','#715e45')
    const edge=project([l,y,.40]),back=project([l,y,.85])
    plane(l,y,.015,span,.79,gradient(c,edge,back,[[0,'#a7661810'],[1,'#57311350']]))
    panel(l,y-.261,-.115,span,.023,'#925b35')
    panel(l,y-.018,-.12,span,.018,light)
    for(let j=0;j<3;j++){
      const x=l+(j+.5)*pitch
      const g=shelves[a][view.group*6+row*3+j]
      const [w0,h0]=size(g)
      const h=h0*.906
      const slots=faceCopies(g,view.face),held=view.picked[g.id]||[]
      const qty=slots.length,w=Math.min(w0,(pitch-.074)/qty)
      const centres=[]
      const occupied=slots.map((slot,k)=>({slot,x:x+(k-(qty-1)/2)*(pitch-.043)/qty}))
      for(const at of occupied){
        const [cx]=project([at.x,y+h*.5,.18])
        centres.push({slot:at.slot,x:cx})
        if(held.includes(at.slot)){
          const [u,v]=project([at.x,y+.08,.24])
          const [first]=project([at.x+w*.38,y+.08,.24])
          ellipse(c,u,v,Math.max(4,Math.abs(first-u)),4,'#1f342d38')
          continue
        }
        shadow(cam,at.x,y,.18,w*.54,w*.45)
        item(cam,g,lang,at.x,y,.174,w*.94,Math.min(h,w*2.47),0)
      }
      if(slots.every(s=>held.includes(s))){
        const [u,v]=project([x,y+.34,.18])
        const [u2]=project([x+pitch*.43,y+.34,.18])
        rect(c,u-(u2-u),v-15,(u2-u)*2,30,'#193a37',9)
        label(c,labels.shelfStock[lang],u,v,15,'#fffbe7',(u2-u)*1.78)
      }
      const tagW=pitch-.042
      const tag=panel(x-tagW/2,y-.243,-.127,tagW,.224,ticket(g,lang,pitch<1),3)
      {
        const corners=[...tag,project([x-pitch*.48,y+h+.045,-.036]),project([x+pitch*.48,y+h+.045,-.036])]
        const xs=corners.map(p=>p[0]),ys=corners.map(p=>p[1])
        const left=Math.min(...xs),top=Math.min(...ys),width=Math.max(...xs)-left,height=Math.max(...ys)-top
        blocks.push({id:g.id,x:left,y:top,w:width,h:height,centres,ticket:Math.min(...tag.map(p=>p[1]))})
        if(basket[g.id]){
          const center=project([x+pitch*.32,y+h-.05,-.093]),radius=clamp(width*.11,12,19)
          ellipse(c,...center,radius+2,radius+2,'white')
          ellipse(c,...center,radius,radius,'#0a735f')
          label(c,'×'+basket[g.id],...center,radius*.99,'white',radius*1.63)
        }
      }
    }
  }
  box(l-.11,2.642,-.14,span+.22,.334,.44,tint,'#f0edcf','#174e4c','#6e9d86')
  panel(l-.11,2.62,-.15,span+.22,.361,sign(a,lang),10)
  panel(l,2.59,-.115,span,.034,'#fff3ad')
  panel(l,2.572,-.085,span,.019,'#fefde4')
  panel(l,1.365,-.10,span,.019,'#fcf9c4')
  for(let j=0;j<2;j++){
    const x=l-.009+j*(span+.018)
    panel(x,2.97,.04,.02,1.39,'#506e64')
    box(x-.04,2.97,.04,.1,.061,.09,'#bdad7a','#dcd29f','#978a61')
  }
}
// The front row of every tray corresponds to slots 0–4 on the stand.
// In portrait, the trays stack vertically so each piece stays touchable.
function fruitStand(c,w,h,lang,view,basket){
  // Preserve the bottom navigation above the last tray on phones.
  const stack=h>w*.98
  h-=h<410?58:stack||h<w*.52?70:12
  const gap=Math.max(5,Math.min(14,w*.013))
  const bw=stack?Math.min(w-2*gap,(h-4*gap)/3*2.28):Math.min((w-4*gap)/3,h*1.11)
  const bh=stack?Math.min((h-4*gap)/3,bw*.76):Math.min(h-2*gap,bw*1.22)
  const startX=(w-bw*(stack?1:3)-gap*(stack?0:2))*.5
  const startY=(h-bh*(stack?3:1)-gap*(stack?2:0))*.5
  const blocks=[]
  for(let n=0;n<3;n++){
    const g=shelves[4][n],left=startX+(stack?0:n*(bw+gap)),top=startY+(stack?n*(bh+gap):0)
    const head=clamp(bh*.148,19,44),foot=clamp(bh*.177,26,57)
    const trayH=bh-head-foot,areaW=bw-16
    const pitch=Math.min(areaW/5,(trayH-2)/3)
    const centre=left+bw/2
    const ink='#193b33'
    rect(c,left+1,top+6,bw,bh,'#2b392b52',16)
    rect(c,left,top,bw,bh,gradient(c,[left,top],[left,top+bh],[[0,'#ffc788'],[.91,'#ce753d'],[1,'#8d472b']]),14)
    rect(c,left+5,top+head,bw-10,trayH,'#6c3c26',8)
    for(let i=0;i<3;i++){
      const y=top+head+trayH*i/3
      rect(c,left+8,y+4,bw-16,trayH/3-4,'#ab6536',4)
      rect(c,left+8,y+trayH/3-5,bw-16,4,'#d79855',3)
    }
    const centres=[]
    for(let slot=14;slot>=0;slot--){
      const col=slot%5,row=Math.floor(slot/5)
      const x=centre+(col-2)*areaW/5,y=top+head+trayH*(2.55-row)/3
      centres.push({slot,x,y})
      const fruitW=Math.min(pitch*.835,trayH/(3*fruitHeight(g)*1.08))
      ellipse(c,x,y+fruitW*.27,pitch*.434,pitch*.129,'#43200855')
      if(view.picked[g.id]?.includes(slot))continue
      const fruitH=fruitW*fruitHeight(g)
      const cam=camera(c,w,h,[0,fruitH*.5,0],1,.06,fruitW*1.54,x/w,y/h,fruitW*6)
      item(cam,g,lang,0,0,0,fruitW,fruitH,(slot%4-.8)*.49)
    }
    const ticketY=top+head+trayH
    rect(c,left+4,ticketY+2,bw-8,foot-5,'#fff9e3',10)
    const special=g.sale
    const main=g.name[lang]+(basket[g.id]?' × '+basket[g.id]:'')
    label(c,main,centre,top+head*.5,head*.62,ink,bw-16)
    label(c,money(g.cents),left+bw*(special?.266:.5),ticketY+foot*.52,foot*.535,ink,bw*(special?.46:.82))
    if(special){
      rect(c,left+bw*.505,ticketY+6,bw*.495-9,foot-12,'#b12528',6)
      label(c,offerTag(g,lang),left+bw*.742-3,ticketY+foot*.51,foot*.402,'white',bw*.48-13)
    }
    blocks.push({id:g.id,x:left,y:top,w:bw,h:bh,centres,ticket:ticketY})
  }
  return blocks
}
export function store(canvas,lang,view,basket){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(w<=1||h<=1)return []
  const c=prepare(canvas,w,h,view.moving?Math.min(devicePixelRatio,1.25):undefined)
  const pitch=pitchOf(w,h),step=shift(pitch)
  const scale=Math.min(w/(pitch*3+(w>=660?1.29:.68)),(h-30)/3.36)*(1-.26*view.far)
  const cx=view.place*step
  const cam=camera(c,w,h,[cx,1.50,0],scale,view.turn,view.lift,.5,.5-8/h,4.8+view.far*1.76)
  environment(cam,step,cx)
  const ambient=gradient(c,[0,0],[0,h],[[0,'#386c794a'],[.42,'#f8fff416'],[1,'#db9e3933']])
  rect(c,0,0,w,h,ambient)
  if(view.place===4)return fruitStand(c,w,h,lang,view,basket)
  const blocks=[]
  // Close inspection of the nearby bay. The walking camera stays where it was.
  bay(cam,lang,view.target,cx,pitch,basket,view,blocks)
  const vignette=c.createRadialGradient(w*.49,h*.46,Math.min(w,h)*.31,w*.49,h*.46,Math.max(w,h)*.76)
  vignette.addColorStop(0,'#ffeece00')
  vignette.addColorStop(.75,'#8356370e')
  vignette.addColorStop(1,'#663b224b')
  rect(c,0,0,w,h,vignette)
  return blocks
}
export function hand(canvas,lang,g,rotation){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  const c=prepare(canvas,w,h)
  const [width,height]=size(g),fruit=g.shape==='fruit'
  const scale=Math.min(w/(width*1.88),h/(height*(fruit?1.81:1.32)))
  const cam=camera(c,w,h,[0,height*(fruit?.615:.5),0],scale,.55,1.05)
  shadow(cam,0,0,0,width*.57,width*.46)
  item(cam,g,lang,0,0,0,width,height,rotation)
}
export function belt(canvas,lang,state){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  const c=prepare(canvas,w,h)
  const list=Object.keys(state.basket)
  const cols=Math.min(5,Math.max(2,list.length))
  const scale=Math.min(w/(cols*.84+.57),h/1.79)
  const cam=camera(c,w,h,[0,.43,0],scale,-.89,1.23,.5,.43)
  const {box,plane}=cam
  const length=w/scale+3
  box(-length/2,-.17,-.72,length,.17,2,'#122d2e','#3d5358','#2c4046')
  for(let i=-12;i<13;i++)plane(i*.32,0,-.72,.008,1.98,'#273940')
  for(const z of [-.81,1.22])box(-length/2,-.2,z,length,.25,.096,'#80a39f','#e3f1e4','#61908a')
  list.slice(0,5).forEach((id,i)=>{
    const g=goods[id],x=(i-(cols-1)/2)*.77
    const [width,height]=size(g)
    shadow(cam,x,0,0,width*.6,width*.45)
    item(cam,g,lang,x,0,0,width,height,.08*(i%2?1:-1))
    const [u,y]=cam.project([x,-.035,-.853])
    const v=Math.min(h-15,y)
    rect(c,u-18,v-11,36,22,'#ffe2a0',10)
    label(c,'×'+state.basket[id],u,v,15,'#162f31',32)
  })
}

// The basket is another camera in the same space. Products sit behind a slotted
// front wall, not on top of a flat basket icon.
export function carry(canvas,lang,state){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(w<8||h<8)return
  const c=prepare(canvas,w,h)
  const scale=Math.min(w/3.1,h/1.96)
  const cam=camera(c,w,h,[0,.63,0],scale,1.88,1.99)
  const {face,box}=cam
  const red='#db5134',rim='#fb794d',inner='#9d3727',base='#792b29'
  shadow(cam,0,.015,0,1.19,.54)
  face([[-.94,.06,-.42],[.94,.06,-.42],[.94,.06,.42],[-.94,.06,.42]],base)
  face([[-.94,.06,.42],[.94,.06,.42],[1.13,.72,.56],[-1.13,.72,.56]],inner)
  face([[-.94,.06,-.42],[-.94,.06,.42],[-1.13,.72,.56],[-1.13,.72,-.56]],'#bd3e2e')
  box(-1.18,.69,.52,2.36,.10,.12,rim,'#ffa96d',inner)
  box(-1.18,.69,-.60,.115,.1,1.2,red,'#ff9f68',inner)
  // A pair of folding handles, one on either side of the groceries.
  function handle(z,offset){
    const color='#285b53'
    for(const side of [-1,1]){
      face([[side*.93,.72,z],[side*.63,1.35,offset],[side*.53,1.32,offset],[side*.84,.71,z]],color)
    }
    box(-.64,1.29,offset-.025,1.28,.099,.082,color,'#508674','#18473d')
  }
  handle(.53,.02)
  const list=[]
  for(const [id,n] of Object.entries(state.basket)){
    for(let j=0;j<Math.min(3,n);j++)list.push(goods[id])
  }
  const displayed=list.slice(-7),qty=displayed.length
  displayed.forEach((g,i)=>{
    const row=i<qty-4?0:1
    const cnt=row===0?qty-4:Math.min(qty,4)
    const ix=row===0?i:i-Math.max(0,qty-4)
    const x=(ix-(cnt-1)/2)*.48,z=row===0?.24:-.16
    const [ww,hh]=size(g)
    item(cam,g,lang,x,.46,z,ww*.95,hh*.97,.16*(i%3-1))
  })
  face([[.94,.06,-.42],[.94,.06,.42],[1.13,.72,.56],[1.13,.72,-.56]],inner)
  face([[-.94,.06,-.42],[.94,.06,-.42],[1.13,.72,-.56],[-1.13,.72,-.56]],red)
  for(let i=0;i<12;i++){
    const x=(i-5.5)*.15
    face([[x-.046,.15,-.45],[x+.046,.15,-.45],[x*1.09+.055,.59,-.54],[x*1.09-.055,.59,-.54]],'#a93d2e')
  }
  for(let j=0;j<5;j++){
    const z=(j-2)*.167
    face([[.974,.17,z-.036],[.974,.17,z+.036],[1.09,.59,z*1.08+.045],[1.09,.59,z*1.08-.045]],'#7e2d22')
  }
  box(1.08,.69,-.605,.10,.10,1.24,red,'#ffac73','#c83d2b')
  box(-1.18,.68,-.64,2.36,.107,.105,rim,'#ffae74',red)
  box(-.35,.19,-.559,.70,.35,.045,'#ffd366','#ffe6a3',red)
  const center=cam.project([0,.375,-.582])
  label(c,'015',...center,Math.max(12,scale*.2),'#774019',Math.max(18,scale*.55))
  if(!qty)handle(-.58,-.14)
}
