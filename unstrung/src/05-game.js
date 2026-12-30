// ---------- Game state & simulation ----------
const SAVE='unstrung.v1';
const newSave=()=>({v:1,ab:{},flags:{},sibs:[],legs:8,cradle:{room:'c1',x:9*T,y:33.5*T},cradles:{},room:'c1',web:{},log:[],seen:{},met:{},t:0,leaps:0,ate:0,fell:0,done:0});
const G={st:newSave(),env:null,room:null,P:null,ents:[],parts:[],rings:[],texts:[],mode:'title',t:0,rt:0,ts:1,cam:{x:0,y:0,rot:0,shake:0},I:null,fade:0,boss:null,sound:null,toast:null,vw:400,vh:860,hist:[],
  voices(){return VORD.filter(v=>this.st.flags['s_'+v]).length},unstrung(){return VORD.filter(v=>this.st.flags['v_'+v]&&!this.st.flags['s_'+v])},
  cap(){const n=this.st.sibs.length;return 8+(n>=6?4:0)+(n>=20?4:0)},has(id){return this.st.sibs.includes(id)}};
let UI={say(){},toast(){},title(){},boss(){},hud(){},flash(){}},A={note(){},sfx(){},region(){},layer(){},boss(){},chord(){}};
const SIBTOTAL=63;
function save(){try{G.st.room=G.room?G.room.id:'c1';const P=G.P,q=P&&(P.st==='ground'?P:P.safe);if(P&&P.st!=='gone'&&q&&!G.boss&&!G.trans&&!G.rise&&G.room.id!=='s3'&&G.env.gd>0&&!G.ents.some(e=>e.t==='boss'&&!e.dead))G.st.pos=[G.room.id,round(q.x),round(q.y)];stashWeb();localStorage.setItem(SAVE,JSON.stringify(G.st))}catch(e){}try{self.claude?.hot?.snapshot(()=>({s:JSON.stringify(G.st)}))}catch(e){}}
function stashWeb(){if(G.env&&G.room&&!G.rise)G.st.web[G.room.id]=G.env.strands.map(s=>[round(s.ax),round(s.ay),round(s.bx),round(s.by),s.gold?1:0])}
function snap(env,x,y){for(const p of env.pegs)if(hypot(p.x-x,p.y-y)<8)return p;const n=nearNode(env,x,y,15,n=>anchorable(n)&&cling(env,n));if(n)return n;let b=null,bd=9;for(const s of env.strands)for(const q of s.nodes){const d=hypot(q.x-x,q.y-y);if(d<bd){bd=d;b=q}}return b}
function restoreWeb(env,web){for(const w of web||[]){const a=snap(env,w[0],w[1]),b=snap(env,w[2],w[3]);if(a&&b&&a!==b&&a.s!==b.s||(a&&b&&a!==b&&!a.s))addStrand(env,a,b,{gold:w[4],born:-99})}}
const hubPegs=i=>[0,1,2,3].map(k=>{const yb=28.4-abs(i-2)*.6,yt=16.2-i*1.25;return[13.4+i*2.3+(k/3)*(-.6+i*.6)+(k%2?.35:-.35),lerp(yb,yt,k/3)]});
function hubStrings(env){ // the great harp: every restored voice is a permanent road
  if(env.room.id!=='h1')return;env.b.ghost=[];VORD.forEach((v,i)=>{const f=G.st.flags;if(!f['v_'+v])return;
    const mk=(x,y)=>{let n=env.pegs.find(p=>abs(p.x-x*T)<2&&abs(p.y-y*T)<2);if(!n){n={x:x*T,y:y*T,nx:0,ny:-1,links:[],kind:2,mat:WOOD,peg:env.pegs.length};env.pegs.push(n);env.nodes.push(n)}return n};
    const q=hubPegs(i).map(p=>mk(...p).peg);env.b.ghost.push([q[0],q[1]],[q[1],q[2]],[q[2],q[3]]);reid(env)})}
function mkEnv(room){const env=buildEnv(room,G.st);hubStrings(env);
  if(env.b.harp&&G.st.flags[env.b.harp.id])for(const[a,b]of env.b.ghost)addStrand(env,env.pegs[a],env.pegs[b],{gold:1,born:-99});
  if(room.id==='h1')VORD.filter(v=>G.st.flags['v_'+v]).forEach((v,i)=>{if(G.st.flags['s_'+v])for(const k of[i*3,i*3+1,i*3+2]){const g=env.b.ghost[k];addStrand(env,env.pegs[g[0]],env.pegs[g[1]],{gold:1,born:-99,voice:v})}});
  const have=(w)=>env.strands.some(s=>hypot(s.ax-w[0],s.ay-w[1])+hypot(s.bx-w[2],s.by-w[3])<16||hypot(s.bx-w[0],s.by-w[1])+hypot(s.ax-w[2],s.ay-w[3])<16);
  restoreWeb(env,(G.st.web[room.id]||[]).filter(w=>!have(w)));return env}
function sibId(room,i){return room.id+'.'+i}
function spawnEnts(){const env=G.env;G.ents=[];let si=0;
  for(const d of env.b.ents){const e={...d,hx:d.x,hy:d.y,r:9,tm:rnd(3),ph:rnd(TAU),vx:0,vy:0};
    if(e.t==='sib'){e.id=sibId(G.room,si++);if(G.has(e.id))continue}
    if(e.t==='quiet'){if(G.has('quiet'))continue}
    if(e.flag&&!G.st.flags[e.flag])continue;
    if(e.t==='boss'){if(G.st.flags['v_'+e.v])continue;e.boss=1}
    if(e.t==='latch'&&G.st.flags[e.f])e.on=1;
    if(e.t==='hush'&&G.st.flags.sung)e.asleep=1;
    if(e.t==='beetle'||e.t==='cricket'){e.node=nearNode(env,e.x,e.y,60,n=>n.mat!==NEEDLE&&n.mat!==WTOP);e.dir=random()<.5?1:-1;if(!e.node)continue;e.f=0}
    if(e.t==='wasp')e.r=11;if(e.t==='moth')e.r=10;if(e.t==='nymph')e.r=11;if(e.t==='beetle')e.r=12;
    G.ents.push(e)}
  G.boss=null;UI.boss(null)}
