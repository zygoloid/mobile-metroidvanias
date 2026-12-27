// ---------- Room builder DSL: signed-distance ops in tile units -> smooth contours -> walkable node graph ----------
class RB{
  constructor(W,H){this.W=W;this.H=H;this.ops=[];this.ents=[];this.wind=[];this.water=[];this.movers=[];this.pegs=[];this.ghost=[];this.decor=[];this.dark=0;this.harp=null}
  op(add,sd,m,extra){this.ops.push({add,sd,m,...extra});return this}
  static box(x,y,w,h,r){const cx=x+w/2,cy=y+h/2,hx=w/2-r,hy=h/2-r;return(px,py)=>{const qx=abs(px-cx)-hx,qy=abs(py-cy)-hy;return hypot(max(qx,0),max(qy,0))+min(max(qx,qy),0)-r}}
  static cap(x1,y1,x2,y2,r){return(px,py)=>segDist(px,py,x1,y1,x2,y2).d-r}
  c(x,y,w,h,r=.8){return this.op(0,RB.box(x,y,w,h,min(r,w/2,h/2)))}
  cc(x,y,r){return this.op(0,(a,b)=>hypot(a-x,b-y)-r)}
  cp(x1,y1,x2,y2,r){return this.op(0,RB.cap(x1,y1,x2,y2,r))}
  s(x,y,w,h,m=WOOD,r=.35){return this.op(1,RB.box(x,y,w,h,min(r,w/2,h/2)),m,{bx:[x,y,w,h]})}
  sc(x,y,r,m=WOOD){return this.op(1,(a,b)=>hypot(a-x,b-y)-r,m)}
  sp(x1,y1,x2,y2,r,m=WOOD){return this.op(1,RB.cap(x1,y1,x2,y2,r),m)}
  felt(x,y,w,h){return this.op(1,RB.box(x,y,w,h,.3),FELT,{felt:1,box:[x,y,w,h]})}
  gate(x,y,w,h,flag,solid){const b=solid||[x,y,w,h];return this.op(1,RB.box(...b,.2),GATE,{gate:flag,box:[x,y,w,h]})} // solid: the part you bump into, when deeper than the part you see
  open(m=1.5){return this.c(m,m,this.W-2*m,this.H-2*m,1.5)}
  // line one side of things in slick brass: a thin plate
  e(t,x,y,o){this.ents.push({t,x:x*T,y:y*T,...o});return this}
  up(x,y,w,h,v=260){this.wind.push({x:x*T,y:y*T,w:w*T,h:h*T,vx:0,vy:-v});return this}
  blow(x,y,w,h,vx,vy=0){this.wind.push({x:x*T,y:y*T,w:w*T,h:h*T,vx,vy});return this}
  wet(x,y,w,h){this.water.push({x:x*T,y:y*T,w:w*T,h:h*T});return this.op(1,RB.box(x,y,w,h,.05),WTOP,{water:1,under:1})}
  peg(...p){for(let i=0;i<p.length;i+=2)this.pegs.push({x:p[i]*T,y:p[i+1]*T});return this}
  strings(id,pairs,o={}){this.harp={id,...o};this.ghost=pairs;return this}
  // movers
  gear(x,y,r,w,o={}){this.movers.push({k:'gear',cx:x*T,cy:y*T,r:r*T,w,ph:0,...o});return this}
  lift(x,y,w,h,dx,dy,per,ph=0,o={}){this.movers.push({k:'lift',cx:(x+w/2)*T,cy:(y+h/2)*T,hw:w*T/2,hh:h*T/2,dx:dx*T,dy:dy*T,per,ph,...o});return this}
  slam(x,y,w,h,dy,per,ph=0){this.movers.push({k:'slam',cx:(x+w/2)*T,cy:(y+h/2)*T,hw:w*T/2,hh:h*T/2,dy:dy*T,per,ph});return this}
  key(x,y,w,h,n,o={}){this.movers.push({k:'key',cx:(x+w/2)*T,cy:(y+h/2)*T,hw:w*T/2,hh:h*T/2,n,dip:0,...o});return this}
  pend(x,y,len,r,amp,per,ph=0,o={}){this.movers.push({k:'pend',px:x*T,py:y*T,len:len*T,r:r*T,amp,per,ph,...o});return this}
}
const DOOR=4;
function buildEnv(room,st){ // st:{ab:{},flags:{}}
  const b=new RB(room.w,room.h);room.f(b);if(EXTRA[room.id])EXTRA[room.id](b);
  const W=room.w*T,H=room.h*T,nx=room.w*3+1,ny=room.h*3+1;
  const f=new Float32Array(nx*ny).fill(-99),mt=new Uint8Array(nx*ny).fill(WOOD);
  for(const d of room.doors){ // carve channels last
    const o=d.o; if(d.side==='l')b.c(-1,o,4.2,d.s,.5);else if(d.side==='r')b.c(room.w-3.2,o,4.2,d.s,.5);
    else if(d.side==='u')b.c(o,-1,d.s,4.2,.5);else b.c(o,room.h-3.2,d.s,4.2,.5);
    if(d.felt)b.felt(...(d.side==='l'?[-.5,o-.3,1.9,d.s+.6]:d.side==='r'?[room.w-1.4,o-.3,1.9,d.s+.6]:d.side==='u'?[o-.3,-.5,d.s+.6,1.9]:[o-.3,room.h-1.4,d.s+.6,1.9]));
    if(d.gate)b.gate(...(d.side==='l'?[1.4,o-.3,.8,d.s+.6]:d.side==='r'?[room.w-2.2,o-.3,.8,d.s+.6]:d.side==='u'?[o-.3,1.4,d.s+.6,.8]:[o-.3,room.h-2.2,d.s+.6,.8]),d.gate,d.side==='l'?[-3,o-.6,5.2,d.s+1.2]:d.side==='r'?[room.w-2.2,o-.6,5.2,d.s+1.2]:d.side==='u'?[o-.6,-3,d.s+1.2,5.2]:[o-.6,room.h-2.2,d.s+1.2,5.2]);
  }
  const felts=[],gates=[];
  for(const op of b.ops){
    if(op.felt){felts.push(op);if(st.ab.burrow)continue}
    if(op.gate){if(st.flags[op.gate])continue;gates.push(op)}
    if(op.water&&st.ab.bell)continue;
    const sd=op.sd;
    for(let j=0,k=0;j<ny;j++)for(let i=0;i<nx;i++,k++){
      const d=sd(i/3,j/3)*T;
      if(op.add){ if(op.under&&f[k]<0)continue; if(d<5)mt[k]=op.m; if(d<f[k])f[k]=d }
      else if(-d>f[k])f[k]=-d;
    }
  }
  const th=NOTHORN.has(room.id)?0:THORN[room.rg]||0;
  if(th){const r=rng(hashStr(room.id)+5),at=(x,y)=>f[clamp(round(y*3),0,ny-1)*nx+clamp(round(x*3),0,nx-1)],put=(x,y,w,h)=>{const sd=RB.box(x,y,w,h,.3);for(let j=max(0,floor((y-1)*3));j<min(ny,(y+h+1)*3);j++)for(let i=max(0,floor((x-1)*3));i<min(nx,(x+w+1)*3);i++){const k=j*nx+i,d=sd(i/3,j/3)*T;if(d<5&&f[k]>-14)mt[k]=NEEDLE;if(d<f[k])f[k]=d}};
    const far=(x,y,m)=>room.doors.every(d=>{const[px,py]=doorPos(room,d);return hypot(px/T-x,py/T-y)>m})&&b.ents.every(e=>hypot(e.x/T-x,e.y/T-y)>3.4)&&b.pegs.every(e=>hypot(e.x/T-x,e.y/T-y)>3);
    for(const X of[1.4,room.w-1.4])for(let y=5+r(4);y<room.h-6;y+=r(5.5,9.5)){const q=X<9?X+1.7:X-1.7;if(r()<th*1.5&&at(q,y)>18&&at(q,y-1.6)>14&&at(q,y+1.6)>14&&at(X<9?.8:room.w-.8,y)<0&&far(X,y,4.6)&&!b.water.some(w=>y*T>w.y-40))put(X-.55,y-1.2,1.1,2.4)}
    for(let x=6+r(4);x<room.w-6;x+=r(6,10))if(r()<th*1.4&&at(x,3.4)>18&&at(x,.8)<0&&at(x-1.5,3)>10&&at(x+1.5,3)>10&&far(x,1.4,4.6)&&!b.water.some(w=>w.y<T*3))put(x-1.3,.9,2.6,1.1)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)if(i<1||j<1||i>=nx-1||j>=ny-1)f[j*nx+i]=min(f[j*nx+i],-4);
  const env={room,b,W,H,nx,ny,f,mt,nodes:[],loops:[],strands:[],pegs:[],wind:b.wind,water:st.ab.bell?b.water:[],waterVis:b.water,movers:b.movers,felts,gates,gd:1,ab:st.ab,time:0,hash:new Map(),lite:{}};
  // marching squares
  const HV=nx*ny,next=new Map(),pt=id=>{const v=id>=HV,k=v?id-HV:id,i=k%nx,j=(k/nx)|0,a=f[k],c=f[v?k+nx:k+1],t=a/(a-c);return v?[i*CS,(j+t)*CS]:[(i+t)*CS,j*CS]};
  for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    const k=j*nx+i,a=f[k]<0,B=f[k+1]<0,c=f[k+nx+1]<0,d=f[k+nx]<0; if(a===B&&B===c&&c===d)continue;
    const t=k,r=HV+k+1,bo=k+nx,l=HV+k;
    if(a&&c&&!B&&!d){next.set(l,t);next.set(r,bo);continue}
    if(B&&d&&!a&&!c){next.set(t,r);next.set(bo,l);continue}
    let I,O; if(a!==B)a?O=t:I=t; if(B!==c)B?O=r:I=r; if(c!==d)c?O=bo:I=bo; if(d!==a)d?O=l:I=l;
    next.set(I,O);
  }
  const seen=new Set();
  for(const s of next.keys()){ if(seen.has(s))continue;
    const pts=[];let e=s;do{seen.add(e);pts.push(pt(e));e=next.get(e)}while(e!==undefined&&e!==s&&!seen.has(e));
    let L=0;const cum=[0];for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];L+=hypot(p[0]-q[0],p[1]-q[1]);cum.push(L)}
    if(L<30)continue; const n=max(4,round(L/10)),loop=[];let j=0;
    for(let i=0;i<n;i++){const s=L*i/n;while(cum[j+1]<s)j++;const p=pts[j],q=pts[(j+1)%pts.length],t=(s-cum[j])/(cum[j+1]-cum[j]||1);
      loop.push({x:lerp(p[0],q[0],t),y:lerp(p[1],q[1],t),links:[],kind:0,loop:env.loops.length})}
    for(let i=0;i<n;i++){const a=loop[i];a.prev=loop[(i+n-1)%n];a.next=loop[(i+1)%n]}
    for(const a of loop){let gx=gradX(env,a.x,a.y),gy=gradY(env,a.x,a.y),l=hypot(gx,gy)||1;a.nx=gx/l;a.ny=gy/l;a.mat=matAt(env,a.x-a.nx*5,a.y-a.ny*5)}
    env.loops.push(loop);for(const a of loop){env.nodes.push(a);const h=(a.x>>5)+(a.y>>5)*4096;let q=env.hash.get(h);q?q.push(a):env.hash.set(h,[a])}
  }
  // needles never grow around a doorway: wherever you come in, there is honest wood under you
  for(const d of room.doors){const[px,py]=doorPos(room,d);for(const n of env.nodes)if(n.mat===NEEDLE&&abs(n.x-px)<4.7*T&&abs(n.y-py)<4.7*T)n.mat=WOOD}
  // a polished lip beside needles is part of the pit, not a place to stand
  {const nn=env.nodes.filter(n=>n.mat===NEEDLE);for(const n of env.nodes)if(n.mat===SLICK&&n.ny<-.2&&nn.some(q=>abs(q.x-n.x)<24&&abs(q.y-n.y)<24))n.lip=1;for(const n of env.nodes)if(n.lip)n.mat=NEEDLE}
  for(const p of b.pegs){const n={x:p.x,y:p.y,nx:0,ny:-1,links:[],kind:2,mat:WOOD,peg:env.pegs.length};env.pegs.push(n);env.nodes.push(n)}
  for(const m of env.movers){m.nodes=[];const add=(lx,ly,nx,ny)=>m.nodes.push({lx,ly,lnx:nx,lny:ny,x:0,y:0,nx,ny,links:[],kind:3,mover:m,mat:m.mat||WOOD});
    if(m.r){const n=round(TAU*m.r/10);for(let i=0;i<n;i++){const a=i/n*TAU;add(cos(a)*m.r,sin(a)*m.r,cos(a),sin(a))}}
    else if(m.k==='key'){for(let x=-m.hw+4;x<m.hw;x+=8)add(x,-m.hh,0,-1)}
    else{const w=m.hw,h=m.hh;for(let x=-w+3;x<w-3;x+=10)add(x,-h,0,-1);add(w-2,-h+2,.7,-.7);for(let y=-h+6;y<h-6;y+=10)add(w,y,1,0);add(w-2,h-2,.7,.7);for(let x=w-6;x>-w+6;x-=10)add(x,h,0,1);add(-w+2,h-2,-.7,.7);for(let y=h-6;y>-h+6;y-=10)add(-w,y,-1,0);add(-w+2,-h+2,-.7,-.7)}
    const n=m.nodes.length;const ring=m.k!=='key';m.nodes.forEach((a,i)=>{a.prev=m.nodes[i-1]||(ring?m.nodes[n-1]:null);a.next=m.nodes[i+1]||(ring?m.nodes[0]:null);env.nodes.push(a)});}
  {const K=env.movers.filter(m=>m.k==='key'),ln=(a,b)=>{a.links.push(b);b.links.push(a)};updMovers(env);
    // floor hidden behind a key is not a place: taps on a key's face must mean its top
    if(K.length)for(const n of env.nodes)if(n.kind===0&&K.some(m=>abs(n.x-m.cx)<m.hw+10&&n.y>m.cy-m.hh+8))n.buried=1;K.forEach((m,i)=>{const a=m.nodes[0],z=m.nodes[m.nodes.length-1],q=K[i+1];if(q)ln(z,q.nodes[0]);else{const s=nearNode(env,z.x,z.y,46);if(s)ln(z,s)}if(!i){const s=nearNode(env,a.x,a.y,46);if(s)ln(a,s)}})}
  for(const n of env.nodes)if(n.kind===0)n.door=doorAt(room,n.x+n.nx*8,n.y+n.ny*8,1.1);
  updMovers(env);reid(env);return env;
}
const reid=env=>{env.nodes.forEach((n,i)=>n.id=i);env.n=env.nodes.length};
function F(env,x,y){const nx=env.nx,fx=clamp(x/CS,0,nx-1.001),fy=clamp(y/CS,0,env.ny-1.001),i=fx|0,j=fy|0,u=fx-i,v=fy-j,k=j*nx+i,f=env.f;
  return(f[k]*(1-u)+f[k+1]*u)*(1-v)+(f[k+nx]*(1-u)+f[k+nx+1]*u)*v}
