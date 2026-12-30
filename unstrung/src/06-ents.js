// ---------- Entities: collectibles, insects, bosses, the finale ----------
function crossThread(e,ox,oy){for(const s of G.env.strands){const c=segCross(ox,oy,e.x,e.y,s.ax,s.ay,s.bx,s.by);if(c){pluck(s,1.3);return{s,u:c.u}}}return null}
function eat(e){const P=G.P,st=G.st;e.dead=1;st.ate++;A.sfx('eat');buzz(10);burst(e.x,e.y,'#fff',10,90);ring(e.x,e.y,'#fff',26);if(st.legs<8){st.legs++;G.texts.push({x:e.x,y:e.y,t:'+1 leg',l:1})}UI.hud()}
function bounce(){const P=G.P;if(P.st==='air'){const g=G.env.gd;P.f.rope=null;P.f.vy=-360*g;P.f.vx*=.35;P.f.t=0;P.dl=P.dl0=G.st.sibs.length>=42?2:1;P.inv=max(P.inv,.25)}}
function collectSib(e,id){const st=G.st;e.dead=1;if(G.has(id))return;st.sibs.push(id);A.sfx('sib');buzz(20);burst(e.x,e.y,'#ffe9c0',16);const n=st.sibs.length;
  G.P.joy=1.5;const pk=PERK.find(p=>p[0]===n);UI.toast(n===1?'a sister!':n+' of '+SIBTOTAL,pk?pk[2]:n===1?'she climbs on. sixty-two to go.':pick(['she climbs on.','she says you took your time.','she has brought a crumb.','she would like to go faster.','she is not getting down.','she says she wasn’t lost.','she counted to nine thousand.','she wants to sit at the front.']));UI.hud();save()}
function toward(e,x,y,a,dt,cap){const dx=x-e.x,dy=y-e.y,l=hypot(dx,dy)||1;e.vx+=dx/l*a*dt;e.vy+=dy/l*a*dt;const s=hypot(e.vx,e.vy);if(s>cap){e.vx*=cap/s;e.vy*=cap/s}}
const canSee=(e,P)=>los(G.env,e.x,e.y,P.rx,P.ry,10);
function crawl(e,v,dt){const env=G.env;e.f+=v*dt;while(e.f>10){e.f-=10;const n=e.dir>0?e.node.next:e.node.prev;if(!n||n.mat===NEEDLE||n.mat===WTOP||n.buried&&!e.node.buried||e.pen&&(n.x<e.pen[0]*T&&e.node.x>=n.x||n.x>e.pen[1]*T&&e.node.x<=n.x||n.ny>-.4&&e.node.ny<=-.4)){e.dir*=-1;return'turn'}e.node=n;for(const l of n.links)if(l.kind===1&&l.s)return l}
  const q=e.dir>0?e.node.next:e.node.prev,t=e.f/10;e.x=lerp(e.node.x,q.x,t);e.y=lerp(e.node.y,q.y,t);e.nx=damp(e.nx??e.node.nx,e.node.nx,16,dt);e.ny=damp(e.ny??e.node.ny,e.node.ny,16,dt);return 0}
