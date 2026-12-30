// Profiles in package-local space, shared by the world and the inspection view.
// Each ring gives height, radius and the material of the band beneath it.
const shapes={
  bottle:[[0,.84],[.045,1],[.115,1],[.69,1,'wrap'],[.75,.95],[.876,.56],[.91,.53,'rim'],[.93,.64,'lid'],[1,.64,'lid']],
  flask:[[0,.78],[.06,.95],[.12,.98],[.68,.98,'wrap'],[.73,1],[.8,.74],[.85,.43],[.92,.43],[.94,.54,'lid'],[1,.54,'lid']],
  tea:[[0,.87],[.048,.98],[.12,.91],[.18,.99],[.71,.99,'wrap'],[.76,.86],[.79,.9],[.87,.54],[.94,.55,'rim'],[1,.64,'lid']],
  cup:[[0,.72],[.063,.78],[.84,.96,'wrap'],[.89,1],[.94,1.07,'rim'],[1,1.07,'lid']],
  jar:[[0,.7],[.06,.91],[.13,1],[.72,1,'wrap'],[.79,.91],[.84,.74],[.872,.9,'lid'],[.965,.91,'lid'],[1,.81,'lid']],
  sauce:[[0,.79],[.06,.92],[.15,.98],[.66,.9,'wrap'],[.71,.94],[.78,.86],[.86,.48],[.89,.57,'rim'],[.99,.58,'lid'],[1,.44,'lid']],
  oil:[[0,.82],[.056,.99],[.11,.99],[.62,.99,'wrap'],[.7,.98],[.76,.54],[.79,.37],[.932,.37],[.94,.47,'lid'],[1,.47,'lid']],
  tin:[[0,.93],[.034,1,'rim'],[.061,.98,'rim'],[.928,.98,'wrap'],[.94,1,'rim'],[1,1,'rim']],
}
export const ringsFor=g=>shapes[g.shape]
export const filling=g=>({l:'#f9d736',j:'#ff9913',t:'#e8943c',y:'#fff3fb',v:'#a1aca9',h:'#f6a219',k:'#dc3226',u:'#648531',d:'#aeb8c0'})[g.kind]||g.light
export const profile=g=>{
  const fill=filling(g)
  return shapes[g.shape].map(([h,r,mat])=>[h,r,mat==='lid'?g.dark:mat==='rim'?'#f1f5e8':fill,mat==='wrap'?g.id:''])
}
export const dimensions={
  m:[.535,.237],j:[.548,.227],o:[.532,.264],c:[.437,.246],v:[.34,.241],r:[.5,.254],
  l:[.493,.231],y:[.291,.25],t:[.516,.205],s:[.421,.245],b:[.464,.257],h:[.333,.242],
  n:[.415,.244],f:[.517,.254],p:[.54,.191],k:[.479,.226],d:[.366,.236],u:[.552,.192],
}
export const volume=g=>({
  mb:.81,ja:.8,va:.83,vc:.83,oa:.94,oc:.94,ca:.92,cc:.92,rb:1.09,
  la:.9,lc:.9,ya:.84,yc:.84,tb:.8,sa:.85,sc:.85,ba:.85,bc:.85,ha:.89,hc:.89,na:.87,nc:.87,
  fa:.88,fc:.88,pa:.88,pc:.88,ka:.86,kc:.86,da:.85,dc:.85,ua:.85,uc:.85,
})[g.id]||1

