// Vector originals for the eighteen food families. The same texture is used on 3D
// stock, the object in hand, the checkout belt and the exported receipt.
import { pack } from './shop-model.js'
const cache = new Map()
export function artwork(key,w,h,draw){
  if(cache.has(key))return cache.get(key)
  const surface=document.createElement('canvas')
  surface.width=w
  surface.height=h
  draw(surface.getContext('2d'),w,h)
  if(cache.size>=64)cache.delete(cache.keys().next().value)
  cache.set(key,surface)
  return surface
}
export function rect(ctx,x,y,w,h,c,r=0) {
  ctx.fillStyle=c
  if(!r)ctx.fillRect(x,y,w,h)
  else {
    ctx.beginPath()
    ctx.roundRect(x,y,w,h,r)
    ctx.fill()
  }
}
export function ellipse(ctx,x,y,w,h,c,rotate=0){
  ctx.fillStyle=c
  ctx.beginPath()
  ctx.ellipse(x,y,w,h,rotate,0,Math.PI*2)
  ctx.fill()
}
export function curve(ctx,shape,c,line='',weight=1){
  const p=new Path2D(shape)
  if(c){ctx.fillStyle=c;ctx.fill(p)}
  if(line){ctx.strokeStyle=line;ctx.lineWidth=weight;ctx.stroke(p)}
}
export function label(ctx,s,x,y,size,c,limit,weight=850,align='center'){
  ctx.fillStyle=c
  ctx.font=`${weight} ${size}px "Avenir Next", "PingFang HK", "Noto Sans TC", system-ui, sans-serif`
  ctx.textAlign=align
  ctx.textBaseline='middle'
  ctx.fillText(s,x,y,limit)
}
function cow(c,g) {
  // Distant hills and the cow's ears extend over the edge of the circular crest.
  curve(c,'M-10 407 Q80 323 233 399 Q323 354 420 389 V525 H-10Z','#71c981')
  curve(c,'M-10 480 Q198 348 419 445 V540 H-10Z','#3e966a')
  for(let i=0;i<7;i++){
    const x=30+i*57,y=468-i%2*22
    ellipse(c,x,y,8,8,'#ffc953')
    ellipse(c,x-5,y-3,4,4,'white')
  }
  for(const x of [93,307]){
    const sign=x<200?1:-1
    ellipse(c,x,275,55,31,'#203e51',sign*.37)
    ellipse(c,x,277,33,14,'#f6a59d',sign*.37)
    ellipse(c,x+sign*41,242,16,40,'#ffcc6c',-sign*.58)
  }
  ellipse(c,200,337,116,113,'#fffefa')
  curve(c,'M95 307 Q100 240 171 227 Q207 265 178 315 Q140 355 95 307','#203e51')
  ellipse(c,271,279,19,24,'#203e51',-.7)
  for (const x of [148,252]){
    ellipse(c,x,320,11,15,'#142f43')
    ellipse(c,x-3,315,4,5,'white')
    ellipse(c,x,349,19,8,'#ffb8a4')
    ellipse(c,x+Math.sign(200-x)*29,382,7,9,'#a0464d')
  }
  ellipse(c,200,388,80,46,'#ffc5b5')
  ellipse(c,170,379,8,10,'#a45558')
  ellipse(c,230,379,8,10,'#a45558')
  curve(c,'M183 403 Q200 419 217 403',null,'#a45558',6)
  if(g.id==='mc'){
    for(let i=0;i<6;i++)ellipse(c,280+22*Math.cos(i*1.047),245+22*Math.sin(i*1.047),17,17,'#f07483')
    ellipse(c,280,245,18,18,'#ffe675')
  }
}
function orange(c){
  ellipse(c,152,343,114,107,'#e8560c')
  ellipse(c,146,334,111,104,'#ff9219')
  ellipse(c,99,290,35,16,'#ffd661',-.48)
  curve(c,'M153 239 C78 265 77 186 39 186 Q135 163 153 239','#188457')
  curve(c,'M153 239 C148 170 223 183 243 157 Q228 237 153 239','#46a866')
  curve(c,'M152 239 L196 201',null,'#187649',6)
  ellipse(c,265,363,107,106,'#f68811')
  ellipse(c,260,357,102,99,'#fff4c7')
  for(let i=0;i<9;i++){
    c.fillStyle=i%2?'#ff9b12':'#ffb800'
    c.beginPath()
    c.moveTo(260,357)
    c.arc(260,357,89,i*Math.PI*2/9+.045,(i+1)*Math.PI*2/9-.045)
    c.fill()
  }
  ellipse(c,260,357,12,12,'#fff4c7')
  for(const [x,y] of [[76,428],[352,231],[309,204]])ellipse(c,x,y,12,19,'#ffbc37',.58)
}
function bowl(c,g){
  const rice=g.kind==='r'
  for(let i=0;i<2;i++){
    c.save()
    c.translate(i?323:70,356)
    c.rotate(i?.46:-.46)
    rect(c,-4,-142,8,172,'#ba7132',3)
    for(let j=0;j<5;j++){
      ellipse(c,-15,-50-j*23,11,24,'#ffbd37',-.68)
      ellipse(c,15,-50-j*23,11,24,'#f5a62d',.68)
    }
    c.restore()
  }
  ellipse(c,200,337,148,52,g.dark)
  ellipse(c,200,321,125,71,rice?'#fffdf7':'#d4974f')
  for(let i=0;i<63;i++){
    const x=200+Math.cos(i*4.7)*Math.sqrt(i)*14
    const y=320+Math.sin(i*4.7)*Math.sqrt(i)*8
    ellipse(c,x,y,17,rice?6:10,rice?(i%2?'#e3e8e3':'#fff'):(i%2?'#f8da9e':'#ffd47e'),i*2.326)
  }
  if(!rice){
    for(const x of [110,180,248]){
      ellipse(c,x,290+(x%23),19,19,x===180?'#d33a4b':'#475290')
      ellipse(c,x-5,286+(x%23),6,6,'#ffffff85')
    }
  }
  rect(c,139,432,122,23,g.dark,10)
  curve(c,'M52 336 Q200 400 348 336 Q330 450 200 450 Q70 450 52 336',g.dark)
  curve(c,'M73 372 Q200 428 327 372',null,'#fffacd',10)
}
function cookie(c) {
  for(const [x,y,r] of [[137,309,98],[261,366,103]]){
    ellipse(c,x,y+10,r,r,'#984c29')
    ellipse(c,x,y,r,r,'#e19448')
    ellipse(c,x,y-4,r-9,r-11,'#f5b65d')
    for(let i=0;i<11;i++){
      const u=x+Math.cos(i*2.4)*Math.sqrt(i)*23,v=y+Math.sin(i*2.4)*Math.sqrt(i)*22
      ellipse(c,u,v,12,16,'#c6763b',i)
      ellipse(c,u,v-4,12,14,i%2?'#602e2b':'#773b23',i)
      ellipse(c,u-3,v-9,4,3,'#ae6944',i)
    }
  }
  curve(c,'M355 181 L368 212 L392 225 L362 232 L348 259 L340 229 L312 219 L341 212Z','#fffef9')
}
function corn(c){
  c.save()
  c.translate(192,328)
  c.rotate(.48)
  ellipse(c,0,0,80,146,'#dc7411')
  for(let i=0;i<9;i++){
    for(let j=0;j<5;j++){
      const y=-122+31*i,x=(j-2)*(32-Math.abs(y)*.07)
      rect(c,x-14,y-12,29,28,(i+j)%3?'#ffb414':'#ffdd37',10)
      rect(c,x-10,y-8,16,7,'#fff183',4)
    }
  }
  curve(c,'M-4 147 Q-122 101 -120 -71 Q-43 -1 -4 147','#15744f')
  curve(c,'M5 147 Q105 89 130 -101 Q-7 -20 5 147','#31a35e')
  curve(c,'M4 135 Q50 81 77 12',null,'#a1d95a',9)
  c.restore()
}
function face(c,g,lang){
  rect(c,0,0,400,560,g.paper)
  curve(c,'M0 0 H400 V206 Q210 111 0 235Z',g.light)
  ellipse(c,200,320,174,152,g.light)
  curve(c,'M-10 360 Q185 555 410 321 V566 H-10Z',g.light)
  for(const [x,y,r] of [[35,171,9],[354,173,15],[80,236,8],[382,261,7],[27,325,10],[341,455,12]])ellipse(c,x,y,r,r,'#ffffffba')
  rect(c,34,20,332,88,g.dark,44)
  if(g.kind==='j')rect(c,37,118,326,74,g.paper,37)
  label(c,g.brand[lang],200,63,lang?58:69,'white',282,900)
  label(c,g.name[lang],200,155,lang?59:67,g.dark,346,900)
  ;({m:cow,j:orange,o:bowl,v:corn,r:bowl,c:cookie,l:lemon,y:berries,t:peach,s:beans,b:loaf,h:bee,n:nuts,f:flakes,p:spaghetti,k:tomato,d:pumpkin,u:olives})[g.kind](c,g)
  curve(c,'M-5 481 Q90 452 213 478 Q336 505 405 471 V568 H-5Z',g.dark)
  label(c,pack(g),200,519,53,'white',340,850)
  const shine=c.createLinearGradient(0,0,400,0)
  shine.addColorStop(0,'#00000028')
  shine.addColorStop(.05,'#ffffff55')
  shine.addColorStop(.13,'#ffffff09')
  shine.addColorStop(.47,'#ffffff00')
  shine.addColorStop(.95,'#00000008')
  shine.addColorStop(1,'#14242239')
  rect(c,0,0,400,560,shine)
}
export function texture(g,lang,side=false){
  return artwork('p'+g.id+lang+side,400,560,c=>paintTexture(c,400,560,g,lang,side))
}
export function paintTexture(c,width,height,g,lang,side=false){
    c.scale(width/400,height/560)
    if(g.shape==='fruit'){
      const pear=g.id==='ea',apple=g.id==='aa'
      const light=c.createRadialGradient(136,244,9,197,311,200)
      light.addColorStop(0,g.paper);light.addColorStop(.33,g.light);light.addColorStop(1,g.dark)
      if(pear)curve(c,'M198 103 C115 105 151 214 80 273 C-12 386 49 516 198 516 C355 513 418 384 320 273 C248 210 277 109 198 103',light)
      else if(apple)curve(c,'M200 175 C48 94 -16 229 31 361 Q81 510 200 481 Q339 510 372 346 C425 190 307 108 200 175',light)
      else ellipse(c,200,312,181,181,light)
      curve(c,pear?'M200 113 Q192 87 211 42':'M201 173 Q191 109 159 81',null,'#5b3919',17)
      curve(c,pear?'M204 77 Q240 13 336 49 Q288 122 204 77':'M185 117 Q214 16 346 47 Q295 125 185 117','#4d9e2f')
      curve(c,pear?'M209 77 Q266 55 333 50':'M190 116 Q247 71 339 49',null,'#a8cf45',8)
      return
    }
    if(!side)return face(c,g,lang)
    rect(c,0,0,400,560,g.light)
    rect(c,22,19,355,519,g.paper,15)
    label(c,g.brand[lang],200,75,59,g.dark,314)
    label(c,g.name[lang],200,147,54,g.dark,314)
    rect(c,49,198,302,8,g.dark)
    rect(c,45,223,310,87,g.dark,15)
    label(c,pack(g),200,265,59,'#fffef6',283,770)
    rect(c,56,336,178,8,g.dark)
    rect(c,251,336,84,8,g.dark)
    rect(c,47,370,306,133,'white')
    for(let x=67,i=0;x<330;i++){
      const w=3+(i*7)%11
      rect(c,x,381,w,103,'#152f38')
      x+=w+2+(i%4)*2
    }
}
export function thumb(g,lang){
  return artwork('thumb'+g.id+lang,80,112,c=>c.drawImage(texture(g,lang),0,0,80,112)).toDataURL()
}
export function avatar(who){
  const data={
    gran:['#9e8397','#f5b98c','#fff8dd','#875697'],
    mum:['#f9bbae','#f7b286','#683d38','#b43f43'],
    dad:['#a2d9de','#e9a56b','#293c4e','#256773'],
    boy:['#ffd477','#ffbf90','#80432a','#378b77'],
    girl:['#b6b0ed','#ffb88f','#423042','#5c4ea7'],
  }
  const [bg,skin,hair,shirt]=data[who]
  const top=who==='gran'?'<circle cx="48" cy="17" r="14" fill="'+hair+'"/>':who==='girl'?'<path d="M12 16L34 25L21 38Z" fill="#e34f5a"/>':''
  const glasses=who==='gran'||who==='dad'?'<g fill="none" stroke="#4c3940" stroke-width="2.6"><circle cx="32" cy="46" r="8"/><circle cx="57" cy="46" r="8"/><path d="M40 46H49"/></g>':''
  return `<svg aria-hidden="true" class="shop-avatar" viewBox="0 0 90 90"><circle cx="45" cy="45" r="44" fill="${bg}"/>${top}<path d="M15 52Q8 15 44 14Q79 10 76 55L72 68H19Z" fill="${hair}"/><path d="M17 79Q45 90 73 79Q64 58 45 59Q24 58 17 79" fill="${shirt}"/><g fill="${skin}"><circle cx="20" cy="47" r="7"/><circle cx="70" cy="47" r="7"/><ellipse cx="45" cy="45" rx="25" ry="25"/></g><path d="M16 41Q17 10 48 15Q74 13 74 39L63 35L59 26Q52 38 25 38L21 53Z" fill="${hair}"/><g fill="#403235"><circle cx="33" cy="46" r="2.8"/><circle cx="56" cy="46" r="2.8"/></g>${glasses}<path d="M39 56Q45 62 52 56" fill="none" stroke="#a54e42" stroke-width="2.6" stroke-linecap="round"/><path d="M26 55h5m29 0h5" stroke="#ec8271" stroke-linecap="round" stroke-width="4"/></svg>`
}