function dropStep(e,dt){e.vy+=G0*.8*G.env.gd*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.vx*=1-dt;if(F(G.env,e.x,e.y)<e.r*.6){const n=nearNode(G.env,e.x,e.y,60);if(n){if(n.ny*G.env.gd<-.4){e.vx=e.vy=0;e.x=n.x+n.nx*e.r*.6;e.y=n.y+n.ny*e.r*.6;e.node=n;return 1}e.x+=n.nx*3;e.y+=n.ny*3;e.vx+=n.nx*30;if(n.ny*G.env.gd>0)e.vy=30*G.env.gd}}return 0}
function entities(dt){const P=G.P,st=G.st,env=G.env,px=P.rx,py=P.ry,airb=P.st==='air',gone=P.st==='gone';
  for(let i=0;i<G.ents.length;i++){const e=G.ents[i];if(e.dead)continue;const d=hypot(e.x-px,e.y-py);e.tm+=dt;
    switch(e.t){
    case'sib':e.y=e.hy+sin(e.tm*2)*2;if(d<26&&!gone)collectSib(e,e.id);break;
    case'quiet':if(P.still>7&&d<420&&!e.on){e.on=1;e.a=0}if(e.on){e.a=min(1,e.a+dt*.5);if(!P.path.length&&!airb&&e.a>=1){const dx=px-e.x;e.x+=sign(dx)*min(abs(dx),40*dt)}else if(e.a>=1&&d>50){e.on=0}if(d<30&&e.a>=1)collectSib(e,'quiet')}break;
    case'cradle':if(d<46&&!gone){if(!e.lit){e.lit=1;const id=G.room.id;st.cradle={room:id,x:P.safe?P.safe.x:P.x,y:P.safe?P.safe.y:P.y};if(!st.cradles[id]||st.legs<8){ring(e.x,e.y,'#ffd9a8',60);A.sfx('cradle')}st.cradles[id]=[e.x,e.y];st.legs=8;UI.hud();save();UI.saved()}}else if(d>90)e.lit=0;break;
    case'aunt':if(d<70&&!st.met[e.who]&&P.st==='ground'&&!P.path.length)talk(e);break;
    case'portal':if(G.voices()>=e.need&&d<40&&P.st==='ground')interact(e);break;
    case'latch':if(d<34&&!e.on&&!gone)interact(e);break;
    case'lever':if(d<26&&P.st==='air'&&!e.cd){interact(e);e.cd=1.2}e.cd=max(0,(e.cd||0)-dt);break;
    case'ck':if(d<80&&G.rise&&!G.rise.ck){G.rise.ck={x:e.x,y:e.y};A.sfx('cradle');ring(e.x,e.y,'#a98',60);G.texts.push({x:e.x,y:e.y-34,t:'safe as far as here',l:2.4});st.legs=min(8,st.legs+3);UI.hud()}break;
    case'voice':{e.age=(e.age||0)+dt;if(e.age>1.2&&!gone){toward(e,px,py,700,dt,260);e.x+=e.vx*dt;e.y+=e.vy*dt}else e.y-=12*dt;if(d<26&&e.age>1.2){e.dead=1;st.flags['v_'+e.v]=1;A.chord();UI.flash('#ffe9b0');UI.toast(VOICE[e.v][0],VOICE[e.v][1]+' take it home to the Great Harp.',1);burst(e.x,e.y,'#ffd27a',30,200);st.legs=8;UI.hud();save()}break}
    case'gnat':{if(e.tang)break;e.vx+=(rnd(-1,1)*260+(e.hx-e.x)*1.4)*dt;e.vy+=(rnd(-1,1)*260+(e.hy-e.y)*1.4)*dt;const ox=e.x,oy=e.y;e.x+=clamp(e.vx,-70,70)*dt;e.y+=clamp(e.vy,-70,70)*dt;e.vx*=1-.6*dt;e.vy*=1-.6*dt;skim(e,oy);const c=crossThread(e,ox,oy);if(c){e.tang=1;e.on=c}else if(d<17&&!gone)eat(e);break}
    case'moth':moth(e,dt,d);break;case'wasp':wasp(e,dt,d,airb,gone);break;case'beetle':beetle(e,dt,d,airb,gone);break;case'cricket':cricket(e,dt,d,airb,gone);break;case'nymph':nymph(e,dt,d,gone);break;
    case'boss':boss(e,dt,d,airb,gone);break;case'hush':hush(e,dt,d);break}
    if(e.tang&&!e.boss){const q=e.on;if(!q.s||q.s.nodes[0].dead){e.tang=0;continue}e.x=lerp(q.s.ax,q.s.bx,q.u);e.y=lerp(q.s.ay,q.s.by,q.u);if(e.t!=='gnat'){e.tang-=dt;q.s.amp=max(q.s.amp,2);if(e.tang<=0){e.tang=0;e.free=1.5;e.vx=rnd(-60,60);e.vy=-60}}if(d<24&&!gone)eat(e)}
  }
  for(let i=G.texts.length-1;i>=0;i--){const t=G.texts[i];t.l-=dt;t.y-=18*dt;if(t.l<=0)G.texts.splice(i,1)}}