const gradX=(e,x,y)=>F(e,x+4,y)-F(e,x-4,y),gradY=(e,x,y)=>F(e,x,y+4)-F(e,x,y-4);
function matAt(env,x,y){const i=clamp(round(x/CS),0,env.nx-1),j=clamp(round(y/CS),0,env.ny-1);return env.mt[j*env.nx+i]}
function nearNode(env,x,y,r=26,ok){let best=null,bd=r;const cx=x>>5,cy=y>>5,R=ceil(r/32);
  for(let j=cy-R;j<=cy+R;j++)for(let i=cx-R;i<=cx+R;i++){const q=env.hash.get(i+j*4096);if(q)for(const n of q){const d=hypot(n.x-x,n.y-y);if(d<bd&&(!ok||ok(n))){bd=d;best=n}}}
  return best}
function cling(env,n){const m=n.mat;if(n.buried)return false;if(n.kind===3&&n.mover.k!=='key'&&F(env,n.x+n.nx*8,n.y+n.ny*8)<-1)return false;if(m===NEEDLE)return false;if(m===WOOD||m===FELT||n.kind===1||n.kind===2)return true;
  if(env.ab.grip&&m!==WTOP&&m!==GATE)return true;return n.ny*env.gd<-.72}
const anchorable=n=>n&&n.kind!==3&&(n.mat===WOOD||n.mat===FELT);
function ray(env,x,y,dx,dy,R){let t=6;while(t<R){const d=F(env,x+dx*t,y+dy*t);if(d<.8)return t;t+=max(2.5,d*.8)}return 0}
function los(env,ax,ay,bx,by,pad=12){const L=hypot(bx-ax,by-ay);if(L<pad*2)return true;const dx=(bx-ax)/L,dy=(by-ay)/L;for(let t=pad;t<L-pad;t+=5)if(F(env,ax+dx*t,ay+dy*t)<0)return false;return true}
// movers are pure functions of time (keys excepted) so aim previews can look into the future
function moverAt(m,t,o){o=o||{};o.a=0;o.x=m.cx;o.y=m.cy;
  if(m.k==='gear')o.a=m.w*t+m.ph;
  else if(m.k==='lift'){const k=.5-.5*cos(TAU*(t/m.per+m.ph));o.x+=m.dx*k;o.y+=m.dy*k}
  else if(m.k==='slam'){const u=((t/m.per+m.ph)%1+1)%1,k=u<.55?0:u<.6?pow((u-.55)/.05,2):u<.75?1:1-ease((u-.75)/.25);o.y+=m.dy*k;o.fall=u>.53&&u<.61;o.warn=u>.42&&u<=.55}
  else if(m.k==='key')o.y+=m.dip*T*.9;
  else if(m.k==='pend'){const a=m.amp*sin(TAU*(t/m.per+m.ph));o.x=m.px+sin(a)*m.len;o.y=m.py+cos(a)*m.len;o.a=-a}
  return o}