// the doorstep rule: whoever lives here starts well away from the door you used, and walking the other way
function doorstep(){const P=G.P,env=G.env,D9=9*T,dP=n=>hypot(n.x-P.x,n.y-P.y);P.calm=6;for(const e of G.ents){if(e.t==='wasp'||e.t==='nymph')e.cd=2;if(e.t!=='beetle'&&e.t!=='cricket')continue;
    if(dP(e.node)<D9&&!e.pen){let b=null,bd=1e9;for(const n of env.nodes){if(n.kind!==0||n.mat===NEEDLE||n.mat===WTOP||n.buried||n.door||dP(n)<D9||F(env,n.x+n.nx*14,n.y+n.ny*14)<8)continue;const d=hypot(n.x-e.node.x,n.y-e.node.y)+(n.loop===e.node.loop?0:120);if(d<bd){bd=d;b=n}}if(b){e.node=b;e.x=e.hx=b.x;e.y=e.hy=b.y}}
    let a=e.node,z=e.node;for(let i=0;i<8;i++){a=a.next||a;z=z.prev||z}e.dir=dP(a)>dP(z)?1:-1;if(e.t==='cricket')e.tm=-1}}
function enter(id,at){const first=!G.st.seen[id];stashWeb();const prev=G.room;G.room=ROOMS[id];const env=G.env=mkEnv(G.room);env.time=G.t%600;updMovers(env);
  spawnEnts();G.parts.length=0;G.rings.length=0;G.texts.length=0;G.dying.length=0;G.st.seen[id]=1;G.rise=G.room.rise&&!G.st.flags.sung&&!(at.door&&at.door.to==='s3')?{y:at.ck?at.y+CATCH:env.H+260,on:0,ck:at.ck?{x:at.x,y:at.y}:null}:null;A.boss(0);G.cam.rot=0;G.sound=null;G.quiet=0;
  G.enemyT=0;const P=G.P=newPlayer();
  let x,y;if(at.door){[x,y]=doorPos(G.room,at.door);let n=null,bs=1e9;
    // arrive on something you could honestly stand on: wood before brass, flat before steep
    for(const q of env.nodes){const dd=hypot(q.x-x,q.y-y);if(dd>112||q.kind===3&&q.mover.k!=='key'||!cling(env,q)||doorAt(G.room,q.x,q.y,1.7)||!los(env,x,y,q.x+q.nx*8,q.y+q.ny*8,8))continue;const side=at.door.side,up=(1+q.ny)*(q.mat===SLICK?160:side==='l'||side==='r'?60:0),s=dd+up+(q.mat===SLICK?70:0);if(s<bs){bs=s;n=q}}
    n=n||nearNode(env,x,y,112,n=>cling(env,n)&&los(env,x,y,n.x,n.y,14)&&!doorAt(G.room,n.x,n.y,1.7)); // never through a wall: better to drop in
    if(n)land(n,1);else{P.st='air';P.x=x;P.y=y;P.vy=at.door.side==='d'?-420:0;P.vx=0;P.f={x,y,vx:0,vy:P.vy,t:0}}}
  else{x=at.x;y=at.y;const n=nearNode(env,x,y,90,n=>cling(env,n));if(n)land(n,1);else{P.st='air';P.f={x,y,vx:0,vy:0,t:0}}}
  P.rx=P.x;P.ry=P.y;P.safe={x:P.x,y:P.y};P.inv=.6;initLegs();doorstep();
  document.body.classList.toggle('pale',G.room.rg==='silk');const c=camTarget();G.cam.x=c.x;G.cam.y=c.y;
  R_bake(env);
  if(!prev||prev.rg!==G.room.rg){A.region(G.room.rg);UI.title(RG[G.room.rg],RG[G.room.rg]===G.room.n?'':G.room.n)}else if(first)UI.title('',G.room.n);
  UI.hud();if(prev)save()}
function rebuild(){ // ability or gate changed the solid world under our feet
  stashWeb();const P=G.P,t=G.env.time,gd=G.env.gd,rise=G.rise;G.env=mkEnv(G.room);G.env.time=t;G.env.gd=gd;updMovers(G.env);for(const e of G.ents)if(e.node)e.node=nearNode(G.env,e.x,e.y,80);
  if(P.st==='ground'){const n=nearNode(G.env,P.x,P.y,60,n=>cling(G.env,n))||snap(G.env,P.x,P.y);if(n){const s=P.safe;land(n,1);P.safe=s}else fall()}
  P.anchor=null;R_bake(G.env)}
function newPlayer(){return{st:'ground',x:0,y:0,nx:0,ny:-1,rx:0,ry:0,rnx:0,rny:-1,vx:0,vy:0,n:null,path:[],f:null,anchor:null,inv:0,dl:0,face:1,run:0,dance:0,safe:null,moveT:0,blink:0,still:0,hurtT:0}}
// ---------- player verbs ----------
function land(n,quiet){const P=G.P,env=G.env;P.st='ground';P.n=n;P.path=[];P.x=n.x;P.y=n.y;P.nx=n.nx;P.ny=n.ny;P.f=null;P.dl=P.dl0=G.st.sibs.length>=42?2:1;
  if(quiet)return;P.squash=1;
  if(n.kind===1){pluck(n.s,1,n.u);}
  if(n.kind===2){A.sfx('peg');ring(n.x,n.y,'#ffe6b0')}
  if(n.kind===3&&n.mover.bell){ringBell(n.mover)}
  if(n.kind===0||n.kind===3){A.sfx('land');dust(n.x,n.y,n.nx,n.ny,5)}
  G.sound={x:n.x,y:n.y,t:G.t};
  if(P.anchor&&!P.anchor.dead&&anchorable(n)&&n!==P.anchor)tieThread(P.anchor,n);
  if(n.kind===0&&n.mat!==WTOP)P.safe={x:n.x,y:n.y};
  P.anchor=null;
  if(P.buf&&G.rt-P.buf.t<.3){const b=P.buf;P.buf=null;leap(b.dx,b.dy,b.p)}P.buf=null}
