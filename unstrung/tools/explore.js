// An explorer with NO knowledge of the map: takes the nearest untried door, collects what it sees, retries shut doors after each new ability.
// Prices in human time: THINK s per leap/action. Prints when each milestone falls.
const fs=require('fs');const TH=+(process.env.THINK||1.8);
require('./shot')(async p=>{p.setDefaultTimeout(0);await p.evaluate(()=>{self.__stop=1});await p.evaluate(s=>{let a=s;Math.random=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},+process.env.SEED||7);await p.evaluate(s=>__E(s),fs.readFileSync(__dirname+'/bot.js','utf8'));
 await p.evaluate(TH=>__E(`begin(true);G.trans=null;G.mode='play';BOT.wait(.5);
 self.EX={tried:{},vis:{},steps:0,ms:[],last:0};
 const mark=k=>EX.ms.push(k+'@'+((BOT.gt+BOT.acts*${TH})/60).toFixed(0));
 const abk=()=>Object.keys(G.st.ab).length+':'+G.voices()+':'+Object.keys(G.st.flags).length;
 self.exStep=()=>{const B=BOT,id=G.room.id;EX.steps++;const vis=EX.vis[id];
  const au=G.ents.find(e=>e.t==='aunt'&&!G.st.met[e.who]);if(au&&vis!==abk()){B.aunt();if(G.st.met[au.who])mark(au.who)}
  if(G.ents.some(e=>e.t==='boss'&&!e.dead)){const v=G.voices();if(B.voice())mark('BOSS '+id)}
  if(vis!==abk()){EX.vis[id]=abk();const n=G.st.sibs.length;B.sibs();const c=G.ents.find(e=>e.t==='cradle');if(c&&!vis)B.touch(c,40,()=>c.lit);if(G.env.b.harp&&id==='c2')B.harp();for(const l of G.ents.filter(e=>e.t==='latch'&&!e.on))B.touch(l,30,()=>l.on)}
  if(id==='h1'&&G.unstrung().length){if(B.string())mark('strung')}
  if(id==='h1'&&G.voices()===5&&!G.unstrung().length){const e=G.ents.find(e=>e.t==='portal');if(e){B.go({at:(x,y)=>Math.hypot(e.x-x,e.y-y)<38,done:()=>G.room.id==='s1'},20);G.st.flags.portal=1;return 1}}
  // choose the next door: BFS over doors known to work; nearest untried door wins; heading home when carrying a voice
  const home=EX.vis.h1&&(G.unstrung().length||G.voices()===5);const okd=(a,d)=>EX.tried[a+'>'+d.to]===1,un=(a,d)=>!EX.tried[a+'>'+d.to]||EX.tried[a+'>'+d.to]!==1&&EX.tried[a+'>'+d.to]!==abk();
  const q=[[id,null]],seen={[id]:1};let first=null;while(q.length&&!first){const[a,f]=q.shift();if(home&&a==='h1'&&f){first=f;break}const ds=ROOMS[a].doors.slice().sort(()=>Math.random()-.5);if(!home||a!==id&&0){const u=ds.find(d=>un(a,d)&&!(ROOMS[d.to].rg==='silk'));if(u){first=f||u;break}}
    for(const d of ds)if(okd(a,d)&&!seen[d.to]){seen[d.to]=1;q.push([d.to,f||d])}}
  if(!first){EX.last++;const ds=ROOMS[id].doors.filter(d=>okd(id,d));if(EX.last>60)return -1;if(!ds.length){for(const d of ROOMS[id].doors)if(!d.gate&&!d.felt)EX.tried[id+'>'+d.to]=1;return 0}first=ds[Math.random()*ds.length|0]}
  const k=id+'>'+first.to;const got=B.door(first.to);if(got){EX.tried[k]=1;if(EX.tried[first.to+'>'+id]!==1)EX.tried[first.to+'>'+id]=1}else if(G.room.id===id){EX.tried[k]=abk();BOT.gt+=20}
  return 0}`),TH);
 const T0=Date.now();let r=0;while(r===0&&Date.now()-T0<(+process.env.MAX||52)*1000)r=await p.evaluate(()=>{let r=0;for(let i=0;i<4&&r===0;i++)r=__E('exStep()');return r});
 if(r===1)await p.evaluate(()=>{const B=BOT;for(let q=0;q<3&&!B.done;q++){B.travel('s3',0);B.hushRun()}});
 console.log('end',r,JSON.stringify(await p.evaluate(([])=>({done:!!BOT.done,rooms:Object.keys(__U.G.st.seen).length,steps:EX.steps,acts:BOT.acts,raw:+(BOT.gt/60).toFixed(1),sibs:__U.G.st.sibs.length,room:__U.G.room.id,fell:__U.G.st.fell,ms:EX.ms.join(' '),ab:Object.keys(__U.G.st.ab)+'',at:[__U.G.P.x/24|0,__U.G.P.y/24|0,__U.G.P.st],doors:__U.G.room.doors.map(d=>d.to+(d.gate?'[g '+d.gate+']':'')+(d.felt?'[felt]':'')+'='+EX.tried[__U.G.room.id+'>'+d.to]).join(' '),last:EX.last,flags:Object.keys(__U.G.st.flags)+'',un:__U.ROOMS&&[...new Set(Object.keys(EX.tried).filter(k=>EX.tried[k]!==1))].join(' ')}),[])),'human min @'+TH+'s/act:',await p.evaluate(t=>((BOT.gt+BOT.acts*t)/60).toFixed(0),TH))});