function updMovers(env){for(const m of env.movers){const p=moverAt(m,env.time,m.pos=m.pos||{}),c=cos(p.a),s=sin(p.a);for(const n of m.nodes){n.x=p.x+n.lx*c-n.ly*s;n.y=p.y+n.lx*s+n.ly*c;n.nx=n.lnx*c-n.lny*s;n.ny=n.lnx*s+n.lny*c}}}
const _o={};
function moverHit(env,m,x,y,t){const p=moverAt(m,t,_o);const dx=x-p.x,dy=y-p.y;if(m.r)return hypot(dx,dy)-m.r;const qx=abs(dx)-m.hw,qy=abs(dy)-m.hh;return hypot(max(qx,0),max(qy,0))+min(max(qx,qy),0)}
// ---------- one shared flight step: the game, the aim preview and the offline reachability solver all call this ----------
const inZone=(z,x,y)=>x>z.x&&x<z.x+z.w&&y>z.y&&y<z.y+z.h;
function airStep(p,env,dt){
  let g=G0*env.gd,wz=null,wet=null;
  for(const w of env.wind)if(inZone(w,p.x,p.y)){wz=w;break}
  for(const w of env.water)if(inZone(w,p.x,p.y)){wet=w;break}
  p.wet=wet;p.windy=wz&&env.ab.balloon&&!wet?wz:null;
  if(wet){p.vx*=1-2.4*dt;p.vy*=1-2.4*dt;p.vy+=g*.045*dt;
    if(p.swim){p.vx+=p.swim.x*620*dt;p.vy+=p.swim.y*620*dt}}
  else if(p.windy){const k=wz.vx?3.2:3.6;p.vx+=((wz.vx+(p.steer||0)*170)-p.vx)*k*dt;if(wz.vy)p.vy+=(wz.vy-p.vy)*k*dt;else{p.vy+=((p.steerY||0)*150+20*env.gd-p.vy)*k*dt}}
  else p.vy+=g*dt;
  const sp=hypot(p.vx,p.vy);if(sp>700){p.vx*=700/sp;p.vy*=700/sp}
  const ox=p.x,oy=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;p.t+=dt;
  if(p.rope){const r=p.rope;r.L=max(46,r.L-55*dt);const dx=p.x-r.x,dy=p.y-r.y,d=hypot(dx,dy);if(d>r.L){const ux=dx/d,uy=dy/d;p.x=r.x+ux*r.L;p.y=r.y+uy*r.L;const vr=p.vx*ux+p.vy*uy;if(vr>0){p.vx-=vr*ux;p.vy-=vr*uy}}}
  // pegs
  for(const q of env.pegs){const d=hypot(q.x-p.x,q.y-p.y);if(p.skip===q){if(d>26)p.skip=null;continue}if(d<17&&!p.rope)return{t:'land',n:q}}
  // solids
  const d=F(env,p.x,p.y);
  if(d<1){const n=nearNode(env,p.x,p.y,40);
    if(n){if(n.mat===NEEDLE)return{t:'hurt',n};
      if(!wet&&cling(env,n))return{t:'land',n};
      p.x+=n.nx*(1.5-d);p.y+=n.ny*(1.5-d);const vn=p.vx*n.nx+p.vy*n.ny;if(vn<0){p.vx-=vn*n.nx*1.1;p.vy-=vn*n.ny*1.1}p.slip=.12;
      if(!wet){p.stuck=(hypot(p.x-(p.sx||0),p.y-(p.sy||0))<14)?(p.stuck||0)+dt:0;if(!p.stuck){p.sx=p.x;p.sy=p.y}if(p.stuck>.35)return nearNode(env,p.x,p.y,46,q=>q.mat===NEEDLE)?{t:'hurt',n}:{t:'land',n}}}
    else{p.x=ox;p.y=oy;p.vx*=-.3;p.vy*=-.3}}
  for(const m of env.movers)if(p.skipM!==m||p.t>.12){const h=moverHit(env,m,p.x,p.y,env.time+p.t);if(h<1){let b=null,bd=1e9;const mp=moverAt(m,env.time+p.t),c=cos(mp.a),s=sin(mp.a);
      for(const n of m.nodes){const X=mp.x+n.lx*c-n.ly*s,Y=mp.y+n.lx*s+n.ly*c,e=hypot(X-p.x,Y-p.y);if(e<bd){bd=e;b=n}}
      const bnx=b.lnx*c-b.lny*s,bny=b.lnx*s+b.lny*c;
      if(m.k==='slam'&&mp.fall&&bny>.5)return{t:'hurt',n:b};
      if(m.mat!==SLICK||env.ab.grip||bny*env.gd<-.72)return{t:'land',n:b};
      p.x+=bnx*(1.5-h);p.y+=bny*(1.5-h);const vn=p.vx*bnx+p.vy*bny;if(vn<0){p.vx-=vn*bnx*1.4;p.vy-=vn*bny*1.4}}}
  // threads are one-way: rise through, fall onto
  if(p.vy*env.gd>0&&!p.rope&&!wet&&!p.windy&&!p.thru)for(const s of env.strands){if(p.skipS===s&&p.t<.25)continue;const c=segCross(ox,oy,p.x,p.y,s.ax,s.ay,s.bx,s.by);if(c&&c.u>.03&&c.u<.97){let pg=0;for(const e of[s.a,s.b])if(e.kind===2&&hypot(e.x-p.x,e.y-p.y)<26){pg=e===p.skip?1:e}if(pg===1)continue;if(pg)return{t:'land',n:pg};const n=s.nodes[clamp(round(c.u*(s.nodes.length-1)),0,s.nodes.length-1)];return{t:'land',n,s}}}
  return null}