function tieThread(a,b){const env=G.env,L=dist(a,b);if(L<40||L>520||a.s&&a.s===b.s)return;if(!los(env,a.x,a.y,b.x,b.y,16)){burst(b.x,b.y,'#fff',4);return}
  const dup=env.strands.find(s=>min(hypot(s.ax-a.x,s.ay-a.y)+hypot(s.bx-b.x,s.by-b.y),hypot(s.bx-a.x,s.by-a.y)+hypot(s.ax-b.x,s.ay-b.y))<34);
  if(dup&&a.kind===2&&b.kind===2&&!(dup.a.kind===2&&dup.b.kind===2)&&!dup.gold)fadeStrand(dup); // a true string always beats a thread that merely runs beside it
  else if(dup){dup.born=env.time;pluck(dup,1);checkGhost(dup);return}
  const s=addStrand(env,a,b);s.born=env.time;s.fresh=1;pluck(s,1);
  const lg=G.st.log;lg.push([Object.keys(ROOMS).indexOf(G.room.id),round(a.x),round(a.y),round(b.x),round(b.y)]);if(lg.length>1600)lg.splice(floor(random()*800),1);
  if(!checkGhost(s)){const cap=G.cap();let free=env.strands.filter(q=>!q.gold);while(free.length>cap){const P=G.P,busy=q=>P.n&&P.n.s===q||a.s===q||b.s===q||q===s;
    const o=free.find(q=>!busy(q)&&!env.strands.some(z=>z.a.s===q||z.b.s===q))||free.find(q=>!busy(q));if(!o)break;fadeStrand(o);free=env.strands.filter(q=>!q.gold)}}
  UI.hud()}
function fadeStrand(s){for(const d of dropStrand(G.env,s)){G.dying.push({...d,nodes:null,t:.5});d.nodes.forEach(n=>n.dead=1)}if(G.P.n&&G.P.n.dead)fall();UI.hud()}
G.dying=[];
function checkGhost(s){const env=G.env,b=env.b;if(!b.ghost.length||s.a.kind!==2||s.b.kind!==2)return 0;const i=b.ghost.findIndex(g=>g[0]===s.a.peg&&g[1]===s.b.peg||g[1]===s.a.peg&&g[0]===s.b.peg);if(i<0)return 0;
  if(s.gold)return 1;s.gold=1;ring(s.bx,s.by,'#ffd27a',60);A.note(i,.5,'bell');buzz(12);
  if(G.room.id==='h1'){const vs=VORD.filter(v=>G.st.flags['v_'+v]),v=vs[floor(i/3)],i0=floor(i/3)*3,other=[0,1,2].every(k=>{const o=b.ghost[i0+k];return env.strands.some(q=>q.gold&&q.a.kind===2&&q.b.kind===2&&(q.a.peg===o[0]&&q.b.peg===o[1]||q.a.peg===o[1]&&q.b.peg===o[0]))});
    if(other&&!G.st.flags['s_'+v]){G.st.flags['s_'+v]=1;G.st.hint=goalRoom(G);env.strands.forEach(q=>pluck(q,1.4,null,1));A.layer(v);UI.flash('#ffd27a');G.cam.shake=8;UI.toast(VOICE[v][0]+' is strung','listen: the House remembers how that part goes.');
      const n=G.voices();if(n===5)setTimeout(()=>UI.say('pholcus',['Five. That’s all five!','…That’s odd. There’s a hole in the floor under the harp. Has there always been a hole?']),2600);save()}return 1}
  const need=b.ghost.length,got=b.ghost.filter(g=>env.strands.some(q=>q.gold&&q.a.kind===2&&q.b.kind===2&&(q.a.peg===g[0]&&q.b.peg===g[1]||q.a.peg===g[1]&&q.b.peg===g[0]))).length;
  if(got===need&&b.harp&&!G.st.flags[b.harp.id]){G.st.flags[b.harp.id]=1;A.chord();UI.flash('#ffd27a');G.cam.shake=5;env.strands.forEach(q=>pluck(q,1.4,null,1));G.after={t:.7,f:()=>{A.sfx('gate');rebuild();save()}}}
  return 1}
function strandDeg(s){return clamp(round(15-s.L/30),0,15)}
function pluck(s,amp=1,u,mute){s.amp=min(8,s.amp+5*amp);s.pt=G.rt;if(!mute)A.note(strandDeg(s),.32*amp,s.gold?'harp':'pluck');s.glow=1}
function fall(){const P=G.P;P.st='air';P.f={x:P.x+P.nx*9,y:P.y+P.ny*9,vx:0,vy:20*G.env.gd,t:0};P.n=null;P.path=[];P.anchor=null}
// the 42-sister third leap is a correction, not another storey: the last of two spare leaps is a short hop
const HOP=.6,small=left=>G.P.dl0===2&&left===0?HOP:1;
function leap(dx,dy,pw){const P=G.P,env=G.env;if(P.st==='ground'){const n=P.n;const f=launch(env,{...n,x:P.x,y:P.y},dx,dy,pw);f.skip=n.kind===2?n:null;f.skipS=n.kind===1?n.s:null;f.skipM=n.mover||null;
    P.anchor=anchorable(n)&&!n.dead?n:null;P.f=f;P.st='air';P.path=[];if(n.kind===1)pluck(n.s,.8);if(n.mover&&n.mover.bell)ringBell(n.mover);G.sound={x:P.x,y:P.y,t:G.t};dust(P.x,P.y,P.nx,P.ny,4)}
  else{const f=P.f;f.rope=null;const v=VMAX*pw*.94*small(P.dl);f.vx=dx*v;f.vy=dy*v;f.skipS=null;f.stuck=0;for(let i=0;i<8;i++)G.parts.push({x:f.x,y:f.y,vx:-dx*90+rnd(-40,40),vy:-dy*90+rnd(-40,40),l:.5,m:.5,c:'#fff',s:2})}
  P.lvx=P.f.vx;A.sfx('leap');buzz(6);G.st.leaps++;P.still=0}
