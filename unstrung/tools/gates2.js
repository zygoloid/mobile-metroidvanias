// can you get past a shut gate by crawling, leaping, swimming, or launching from a thread? starts only on the room side
const S=require('./solver.js'),L=require('./load')(['01-util.js','02-geom.js','03-world.js'],'return {ROOMS,buildEnv,T,VMAX,airStep,launch,cling,F,doorAt,doorPos,nbrs,GATE,los,anchorable}');
const {ROOMS,buildEnv,T,VMAX,airStep,launch,cling,F,doorAt,doorPos,nbrs,los,anchorable}=L;
for(const abn of [['swing','balloon','burrow'],['swing','balloon','burrow','bell','grip','double']])for(const r of Object.values(ROOMS))for(const d of r.doors){if(!d.gate)continue;
  const ab={};abn.forEach(a=>ab[a]=1);const env=buildEnv(r,{ab,flags:{}});const[x,y]=doorPos(r,d);
  const out=(X,Y)=>doorAt(r,X,Y)===d,ix=d.side==='l'?1:d.side==='r'?-1:0,iy=d.side==='u'?1:d.side==='d'?-1:0;
  const inn=n=>(n.x-x)*ix+(n.y-y)*iy>1.2*T;const from=new Map(),st=[];
  for(const n of env.nodes)if(n.kind===0&&inn(n)&&cling(env,n)&&Math.hypot(n.x-x,n.y-y)<12*T){from.set(n,null);st.push(n)}
  let hit=null;const nb=[];const add=(n,p,how)=>{if(!from.has(n)){from.set(n,[p,how]);st.push(n)}};let c=0;const seen=()=>c++;
  const T0=Date.now();
  while(st.length&&!hit&&Date.now()-T0<2500){const n=st.pop();if(n.kind===0&&out(n.x+n.nx*9,n.y+n.ny*9)){hit=[n,'stand'];break}
    nb.length=0;for(const q of nbrs(env,n,nb))add(q,n,'crawl');
    for(let k=0;k<32&&!hit;k++){const a=k*Math.PI/16,f=launch(env,n,Math.cos(a),Math.sin(a),1);for(let i=0;i<260;i++){const h=airStep(f,env,1/120);if(out(f.x,f.y)){hit=[n,'fly '+(f.x/T).toFixed(1)+','+(f.y/T).toFixed(1)];break}if(h){if(h.n)add(h.n,n,'leap');break}}}}
  let s='';if(hit){let n=hit[0];s=hit[1];for(let i=0;i<14&&n;i++){const p=from.get(n);s=`(${(n.x/T).toFixed(1)},${(n.y/T).toFixed(1)} m${n.mat} ${p?p[1]:'start'}) `+s;n=p&&p[0]}}
  console.log(abn.length,r.id+'->'+d.to,hit?'LEAK '+s:'tight',from.size,'spots')}
