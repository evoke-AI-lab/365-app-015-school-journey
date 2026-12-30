// Unpackaged fruit. Both the stand and the inspection view use the same
// per-fruit silhouette, including the dip around the apple's stem.
export const fruitRings={
  ga:[[0,.24],[.07,.54],[.22,.84],[.43,.99],[.6,.98],[.81,.8],[.94,.48],[1,.14],[.99,0]],
  aa:[[0,.32],[.07,.58],[.27,.82],[.56,1],[.75,.97],[.91,.81],[1,.51],[.97,.3],[.86,0]],
  ea:[[0,.28],[.06,.62],[.17,.91],[.32,1],[.46,.88],[.66,.57],[.86,.44],[.97,.28],[1,0]]
}
export const fruitHeight=g=>g.id==='ea'?1.32:g.id==='aa'?.92:1
export const fruitStem=g=>g.id==='aa'?.9:.99