function aimVec(I){let dx=I.x-I.sx,dy=I.y-I.sy;if(G.st.opt&&G.st.opt.pull){dx=-dx;dy=-dy}const l=hypot(dx,dy)||1;let a=[dx/l,dy/l];if(G.env.gd<0)a=[-a[0],-a[1]];
  const quick=G.rt-I.t0<.17;let p=quick?1:clamp((l-8)/78,.32,1);return{dx:a[0],dy:a[1],p,l}}
function simulate(dx,dy,p){const P=G.P,env=G.env;let f;if(P.st==='ground'){f=launch(env,{...P.n,x:P.x,y:P.y},dx,dy,p);const n=P.n;f.skip=n.kind===2?n:null;f.skipS=n.kind===1?n.s:null;f.skipM=n.mover||null}
  else f={...P.f,vx:dx*VMAX*p*.94*small(P.dl-1),vy:dy*VMAX*p*.94*small(P.dl-1),rope:null,skipS:null,swim:null};
  const pts=[f.x,f.y];const t0=f.t;f.t=0;let h=null;for(let i=0;i<300;i++){h=airStep(f,env,1/120);if(i%4===3)pts.push(f.x,f.y);if(h)break;if(doorAt(G.room,f.x,f.y)){h={t:'door'};break}if(f.wet||f.windy){h={t:'zone'};break}}pts.push(f.x,f.y);return{pts,h,f}}
function aimSim(I){const v=aimVec(I);let base=simulate(v.dx,v.dy,v.p);
  // help toward a pin only once you clearly mean it (a real drag, or a flick), and never back to the pin you are on
  const own=G.P.st==='ground'?G.P.n:null;if(G.env.pegs.length&&(v.l>=42||G.rt-I.t0<.17)&&!(base.h&&base.h.n&&base.h.n.kind===2)){for(const da of[.035,-.035,.07,-.07,.11,-.11,.15,-.15]){const a=atan2(v.dy,v.dx)+da,q=simulate(cos(a),sin(a),v.p);if(q.h&&q.h.n&&q.h.n.kind===2&&q.h.n!==own){return{...q,dx:cos(a),dy:sin(a),p:v.p}}}}
  return{...base,dx:v.dx,dy:v.dy,p:v.p}}
function hurt(kind,sx,sy){const P=G.P;if(kind==='hit'&&P.calm>0&&!G.boss)return;if(P.inv>0&&kind!=='pit')return;if(P.inv>0&&P.respawn>0)return;G.st.legs--;P.inv=1.4;P.hurtT=.4;G.cam.shake=10;A.sfx('hurt');buzz(40);burst(P.x,P.y,'#ff8f7a',14);G.hit=.12;
  G.parts.push({leg:1,x:P.x,y:P.y,vx:rnd(-80,80),vy:-160*G.env.gd,l:1.6,m:1.6,a:rnd(TAU),va:rnd(-9,9),c:'#f2e6d8',s:2});
  if(G.st.legs<=0){die();return}
  if(kind==='pit'){P.respawn=.38;P.st='gone'}
  else if(P.st==='ground'){const dx=P.x-sx,s=sign(dx)||1;P.anchor=null;P.st='air';P.f={x:P.x+P.nx*9,y:P.y+P.ny*9,vx:s*190+P.nx*120,vy:-200*G.env.gd+P.ny*100,t:0};P.path=[]}
  else if(P.f){P.f.rope=null;P.f.vx=sign(P.f.x-sx||1)*200;P.f.vy=-180*G.env.gd}}
function die(){const P=G.P;P.st='gone';G.st.fell++;P.respawn=0;if(G.boss){const L=G.st.lost=G.st.lost||{};L[G.boss.kind]=(L[G.boss.kind]||0)+1}G.trans={t:0,d:.7,f:()=>{G.st.legs=8;const c=G.st.cradle;G.room=G.room;if(G.rise&&G.rise.ck)enter('s2',{x:G.rise.ck.x,y:G.rise.ck.y,ck:1});else enter(c.room,{x:c.x,y:c.y});UI.hud()},slow:1};A.sfx('die')}
function buzz(ms){try{navigator.vibrate&&!(G.st.opt&&G.st.opt.nobuzz)&&navigator.vibrate(ms)}catch(e){}}
// ---------- particles ----------
function dust(x,y,nx,ny,n){for(let i=0;i<n;i++)G.parts.push({x,y,vx:nx*rnd(50)-ny*rnd(-50,50),vy:ny*rnd(50)+nx*rnd(-50,50),l:rnd(.25,.5),m:.5,c:'rgba(255,240,220,.7)',s:rnd(1,2.4)})}
function burst(x,y,c,n,v=120){for(let i=0;i<n;i++){const a=rnd(TAU),s=rnd(v*.3,v);G.parts.push({x,y,vx:cos(a)*s,vy:sin(a)*s,l:rnd(.3,.8),m:.8,c,s:rnd(1,3)})}}
function ring(x,y,c,r=34){G.rings.push({x,y,c,r,t:0})}
function ringBell(m){m.rt=G.rt;A.note((m.n??2)+(m.bell===2?-3:2),.7,'bigbell');ring(m.pos.x,m.pos.y,'#fff3c8',110);G.cam.shake=3}
// ---------- main step ----------
const DT=1/120;
function step(real){ // real seconds
  G.rt+=real;const P=G.P,env=G.env;
  if(G.trans){const q=G.trans;q.t+=real;G.fade=clamp(q.t/(q.slow?.5:.16),0,1);if(q.t>=q.d){const f=q.f;G.trans=null;f();G.fadeOut=1}return}
  if(G.fadeOut!==undefined){G.fadeOut-=real*5;G.fade=max(0,G.fadeOut);if(G.fadeOut<=0)delete G.fadeOut}
  if(G.mode!=='play'){camera(real);return}
  if(G.need2&&G.mode==='play'){G.need2=0;A.sfx('gate');rebuild()}
  if(G.st.sibs.length>=SIBTOTAL&&!G.st.flags.reunion&&P.st==='ground'&&!P.path.length&&!G.I&&!G.trans&&!G.boss&&!G.rise&&!G.after){G.reT=(G.reT||0)+real;if(G.reT>1.8){G.reT=0;startReunion();return}}else G.reT=0;
  if(G.after){G.after.t-=real;if(G.after.t<=0){const f=G.after.f;G.after=null;f()}}
  if(G.hit>0){G.hit-=real;return}
  gesture(real);
  let ts=1;const I=G.I;if(I&&I.mode==='aim')ts=P.st==='ground'?.28:(P.dl>0&&G.st.ab.double?.1:.8);else if(I&&!I.mode&&P.st==='air'&&(G.st.ab.swing||G.st.ab.double)&&P.f&&!P.f.wet&&!P.f.windy)ts=.3;
  G.ts=damp(G.ts,ts,18,real);
  G.acc=(G.acc||0)+real*G.ts;let n=0;while(G.acc>=DT&&n++<8){G.acc-=DT;tick(DT)}if(n>=8)G.acc=0;
  camera(real)}
