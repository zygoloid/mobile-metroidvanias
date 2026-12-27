// real physics: can a shut gate be passed? launch from every reachable-looking spot near each gated door, with everything but its key
require('./shot')(async p=>{await p.evaluate(()=>{self.__stop=1});console.log(await p.evaluate(()=>__E(`(()=>{const o=[];for(const r of Object.values(ROOMS))for(const d of r.doors){if(!d.gate)continue;const env=buildEnv(r,{ab:{swing:1,balloon:1,burrow:1,bell:1,grip:1,double:1},flags:{}});const[x,y]=doorPos(r,d);let past=0,onfoot=0,ex='';
const beyond=(X,Y)=>doorAt(r,X,Y)===d;const inX=d.side==='l'?1:d.side==='r'?-1:0,inY=d.side==='u'?1:d.side==='d'?-1:0;
const inner=env.nodes.filter(n=>n.kind===0&&hypot(n.x-x,n.y-y)<9*T&&((n.x-x)*inX+(n.y-y)*inY)>1.2*T);
for(const n of inner)if(beyond(n.x+n.nx*9,n.y+n.ny*9)){onfoot++;ex=(n.x/T).toFixed(1)+','+(n.y/T).toFixed(1)+' mat'+n.mat}
for(const n of inner)for(let k=0;k<24;k++){const a=k*TAU/24,f=launch(env,n,cos(a),sin(a),1);for(let i=0;i<200;i++){const h=airStep(f,env,1/120);if(beyond(f.x,f.y)){past++;break}if(h)break}}
o.push(r.id+'->'+d.to+' '+d.side+' '+d.gate+' doorPos '+(x/T).toFixed(1)+','+(y/T).toFixed(1)+' room '+r.w+'x'+r.h+' triggered in flight '+past+', standing '+onfoot+' '+ex)}return o.join('\\n')})()`)))});
