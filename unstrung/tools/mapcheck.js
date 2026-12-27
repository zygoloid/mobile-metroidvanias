const L=require('./load')(['01-util.js','02-geom.js','03-world.js'],'return {ROOMS,buildEnv,T}');
let sibs=0,bad=0,t0=performance.now();for(const r of Object.values(L.ROOMS)){const e=L.buildEnv(r,{ab:{},flags:{}});sibs+=e.b.ents.filter(x=>x.t==='sib').length}
console.log(Object.keys(L.ROOMS).length,'rooms',sibs,'sibs',((performance.now()-t0)/56).toFixed(1)+'ms/room');