function tick(dt){const P=G.P,env=G.env,st=G.st;G.t+=dt;env.time+=dt;st.t+=dt;updMovers(env);
  for(const m of env.movers){if(m.k==='key'){const on=P.st==='ground'&&P.n&&P.n.mover===m&&P.ny<-.5;if(on&&!m.on)pressKey(m);m.on=on;m.dip=damp(m.dip,on?1:0,14,dt)}
    if(m.k==='slam'&&m.pos.fall&&!m.sf){m.sf=1}if(m.k==='slam'&&!m.pos.fall&&m.sf){m.sf=0;if(abs(m.pos.x-P.x)<330&&abs(m.pos.y-P.y)<480){A.sfx('hammer');G.cam.shake=max(G.cam.shake,3)}}}
  if(P.calm>0){P.calm=(P.path.length||P.st==='air')?min(P.calm,.9)-dt:P.calm-dt;for(const e of G.ents)if(!e.boss){if(e.t==='wasp'||e.t==='nymph')e.cd=max(e.cd||0,.5);else if(e.t==='cricket')e.tm=min(e.tm,.6)}}
  P.inv=max(0,P.inv-dt);P.hurtT=max(0,P.hurtT-dt);P.dance=max(0,P.dance-dt);
  if(P.st==='gone'){if(P.respawn>0){P.respawn-=dt;if(P.respawn<=0){P.respawn=0;let s=P.safe;if(G.rise){if(G.rise.ck&&G.rise.ck.y<s.y)s=G.rise.ck;G.rise.y=s.y+CATCH;G.rise.rest=2.5;G.rise.pace=0}
      const n=nearNode(env,s.x,s.y,90,n=>cling(env,n)&&n.mat!==WTOP);if(env.gd<0&&!n)env.gd=1;if(n)land(n,1);else{P.st='air';P.f={x:s.x,y:s.y,vx:0,vy:0,t:0}}P.inv=1.2;P.rx=P.x;P.ry=P.y;ring(P.x,P.y,'#fff');initLegs()}}}
  else if(P.st==='ground')ground(dt);else if(P.st==='air')air(dt);
  if(P.st==='gone')return;
  P.still+=dt;if(P.path.length||P.st==='air')P.still=0;
  if(st.sibs.length>=12&&P.still>4&&st.legs<8){st.legs++;P.still=1;A.sfx('leg');ring(P.x,P.y,'#ffd9c0')}
  // rendering position (smoothed so corners are crawled, not snapped)
  const bx=P.st==='air'?P.f.x:P.x+P.nx*8,by=P.st==='air'?P.f.y:P.y+P.ny*8;P.rx=damp(P.rx,bx,P.st==='air'?60:30,dt);P.ry=damp(P.ry,by,P.st==='air'?60:30,dt);P.rnx=damp(P.rnx,P.nx,14,dt);P.rny=damp(P.rny,P.ny,14,dt);P.squash=damp(P.squash||0,0,10,dt);
  const d=doorAt(G.room,P.rx,P.ry);if(d&&!G.boss&&!G.trans){const o=ROOMS[d.to],od=o.doors.find(q=>q.id===d.id);G.trans={t:0,d:.17,f:()=>{enter(d.to,{door:od});G.after=G.after||{t:.4,f:save}}};G.I=null;return}
  for(const s of env.strands){s.amp*=1-2.2*dt;s.glow=(s.glow||0)*(1-1.6*dt)}
  entities(dt);
  if(G.rise)rise(dt);
  for(const e of G.ents)if(e.dead)G.need=1;if(G.need){G.ents=G.ents.filter(e=>!e.dead);G.need=0}
  for(let i=G.parts.length-1;i>=0;i--){const p=G.parts[i];p.l-=dt;if(p.l<=0){G.parts[i]=G.parts[G.parts.length-1];G.parts.pop();continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.leg?500:60)*env.gd*dt;if(p.leg)p.a+=p.va*dt}
  if(G.parts.length>220)G.parts.length=220;
  for(let i=G.rings.length-1;i>=0;i--){G.rings[i].t+=dt*1.8;if(G.rings[i].t>1)G.rings.splice(i,1)}
  for(let i=G.dying.length-1;i>=0;i--){G.dying[i].t-=dt;if(G.dying[i].t<=0)G.dying.splice(i,1)}
}
function ground(dt){const P=G.P,env=G.env,n=P.n;if(!n||n.dead){fall();return}
  if(n.kind===3){if(!P.path.length){P.x=n.x;P.y=n.y;P.nx=n.nx;P.ny=n.ny}
    if(!cling(env,n)&&n.mover.k!=='key'){fall();return}
    }
  else for(const m of env.movers){if(m.k!=='key'&&moverHit(env,m,P.x+P.nx*8,P.y+P.ny*8,env.time)<-3){if(m.k==='slam'&&m.pos.fall){hurt('hit',m.pos.x,m.pos.y);return}
      const q=m.nodes.reduce((a,b)=>hypot(a.x-P.x,a.y-P.y)<hypot(b.x-P.x,b.y-P.y)?a:b);if(F(env,q.x+q.nx*9,q.y+q.ny*9)>0&&cling(env,q)){P.n=q;P.path=[]}else{hurt('hit',m.pos.x,m.pos.y);return}break}}
  if(!cling(env,n)){fall();return}
  if(!P.path.length&&n.kind===1&&(n.u===0||n.u===1)){const a=n.u?n.s.b:n.s.a;if(a.kind===2&&!a.dead)P.n=a}
  let v=(n.kind===1?330:185)*(G.st.sibs.length>=30?1.25:1);P.runT=P.path.length?(P.runT||0)+dt:0;if(P.path.length>70)v*=1.7;v*=min(1,.35+P.runT*5);let m=v*dt;const ox=P.x,oy=P.y;
  while(P.path.length&&m>0){const q=P.path[0],d=hypot(q.x-P.x,q.y-P.y);if(q.dead||!cling(env,q)){P.path=[];break}
    if(d<=m){m-=d;P.x=q.x;P.y=q.y;P.n=q;P.path.shift();if(q.kind===1)q.s.amp=max(q.s.amp,1.6)}else{P.x+=(q.x-P.x)/d*m;P.y+=(q.y-P.y)/d*m;m=0}}
  const c=P.n;const k=P.path[0]||c;P.nx=damp(P.nx,(c.nx+k.nx)/2,22,dt);P.ny=damp(P.ny,(c.ny+k.ny)/2,22,dt);
  const mv=(P.x-ox)*-P.ny+(P.y-oy)*P.nx;if(abs(mv)>.01)P.face=sign(mv);P.run+=hypot(P.x-ox,P.y-oy);
  if(P.path.length&&c.kind===0&&c.mat!==WTOP&&c.mat!==NEEDLE)P.safe={x:c.x,y:c.y};
  if(P.path.length&&floor(P.run/34)!==floor((P.run-hypot(P.x-ox,P.y-oy))/34)){A.sfx(c.kind===1?'tipsilk':'tip')}
  if(!P.path.length&&P.goal){const e=P.goal;P.goal=null;if(!e.dead&&hypot(e.x-P.x,e.y-P.y)<90)interact(e)}}