function moth(e,dt,d){if(e.tang)return;const env=G.env;if(!e.tg||e.tg.nodes[0].dead||e.tg.gold){e.tg=env.strands.filter(s=>!s.gold).sort((a,b)=>b.born-a.born)[0]||null;e.u=rnd(.3,.7);e.ch=0}
  if(d<20&&G.P.st==='air'){e.dead=1;eat(e);bounce();return}
  let tx=e.hx+sin(e.tm*.7)*50,ty=e.hy+cos(e.tm*.9)*40;if(e.tg){tx=lerp(e.tg.ax,e.tg.bx,e.u);ty=lerp(e.tg.ay,e.tg.by,e.u)}
  if(d<60&&!e.tg){tx=e.x+(e.x-G.P.rx);ty=e.y+(e.y-G.P.ry)}
  const q=hypot(tx-e.x,ty-e.y);if(e.tg&&q<9){e.vx=e.vy=0;e.ch+=dt;e.tg.amp=max(e.tg.amp,1.2);if(e.ch>4){fadeStrand(e.tg);e.tg=null;A.sfx('snip')}}else{toward(e,tx,ty,300,dt,64);e.x+=(e.vx+sin(e.tm*13)*20)*dt;e.y+=(e.vy+cos(e.tm*11)*26)*dt}}
// things with wings stay dry: they skim off the surface, and lose you once you are under it
const under=(x,y)=>G.env.waterVis.find(w=>inZone(w,x,y));
function skim(e,oy){const w=under(e.x,e.y+7);if(!w||oy+7>w.y+12)return 0;const v=e.vy;e.y=w.y-7;e.vy=-abs(e.vy)*.45;if(v>120){A.sfx('splash',hypot(e.x-G.P.rx,e.y-G.P.ry));for(let i=0;i<8;i++)G.parts.push({x:e.x+rnd(-9,9),y:w.y,vx:rnd(-60,60),vy:-rnd(50,150),l:.5,m:.5,c:'#cfe6ff',s:rnd(1,2.4)})}return 1}
function wasp(e,dt,d,airb,gone){if(e.tang)return;const P=G.P,sub=!!(P.f&&P.f.wet)&&!!under(P.rx,P.ry);if(sub){gone=1;if(e.st==='tel'){e.st=0;e.cd=.8}}const ox=e.x,oy=e.y;e.free=max(0,(e.free||0)-dt);e.cd=max(0,(e.cd||0)-dt);
  if(e.st==='tel'){e.k-=dt;e.vx*=.9;e.vy*=.9;if(e.k>.22){const a=atan2(P.ry-e.y,P.rx-e.x);e.a=a}if(e.k<=0){e.st='dash';e.k=.75;e.vx=cos(e.a)*400;e.vy=sin(e.a)*400;A.sfx('dash')}}
  else if(e.st==='dash'){e.k-=dt;if(e.k<=0||F(G.env,e.x+e.vx*.02,e.y+e.vy*.02)<8){e.st=0;e.cd=1.6;e.vx*=-.2;e.vy*=-.2}}
  else{const tx=e.hx+sin(e.tm*.8)*36,ty=e.hy+sin(e.tm*1.3)*20;toward(e,tx,ty,260,dt,90);if(d<230&&!e.cd&&!e.free&&!gone&&canSee(e,P)){e.st='tel';e.k=.7;A.sfx('buzz')}}
  e.x+=e.vx*dt;e.y+=e.vy*dt;if(skim(e,oy)&&e.st==='dash'){e.st=0;e.cd=1.6;e.vx*=.4}if(!e.free){const c=crossThread(e,ox,oy);if(c){e.tang=4.5;e.on=c;e.st=0;A.sfx('tangle');return}}
  if(d<21&&!gone){if(airb&&e.st!=='dash'){eat(e);bounce()}else if(P.inv<=0)hurt('hit',e.x,e.y)}}