// leaving a peg that still wants a string: old threads let you by, so peg-to-peg is never fouled by your own web
const wantsString=(env,q)=>q.kind===2&&(env.room&&env.room.id==='s3'||env.b.ghost.some(([a,b])=>(a===q.peg||b===q.peg)&&!env.strands.some(s=>s.gold&&(s.a.peg===a&&s.b.peg===b||s.a.peg===b&&s.b.peg===a))));
function launch(env,n,dx,dy,pow){ // build a flight from standing on node n
  let nx=n.nx,ny=n.ny;const x=n.x+nx*9,y=n.y+ny*9;
  if(n.kind!==1&&n.kind!==2){const vn=dx*nx+dy*ny;if(vn<.12){const tx=-ny,ty=nx,s=sign(dx*tx+dy*ty)||1;dx=tx*s*.985+nx*.17;dy=ty*s*.985+ny*.17}}
  const v=VMAX*pow;const free=n.kind===1||n.kind===2;
  return{x:free?n.x:x,y:free?n.y:y,vx:dx*v,vy:dy*v,t:0,skip:n.kind===2?n:null,skipS:n.kind===1?n.s:null,skipM:n.mover||null,thru:wantsString(env,n)}}
// ---------- strands ----------
function addStrand(env,a,b,o={}){ // a,b nodes
  const ax=a.x,ay=a.y,bx=b.x,by=b.y,L=hypot(bx-ax,by-ay),k=max(2,round(L/10));
  const s={ax,ay,bx,by,L,a,b,nodes:[],amp:0,ph:0,age:0,born:env.time,gold:0,...o};
  let px=-(by-ay)/L,py=(bx-ax)/L;if(py>0){px=-px;py=-py}s.px=px;s.py=py;
  for(let i=0;i<=k;i++){const t=i/k;s.nodes.push({x:lerp(ax,bx,t),y:lerp(ay,by,t),nx:px,ny:py,links:[],kind:1,mat:WOOD,s,u:t})}
  s.nodes.forEach((n,i)=>{n.prev=s.nodes[i-1]||null;n.next=s.nodes[i+1]||null});
  const ln=(p,q)=>{p.links.push(q);q.links.push(p)};ln(s.nodes[0],a);ln(s.nodes[k],b);
  for(const q of env.strands)if(q.a!==a&&q.b!==b&&q.a!==b&&q.b!==a&&q!==a.s&&q!==b.s){const c=segCross(ax,ay,bx,by,q.ax,q.ay,q.bx,q.by);if(c)ln(s.nodes[round(c.t*k)],q.nodes[round(c.u*(q.nodes.length-1))])}
  env.strands.push(s);for(const n of s.nodes)env.nodes.push(n);reid(env);return s}