function air(dt){const P=G.P,env=G.env,f=P.f;const wasWet=!!f.wet;let h=airStep(f,env,dt);
  // watchdog: nothing may hang in the air for ever
  if(f.rope||f.wet||f.windy||hypot(f.x-(P.wx||0),f.y-(P.wy||0))>10){P.wt=0;P.wx=f.x;P.wy=f.y}else if((P.wt=(P.wt||0)+dt)>.9&&!h){P.wt=0;h={t:'hurt',n:null}}

  if(!!f.wet!==wasWet){A.sfx('splash');for(let i=0;i<14;i++)G.parts.push({x:f.x+rnd(-12,12),y:f.y,vx:rnd(-70,70),vy:-rnd(60,220),l:.6,m:.6,c:'#cfe6ff',s:rnd(1,3)});P.anchor=null;P.dl=P.dl0=1}
  P.x=f.x;P.y=f.y;P.vx=f.vx;P.vy=f.vy;if(abs(f.vx)>20)P.face=sign(f.vx)*(env.gd);
  if(f.wet&&random()<.06)G.parts.push({x:f.x+rnd(-6,6),y:f.y-6,vx:rnd(-8,8),vy:-50,l:1,m:1,c:'rgba(190,220,255,.6)',s:rnd(1,3)});
  if(f.windy){P.dl=P.dl0=1;P.anchor=null;if(random()<.05)A.sfx('wind')}
  P.nx=damp(P.nx,clamp(-f.vx/500,-.5,.5),6,dt);P.ny=damp(P.ny,-env.gd,6,dt);
  if(f.y>env.H+80||f.y<-80||f.x<-80||f.x>env.W+80){hurt('pit');return}
  if(h){if(h.t==='hurt'){hurt('pit');return}land(h.n)}}
function pressKey(m){A.note([0,1,2,3,4][m.n]+3,.6,'key');ring(m.pos.x,m.pos.y-m.hh,'#fff');G.hist.push(m.n+1);if(G.hist.length>12)G.hist.shift();G.sound={x:m.pos.x,y:m.pos.y,t:G.t};
  if(G.room.id==='p1'&&!G.st.flags.lamb&&G.hist.slice(-7).join('')==='3212333'){G.st.flags.lamb=1;A.chord();UI.toast('everywhere that Mary went','something overhead unlocks.');G.after={t:.8,f:()=>{rebuild();save()}}}}
