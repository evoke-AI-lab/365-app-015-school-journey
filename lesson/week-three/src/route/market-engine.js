// One set of physical models and a single camera for both render paths.
// WebGL 2 draws one shared mesh. Inventory edits update its index buffer. The CPU fallback clips
// triangles in camera space and interpolates UV/w against an inverse-Z buffer.
import {atlas} from './market-art.js'
import {makeScene,pickAt} from './market-mesh.js'
import {eyeHeight,lookRay} from './market-layout.js'

const near=.056
const camera=(p,w,h,sway=0)=>({
 s:Math.sin(p.yaw),c:Math.cos(p.yaw),sp:Math.sin(p.pitch),cp:Math.cos(p.pitch),
 x:p.x,y:eyeHeight+sway,z:p.z,f:Math.min(w*1.017,Math.max(w*.495,h*.794)),w,h,
})
function hardware(gl,material,scene){
 const program=gl.createProgram()
 const shader=(type,source)=>{
   const item=gl.createShader(type)
   gl.shaderSource(item,source)
   gl.compileShader(item)
   if(!gl.getShaderParameter(item,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(item))
   gl.attachShader(program,item);gl.deleteShader(item)
 }
 shader(gl.VERTEX_SHADER,`#version 300 es
 in vec3 position; in vec2 tex; in vec3 tint;
 uniform vec3 eye; uniform vec4 basis; uniform vec2 scale;
 out vec2 uv; out vec3 colour; out float haze;
 void main(){
   vec3 d=position-eye;
   float u=basis.x*d.x+basis.y*d.z;
   float z=basis.z*d.y+basis.w*u;
   float x=basis.y*d.x-basis.x*d.z;
   float y=basis.w*d.y-basis.z*u;
   gl_Position=vec4(scale*vec2(x,y),1.0028039*z-0.112157,z);
   uv=tex/vec2(4096.,2304.);
   colour=tint; haze=smoothstep(3.,20.,z)*.15;
 }`)
 shader(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec2 uv; in vec3 colour; in float haze;
 uniform sampler2D atlas;
 out vec4 pixel;
 void main(){
   vec3 paint=texture(atlas,uv).rgb;
   vec3 rgb=colour*(uv.x>0.?paint:vec3(1.));
   pixel=vec4(mix(rgb,vec3(1.,.95,.84),haze),1.);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const buffer=(kind,data)=>{
   gl.bindBuffer(kind,gl.createBuffer());gl.bufferData(kind,data,gl.STATIC_DRAW)
 }
 buffer(gl.ARRAY_BUFFER,scene.vertices);buffer(gl.ELEMENT_ARRAY_BUFFER,scene.indices)
 for(const [name,n,offset] of [['position',3,0],['tex',2,12],['tint',3,20]]){
   const i=gl.getAttribLocation(program,name)
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,offset)
 }
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,material.canvas)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.generateMipmap(gl.TEXTURE_2D)
 const ext=gl.getExtension('EXT_texture_filter_anisotropic')
 if(ext)gl.texParameterf(gl.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.frontFace(gl.CW)
 gl.clearColor(.91,.86,.78,1)
 const [eye,basis,scale]=['eye','basis','scale'].map(k=>gl.getUniformLocation(program,k))
 let revision=scene.revision
 return q=>{
   if(revision!==scene.revision){
     gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER,0,scene.indices)
     revision=scene.revision
   }
   scene.animate(q,(first,mesh)=>gl.bufferSubData(gl.ARRAY_BUFFER,first*4,mesh))
   gl.viewport(0,0,q.w,q.h)
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.uniform3f(eye,q.x,q.y,q.z);gl.uniform4f(basis,q.s,q.c,q.sp,q.cp)
   gl.uniform2f(scale,2*q.f/q.w,2*q.f/q.h)
   gl.drawElements(gl.TRIANGLES,scene.indices.length,gl.UNSIGNED_INT,0)
 }
}

function software(canvas,material,scene){
 const ctx=canvas.getContext('2d',{alpha:false})
 const {vertices:v,indices:idx,groups}=scene
 let w=0,h=0,depth,pixels,frame,smooth=false
 const a=material.canvas
 const mip=[]
 let current=a
 for(let n=0;n<=2;n++){
  mip.push(new Uint32Array(current.getContext('2d').getImageData(0,0,current.width,current.height).data.buffer))
  if(n===2)break
  const m=document.createElement('canvas')
  m.width=current.width>>1;m.height=current.height>>1
  m.getContext('2d',{willReadFrequently:true}).drawImage(current,0,0,m.width,m.height)
  current=m
 }
 // Four neighbouring texels for stationary close reading. During walking
 // nearest samples from the mip pyramid keep the software path responsive.
 function bilinear(tex,stride,u,v){
   const x=u-.5,y=v-.5,a=x|0,b=y|0,dx=x-a,dy=y-b,start=b*stride+a
   const i=tex[start],j=tex[start+1],k=tex[start+stride],l=tex[start+stride+1]
   const r=(1-dy)*((i&255)*(1-dx)+(j&255)*dx)+dy*((k&255)*(1-dx)+(l&255)*dx)
   const g=(1-dy)*((i&65280)*(1-dx)+(j&65280)*dx)+dy*((k&65280)*(1-dx)+(l&65280)*dx)
   const b0=(1-dy)*((i&16711680)*(1-dx)+(j&16711680)*dx)+dy*((k&16711680)*(1-dx)+(l&16711680)*dx)
   return (r|0)|(g&65280)|(b0&16711680)
 }
 const size=v.length/8
 const X=new Float32Array(size+5),Y=new Float32Array(size+5),Z=new Float32Array(size+5)
 const U=new Float32Array(size+5),V=new Float32Array(size+5),codes=new Uint8Array(size)
 const cx=new Float32Array(size),cy=new Float32Array(size),cz=new Float32Array(size)
 // Rasterise sorted scanlines, with the one shared edge evaluated in the same direction.
 function triangle(i,j,k,base){
   let area=(X[j]-X[i])*(Y[k]-Y[i])-(X[k]-X[i])*(Y[j]-Y[i])
   if(area<.09)return
   if(Y[i]>Y[j]){const t=j;j=i;i=t}
   if(Y[j]>Y[k]){const t=j;j=k;k=t}
   if(Y[i]>Y[j]){const t=j;j=i;i=t}
   const y0=Y[i],y1=Y[j],y2=Y[k],x0=X[i],x1=X[j],x2=X[k]
   const yStart=Math.max(0,Math.ceil(y0-.5)),yStop=Math.min(h,Math.ceil(y2-.5))
   if(yStart>=yStop)return
   const dx=x1-x0,dy=y1-y0,ex=x2-x0,ey=y2-y0
   const winding=dx*ey-ex*dy
   const ax=ey/winding,ay=-ex/winding,bx=-dy/winding,by=dx/winding
   const iz=Z[i],jz=Z[j]-iz,kz=Z[k]-iz,ddx=ax*jz+bx*kz,ddy=ay*jz+by*kz
   const r=v[base+5],g=v[base+6],b=v[base+7]
   const flat=0xff000000|Math.min(255,r*255)|(Math.min(255,g*255)<<8)|(Math.min(255,b*255)<<16)
   const solid=v[base+3]===0
   const ui=U[i],vi=V[i],du=U[j]-ui,dv=V[j]-vi,eu=U[k]-ui,ev=V[k]-vi
   const ux=ax*du+bx*eu,uy=ay*du+by*eu,vx=ax*dv+bx*ev,vy=ay*dv+by*ev
   const slope=ex/ey,slope0=dy?dx/dy:0,slope1=y2!==y1?(x2-x1)/(y2-y1):0
   let tex=mip[0],stride=a.width,lod=0
   if(!solid){
     const rho=Math.max(Math.abs(ux-ddx*ui/iz),Math.abs(vy-ddy*vi/iz),Math.abs(vx-ddx*vi/iz),Math.abs(uy-ddy*ui/iz))/iz
     lod=smooth&&v[base+1]===0?0:rho>3.5?2:rho>1.7?1:0
     tex=mip[lod];stride>>=lod
   }
   for(let y=yStart;y<yStop;y++){
     const sample=y+.5,delta=sample-y0
     const edge=x0+slope*delta,other=sample<y1?x0+slope0*delta:x1+slope1*(sample-y1)
     const left=Math.max(0,Math.ceil(Math.min(edge,other)-.5)),right=Math.min(w,Math.ceil(Math.max(edge,other)-.5))
     if(left>=right)continue
     const dx=left+.5-x0
     let d=iz+ddx*dx+ddy*delta,ut=ui+ux*dx+uy*delta,vt=vi+vx*dx+vy*delta
     const end=y*w+right
     if(solid){
       for(let n=y*w+left;n<end;n++,d+=ddx)if(d>depth[n]){depth[n]=d;pixels[n]=flat}
     }else{
       for(let n=y*w+left;n<end;n++,d+=ddx,ut+=ux,vt+=vx){
         if(d<=depth[n])continue
         depth[n]=d
         const f=1/d,z=smooth?bilinear(tex,stride,ut*f/(1<<lod),vt*f/(1<<lod)):tex[(vt*f>>lod)*stride+(ut*f>>lod)]
         pixels[n]=0xff000000|Math.min(255,(z&255)*r)|(Math.min(255,((z>>8)&255)*g)<<8)|(Math.min(255,((z>>16)&255)*b)<<16)
       }
     }
   }
 }
 const list=new Uint32Array(4)
 function clip(i,j,k,q){
   let n=0,cut=size,a=k
   for(let l=0;l<3;l++){
     const b=l===0?i:l===1?j:k
     if((cz[a]<near)!==(cz[b]<near)){
       const f=(near-cz[a])/(cz[b]-cz[a])
       X[cut]=w*.5+(cx[a]+(cx[b]-cx[a])*f)*q.f/near
       Y[cut]=h*.5-(cy[a]+(cy[b]-cy[a])*f)*q.f/near
       Z[cut]=1/near
       U[cut]=(v[a*8+3]+(v[b*8+3]-v[a*8+3])*f)/near
       V[cut]=(v[a*8+4]+(v[b*8+4]-v[a*8+4])*f)/near
       list[n++]=cut++
     }
     if(cz[b]>=near)list[n++]=b
     a=b
   }
   if(n>=3)triangle(list[0],list[1],list[2],i*8)
   if(n===4)triangle(list[0],list[2],list[3],i*8)
 }
 return q=>{
   scene.animate(q)
   smooth=!q.moving
   if(w!==q.w||h!==q.h){
    w=q.w;h=q.h;frame=ctx.createImageData(w,h)
    depth=new Float32Array(w*h);pixels=new Uint32Array(frame.data.buffer)
   }
   depth.fill(0);pixels.fill(0xffc7dbe6)
   const halfW=w*.5,halfH=h*.5
   for(const gr of groups){
     if(gr.side&&(q.x-gr.x)*gr.nx+(q.z-gr.z)*gr.nz<-.64)continue
     const end=gr.at+gr.count*2/3
     for(let i=gr.at;i<end;i++){
       const n=i*8,x=v[n]-q.x,y=v[n+1]-q.y,z=v[n+2]-q.z
       const u=q.s*x+q.c*z
       const dx=cx[i]=q.c*x-q.s*z,dy=cy[i]=q.cp*y-q.sp*u,d=cz[i]=q.sp*y+q.cp*u
       let code=d<near?1:0
       if(dx*q.f < -d*halfW)code|=2
       if(dx*q.f > d*halfW)code|=4
       if(dy*q.f < -d*halfH)code|=8
       if(dy*q.f > d*halfH)code|=16
       codes[i]=code
       if(d>=near){
         const inv=1/d
         X[i]=halfW+q.f*dx*inv;Y[i]=halfH-q.f*dy*inv;Z[i]=inv
         U[i]=v[n+3]*inv;V[i]=v[n+4]*inv
       }
     }
     const stop=gr.first+gr.count
     for(let n=gr.first;n<stop;n+=3){
       const i=idx[n],j=idx[n+1],k=idx[n+2]
       if(i===j||(codes[i]&codes[j]&codes[k]))continue
       if((codes[i]|codes[j]|codes[k])&1)clip(i,j,k,q)
       else triangle(i,j,k,i*8)
     }
   }
   ctx.putImageData(frame,0,0)
 }
}

export function createMarket(lang){
 const material=atlas(lang),scene=makeScene(material.tiles)
 let canvas,render,accelerated=false,last,eye=eyeHeight
 function create(useGPU){
   const el=document.createElement('canvas')
   el.id='marketScene'
   const gl=useGPU&&el.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:true})
   if(gl){
     try{
       render=hardware(gl,material,scene)
       if(gl.getError()!==gl.NO_ERROR)throw Error('GL init')
       accelerated=true
       el.addEventListener('webglcontextlost',e=>{
         e.preventDefault()
         if(canvas===el){create(false);if(last)draw(last)}
       })
     }catch{return create(false)}
   }else{
     render=software(el,material,scene)
     accelerated=false
   }
   el.dataset.renderer=accelerated?'WebGL2':'CPU'
   el.dataset.triangles=scene.indices.length/3
   el.setAttribute('aria-hidden','true')
   if(canvas?.parentNode)canvas.replaceWith(el)
   canvas=el
 }
 create(true)
 function draw(p,moving=false,sway=0,still=false){
   const parent=canvas.parentElement
   if(!parent)return
   const w=parent.clientWidth,h=parent.clientHeight
   if(!w||!h)return
   last={...p};eye=eyeHeight+sway
   const pixels=accelerated?(moving?1650000:2970000):(moving?420000:2920000)
   const scale=Math.min(Math.max(moving?1:1.88,devicePixelRatio||1),Math.sqrt(pixels/(w*h)))
   const width=Math.round(w*scale),height=Math.round(h*scale)
   if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
   render({...camera(p,width,height,sway),moving,bob:still?0:p.bob||0})
 }
 function hit(p,x,y){
   const rect=canvas.getBoundingClientRect(),q=camera(p,rect.width,rect.height)
   const ray=lookRay(p,(x-rect.left-rect.width*.5)/q.f,(rect.top+rect.height*.5-y)/q.f)
   return {ray,hit:pickAt(scene,p,ray,eye)}
 }
 function release(){
   const old=canvas
   const gl=accelerated&&old.getContext('webgl2')
   canvas=null
   if(gl)gl.getExtension('WEBGL_lose_context')?.loseContext()
   old.width=1;old.height=1
 }
 return {lang,draw,hit,release,attach(el,picked){
   scene.stock(picked)
   el.replaceChildren(canvas)
 }}
}
