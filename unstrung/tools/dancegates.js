// dance gates: shut, nobody gets behind them with any ability; open, anybody can
const L=require('./load')(['01-util.js','02-geom.js','03-world.js'],'return {ROOMS,buildEnv,T,F,doorPos}');const{ROOMS,buildEnv,T,F,doorPos}=L;
for(const[id,f]of[['p6','d_p6'],['o11','d_o11'],['k9','d_k9'],['w10','d_w10'],['b7','dance']])for(const open of[0,1]){const r=ROOMS[id],E=buildEnv(r,{ab:{swing:1,balloon:1,burrow:1,bell:1,grip:1,double:1},flags:open?{[f]:1}:{}}),C=4,W=Math.ceil(E.W/C),H=Math.ceil(E.H/C),S=new Uint8Array(W*H),Q=[],clear=open?11:2;
  for(const d of r.doors){const[x,y]=doorPos(r,d);if(d.gate)continue;const k=Math.round(y/C)*W+Math.round(x/C);S[k]=1;Q.push(k)}
  while(Q.length){const k=Q.pop();for(const q of[k+1,k-1,k+W,k-W])if(q>=0&&q<W*H&&!S[q]&&F(E,q%W*C,(q/W|0)*C)>=clear){S[q]=1;Q.push(q)}}
  const g=E.b.ents.filter(e=>e.t==='sib').map(e=>{let m=1e9;for(let k=0;k<W*H;k++)if(S[k])m=Math.min(m,Math.hypot(k%W*C-e.x,(k/W|0)*C-e.y));return m.toFixed(0)});console.log(id,open?'open':'shut','nearest approach to each sister (26 collects):',g.join(', '))}