const CATCH=430; // how far below you it starts again after it has touched you
function rise(dt){const P=G.P,r=G.rise,env=G.env;if(!r.on){if(r.ck||P.y<env.H-20*T){r.on=1;G.cam.shake=8;buzz(60);UI.title('The Quiet','it is coming up after you. climb.');A.boss(1)}else return}
  // its edge is never quite off the bottom of the screen, it learns how fast you climb, and slowing time to aim does not slow it as much as you
  dt*=clamp(.5/(G.ts||1),1,3);const g=P.st==='ground',up=g?max(0,(r.best??P.y)-P.y):0;if(g)r.best=min(r.best??P.y,P.y);r.pace=damp(r.pace||0,up/dt,.25,dt);
  r.ref=g?P.y:r.ref??P.y;const lim=r.ref+max(290,G.vh/2-75); // only height you have landed on counts, so a leap that comes back down costs nothing
  r.rest=max(0,(r.rest||0)-dt);if(r.y>lim&&!r.rest)r.y=damp(r.y,lim,4,dt);const gap=r.y-P.y;r.y-=(17+clamp((gap-150)*.17,0,60)*clamp(r.pace/50,1,2.6))*dt; // hurries when far off, creeps when close: frightening before it is deadly
  if(P.y>r.y-6&&P.st!=='gone')hurt('pit');
  for(const s of env.strands)if(min(s.ay,s.by)>r.y&&!(P.n&&P.n.s===s)){fadeStrand(s);break}}
// ---------- gestures: one thumb ----------
function s2w(x,y){const c=G.cam;let dx=(x-G.vw/2),dy=(y-G.vh/2);const C=cos(-c.rot),S=sin(-c.rot);return[c.x+dx*C-dy*S,c.y+dx*S+dy*C]}
const NOPE=22,st0=()=>G.st; // every drag shorter than this is the same smallest hop anyway, so the ring costs no precision
function gesture(real){const I=G.I,P=G.P;if(!I||P.st==='gone')return;const held=G.rt-I.t0,mv=hypot(I.x-I.sx,I.y-I.sy),st=G.st,f=P.f;const[wx,wy]=s2w(I.x,I.y);
  if(P.st==='air'&&f&&(f.wet||f.windy)){const dx=wx-f.x,dy=wy-f.y,l=hypot(dx,dy)||1;I.mode='drift';if(f.wet){const k=l<14?0:1;f.swim=held>.09?{x:dx/l*k,y:dy/l*k}:null}else{f.steer=held>.09?clamp(dx/70,-1,1):0;f.steerY=held>.09?clamp(dy/70,-1,1):0}return}
  if(I.mode==='drift'){if(P.st==='ground'){I.mode='hold'}else{I.mode=null;I.sx=I.x;I.sy=I.y;I.t0=G.rt}return}
  if(!I.mode){
    if(mv>13){if(P.st==='air'&&st.ab.swing&&!(st.ab.double&&P.dl>0)&&held>.1){I.mode='swing'}else I.mode='aim'}
    else if(P.st==='air'&&st.ab.swing&&held>.1)I.mode='swing';
    else if(P.st==='ground'&&held>.2)I.mode='hold'}
  if(I.mode==='swing'&&P.st==='air'&&!f.rope&&!I.roped){const dx=wx-f.x,dy=wy-f.y,l=hypot(dx,dy)||1,d=ray(G.env,f.x,f.y,dx/l,dy/l,T*10);
    if(d>12){const n=nearNode(G.env,f.x+dx/l*d,f.y+dy/l*d,30);if(anchorable(n)){f.rope={x:n.x,y:n.y,L:d,n};I.roped=1;P.anchor=n;P.dl=P.dl0=st.sibs.length>=42?2:1;A.sfx('rope');ring(n.x,n.y,'#fff',20);buzz(8)}}
    if(!I.roped&&!I.fz){I.fz=1;A.sfx('fizz');G.parts.push({line:1,x:f.x,y:f.y,x2:f.x+dx/l*(d||T*9),y2:f.y+dy/l*(d||T*9),vx:0,vy:0,l:.25,m:.25,c:'#fff',s:1})}}
  if(I.mode==='swing'&&P.st==='ground'){I.mode='hold'}
  if(I.mode==='hold'&&P.st==='ground'){I.rp=(I.rp||0)-real;if(I.rp<=0){I.rp=.11;walkTo(wx,wy,1)}}
  if(I.mode==='aim'){ // changed your mind? bring the thumb back to the ring where it started
    if(mv>30&&!I.far){I.far=1;st.rings=(st.rings||0)+1}
    const no=!!I.far&&mv<NOPE;if(no!==!!I.no){I.no=no;buzz(no?12:5);if(no)A.sfx('ui')}
    I.sim=no?null:aimSim(I)}}
function walkTo(x,y,quiet){const P=G.P;if(P.st!=='ground'||!P.n)return;for(const m of G.env.movers)if(m.k==='key'&&abs(x-m.pos.x)<=m.hw+1&&y>m.cy-m.hh-14){x=m.pos.x;y=m.pos.y-m.hh;break}const r=pathTo(G.env,P.n,x,y);const cur=hypot(P.x-x,P.y-y);
  if(r.miss>cur-4&&r.miss>60){if(!quiet){G.rings.push({x,y,c:'#ff9d8a',r:16,t:0,no:1});A.sfx('no')}return}
  P.path=r.path;if(P.path.length>1){const a=P.path[0],b=P.path[1];if(hypot(b.x-P.x,b.y-P.y)<hypot(b.x-a.x,b.y-a.y))P.path.shift()}if(!quiet)G.rings.push({x:r.best.x,y:r.best.y,c:'#fff',r:14,t:0})}
