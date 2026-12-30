// Indexed geometry shared by both renderers. The local horizontal axis is
// to a customer's right. Its other horizontal axis points out of the shelf.
import {fruitRings,fruitStem,fruitHeight} from './fruit-profiles.js'
import {meshPicker} from './pick-mesh.js'
import {rackLine,wallLine} from './stock-layout.js'
import {dimensions,volume,ringsFor,profile} from './package-shapes.js'
import {shelves,departments} from './shop-model.js'
import {racks,desk,roomBounds as room,eyeHeight,reach,aimShelf,perimeter,cases} from './market-layout.js'

const white='#ffffff',cream='#fffae6',brass='#ffbd4a',dark='#224456'
const stains=new Map()
const rgb=s=>{
 if(!stains.has(s)){
  const v=parseInt(s.slice(1),16)
  stains.set(s,[(v>>16)/255,((v>>8)&255)/255,(v&255)/255])
 }
 return stains.get(s)
}
export function makeScene(tiles){
 const vertices=[],indices=[],groups=[],zones=[],parts=[]
 function rig(name,draw){
   const first=vertices.length
   draw()
   parts.push({name,first,end:vertices.length,rest:new Float32Array(vertices.slice(first))})
 }
 let frame,group
 function section(x,z,nx=0,nz=-1,side=false){
   frame={x,z,nx,nz}
   group={...frame,side,first:indices.length,at:vertices.length/8,count:0}
   groups.push(group)
 }
 const vertex=(p,u,v,m,light)=>{
   const {x,z,nx,nz}=frame
   const wx=x-nz*p[0]+nx*p[2],wz=z+nx*p[0]+nz*p[2],wy=p[1]
   if(group.side){
     const row=(wy-.314+.61)%.61
     const edge=Math.max(0,.44-Math.min(Math.abs(row),Math.abs(.61-row))/.46)
     light*=Math.min(1.065,.83+wy*.117)-.23*edge
     light*=.93+.10*Math.cos(wz*2.04)+Math.min(.08,p[2]*.21)
   }
   const warm=group.side?Math.max(0,.99-(wz+wx*.39)*.12):0
   vertices.push(wx,wy,wz,u,v,m[0]*light*(1+.073*warm),m[1]*light,m[2]*light*(1-.071*warm))
 }
 function face(a,b,c,d,colour,tx='',shade=1,u0=0,u1=1,s2=shade){
   const uv=tiles[tx],m=rgb(colour)
   const tl=uv?uv[0]+(uv[2]-uv[0])*u0:0,tr=uv?uv[0]+(uv[2]-uv[0])*u1:0
   const top=uv?uv[1]:0,bot=uv?uv[3]:0
   const index=vertices.length/8
   vertex(a,tl,top,m,shade);vertex(b,tr,top,m,s2);vertex(c,tr,bot,m,s2);vertex(d,tl,bot,m,shade)
   indices.push(index,index+1,index+2,index,index+2,index+3)
   group.count+=6
 }
 function panel(x,y,z,w,h,tx,col=white,light=1){
   const a=x-w/2,b=x+w/2
   face([a,y+h,z],[b,y+h,z],[b,y,z],[a,y,z],col,tx,light)
 }
 function level(x,y,z,w,d,colour,tx='',light=1){
   const a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2
   face([a,y,l],[b,y,l],[b,y,r],[a,y,r],colour,tx,light)
 }
 function box(x,y,z,w,h,d,col,front='',back='',top='',side='',lit=1){
   const a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,u=y+h
   const key=.98+frame.nx*.04-frame.nz*.014
   face([a,u,r],[b,u,r],[b,y,r],[a,y,r],front?white:col,front,lit*key)
   face([b,u,l],[a,u,l],[a,y,l],[b,y,l],back?white:col,back,lit*(2-key)*.97)
   face([a,u,l],[a,u,r],[a,y,r],[a,y,l],side?white:col,side,lit*.9)
   face([b,u,r],[b,u,l],[b,y,l],[b,y,r],side?white:col,side,lit*.78)
   face([a,y,r],[b,y,r],[b,y,l],[a,y,l],col,'',lit*.61)
   level(x,u,z,w,d,top?white:col,top,lit*1.065)
 }
 // Bevelled rectangular enclosures for signs, the scanner and the robot's face.
 function casing(x,y,z,w,h,d,r,col){
   const ring=(inset,depth)=>{
     const points=[]
     for(let quadrant=0;quadrant<4;quadrant++){
       const a=quadrant*Math.PI/2,ox=quadrant===0||quadrant===3?1:-1,oy=quadrant<2?-1:1
       for(let j=0;j<=4;j++){
         const t=a+j*Math.PI/8
         points.push([x+ox*(w/2-r)+Math.cos(t)*(r-inset),y+oy*(h/2-r)-Math.sin(t)*(r-inset),z+depth])
       }
     }
     return points
   }
   const corner=Math.min(d*.25,r*.3)
   const outer=ring(0,d/2-corner),inner=ring(corner,d/2),rear=ring(0,-d/2)
   for(let j=0;j<outer.length;j++){
     const k=(j+1)%outer.length
     const shade=.8+.35*((outer[j][1]-y)/h)
     face([x,y,z+d/2],inner[j],inner[k],[x,y,z+d/2],col)
     face(inner[j],outer[j],outer[k],inner[k],col,'',shade+.19)
     face(outer[j],rear[j],rear[k],outer[k],col,'',shade)
     face([x,y,z-d/2],rear[k],rear[j],[x,y,z-d/2],col,'',.8)
   }
 }

 function turn(x,y,z,profile,n=12,sx=1,sz=1){
   const path=(p,k)=>[x+sx*p[1]*Math.sin(2*Math.PI*k/n),y+p[0],z+sz*p[1]*Math.cos(2*Math.PI*k/n)]
   for(let j=1;j<profile.length;j++){
     const lo=profile[j-1],hi=profile[j],col=hi[2],tx=hi[3]||''
     const dr=lo[1]-hi[1],dh=hi[0]-lo[0],up=dr/(Math.abs(dr)+Math.abs(dh)+.0001)
     const lighting=k=>{
       const t=2*Math.PI*k/n,glow=Math.max(0,Math.cos(t+.49))
       return .77+.18*glow+.135*glow**14+.08*Math.cos(t*2)+.23*up
     }
     for(let k=-n/2;k<n/2;k++){
       const a=.5+k/n*2,b=.5+(k+1)/n*2,front=tx&&a>=-.01&&b<=1.01
       face(path(hi,k),path(hi,k+1),path(lo,k+1),path(lo,k),front?white:col,front?tx:'',lighting(k),a,b,lighting(k+1))
     }
   }
 }
 function ball(x,y,z,r,col,sy=1,n=8){
   turn(x,y,z,[[-r*sy,.14*r],[-.5*r*sy,.86*r,col],[.38*r*sy,.94*r,col],[.89*r*sy,.54*r,col],[r*sy,0,col]],n)
 }
 function leaf(x,y,z,l,h,a,col){
   const dx=Math.cos(a),dz=Math.sin(a)
   const b=[x,y,z],u=[x+dx*l,y+h,z+dz*l]
   const m=[x+dx*l*.44,y+h*.76,z+dz*l*.44],w=h*.22
   const f=[m[0]+dz*w,m[1]-.025,m[2]-dx*w],g=[m[0]-dz*w,m[1]-.025,m[2]+dx*w]
   face(u,g,b,m,col,'',1.07);face(m,b,f,u,col,'',.78)
   face(m,b,g,u,col,'',.84);face(u,f,b,m,col,'',.72)
 }
 function planter(x,y,z,size=1){
   turn(x,y,z,[[0,.22*size],[.38*size,.31*size,'#dd7340'],[.46*size,.33*size,'#ffbf70'],[.46*size,0,'#7b493b']],12)
   for(let i=0;i<23;i++)leaf(x,y+.4*size,z,size*(.52-i*.017),(.27+.029*i+.13*(i%3))*size,i*2.399,['#058365','#14a375','#62c35a','#a0cf4c'][i%4])
 }
 function package3D(g,x,y,z,h,w,deep=false){
   const half=w/2,d=['box','tall'].includes(g.shape)?.46*w:['pouch','sack'].includes(g.shape)?.59*w:.83*w
   const id=g.id
   if(g.shape==='carton'){
     const body=h*.81,ridge=d*.085,a=x-half,b=x+half,t=y+body,k=y+h-.03
     box(x,y,z,w,body,d,g.light,id,'','',deep?'':'back'+id)
     face([a,k,z+ridge],[b,k,z+ridge],[b,t,z+d/2],[a,t,z+d/2],g.light,'',1.08)
     face([b,k,z-ridge],[a,k,z-ridge],[a,t,z-d/2],[b,t,z-d/2],g.paper,'',.87)
     face([a,k,z-ridge],[a,k,z+ridge],[a,t,z+d/2],[a,t,z-d/2],g.dark,'',.91)
     face([b,k,z+ridge],[b,k,z-ridge],[b,t,z-d/2],[b,t,z+d/2],g.dark,'',.87)
     box(x,k,z,w,.031,2*ridge,g.dark)
     if(!deep)box(x+.21*w,t+.014,z+d*.34,w*.21,h*.051,d*.27,cream)
   }else if(ringsFor(g)){
     const rings=profile(g).map(([q,r,col,name])=>[q*h,r*half,col,name])
     const top=rings[rings.length-1]
     rings.push([h,0,g.shape==='tin'?'#a5b9bf':g.shape==='cup'?g.dark:g.light])
     turn(x,y,z,rings,deep?8:12)
     if(g.kind==='y'||g.kind==='h')level(x,y+h+.0006,z,top[1]*1.32,top[1]*1.32,g.paper)
   }else if(g.shape==='loaf'){
     box(x,y,z,w,.75*h,d,g.light,id,'','','back'+id)
     for(const side of [-1,1]){
       const k=z+side*d*.5,t=y+.75*h
       face([x-half,t,k],[x+half,t,k],[x+.16*w,y+.875*h,z],[x-.16*w,y+.875*h,z],g.light)
       face([x-half,y+h,k],[x+half,y+h,k],[x+.16*w,y+.875*h,z],[x-.16*w,y+.875*h,z],g.paper)
     }
     box(x,y+.852*h,z,w*.49,.041*h,.08,g.dark)
   }else if(g.shape==='box'||g.shape==='tall'){
     box(x,y,z,w,h,d,g.light,id,'','','back'+id)
     box(x,y+h,z,w,.012,d,g.dark)
   }else{
     const a=x-half,b=x+half,f=z+d/2,u=y+h,t=u-h*.12,bot=y+h*.08
     box(x,bot,z,w,h*.8,d,g.light,id,'','','back'+id)
     face([a-.014,u,z+.017],[b+.014,u,z+.017],[b,t,f],[a,t,f],g.light,'',1.09)
     face([a,bot,f],[b,bot,f],[b-.012,y,f-.016],[a+.012,y,f-.016],g.dark,'',.84)
     box(x,u-.009,z,w+.028,.016,.043,g.dark)
   }
 }
 function shelf(r,nx,nz){
   const end=!!nz,i=r.id,length=end?1.52:5.62
   section(r.x+nx*.79,r.z+nz*3.23,nx,nz,true)
   const cold=i===0,trim=departments[i][2],bone=cold?'#d1f7f4':'#ffedd2'
   const count=end?3:6,pitch=length/count,skin=end?.405:.59
   box(0,.12,-skin,length,2.13,.043,cold?'#387784':'#9d7046',cold?'cool':'wood')
   box(0,.055,-skin*.5,length,.19,skin,dark)
   for(const x of [-1,1]){
     box(x*(length*.5-.033),.13,-skin*.5,.071,2.15,skin+.01,cold?'#428993':'#e8a761')
     box(x*(length*.5-.04),.2,.015,.045,2.04,.03,cold?'#edfffe':'#fff3ba')
   }
   const spread=end?1:3
   for(let row=0;row<3;row++){
     const base=.315+row*.61
     box(0,base-.103,-skin*.5,length,.103,skin+.036,bone,'','','shelf')
     box(0,base-.094,.019,length,.074,.026,trim)
     box(0,base-.018,.026,length,.019,.025,cold?'#acfbff':'#ffd37b')
     for(let j=0;j<count;j++){
       const {which,slots}=rackLine(i,nx,nz,row,j)
       const g=shelves[i][which],u=-length/2+(j+.5)*pitch
       const [height,width]=dimensions[g.kind],scale=volume(g)
       const h=height*scale,w=width*Math.min(1,scale+.085)*(end?1.23:1)
       for(let k=0;k<spread;k++){
         const px=u+(k-(spread-1)/2)*pitch*.305
         // No filler behind the visible pack. A removed copy leaves the
         // actual shelf visible all the way to its back panel.
         const first=indices.length
         package3D(g,px,base+.002,-w*.55-.027,h,w,k!==1&&!end)
         zones.push({frame,rack:i,g,u:px,pitch:pitch/spread,base,h,w,slot:slots[k],first,end:indices.length})
       }
       const tw=Math.min(pitch*.83,.335)
       box(u,base-.108,.048,tw,.148,.033,'#fcf3d6','price'+g.id)
     }
   }
   box(0,2.075,-skin/2,length,.20,skin+.042,trim)
   box(0,2.074,.018,length,.028,.047,cold?'#d3fff9':'#ffdc94')
   if(end){
     box(0,2.145,-.19,1.57,.445,.42,trim)
     panel(0,2.167,.022,1.434,.399,'sign'+i)
     box(0,2.586,-.19,1.62,.048,.46,brass)
   }else{
     for(let n=0;n<3;n++){
       const a=(n-1)*length/3
       if(n===1)panel(a,2.082,.028,.71,.184,'sign'+i)
       else for(let k=0;k<3;k++)box(a+(k-1)*.095,2.146,.028,.051,.056,.014,'#fff0b6')
       if(cold){
        box(a,2.038,-.24,1.72,.04,.168,'#d4ffff')
        if(n>0)box(a-length/6,.144,-.011,.038,1.94,.06,'#c3e9e4')
       }
     }
   }
 }
 for(const r of racks){
   section(r.x,r.z)
   box(0,.061,0,1.55,.23,6.34,'#364852')
   box(0,.21,0,.35,2.064,5.71,'#6c756b')
   box(0,2.255,0,1.58,.097,5.70,r.id===0?'#396876':'#c07749')
   for(const side of [-1,1]){shelf(r,side,0);shelf(r,0,side)}
 }

 function hanging(x,z,i,y,w){
   section(x,z)
   const h=w*.277,col=i===3?'#9d2528':departments[i][2]
   for(const side of [-1,1]){
     box(side*w*.37,y+h,0,.033,room.ceiling-y-h,.037,dark)
     box(side*w*.37,y+h,0,.097,.104,.11,brass)
   }
   casing(0,y+h/2,0,w+.139,h+.136,.157,.108,col)
   box(0,y,0,w,h,.161,col,'sign'+i,'sign'+i)
   box(0,y-.037,0,w-.035,.026,.166,brass)
 }
 for(const z of [4.1]){
   hanging(-3.59,z,0,2.59,1.96);hanging(-1.21,z,1,2.59,1.96);hanging(3.68,z,2,2.59,1.96)
 }
 function bulb(x,z,y,col){
   section(x,z)
   box(0,y+.28,0,.027,room.ceiling-y-.28,.027,dark)
   turn(0,y,0,[[.30,.051],[.232,.066,dark],[.188,.153,col],[.036,.312,col],[0,.314,brass],[0,0,'#fffad6']],12)
   turn(0,y,0,[[0,.118],[-.052,.074,'#fffddf'],[-.063,0,'#fffadd']],8)
 }
 // A checkout stands on the far cross aisle. The sign can be read from either end.
 hanging(desk.x,10.66,3,2.65,2.84)
 section(desk.x,desk.z)
 box(0,.025,0,3.98,.23,1.29,dark)
 box(0,.19,0,4.01,.75,1.36,'#117568','wood','wood')
 box(0,.89,0,4.09,.135,1.43,'#086859')
 box(0,.95,.71,4.055,.038,.034,brass)
 box(-.87,1.025,0,2.14,.06,1.09,dark)
 for(let k=0;k<12;k++)box(-1.84+k*.178,1.078,0,.016,.009,1.08,'#6a8590')
 for(const f of [-1,1])box(-.88,1.06,f*.56,2.19,.063,.055,'#d0d5ce')
 // A rounded electronic checkout with a scanner, pole display and a cheerful face.
 box(.61,1.023,.048,1.41,.094,.88,'#133445')
 box(.61,1.115,.147,1.04,.025,.553,'#aec3c2')
 box(.61,1.14,.147,.935,.018,.465,'#203d55')
 for(const s of [-1,1]){
   box(.61,1.16,.147+s*.15,.906,.009,.026,'#e36f45')
   box(.61+s*.411,1.16,.147,.029,.009,.401,'#e36f45')
 }
 rig('scan',()=>{
   box(.61,1.16,.147,.87,.018,.056,'#ff3431')
   box(.61,1.175,.147,.854,.007,.012,'#ffdaa5')
 })
 casing(.12,1.47,-.455,.86,.82,.425,.15,'#078575')
 casing(.12,1.52,-.213,.59,.42,.076,.07,'#d9eee3')
 panel(.119,1.36,-.167,.47,.33,'logo')
 casing(.12,2.019,-.403,1.236,.843,.597,.215,'#206158')
 casing(.12,2.053,-.387,1.19,.772,.62,.206,'#ffcc5d')
 casing(.12,2.057,-.062,1.003,.588,.062,.169,'#1a3548')
 for(const s of [-1,1]){
   casing(.12+s*.644,2.037,-.39,.169,.398,.352,.077,'#e67528')
   casing(.12+s*.22,2.105,-.022,.108,.165,.032,.048,'#c7fff4')
   casing(.12+s*.32,1.984,-.022,.093,.045,.031,.018,'#ff9c92')
   rig(s>0?'right':'left',()=>casing(.12+s*.496,1.403,-.266,.194,.36,.208,.081,'#ffe28b'))
 }
 for(let j=-4;j<=4;j++){
   box(.12+j*.028,1.912+j*j*.0033,-.012,.031,.033,.032,'#fff6c1')
 }
 box(.12,2.418,-.371,.042,.151,.035,dark)
 ball(.12,2.585,-.369,.077,'#5be9a6',1,12)
 for(let j=0;j<4;j++){
   const y=1.035+j*.084
   box(1.62,y,-.06,.583,.115,.594,j%2?'#e6783e':'#ce482a')
   box(1.62,y+.096,-.06,.609,.046,.614,brass)
   for(let k=0;k<5;k++)box(1.408+k*.105,y+.022,.241,.052,.063,.014,'#8b392a')
 }

 box(0,.201,.69,1.23,.72,.106,'#0c7465','logo')
 for(const x of [-1.55,-1.26,1.26,1.55])box(x,.24,.691,.085,.56,.039,cream)
 for(const side of [-1,1]){
   bulb(desk.x+side*1.88,11.24,2.67,'#ff6433')
   bulb(4.65+side*1.4,11.2,2.98,'#ff9552')
 }
 // Tiered fruit crates. Every fruit is a real, individually pickable piece.
 section(4.59,11.28)
 box(0,.029,0,4.38,.694,1.59,'#ab653d','wood','wood')
 for(let k=0;k<11;k++)for(const s of [-1,1])box(k*.41-2.05,.105,s*.784,.049,.57,.047,'#a0613c')
 for(let n=0;n<3;n++){
   const x=(n-1)*1.364,g=shelves[4][n]
   for(let row=0;row<3;row++){
     const z=.485-row*.469,base=.79+row*.169
     box(x,.68,z,1.355,base-.68,.47,'#895634','wood','wood')
     box(x,base-.016,z,1.315,.019,.442,'#7c4b2c')
     for(const s of [-1,1])box(x+s*.656,base-.074,z,.034,.132,.47,'#d3924d')
     box(x,base-.04,z+.224,1.34,.083,.032,'#f6b766','wood')
     for(let k=0;k<5;k++){
       const slot=row*5+k,u=x+(k-2)*.245
       const w=.218+.012*Math.sin(19*slot+n),h=w*fruitHeight(g)
       const first=indices.length
       turn(u,base+.004,z,[[0,.117],[.001,.096,'#69482d'],[.002,.067,'#57381d'],[.003,0,'#502b19']],12,1,.9)
       const rings=fruitRings[g.id].map(([t,r])=>[t*h,r*w*.5,g.light])
       turn(u,base,z,rings,12)
       const stem=base+h*fruitStem(g)
       box(u,stem-.009,z,.019,.055,.016,'#663e1a')
       leaf(u,stem+.017,z,.082,.065,slot*2.39,'#47a531')
       zones.push({frame,rack:4,g,u,pitch:.245,base,h,w,plane:z,slot,first,end:indices.length})
     }
   }
   box(x,1.109,-.719,1.34,.16,.049,'#edaa61','wood','wood')
   // Eye-level hanging tickets stay above the thumb controls when the
   // player is close. Each is aligned with its own crate, on the far lip.
   const tag=x*.814
   for(const offset of [-.219,.219])box(tag+offset,1.825,-.679,.019,.379,.019,'#415147')
   box(tag,1.53,-.679,.697,.347,.085,'#365744')
   panel(tag,1.552,-.633,.647,.303,'price'+g.id)
   box(x,.415,.81,.61,.108,.03,'#d59857','wood')
   box(x,.573,-.807,.56,.26,.047,'#f8dd96','','price'+g.id)
 }
 for(const x of [-2.112,2.112])box(x,.68,-.19,.089,1.95,.093,'#bf723b')
 box(0,2.42,0,4.63,.241,1.92,'#ef8b42')
 for(let k=0;k<3;k++)box((k-1)*1.53,2.298,0,1.53,.41,1.93,'#ffce8f','awning','awning')
 box(0,2.206,0,1.979,.536,1.963,'#628025','sign5','sign5')
 box(0,2.166,0,4.408,.036,1.886,'#ffcf7b')
 for(const z of [-.77,0,.77])box(0,2.147,z,4.29,.023,.096,'#fffdd6','','','','',1.6)
 for(const x of [-1.72,-.865,0,.865,1.72])box(x,2.143,0,.028,.021,1.82,'#f8a346')
 // Shop shell, floor and ceiling. The ceiling has panels, cross beams and warm LEDs.
 section(0,5.1)
 level(0,0,0,17.7,18.2,white,'floor')
 box(0,4.6,0,17.7,.15,18.2,'#fff0d8','','','','',1.43)
 for(let k=0;k<9;k++)box(-8+2*k,4.572,0,.034,.035,18.2,'#c9c1b6')
 for(let k=0;k<10;k++){
   const z=k*2-9
   box(0,4.56,z,17.7,.047,.04,'#cbc0aa')
   if(k%3===0)box(0,4.33,z,17.7,.264,.215,'#74a69a','wood','wood')
 }
 for(const x of [-6.7,-2.4,2.4,6.7])for(let i=0;i<6;i++){
   const z=i*2.99-7.15
   for(const e of [-.7,.7])box(x,4.064,z+e,.022,.50,.022,dark)
   box(x,4.023,z,.37,.089,2.18,'#b6c7c8')
   box(x,3.96,z,.308,.076,2.075,'#fffce8','','','','',1.8)
 }
 section(0,-4,0,1)
 box(0,0,-.07,17.7,4.61,.108,cream)
 for(let k=-2;k<=2;k++){
   const x=k*3.32
   const l=x-1.655,r=x+1.655,u=k<0?(k+2)*.5:k/3
   face([l,3.44,.022],[r,3.44,.022],[r,.07,.022],[l,.07,.022],white,k<0?'otherView':'windows',1,u,u+(k<0?.5:1/3))
   box(x-1.655,.018,.04,.12,3.54,.14,'#187362')
   if(k===0){
     box(0,.017,.06,.03,3.34,.043,dark)
     for(let s of [-1,1])box(s*.118,.89,.14,.057,.455,.06,'#34616a')
   }
 }
 box(0,3.291,.05,17.7,.77,.15,'#0b625c')
 box(0,3.243,.083,17.7,.076,.177,'#f59732')
 box(0,3.317,.17,2.646,.708,.159,'#177c65','sign4')
 planter(6.85,0,.33,1.2);planter(-6.85,0,.33,1.2)
 // Refrigerated perimeter cases and a continuous painted clerestory.
 function sideWall({x,z,nx,nz,length,n,seed,id:wallId}){
   section(x,z,nx,nz)
   box(0,0,-.04,length,4.61,.08,'#ffe1b4')
   box(0,2.653,.06,length,.584,.165,seed===2?'#0d7666':'#129282')
   box(0,2.63,.176,length,.085,.145,'#fac15d')
   box(0,3.208,.082,length,.057,.131,'#fdffd7')
   const w=length/n
   for(let k=0;k<n;k++){
     const l=(k-n/2)*w+.033,r=l+w-.066,start=(k%4)/4
     face([l,4.43,.014],[r,4.43,.014],[r,3.32,.014],[l,3.32,.014],white,k<4?'skyotherView':'skywindows',.99,start,start+.25)
   }
   for(const unit of cases){
     if(unit.wall.id!==wallId)continue
     const x=unit.u,w=unit.width,id=unit.aisle
     if(id<0){
       box(x,0,.345,w,.467,.69,'#8f523e','wood')
       planter(x,.468,.4,1.37)
       continue
     }
     box(x,.02,.247,w-.025,2.39,.453,'#175669','cool')
     box(x,.08,.69,w-.045,.28,.099,'#785338','wood')
     for(let j=0;j<4;j++){
       const y=.376+j*.476
       box(x,y,.603,w-.031,.044,.316,cream,'','','shelf')
       const pitch=(w-.17)/3
       for(let a=0;a<3;a++){
         const {which,slots}=wallLine(unit.cabinet,j,a)
         const g=shelves[id][which],px=x+(a-1)*pitch
         for(let side=0;side<2;side++){
           const u=px+(side-.5)*pitch*.49,first=indices.length
           const h=Math.min(.367,dimensions[g.kind][0]*.82)*volume(g)
           package3D(g,u,y+.045,.631,h,.209,true)
           zones.push({frame,rack:wallId,g,u,pitch:pitch/2,base:y+.043,h,w:.209,plane:.764,slot:slots[side],first,end:indices.length})
         }
         box(px,y-.028,.768,.249,.106,.026,cream,'price'+g.id)
       }
     }
     for(const p of [-1,1])box(x+w*.471*p,.28,.742,.054,2.093,.055,'#bcfff3')
     box(x,2.211,.68,w,.351,.158,departments[id][2])
     panel(x,2.222,.762,1.266,.329,'sign'+id)
   }
 }
 for(const wall of perimeter)sideWall(wall)
 section(0,14.2)
 box(4.6,2.873,.24,4.214,1.116,.25,'#026859','sign4')
 for(let k=-3;k<4;k++)bulb(k*2.31,-1.4,3.21,k%2?'#ed6840':'#137b6c')
 const mesh=new Float32Array(vertices)
 // The checkout robot greets the approaching shopper. Animate in world
 // coordinates so hands and the scanning light still obey the depth buffer.
 function animate(p,upload){
   const d=Math.hypot(p.x-desk.x,p.z-desk.z0)
   const near=Math.min(1,Math.max(0,(5.5-d)/3.4))
   const wave=Math.sin(p.bob*.9)
   for(const part of parts){
     const {first,end,name,rest}=part
     const x=name==='right'?near*(.072*wave+.146):0
     const y=name==='right'?near*(.107*wave+.34):name==='left'?.073*near:0
     const z=name==='scan'?.115*wave:0
     if(part.x===x&&part.y===y&&part.z===z)continue
     part.x=x;part.y=y;part.z=z
     for(let i=first;i<end;i+=8){
       mesh[i]=rest[i-first]+x;mesh[i+1]=rest[i-first+1]+y;mesh[i+2]=rest[i-first+2]+z
     }
     if(upload)upload(first,mesh.subarray(first,end))
   }
 }
 const active=new Uint32Array(indices),original=active.slice()
 const scene={pick:meshPicker(mesh,original,zones,parts),vertices:mesh,indices:active,groups,zones,animate,revision:0,stock}
 function stock(picked={}){
   for(const a of zones){
     const removed=!!picked[a.g.id]?.includes(a.slot)
     if(removed===!!a.empty)continue
     a.empty=removed
     // Collapsed triangles have no area. Both renderers share this index
     // buffer, so an empty space remains empty even through a WebGL reset.
     if(removed)active.fill(original[a.first],a.first,a.end)
     else active.set(original.subarray(a.first,a.end),a.first)
     scene.revision++
   }
 }
 return scene
}
// A package sits behind the front lip of its shelf. Projecting the tap onto
// that lip alone would select a neighbour at oblique angles.
export function pickAt(scene,p,ray,eye=eyeHeight){
 const found=scene.pick(p,eye,ray)
 if(found){
   const {zone:a,t}=found
   const hit={id:a.rack,t,x:p.x+ray.x*t,z:p.z+ray.z*t}
   return {...hit,near:reach(p,hit,hit.id),item:a.empty?undefined:a.g.id,slot:a.slot,empty:!!a.empty,aisle:a.g.aisle}
 }
 const hit=aimShelf(p,ray)
 if(!hit||hit.id===3||hit.id>7)return hit
 return {...hit,near:reach(p,hit,hit.id)}
}