function dropStrand(env,s){const dead=[s];for(let i=0;i<dead.length;i++)for(const q of env.strands)if(!dead.includes(q)&&(q.a.s===dead[i]||q.b.s===dead[i]))dead.push(q);
  const set=new Set();dead.forEach(d=>d.nodes.forEach(n=>set.add(n)));
  env.strands=env.strands.filter(q=>!dead.includes(q));env.nodes=env.nodes.filter(n=>!set.has(n));
  for(const n of set)for(const l of n.links)l.links=l.links.filter(q=>q!==n);reid(env);return dead}
const nbrs=(env,n,out)=>{out.length=0;if(n.prev&&cling(env,n.prev))out.push(n.prev);if(n.next&&cling(env,n.next))out.push(n.next);for(const l of n.links)if(cling(env,l))out.push(l);return out};
// Dijkstra over the whole reachable graph, returns path to the best node for (tx,ty)
function pathTo(env,from,tx,ty){const N=env.n,D=new Float64Array(N).fill(1e9),P=new Int32Array(N).fill(-1),hp=[],nb=[];
  const push=(i,d)=>{let k=hp.length;hp.push([d,i]);while(k){const p=(k-1)>>1;if(hp[p][0]<=hp[k][0])break;[hp[p],hp[k]]=[hp[k],hp[p]];k=p}};
  const pop=()=>{const r=hp[0],l=hp.pop();if(hp.length){hp[0]=l;let k=0;for(;;){let c=2*k+1;if(c>=hp.length)break;if(c+1<hp.length&&hp[c+1][0]<hp[c][0])c++;if(hp[c][0]>=hp[k][0])break;[hp[c],hp[k]]=[hp[k],hp[c]];k=c}}return r};
  const want=doorAt(env.room,tx,ty,1.8);D[from.id]=0;push(from.id,0);let best=from,bs=hypot(from.x-tx,from.y-ty);
  while(hp.length){const[d,i]=pop();if(d>D[i])continue;const n=env.nodes[i],s=hypot(n.x-tx,n.y-ty)+min(d,900)*.012-(n.kind===2?6:0);if(s<bs){bs=s;best=n}
    for(const q of nbrs(env,n,nb)){const e=d+hypot(q.x-n.x,q.y-n.y)*(q.kind===1?.6:1);if(q.door&&!n.door&&q.door!==want)continue;if(e<D[q.id]){D[q.id]=e;P[q.id]=i;push(q.id,e)}}}
  const path=[];let k=best.id;while(k!==from.id&&k>=0){path.push(env.nodes[k]);k=P[k]}path.reverse();return{path,best,miss:hypot(best.x-tx,best.y-ty)}}