function beetle(e,dt,d,airb,gone){const P=G.P;if(e.st==='flip'){e.k-=dt;if(!e.gr)e.gr=dropStep(e,dt);if(d<26&&!gone&&e.k<3.2){eat(e);if(airb)bounce();return}if(e.k<=0){e.st=0;e.nx=e.ny=undefined;e.node=nearNode(G.env,e.x,e.y,60)||e.node;e.f=0}return}
  // the teaching beetle is shy: on foot, you'll never be walked into
  if(e.pen&&P.st==='ground'&&d<120&&abs(P.ry-e.y)<44){const q=e.node.next,s=q&&q.x>e.node.x?1:-1;e.dir=P.rx<e.x?s:-s}
  const r=crawl(e,e.fast?90:42,dt);if(r&&r!=='turn'){flip(e);pluck(r.s,1);return}
  if(d<24&&!gone){if(airb){flip(e);bounce()}else if(P.inv<=0)hurt('hit',e.x,e.y)}}
function flip(e){e.st='flip';e.k=4;e.gr=0;e.vx=(e.nx||0)*90;e.vy=-90*G.env.gd;A.sfx('flip')}
function cricket(e,dt,d,airb,gone){const P=G.P,env=G.env;if(e.st==='air'){const q=e.fl,ox=e.x,oy=e.y;q.t+=dt/q.d;const t=min(1,q.t);e.x=lerp(q.x,q.tx,t);e.y=lerp(q.y,q.ty,t)-sin(t*PI)*q.h*env.gd;if(!e.free){const c=crossThread(e,ox,oy);if(c){e.tang=4.5;e.on=c;e.st=0;e.lost=1;A.sfx('tangle');return}}if(t>=1){e.st=0;e.node=q.n;e.tm=0;e.free=0}}
  else if(!e.tang){if(e.lost){e.lost=0;const n=nearNode(env,e.x,e.y,400,n=>n.mat!==NEEDLE&&n.mat!==WTOP);if(n){e.free=1;e.st='air';e.fl={x:e.x,y:e.y,tx:n.x,ty:n.y,n,h:20,d:.5,t:0}}return}
    e.x=e.node.x;e.y=e.node.y;e.nx=e.node.nx;e.ny=e.node.ny;if(e.tm>1.67){e.tm=0;A.sfx('chirp',d);if(d<300&&!gone){const n=nearNode(env,lerp(e.x,P.x,min(1,130/d)),lerp(e.y,P.y,min(1,130/d)),90,n=>n.mat!==NEEDLE&&n.mat!==WTOP);if(n&&n!==e.node){e.st='air';e.fl={x:e.x,y:e.y,tx:n.x,ty:n.y,n,h:46,d:.5,t:0}}}}}
  if(e.tang)return;if(d<21&&!gone){if(airb&&e.st!=='air'){eat(e);bounce()}else if(P.inv<=0)hurt('hit',e.x,e.y)}}
function nymph(e,dt,d,gone){const P=G.P,f=P.f;const inW=(x,y)=>G.env.b.water.some(w=>inZone(w,x,y+-10));e.cd=max(0,(e.cd||0)-dt);
  if(e.st==='dash'){e.k-=dt;if(e.k<=0){e.st=0;e.cd=1.4}}else if(d<210&&f&&f.wet&&!e.cd&&!gone&&canSee(e,P)){if(!e.k0){e.k0=.6;A.sfx('buzz')}e.k0-=dt;e.vx*=.94;e.vy*=.94;if(e.k0<=0){e.k0=0;const a=atan2(P.ry-e.y,P.rx-e.x);e.st='dash';e.k=.6;e.vx=cos(a)*300;e.vy=sin(a)*300;A.sfx('dart')}}
  else toward(e,e.hx+sin(e.tm*.6)*70,e.hy+cos(e.tm*.8)*36,160,dt,55);
  const nx=e.x+e.vx*dt,ny=e.y+e.vy*dt;if(F(G.env,nx,ny)>10&&inW(nx,ny)){e.x=nx;e.y=ny}else{e.vx*=-.5;e.vy*=-.5}
  if(d<22&&!gone){if(f&&f.wet&&hypot(f.vx,f.vy)>230){eat(e)}else if(P.inv<=0)hurt('hit',e.x,e.y)}}
