// Original painted materials for both renderers. No network, fonts or bitmaps.
import {goods,departments,money} from './shop-model.js'
import {paintTexture,label,rect,ellipse,curve} from './pack-art.js'
import {shopLabels as labels} from '../../../../lib/i18n.ts'
import {offerTag} from './sale-labels.js'
import {obstacles,roomBounds as room} from './market-layout.js'

const colours=['#007662','#c75026','#275ba0','#dc3a32','#126358','#597d18']
function fade(c,x,y,x1,y1,...stops){
  const g=c.createLinearGradient(x,y,x1,y1)
  stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s))
  return g
}
function mark(c,x,y,size,colour='#fff8cd'){
  c.save(); c.translate(x,y);c.scale(size/100,size/100)
  curve(c,'M-44 -15 L44 -15 L32 34 Q0 43 -32 34 Z',colour)
  curve(c,'M-48 -15 H48 M-29 -10 L-13 -39 M29 -10 L13 -39','',colour,9)
  curve(c,'M-14 5 Q0 24 14 5','','#14544e',5)
  ellipse(c,-22,-1,3,4,'#14544e');ellipse(c,22,-1,3,4,'#14544e')
  c.restore()
}
function floor(c,w,h){
  const pitch=w/19
  const step=h/20
  for(let i=0;i<19;i++)for(let j=0;j<20;j++){
    const check=(i+j)%2
    const x=i*pitch,y=j*step
    const stripe=i===0||i===18||j===0||j===19
    rect(c,x,y,pitch+2,step+2,'#bdbbb0')
    rect(c,x+1.55,y+1.55,pitch-1.45,step-1.45,stripe?'#86b9ac':check?'#efe7d7':'#fff5e3',1.8)
    rect(c,x+2,y+2,pitch-2,1.6,'#ffffff72')
    rect(c,x+2,y+2,1.6,step-2,'#ffffff54')
    if(i%5===1&&j%5===2)for(let k=0;k<3;k++)ellipse(c,x+13+k*8,y+13,2,2,'#ae998137')
  }
  // Panels of sunlight cross the entrance at an angle. The gaps line up
  // with the window posts. Cool shadow extends under every fixture.
  rect(c,0,0,w,h,fade(c,0,0,0,h,'#2e667f37','#fcf0ba05','#35557031'))
  c.save()
  c.transform(1,0,-.61,1,0,0)
  for(let k=0;k<7;k++){
    const x=k*260+179
    rect(c,x,h*.51,238,h*.49,fade(c,0,h*.51,0,h,'#ffefbe00','#fffdd0ab','#fff6cbd6'))
    rect(c,x+22,h*.555,53,h*.445,fade(c,0,h*.56,0,h,'#ffefbe00','#ffffff42'))
  }
  c.restore()
  {
    const mx=w/(room.x1-room.x0),my=h/(room.z1-room.z0)
    for(const b of obstacles){
      const x=(b.x0-room.x0)*mx,y=(room.z1-b.z1)*my,s=(b.x1-b.x0)*mx,t=(b.z1-b.z0)*my
      for(const [range,ox,oy,base] of [[.99,.17,-.15,.007],[.41,.03,0,.011],[.14,0,0,.021]]){
        for(let j=1;j<=37;j++){
          const r=j*range*mx/37
          rect(c,x+ox*mx-r,y+oy*my-r,s+r*2,t+r*2,`rgba(44,40,52,${base*(1-j/42)})`,r*1.65)
        }
      }
    }
    // Directional inlay on the tiled main aisles.
    for(const [x,z,flip] of [[-2.4,1.25,false],[-2.4,6.73,false],[2.4,1.25,false],[2.4,6.73,false],[6.69,3,true],[-6.69,3,true]]){
      c.save();c.translate((x-room.x0)*mx,(room.z1-z)*my);c.scale(mx/100,my/100)
      if(flip)c.rotate(Math.PI)
      c.lineJoin='round';c.lineCap='round'
      curve(c,'M-25 -4 L0 -19 L25 -4 M-25 14 L0 -1 L25 14','','#5e998b9c',7)
      c.restore()
    }
  }
}
function windows(c,w,h,alternate=false){
  rect(c,0,0,w,h,fade(c,0,0,0,h,'#55bce0','#b6f0ff','#fff6cb'))
  for(const [x,y,s] of (alternate?[[172,65,.46],[355,107,.67],[813,64,.74]]:[[60,76,.69],[420,120,.52],[747,53,.85]])){
    for(let n=0;n<4;n++)ellipse(c,x+n*34*s,y+13*(n%2),47*s,(27+n*4)*s,'#fffcf0c4')
  }
  // Layered mountain ridges and a tiny neighbourhood across the road.
  curve(c,'M0 230Q125 126 190 182Q330 279 410 244Q570 161 635 190Q904 287 1024 155V385H0Z','#82bfbe')
  curve(c,'M0 172Q155 323 277 265Q640 165 754 258Q869 306 1024 247V414H0Z','#60aca3')
  for(let j=0;j<14;j++){
    const top=126+((j*147+(alternate?106:0))%218),x=j*82
    if(j===1||j===2||j===5||j===6||j===10)continue
    rect(c,x,top,76,288,'#82b9c3')
    rect(c,x,top,61,288,j%2?'#ffe3b7':'#ebece6')
    rect(c,x-3,top-6,81,9,'#659fa3')
    for(let k=0;k<9&&top+10+24*k<356;k++)for(let i=0;i<3;i++)rect(c,x+6+18*i,top+10+24*k,12,14,'#74b8d3')
  }
  rect(c,0,354,w,37,'#75bd73')
  rect(c,0,391,w,28,'#fce9c3')
  rect(c,0,419,w,51,'#80959b')
  for(let j=0;j<9;j++)rect(c,j*150,443,85,5,'#fff8cd')
  rect(c,0,470,w,42,'#ffdfab')
  for(const [x,s,col] of (alternate?[[61,1.14,'#249d6e'],[387,.61,'#71c075'],[795,.75,'#37935f'],[874,.99,'#8bcc5e']]:[[48,.65,'#389e6d'],[174,1.17,'#54bb79'],[347,.46,'#389e6d'],[690,.76,'#449966'],[932,1.3,'#7ebc4d']])){
    c.save();c.translate(x,388);c.scale(s,s)
    ellipse(c,16,0,85,10,'#20574756')
    rect(c,-7,-127,15,130,'#97553d')
    for(let k=0;k<6;k++)ellipse(c,Math.cos(k*2.7)*k*10,-142+Math.sin(k*2.7)*41+k*4,43+k*5,63,[col,'#68bc56','#78c36a'][k%3])
    curve(c,'M0 -106V-4M0 -45L-37 -87M0 -68L30 -100','','#8d653d',9)
    c.restore()
  }
  if(alternate){
    rect(c,386,381,304,14,'#cf8651',4)
    for(let j=0;j<2;j++)rect(c,400+j*244,395,16,24,'#886141')
    rect(c,386,342,304,25,'#efac62',5)
    for(let k=0;k<5;k++){
      rect(c,75+k*214,297,6,109,'#265d63')
      ellipse(c,78+k*214,291,14,22,'#fff7be')
    }
  }else{
  rect(c,411,346,180,55,'#ed7854',16)
  rect(c,452,315,105,68,'#ed7854',22)
  rect(c,465,325,78,28,'#d6f9f1',11)
  for(const x of [449,558]){ellipse(c,x,402,18,18,'#354458');ellipse(c,x,402,8,8,'#e3eedd')}
  }
  for(const x of [72,119,612,879])curve(c,`M${x} 0h25l-190 ${h}h-25Z`,'#ffffff42')
}
function sign(c,w,h,i,l){
 const bg=colours[i],title=i===3?labels.checkout[l]:i===4?labels.smartShopper[l]:departments[i===5?4:i][l]
 rect(c,0,0,w,h,bg)
 rect(c,0,0,w,4,'#fffccd55')
 rect(c,0,0,w,h,fade(c,0,0,w,h,'#ffffff21','#ffffff00','#081f380d'))
 for(let j=0;j<6;j++)ellipse(c,w-36*j,0,10,10,'#ffffff21')
 const x=i<3?85:79
 if(i<3||i===5){
   rect(c,12,12,137,116,'#fff9df',21)
   label(c,'0'+(i===5?4:i+1),82,74,81,bg,116,760)
 }else mark(c,82,70,104)
 label(c,title,x+241,74,l?62:73,'#fffceb',316,770)
}
function sale(c,w,h,g,lang){
  rect(c,0,0,w,h,g.sale?'#ffdc3d':'#fffdf5')
  rect(c,0,0,w,6,g.dark)
  label(c,money(g.cents),w/2,g.sale?28:48,g.sale?43:55,g.sale?'#75190e':'#203f46',w-16,770)
  if(g.sale){
   rect(c,0,49,w,39,g.free?'#bd1736':'#a4312a')
   label(c,offerTag(g,lang),w/2,69,lang?29:31,'#fff8d6',w-10,850)
  }
}
export function atlas(lang){
 const canvas=document.createElement('canvas')
 canvas.width=4096;canvas.height=2304
 const c=canvas.getContext('2d',{willReadFrequently:true}),tiles={}
 // Best short-side fit. Bleed the edges so the texture can be mipmapped.
 const spaces=[{x:0,y:0,w:canvas.width,h:canvas.height}]
 function paint(name,w,h,fn){
   const ww=w+8,hh=h+8
   spaces.sort((a,b)=>Math.min(a.w-ww,a.h-hh)-Math.min(b.w-ww,b.h-hh))
   const i=spaces.findIndex(p=>p.w>=ww&&p.h>=hh)
   if(i<0)throw new Error('market atlas '+name)
   const q=spaces.splice(i,1)[0]
   const x=q.x+4,y=q.y+4
   if(q.w-ww>q.h-hh){
     spaces.push({x:q.x+ww,y:q.y,w:q.w-ww,h:q.h},{x:q.x,y:q.y+hh,w:ww,h:q.h-hh})
   }else{
     spaces.push({x:q.x+ww,y:q.y,w:q.w-ww,h:hh},{x:q.x,y:q.y+hh,w:q.w,h:q.h-hh})
   }
   c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();fn(c,w,h);c.restore()
   for(const a of [0,w-1])c.drawImage(canvas,x+a,y,1,h,x+(a?w:-4),y,4,h)
   for(const a of [0,h-1])c.drawImage(canvas,x-4,y+a,w+8,1,x-4,y+(a?h:-4),w+8,4)
   tiles[name]=[x+.5,y+.5,x+w-.5,y+h-.5]
 }
 paint('floor',1512,1512,floor)
 paint('windows',1024,512,windows)
 paint('otherView',984,492,(c,w,h)=>{c.scale(w/1024,h/512);windows(c,1024,512,true)})
 for(let i=0;i<6;i++)paint('sign'+i,512,140,(c,w,h)=>sign(c,w,h,i,lang))
 paint('awning',512,152,(c,w,h)=>{
   rect(c,0,0,w,h,fade(c,0,0,0,h,'#ffd583','#ffe8a6'))
   for(let i=0;i<8;i++){
     rect(c,i*64,0,64,99,i%2?'#faded1':'#d86134')
     ellipse(c,i*64+32,99,32,31,i%2?'#faded1':'#d86134')
   }
 })
 paint('logo',268,192,(c,w,h)=>{
   rect(c,0,0,w,h,fade(c,0,0,w,h,'#218e77','#0e6c64'))
   mark(c,134,101,160)
 })
 paint('wood',512,128,(c,w,h)=>{
   rect(c,0,0,w,h,fade(c,0,0,w,h,'#da8750','#ffcb83','#f0a75e'))
   for(let i=0;i<17;i++){
     const x=i*113%430,y=i*33%126
     rect(c,x,y,78+(i*44)%190,1+i%3,'#99552a20',3)
   }
 })
 paint('shelf',420,128,(c,w,h)=>{
   rect(c,0,0,w,h,fade(c,0,0,0,h,'#787d88','#d4d3c7','#fffde6'))
   for(let j=0;j<3;j++){
     const g=c.createRadialGradient(69+140*j,59,0,69+140*j,59,77)
     g.addColorStop(0,'#152f37a6');g.addColorStop(1,'#152f3700')
     rect(c,0,0,w,h,g)
   }
 })
 paint('cool',128,192,(c,w,h)=>{
   rect(c,0,0,w,h,fade(c,0,0,0,h,'#1a4e61','#6396a6','#2c606f'))
   for(let k=0;k<9;k++)rect(c,5+k*14,0,3,192,'#efffff1a')
 })
 for(const g of Object.values(goods))if(g.shape!=='fruit')paint(g.id,180,252,(c,w,h)=>paintTexture(c,w,h,g,lang))
 for(const g of Object.values(goods))paint('price'+g.id,192,88,(c,w,h)=>sale(c,w,h,g,lang))
 for(const g of Object.values(goods))if(g.shape!=='fruit')paint('back'+g.id,76,106,(c,w,h)=>paintTexture(c,w,h,g,lang,true))
 // Clerestory panes show only the upper skyline, above eye level.
 for(const name of ['windows','otherView']){
   const [x,y,u,v]=tiles[name]
   tiles['sky'+name]=[x,y,u,y+(v-y)*.49]
 }
 return {canvas,tiles}
}