function onUp(I){const P=G.P;if(G.mode!=='play'||P.st==='gone')return;const mv=hypot(I.x-I.sx,I.y-I.sy),held=G.rt-I.t0,f=P.f;
  if(P.st==='air'&&f&&(f.wet||f.windy)){f.swim=null;f.steer=f.steerY=0;const a=atan2(I.y-I.sy,I.x-I.sx)+(G.env.gd<0?PI:0);
    if(mv>22&&held<.32&&G.rt-(P.dart||0)>.3){P.dart=G.rt;const v=f.wet?440:VMAX*.96;f.vx=cos(a)*v;f.vy=sin(a)*v;f.dartT=.35;A.sfx(f.wet?'dart':'leap');buzz(6);G.st.leaps++}return}
  if(I.mode==='swing'){if(f&&f.rope){f.rope=null;f.vx*=1.14;f.vy=f.vy*1.14-60*G.env.gd;A.sfx('leap')}return}
  if(I.mode==='aim'||(!I.mode&&mv>13)){if(mv<13)return;if(I.far&&mv<NOPE&&G.rt-I.t0>.17){st0().nope=(st0().nope||0)+1;return}const s=aimSim(I);if(P.st==='ground')leap(s.dx,s.dy,s.p);else if(G.st.ab.double&&P.dl>0){P.dl--;leap(s.dx,s.dy,s.p)}else P.buf={t:G.rt,dx:s.dx,dy:s.dy,p:s.p};return}
  if(I.mode==='hold'){P.path=P.path.slice(0,3);return}
  // tap
  const[wx,wy]=s2w(I.x,I.y);if(P.st!=='ground')return;
  {const m=P.st==='ground'&&P.n&&P.n.mover;if(m&&m.k==='key'&&abs(wx-m.pos.x)<m.hw&&wy>P.ry-22){pressKey(m);m.dip=.35;P.squash=1;P.path=[];return}} // tap the key you are on: play it again
  if(hypot(wx-P.rx,wy-P.ry)<22){dance();return}
  let g=null;for(const e of G.ents)if((e.t==='aunt'||e.t==='lever'||e.t==='portal'||e.t==='latch'||e.t==='hush')&&hypot(e.x-wx,e.y-wy)<46)g=e;P.goal=g;
  if(g&&hypot(g.x-P.x,g.y-P.y)<60){P.goal=null;interact(g);return}
  walkTo(wx,wy)}
function dance(){const P=G.P;P.path=[];P.dance=1.6;A.sfx('dance');buzz(10);for(let i=0;i<10;i++)G.parts.push({x:P.x+rnd(-14,14),y:P.y-10,vx:rnd(-50,50),vy:-rnd(30,120),l:1,m:1,c:pick(['#ffb4d6','#ffe08a','#a8f0dc','#c9b6ff']),s:rnd(1.5,3)});
  for(const e of G.ents)if(e.t==='dancefloor'&&!G.st.flags[e.f||'dance']&&dist(e,P)<260){G.st.flags[e.f||'dance']=1;A.chord();G.after={t:1.2,f:()=>{A.sfx('gate');rebuild();save()}}}}
function interact(e){const P=G.P,st=G.st;if(e.t==='aunt')talk(e);
  else if(e.t==='lever'){e.on=!e.on;A.sfx('lever');G.env.gd*=-1;G.cam.shake=8;buzz(30);G.cam.rotT=G.env.gd<0?PI:0;fall()}
  else if(e.t==='latch'&&!e.on){e.on=1;st.flags[e.f]=1;A.sfx('gate');{const here=G.room.doors.find(d=>d.gate===e.f);UI.toast(here?'a door right here':'a door elsewhere','now opens from both sides.');ring(e.x,e.y,'#ffd27a',60);if(here){const[X,Y]=doorPos(G.room,here);G.need2=1;ring(X,Y,'#ffd27a',110)}}save()}
  else if(e.t==='portal'&&G.voices()>=e.need){G.trans={t:0,d:.6,slow:1,f:()=>e.to==='h1'?enter('h1',{x:4*T,y:30*T}):enter('s1',{x:18*T,y:30*T})}}}
function talk(e){const a=AUNT[e.who],st=G.st;if(!st.met[e.who]){st.met[e.who]=1;UI.say(e.who,a.lines,()=>{if(e.give&&!st.ab[e.give]){st.ab[e.give]=1;UI.flash('#fff');A.chord();UI.toast(...ABIL[e.give],1);rebuild();for(const q of G.ents)if(q.need===e.give)for(let i=0;i<5;i++){ring(q.x+(i-2)*34,q.y,'#ffe6b0',50);burst(q.x+(i-2)*34,q.y,'#ffe6b0',6,60)}save()}else save()})}
  else{UI.say(e.who,a.hints?a.hints(G):a.after,a.hints&&(()=>{if(G.st.flags.sung&&G.st.flags.reunion){startReunion();return}const g=goalRoom(G);if(g&&G.st.hint!==g){G.st.hint=g;UI.toast('she pricks a hole in your map','the light comes through where she means.');save()}}))}}
// ---------- camera ----------
function camTarget(){const P=G.P,env=G.env;let x=P.st==='gone'?P.x:P.rx||P.x,y=P.st==='gone'?P.y:P.ry||P.y;const I=G.I;y-=30*env.gd;
  if(I&&I.mode==='aim'&&I.sim){const p=I.sim.pts,ex=p[p.length-2],ey=p[p.length-1];x+=clamp((ex-x)*.4,-130,130);y+=clamp((ey-y)*.45,G.rise?-100:-240,240)}else if(P.st==='air'&&P.f){y+=clamp(P.f.vy*.12,-60,90);x+=clamp(P.f.vx*.1,-50,50)}
  const hw=G.vw/2,hh=G.vh/2;if(G.room.id==='s3'&&!G.st.flags.sung){const q=x-env.W/2,m=max(0,hw-50);x=env.W/2+sign(q)*max(0,abs(q)-m)} // hold the duel centred, but never lose sight of her
  x=env.W<=G.vw?env.W/2:clamp(x,hw,env.W-hw);y=env.H<=G.vh?env.H/2:clamp(y,hh,env.H-hh);return{x,y}}
function camera(dt){if(!G.P)return;const c=G.cam,t=camTarget();c.x=damp(c.x,t.x,7,dt);c.y=damp(c.y,t.y,7,dt);c.shake=max(0,c.shake-dt*30);c.rot=damp(c.rot,G.env.gd<0?PI:0,6,dt);if(abs(c.rot)<.002)c.rot=0}