// ---------- bosses ----------
function bossHit(e){const P=G.P;e.hp--;e.fl=.3;A.sfx('bosshit');buzz(30);G.cam.shake=9;G.hit=.07;burst(e.x,e.y,'#ffe9b0',22,200);bounce();if(G.st.legs<8){G.st.legs++;G.texts.push({x:e.x,y:e.y,t:'+1 leg',l:1.2});UI.hud()}UI.boss(e);e.stun=0;e.st=0;e.k=0;e.cd=.9;P.inv=max(P.inv,.9);
  if(e.hp<=0){e.dead=1;G.boss=null;UI.boss(null);A.boss(0);A.sfx('bossdie');G.cam.shake=16;G.hit=.25;burst(e.x,e.y,'#fff',50,260);for(const q of G.ents)if(q.minion)q.dead=1;G.ents.push({t:'voice',v:e.v,x:e.x,y:e.y,vx:0,vy:0,tm:0,r:10})}}
function minion(t,x,y){const e={t,x,y,hx:x,hy:y,r:11,tm:0,ph:0,vx:0,vy:0,minion:1};if(t==='cricket'||t==='beetle'){e.node=nearNode(G.env,x,y,200,n=>n.mat!==NEEDLE);e.dir=1;e.f=0}G.ents.push(e);burst(x,y,'#fff',8)}
const BHP={knock:4,vox:5,cuckoo:4,nymphq:4,pip:4};
const CUDOORS=[[2.2,13,1,0],[33.8,11,-1,0],[33.8,26,-1,0],[2.2,27,1,0],[18,2.4,0,1]];
function boss(e,dt,d,airb,gone){const P=G.P,env=G.env,W=env.W,H=env.H;
  if(!G.boss){e.w=(e.w||0)+dt;if(e.w<.8)return;e.hp=e.max=BHP[e.k];e.kind=e.k;e.k=0;e.st=0;e.cd=2.2;e.r=24;G.boss=e;e.nm=BOSSN[e.kind];UI.boss(e);A.boss(1);G.texts.push({x:e.x,y:e.y-50,t:pick(BOSSL[e.kind]),l:3,big:1});if(G.st.lost&&G.st.lost[e.kind])UI.toast('a small voice in your hair',BOSSH[e.kind]);if(e.kind==='knock'){e.node=nearNode(env,e.x,e.y,200);e.f=0;e.dir=-1}}
  e.fl=max(0,(e.fl||0)-dt);e.cd=max(0,e.cd-dt);const rage=1-(e.hp-1)/e.max,ox=e.x,oy=e.y;
  if(e.stun>0){e.stun-=dt;if(e.kind!=='nymphq'&&!e.held&&!e.gr)e.gr=dropStep(e,dt);if(e.held){e.x+=sin(e.tm*40)*.6}
    const hit=e.kind==='nymphq'?d<44&&P.f&&P.f.wet:airb&&d<40;if(hit&&!gone){e.held=0;e.gr=0;bossHit(e);if(e.dead)return;if(e.kind==='vox'&&(e.hp===3||e.hp===1)){minion('wasp',W*.25,H*.3);minion('wasp',W*.75,H*.3)}if(e.kind==='nymphq'&&e.hp===2)minion('nymph',W/2,H*.7);if(e.kind==='cuckoo'&&e.hp===2)minion('cricket',W*.7,H*.8);if(e.kind==='knock'){e.node=nearNode(env,e.x,e.y,200);e.f=0;e.nx=e.ny=undefined}}
    if(e.stun<=0){e.held=0;e.gr=0;e.st=0;e.cd=1;if(e.kind==='knock'){e.node=nearNode(env,e.x,e.y,200);e.nx=e.ny=undefined;e.f=0}}return}
  if(e.kind==='knock'){
    if(e.st==='jump'){const q=e.j;q.t+=dt/.8;const t=min(1,q.t);e.x=lerp(q.x,q.n.x,t);e.y=lerp(q.y,q.n.y,t)-sin(t*PI)*70;if(t>=1){e.st=0;e.node=q.n;e.f=0;e.nx=q.n.nx;e.ny=q.n.ny;e.cd=.7;G.cam.shake=8;A.sfx('hammer');ring(e.x,e.y,'#fff',50)}}
    else if(e.st==='knock'){e.k-=dt;const b=floor(e.k/.28);if(b!==e.kb){e.kb=b;A.sfx('knock');ring(e.x,e.y,'#ffb39a',40);G.cam.shake=3}if(e.k<=0){const tn=P.n&&P.n.kind===0?P.n:P.n&&P.n.kind===1?(P.n.s.a.kind===0?P.n.s.a:P.n.s.b):null;
        if(tn&&tn.loop!==e.node.loop){e.st='jump';e.j={x:e.x,y:e.y,n:tn,t:0}}else{e.st='charge';e.k=2.4-.2*rage;if(tn){const L=env.loops[tn.loop],a=L.indexOf(e.node),b=L.indexOf(tn),f=(b-a+L.length)%L.length;e.dir=f<L.length/2?1:-1}}}}
    else if(e.st==='charge'){e.k-=dt;const r=crawl(e,300+rage*130,dt);if(random()<.4)dust(e.x,e.y,e.nx,e.ny,1);if(r&&r!=='turn'){const s=r.s;pluck(s,2);if(!s.gold)fadeStrand(s);e.stun=3.4;e.vx=e.nx*160;e.vy=e.ny*160-60;e.gr=0;A.sfx('flip');G.cam.shake=8;ring(e.x,e.y,'#fff',70);return}if(e.k<=0){e.st=0;e.cd=1.1-rage*.5}}
    else{const r=crawl(e,60+rage*30,dt);if(e.cd<=0){e.st='knock';e.k=.84;e.kb=-1}}}
  else if(e.kind==='vox'){
    if(e.st==='tel'){e.k-=dt;e.vx*=.92;e.vy*=.92;if(e.k>.25)e.a=atan2(P.ry-e.y,P.rx-e.x);if(e.k<=0){e.st='dash';e.k=1.3;const v=470+rage*110;e.vx=cos(e.a)*v;e.vy=sin(e.a)*v;A.sfx('dash')}}
    else if(e.st==='dash'){e.k-=dt;const c=crossThread(e,ox-e.vx*dt,oy-e.vy*dt);if(c&&e.k<1.24){fadeUnlessGold(c.s);e.vx=e.vy=0;e.st=0;e.stun=2.8;e.held=1;A.sfx('tangle');ring(e.x,e.y,'#fff',80);return}if(e.k<=0||F(env,e.x+e.vx*.03,e.y+e.vy*.03)<16){e.st=0;e.cd=1.5-rage*.7;e.vx*=-.3;e.vy*=-.3;G.cam.shake=5}}
    else{toward(e,W/2+sin(e.tm*.7)*W*.3,H*.3+sin(e.tm*1.1)*110,420,dt,150+rage*50);if(e.cd<=0){e.st='tel';e.k=.95-rage*.25;A.sfx('buzz')}}
    e.x+=e.vx*dt;e.y+=e.vy*dt;const c2=F(env,e.x,e.y);if(c2<18){e.x+=gradX(env,e.x,e.y)*.3;e.y+=gradY(env,e.x,e.y)*.3}}
  else if(e.kind==='cuckoo'){
    if(!e.st){e.x=-99;e.y=-99;if(e.cd<=0){e.st='tel';e.k=1.15-rage*.35;let b=0,bd=1e9;CUDOORS.forEach((c,i)=>{const q=(c[3]?abs(c[0]*T-P.rx)*1.4:abs(c[1]*T-P.ry))+rnd(120)+(i===e.di?160:0);if(q<bd){bd=q;b=i}});e.di=b;const c=CUDOORS[b];e.ax=c[0]*T;e.ay=c[1]*T;e.a=atan2(P.ry-e.ay,P.rx-e.ax);const base=atan2(c[3],c[2]);let da=e.a-base;while(da>PI)da-=TAU;while(da<-PI)da+=TAU;e.a=base+clamp(da,-.5,.5);A.sfx('creak')}}
    else if(e.st==='tel'){e.k-=dt;if(e.k<=0){e.st='out';e.k=.34;A.sfx('cuckoo')}}
    else if(e.st==='out'||e.st==='hold'||e.st==='back'){e.k-=dt;const Lm=T*15,q=e.st==='out'?1-max(0,e.k)/.34:e.st==='hold'?1:max(0,e.k)/.5;const len=Lm*q;const nx=e.ax+cos(e.a)*len,ny=e.ay+sin(e.a)*len;
      if(e.st==='out'){let c=null;for(const s of env.strands){const k=segCross(e.ax,e.ay,nx,ny,s.ax,s.ay,s.bx,s.by);if(k&&(!c||k.t<c.t))c={s,t:k.t}}if(c){pluck(c.s,2);const t=max(c.t,.15);e.x=e.ax+cos(e.a)*len*t;e.y=e.ay+sin(e.a)*len*t;fadeUnlessGold(c.s);e.stun=3;e.held=1;A.sfx('tangle');ring(e.x,e.y,'#fff',80);return}}
      e.x=nx;e.y=ny;if(e.k<=0){if(e.st==='out'){e.st='hold';e.k=.45;G.cam.shake=6}else if(e.st==='hold'){e.st='back';e.k=.5}else{e.st=0;e.cd=.9-rage*.5}}}
    if(e.st!=='out'&&e.st!=='hold')d=99}
  else if(e.kind==='nymphq'){
    if(e.st==='tel'){e.k-=dt;e.vx*=.93;e.vy*=.93;if(e.k>.2)e.a=atan2(P.ry-e.y,P.rx-e.x);if(e.k<=0){e.st='dash';e.k=1.5;const v=390+rage*90;e.vx=cos(e.a)*v;e.vy=sin(e.a)*v;A.sfx('dart')}}
    else if(e.st==='dash'){e.k-=dt;if(F(env,e.x+e.vx*.04,e.y+e.vy*.04)<12){const wall=e.x<90||e.x>W-90||e.y<90||e.y>H-90;e.vx*=-.25;e.vy*=-.25;G.cam.shake=8;if(!wall){e.stun=2.8;e.held=1;A.sfx('hammer');ring(e.x,e.y,'#cfe6ff',90);return}e.st=0;e.cd=1}else if(e.k<=0){e.st=0;e.cd=.9}}
    else{const a=e.tm*.8;toward(e,W/2+cos(a)*W*.32,H/2+sin(a)*H*.3,380,dt,130+rage*40);if(e.cd<=0){e.st='tel';e.k=.9-rage*.2;A.sfx('buzz')}}
    const nx=e.x+e.vx*dt,ny=e.y+e.vy*dt;if(F(env,nx,ny)>20||e.st==='dash'){e.x=nx;e.y=ny}else{e.x+=gradX(env,e.x,e.y)*.2;e.y+=gradY(env,e.x,e.y)*.2;e.vx*=.9;e.vy*=.9}}
  else if(e.kind==='pip'){
    if(e.st==='tel'){e.k-=dt;e.vx*=.92;e.vy*=.92;if(e.k<=0){e.st='dash';const v=430+rage*110,dx=e.tx-e.x,dy=e.ty-e.y,l=hypot(dx,dy)||1;e.vx=dx/l*v;e.vy=dy/l*v;e.k=min(1.8,l/v+.35);A.sfx('dash')}}
    else if(e.st==='dash'){e.k-=dt;for(const m of env.movers)if(m.bell&&hypot(m.pos.x-e.x,m.pos.y-e.y)<m.r+20){ringBell(m);G.cam.shake=12;e.st=0;e.stun=5.2;e.gr=0;e.vx*=-.3;e.vy=-60;G.texts.push({x:e.x,y:e.y-34,t:'BONG',l:1.4,big:1});return}
      if(e.k<=0||F(env,e.x+e.vx*.03,e.y+e.vy*.03)<16){e.st=0;e.cd=1.3-rage*.7;e.vx*=.3;e.vy*=.3}}
    else{toward(e,W/2+sin(e.tm*.6)*W*.36,H*.28+sin(e.tm*1.7)*90,460,dt,190);const s=G.sound;if(e.cd<=0&&s&&(G.t-s.t<1||e.tm%5<dt)){e.st='tel';e.k=.55;e.tx=s.x;e.ty=s.y;A.sfx('screech');ring(e.x,e.y,'#cbb8ff',90);ring(e.tx,e.ty,'#ff9d8a',30)}}
    e.x+=e.vx*dt;e.y+=e.vy*dt;if(F(env,e.x,e.y)<20&&e.st!=='dash'){e.x+=gradX(env,e.x,e.y)*.4;e.y+=gradY(env,e.x,e.y)*.4}}
  if(e.x>0)d=hypot(e.x-P.rx,e.y-P.ry);
  if(d<34&&!gone&&P.inv<=0)hurt('hit',e.x,e.y)}