// Product illustrations are drawn from paths so a shelf ticket, a rotating
// pack and a receipt can share the same recognisable artwork at any size.
function lemon(c,g){
  c.save()
  c.translate(181,324);c.rotate(-.52)
  ellipse(c,0,0,137,96,'#cd7a0b')
  ellipse(c,0,-7,135,95,'#ffbf14')
  ellipse(c,0,-7,114,80,'#fff8ce')
  for(let i=0;i<8;i++){
    c.save();c.scale(1,.71);c.fillStyle=i%2?'#ffe538':'#ffcb16'
    c.beginPath();c.moveTo(0,-9);c.arc(0,-9,101,i*Math.PI/4+.05,(i+1)*Math.PI/4-.05);c.fill()
    c.restore()
  }
  ellipse(c,0,-7,13,12,'#fffcee')
  c.restore()
  curve(c,'M201 229Q250 151 345 210Q286 285 201 229','#358347')
  curve(c,'M204 229Q241 229 305 208','','#a9d643',7)
  for(const [x,y,r] of [[75,224,16],[310,389,24],[276,426,12],[349,344,10],[90,446,16]]){
    ellipse(c,x,y,r,r,'#fffdf9')
    ellipse(c,x+2,y+3,r*.56,r*.56,g.light)
  }
}
function berries(c){
  curve(c,'M49 358 Q66 281 91 352 Q115 391 174 342 Q230 275 281 354 Q315 382 364 336 L340 436 Q203 497 55 421Z','#fffdf3')
  for(const [x,y,s,r] of [[247,321,1,.32],[129,347,.78,-.4]]){
    c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)
    curve(c,'M0 114C-127 11 -104 -87 0 -64C94 -89 133 18 0 114','#c51d47')
    curve(c,'M0 98C-113 5 -83 -77 0 -57C103 -86 93 27 0 98','#f84452')
    for(let j=0;j<4;j++)for(let i=-2;i<=2;i++)if(Math.abs(i)<3-j*.5)ellipse(c,i*26+(j%2)*8,-20+j*26,4,8,'#ffe798',i*.22)
    for(const a of [-1.5,-.75,0,.82,1.51])ellipse(c,26*Math.sin(a),-65-17*Math.cos(a),14,38,'#167f4e',a)
    ellipse(c,-44,-27,13,20,'#ffb8a8',.56);c.restore()
  }
}
function peach(c){
  curve(c,'M201 257 Q243 140 349 220 Q311 302 201 257','#1c784d')
  curve(c,'M200 248L278 219','','#98ca4b',8)
  curve(c,'M193 247 C50 147 -33 378 197 455 C389 369 356 167 193 247','#d95d46')
  curve(c,'M194 246C64 173-28 350 191 433C369 362 370 173 194 246','#ffac75')
  curve(c,'M188 247Q241 319 195 379','','#f4765c',13)
  ellipse(c,122,281,23,14,'#ffdb98',-.62)
  curve(c,'M67 421Q91 349 186 401Q138 465 67 421','#28925c')
  curve(c,'M156 418Q95 394 75 420','','#a0dc5b',4)
}
function beans(c){
  curve(c,'M50 358Q145 456 313 227Q370 379 211 433Q86 478 50 358','#398751')
  curve(c,'M63 355Q199 400 310 228Q364 338 208 410Q99 443 63 355','#8acd50')
  for(const [x,y,r] of [[132,334,-.44],[207,314,-.65],[267,264,-.5]]){
    ellipse(c,x,y+6,40,47,'#589342',r);ellipse(c,x,y,40,43,'#fff8c7',r)
    ellipse(c,x-9,y+4,9,20,'#d8b779',.55);ellipse(c,x+13,y-17,9,6,'white',r)
  }
  curve(c,'M87 244Q142 180 214 229Q153 308 87 244','#108765')
  curve(c,'M118 247L197 232','','#94d979',7)
}
function loaf(c){
  for(const q of [1,0]){
    c.save();c.translate(q?249:158,q?304:350);c.rotate(q?.27:-.21);c.scale(.89,.89)
    const shape='M-91 89L-91-31 C-151-63 -85-134 0-114 C79-134 148-74 91-31 L91 89 Q86 110 61 111 H-64 Q-91 110-91 89Z'
    curve(c,shape,'#e6a051','#944923',13)
    c.scale(.83,.83);curve(c,shape,'#fff0b5')
    for(let i=0;i<14;i++)ellipse(c,71*Math.sin(i*2.2),85*Math.cos(i*4.51),7,4,i%2?'#f8ce86':'#dfa362',i)
    if(!q){
      for(const x of [-31,31])ellipse(c,x,-4,9,12,'#62361d')
      curve(c,'M-13 19 Q0 38 13 19','','#62361d',6)
      rect(c,-22,-65,58,38,'#ffc537',6)
    }
    c.restore()
  }
}
function bee(c){
  for(const [x,y] of [[82,299],[134,216],[272,390],[325,306]]){
    c.beginPath()
    for(let i=0;i<6;i++)c.lineTo(x+53*Math.cos(i*1.047),y+53*Math.sin(i*1.047))
    c.closePath();c.fillStyle='#ffb824';c.fill();c.strokeStyle='#ffec84';c.lineWidth=9;c.stroke()
  }
  c.save();c.translate(192,328);c.rotate(-.35)
  ellipse(c,15,-72,36,61,'#fff7dc',.23);ellipse(c,65,-58,36,57,'#fffdff',.85)
  ellipse(c,13,9,108,73,'#573022')
  ellipse(c,13,5,97,65,'#ffbd20')
  for(const x of [1,44])curve(c,'M'+x+' -53 q22 59 0 111','','#633420',22)
  ellipse(c,-66,0,62,66,'#ffd326')
  for(const x of [-91,-51])ellipse(c,x,-4,8,12,'#553025')
  curve(c,'M-83 19q14 19 25 0','','#713521',5)
  c.restore()
}
function nuts(c){
  for(const [x,y,s,a] of [[131,314,1,-.45],[252,284,.86,.38],[238,388,.97,1.17]]){
    c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)
    curve(c,'M0 -99 Q-102 -11 -51 63 Q0 117 51 63 Q103 0 0 -99','#ad552a')
    curve(c,'M0 -90 Q-84 -3 -41 58 Q0 100 45 50 Q85 0 0 -90','#e99a4a')
    for(const dx of [-23,3,27])curve(c,'M0 -64 Q'+dx*2+' -1 '+dx+' 53','','#b3692c',5)
    ellipse(c,-23,-20,12,34,'#ffcb73',.26)
    c.restore()
  }
  curve(c,'M68 395 C120 472 184 463 154 426 C111 445 127 367 68 395','#ffecba','#b77532',7)
  curve(c,'M269 367 C359 374 374 314 342 307 C305 355 283 304 269 367','#ffecba','#b77532',7)
}
function flakes(c,g){
  ellipse(c,200,335,144,44,g.dark)
  ellipse(c,200,324,135,42,'#fffcfa')
  for(let i=0;i<26;i++){
    const x=196+Math.sin(i*2.381)*Math.sqrt(i)*20,y=303+Math.cos(i*2.381)*Math.sqrt(i)*11
    ellipse(c,x,y+6,25,16,'#c97918',i)
    ellipse(c,x,y,24,16,i%3?'#ffcf33':'#f8a623',i)
    ellipse(c,x,y,11,7,'#f8901c',i)
  }
  curve(c,'M55 333Q203 403 345 332Q309 456 204 452Q90 447 55 333',g.dark)
  curve(c,'M76 371Q205 427 324 373','','#fff2af',13)
  for(const [x,y] of [[171,215],[256,224],[86,283]])ellipse(c,x,y,12,18,'#fffefb',.5)
}
function spaghetti(c){
  rect(c,66,213,268,249,'#b17024',47)
  for(let j=0;j<26;j++){
    const x=78+j*9.6
    rect(c,x,215+j*7%23,9,239-j*7%23,j%2?'#ffda6e':'#fff099',4)
    rect(c,x+1,238,2,214,'#ebb44b',2)
  }
  curve(c,'M50 296Q200 352 350 296L348 366Q195 411 50 365Z','#cd3932')
  for(const x of [124,200,276])curve(c,'M'+x+' 333l15 15-15 15-15-15Z','#fff8cc')
  curve(c,'M205 402Q224 335 317 384Q259 459 205 402','#31854d')
}
function tomato(c){
  for(const [x,y,r] of [[232,308,107],[134,362,83]]){
    ellipse(c,x,y+10,r,r*.9,'#a42324');ellipse(c,x,y,r,r*.89,'#ed3929')
    ellipse(c,x-r*.39,y-r*.24,r*.24,r*.105,'#ff9571',-.57)
    for(let i=-2;i<=2;i++)ellipse(c,x+r*.29*Math.sin(i*.83),y-r*.71-r*.08*Math.cos(i),r*.102,r*.41,'#287742',-i*.76)
  }
  ellipse(c,281,402,82,43,'#ffada2',-.37);ellipse(c,281,402,73,37,'#b82a2a',-.37)
  for(let i=0;i<6;i++)ellipse(c,281+47*Math.cos(i*1.05),402+18*Math.sin(i*1.05)-18*Math.cos(i*1.05),7,4,'#ffdb73',i)
}
function pumpkin(c){
  curve(c,'M190 275Q235 212 218 189','','#38804c',23)
  for(let i=-2;i<=2;i++)ellipse(c,200+i*43,320,49,82,'#eb7018')
  for(let i=-2;i<=2;i++)ellipse(c,200+i*42,310,40,72,'#ff9a19')
  ellipse(c,200,354,142,42,'#fff8ce')
  ellipse(c,200,353,124,35,'#dc6216')
  curve(c,'M135 354C138 327 282 327 269 354C248 379 176 375 177 355Q180 338 223 350','','#fff79e',7)
  curve(c,'M58 354Q199 421 342 354Q316 455 200 453Q88 453 58 354','#fcfbec')
}
function olives(c){
  curve(c,'M119 445Q237 341 260 184','','#604e29',11)
  for(const [x,y,a] of [[185,251,-.88],[295,247,.94],[133,330,-.74],[255,393,1.22]]){
    ellipse(c,x,y,21,64,'#257548',a)
    ellipse(c,x-3,y,6,57,'#92ca4b',a)
  }
  for(const [x,y,col] of [[244,312,'#43692a'],[190,357,'#7b961c'],[254,396,'#36334a']]){
    ellipse(c,x,y,40,55,col,.6);ellipse(c,x-8,y-22,9,19,'#effea055',.66)
  }
}