function fadeUnlessGold(s){if(!s.gold)fadeStrand(s)}
// ---------- finale: a duel you win by listening ----------
const SONG=[[0,4,3],[4,1,5,2],[0,1,5,2,3]];
function hush(e,dt,d){const P=G.P,env=G.env,st=G.st;e.y=e.hy+sin(e.tm*.8)*8;if(e.asleep)return;
  if(!e.s){if(P.st==='ground'&&!P.path.length&&e.tm>4){e.s='talk';UI.say('hush',HUSH.meet,()=>{e.s='show';e.r=0;e.i=0;e.k=1;A.boss(0)})}return}
  if(e.s==='show'){e.k-=dt;if(e.k<=0){const seq=SONG[e.r];if(e.i<seq.length){const p=env.pegs[seq[e.i]];p.lit=1;ring(p.x,p.y,'#8a5a78',50);A.note([3,5,8,7,1,10][seq[e.i]],.6,'hush');e.i++;e.k=.72}else{e.s='sing';e.i=0;e.last=null;e.idle=0}}}
  else if(e.s==='sing'){const seq=SONG[e.r],n=P.n;e.idle+=dt;
    if(P.st==='ground'&&n&&n.kind===2&&n!==e.last&&!P.path.length){const want=env.pegs[seq[e.i]];
      if(n===want){e.last=n;e.i++;n.lit=1.4;A.note([3,5,8,7,1,10][n.peg],.7,'bell');ring(n.x,n.y,'#d9a648',60);e.idle=0;for(const s of env.strands)if(s.a.kind===2&&s.b.kind===2)s.gold=1;
        if(e.i>=seq.length){e.r++;A.chord();UI.flash('#fff');env.strands.forEach(s=>pluck(s,1.5,null,1));if(e.r>=SONG.length){e.s='end';UI.say('hush',HUSH.end,()=>{st.flags.sung=1;st.done=G.st.t;save();startConcert()})}else{e.s='wait';UI.say('hush',HUSH['r'+e.r],()=>{e.s='show';e.i=0;e.k=1})}}}
      else if(e.i===0||n!==env.pegs[seq[e.i-1]]){e.last=n;if(e.i>0){A.sfx('wrong');G.cam.shake=6;e.s='show';e.i=0;e.k=1.1}}}
    if(P.st==='air')e.last=null;
    if(e.idle>14){e.s='show';e.i=0;e.k=.5}}
  for(const p of env.pegs)if(p.lit>0)p.lit-=dt*1.4}
