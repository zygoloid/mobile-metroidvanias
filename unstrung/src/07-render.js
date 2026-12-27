// ---------- Rendering: static scenery is baked per room, only things that move are drawn per frame ----------
const PAL={
 case:{a:'#1a2140',b:'#4a3352',glow:'#ffcf8a',solid:'#130e1c',solid2:'#241a30',rim:'#e0a570',slick:['#a87a34','#ffe0a0'],far:'#2b2c52',mid:'#1d1a36'},
 hub:{a:'#2a1238',b:'#8a3b4f',glow:'#ffb877',solid:'#170a1c',solid2:'#321a34',rim:'#ffc48e',slick:['#b07c30','#ffe6ac'],far:'#4a2148',mid:'#2e1433'},
 piano:{a:'#31101f',b:'#8a2f35',glow:'#ffd9b0',solid:'#14070d',solid2:'#32141c',rim:'#f6e2c4',slick:['#a87a34','#ffe0a0'],far:'#561b2b',mid:'#34101c'},
 organ:{a:'#0a2a33',b:'#2c7a72',glow:'#d6ffe9',solid:'#05151a',solid2:'#0f3038',rim:'#a9ecd8',slick:['#a08038','#fff0b4'],far:'#145056',mid:'#0c343c'},
 clock:{a:'#33200a',b:'#b0701e',glow:'#ffe6a0',solid:'#160d04',solid2:'#38240c',rim:'#ffd884',slick:['#b8862e','#fff0b8'],far:'#6e4614',mid:'#40280b'},
 cistern:{a:'#0b1446',b:'#3764ad',glow:'#bfe4ff',solid:'#060a22',solid2:'#152354',rim:'#a8d4ff',slick:['#5a86c8','#e8f6ff'],far:'#1d3580',mid:'#101f56'},
 belfry:{a:'#141735',b:'#7a6fa8',glow:'#eef0ff',solid:'#0b0b1c',solid2:'#23223f',rim:'#dfe0ff',slick:['#8f7a4a','#ffeec0'],far:'#3a3a70',mid:'#22224a'},
 silk:{a:'#f6efe4',b:'#d9bfc4',glow:'#ffffff',solid:'#a98d9c',solid2:'#c4aab4',rim:'#fffaf2',slick:['#c9a96a','#fff8dc'],far:'#e2d0cf',mid:'#cfb6bd',pale:1}};
let C,X,DPR=1,SC=1,QUAL=1;const BK={};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=max(1,ceil(w));c.height=max(1,ceil(h));return c};
const glowS=(()=>{const m={};return(col,r=64)=>{const k=col+r;if(m[k])return m[k];const c=mk(r*2,r*2),x=c.getContext('2d'),g=x.createRadialGradient(r,r,0,r,r,r);g.addColorStop(0,col);g.addColorStop(.35,hexA(col,.35));g.addColorStop(1,hexA(col,0));x.fillStyle=g;x.fillRect(0,0,r*2,r*2);return m[k]=c}})();
function hexA(h,a){if(h[0]!=='#')return h;const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`}
function resize(){const w=innerWidth,h=innerHeight,cw=min(w,h*.64);DPR=min(devicePixelRatio||1,2)*QUAL;C.style.width=cw+'px';C.style.height=h+'px';C.style.left=(w-cw)/2+'px';C.width=round(cw*DPR);C.height=round(h*DPR);G.cssW=cw;G.cssH=h;G.ox=(w-cw)/2;G.vw=400;SC=cw/G.vw;G.vh=h/SC;document.documentElement.style.setProperty('--w',cw+'px');if(G.env)R_bake(G.env)}
// ----- backdrop motifs -----
function gearPath(x,cx,cy,r,n,d,a0=0){x.beginPath();for(let i=0;i<n;i++){const a=a0+i/n*TAU,s=TAU/n;x.lineTo(cx+cos(a)*r,cy+sin(a)*r);x.lineTo(cx+cos(a+s*.22)*(r+d),cy+sin(a+s*.22)*(r+d));x.lineTo(cx+cos(a+s*.5)*(r+d),cy+sin(a+s*.5)*(r+d));x.lineTo(cx+cos(a+s*.72)*r,cy+sin(a+s*.72)*r)}x.closePath()}
function bellPath(x,cx,cy,r){x.beginPath();x.moveTo(cx-r*.22,cy-r);x.quadraticCurveTo(cx-r*.75,cy-r*.8,cx-r*.72,cy);x.quadraticCurveTo(cx-r*.72,cy+r*.55,cx-r*1.08,cy+r*.86);x.lineTo(cx+r*1.08,cy+r*.86);x.quadraticCurveTo(cx+r*.72,cy+r*.55,cx+r*.72,cy);x.quadraticCurveTo(cx+r*.75,cy-r*.8,cx+r*.22,cy-r);x.closePath()}
function motif(x,rg,w,h,r,p,near){x.lineCap='round';const c=near?p.mid:p.far;x.fillStyle=c;x.strokeStyle=c;
  if(rg==='piano'){for(let i=0;i<26;i++){x.lineWidth=near?2:1+i*.1;x.globalAlpha=.8;x.beginPath();const u=i*w/18-w*.2;x.moveTo(u,0);x.lineTo(u+h*.22,h);x.stroke()}
    x.globalAlpha=1;const n=ceil(w/64);for(let i=0;i<n;i++){const y=h*(near?.62:.35)+sin(i*.7)*18,X=i*64+20;x.fillRect(X+12,y,7,h*.4);x.beginPath();x.ellipse(X+15,y,20,28,0,0,TAU);x.fill();x.fillRect(X+4,y-34,22,16)}
    if(!near)for(let j=0;j*h/900<1;j++)for(let i=0;i<w/40;i++){const y=(j+1)*860-90;x.globalAlpha=.5;x.fillRect(i*42,y,38,140);if(i%7!==2&&i%7!==6){x.globalAlpha=.9;x.fillStyle=p.mid;x.fillRect(i*42+28,y-6,24,84);x.fillStyle=c}}}
  else if(rg==='organ'){let X=-10,i=0;while(X<w){const pw=r(22,near?60:44),top=h*(near?.25:.08)+abs(sin(i*.6))*h*.3;x.globalAlpha=near?.95:.8;x.beginPath();x.roundRect(X,top,pw,h,[pw/2,pw/2,0,0]);x.fill();
      x.globalAlpha=.55;x.fillStyle=p.b;x.fillRect(X+pw*.18,top+pw*.6,pw*.08,h);x.fillStyle=p.a;x.beginPath();x.moveTo(X+pw*.2,h*.7+i%3*30);x.lineTo(X+pw*.5,h*.7+i%3*30-26);x.lineTo(X+pw*.8,h*.7+i%3*30);x.lineTo(X+pw*.5,h*.7+i%3*30+9);x.fill();x.fillStyle=c;X+=pw+r(4,near?70:14);i++}}
  else if(rg==='clock'){const n=near?4:6;for(let i=0;i<n*h/800;i++){const R=r(40,near?130:190),cx=r(w),cy=r(h);x.globalAlpha=near?.95:.75;gearPath(x,cx,cy,R,round(R/7),9,r(TAU));x.arc(cx,cy,R*.78,0,TAU,true);x.fill('evenodd');x.lineWidth=R*.09;for(let k=0;k<5;k++){const a=k/5*TAU+i;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+cos(a)*R*.8,cy+sin(a)*R*.8);x.stroke()}x.beginPath();x.arc(cx,cy,R*.2,0,TAU);x.fill()}
    if(!near){x.globalAlpha=.35;x.strokeStyle=p.glow;x.lineWidth=3;x.beginPath();x.arc(w*.5,h*.4,170,0,TAU);x.stroke();for(let i=0;i<60;i++){const a=i/60*TAU,q=i%5?8:20;x.beginPath();x.moveTo(w*.5+cos(a)*168,h*.4+sin(a)*168);x.lineTo(w*.5+cos(a)*(168-q),h*.4+sin(a)*(168-q));x.stroke()}}}
  else if(rg==='cistern'){for(let i=0;i<(near?5:9)*h/800;i++){const cx=r(w),cy=r(h),R=r(40,near?90:120);x.globalAlpha=near?.55:.45;x.lineWidth=3;x.strokeStyle=near?p.far:p.b;x.beginPath();x.moveTo(cx-R,cy);x.bezierCurveTo(cx-R,cy+R*1.3,cx+R,cy+R*1.3,cx+R,cy);x.closePath();x.fill();x.stroke();x.beginPath();x.ellipse(cx,cy,R,R*.2,0,0,TAU);x.stroke();x.fillRect(cx-3,cy+R,6,R*.9);x.globalAlpha=.25;x.fillStyle=p.glow;x.beginPath();x.ellipse(cx-R*.55,cy+R*.4,R*.09,R*.3,.3,0,TAU);x.fill();x.fillStyle=c}}
  else if(rg==='belfry'){x.globalAlpha=.9;for(let i=0;i<(near?3:5)*w/400;i++){const R=r(34,near?80:110),cx=r(w),cy=r(h*.15,h*.8);x.fillRect(cx-3,-10,6,cy);bellPath(x,cx,cy,R);x.fill();x.beginPath();x.arc(cx,cy+R*.95,R*.16,0,TAU);x.fill()}
    x.lineWidth=near?16:9;for(let i=0;i<w/170;i++){const X=i*170+r(40);x.beginPath();x.moveTo(X,0);x.lineTo(X+r(-120,120),h);x.stroke()}for(let j=1;j<h/300;j++){x.fillRect(0,j*300,w,near?16:9)}}
  else if(rg==='silk'){for(let i=0;i<(near?12:30)*w*h/360000;i++){const X=r(w),y=r(h),q=r(9,near?26:18);x.globalAlpha=near?.7:.8;x.lineWidth=1;x.beginPath();x.moveTo(X,0);x.lineTo(X,y);x.stroke();x.beginPath();x.ellipse(X,y,q*.55,q,r(-.2,.2),0,TAU);x.fill()}}
  else{ // case, hub: the inside of a soundbox
    x.globalAlpha=.8;for(let i=0;i<w/46;i++){x.lineWidth=r(1,4);x.beginPath();const X=i*46;x.moveTo(X,0);x.bezierCurveTo(X+r(-30,30),h*.3,X+r(-30,30),h*.6,X+r(-20,20),h);x.stroke()}
    if(!near){for(const sx of[.24,.76]){x.save();x.translate(w*sx,h*.42);if(sx>.5)x.scale(-1,1);x.globalAlpha=.55;x.fillStyle=p.b;x.beginPath();x.arc(-18,-150,20,0,TAU);x.arc(18,150,20,0,TAU);x.fill();x.lineWidth=17;x.strokeStyle=p.b;x.beginPath();x.moveTo(0,-148);x.bezierCurveTo(-40,-60,40,60,0,148);x.stroke();x.restore()}}
    else{x.globalAlpha=.9;for(let j=0;j<h/260;j++){x.fillRect(0,j*260+90,w,12)}}}
  x.globalAlpha=1}
function bakeLayer(w,h,s,fn){const c=mk(w*s,h*s),x=c.getContext('2d');x.scale(s,s);fn(x,w,h);return c}
function R_bake(env){if(typeof document==='undefined')return;const room=env.room,rg=room.rg,p=PAL[rg],W=env.W,H=env.H,b=env.b,hs=hashStr(room.id);
  const same=BK.room===room.id&&BK.sc===SC*DPR;
  if(!same){const lay=(q)=>[G.vw+max(0,W-G.vw)*q+4,G.vh+max(0,H-G.vh)*q+4];
    BK.far=bakeLayer(...lay(.25),.34,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,p.a);g.addColorStop(1,p.b);x.fillStyle=g;x.fillRect(0,0,w,h);
      if(b.sky){x.fillStyle='#fff';const r=rng(5);for(let i=0;i<160;i++){x.globalAlpha=r(.2,1);x.fillRect(r(w),r(h*.7),1.4,1.4)}x.globalAlpha=1;x.drawImage(glowS('#eef0ff',128),w*.12,h*.02,340,340);x.fillStyle='#fbf8ee';x.beginPath();x.arc(w*.12+170,h*.02+170,46,0,TAU);x.fill();x.fillStyle=p.mid;for(let i=0;i<w/30;i++){const q=r(30,120);x.fillRect(i*32,h-q,30,q);x.beginPath();x.moveTo(i*32-3,h-q);x.lineTo(i*32+15,h-q-24);x.lineTo(i*32+33,h-q);x.fill()}return}
      const r=rng(hs);x.globalAlpha=.55;x.drawImage(glowS(p.glow,128),w*r(.0,.5),h*r(-.05,.3),w*.9,w*.9);x.globalAlpha=1;motif(x,rg,w,h,r,p,0);
      // light shafts
      x.globalCompositeOperation=p.pale?'source-over':'lighter';for(let i=0;i<4;i++){const X=r(w),q=r(24,70);const lg=x.createLinearGradient(0,0,0,h*.95);lg.addColorStop(0,hexA(p.glow,.2));lg.addColorStop(1,hexA(p.glow,0));x.fillStyle=lg;x.beginPath();x.moveTo(X,0);x.lineTo(X+q,0);x.lineTo(X+q*2.4+h*.28,h);x.lineTo(X+h*.28,h);x.fill()}x.globalCompositeOperation='source-over'});
    BK.mid=b.sky?null:bakeLayer(...lay(.55),.5,(x,w,h)=>{x.globalAlpha=1;motif(x,rg,w,h,rng(hs+9),p,1)});}
  const s=min(SC*DPR,sqrt(9e6/(W*H)));BK.s=s;BK.sc=SC*DPR;BK.room=room.id;
  const v=(b.water.length&&!env.ab.bell)||(env.felts.length&&!env.ab.burrow)?buildEnv(room,{ab:{...env.ab,bell:1,burrow:1},flags:G.st.flags}):env;
  const c=BK.fg&&BK.fg.width===ceil(W*s)&&BK.fg.height===ceil(H*s)?BK.fg:mk(W*s,H*s),x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.scale(s,s);BK.fg=c;const r=rng(hs+3);
  for(const f of env.felts){const[fx,fy,fw,fh]=f.box.map(q=>q*T);const open=env.ab.burrow;x.globalAlpha=open?.62:1;x.fillStyle='#8f1f31';x.beginPath();x.roundRect(fx,fy,fw,fh,8);x.fill();x.lineCap='round';for(let i=0;i<fw*fh/26;i++){x.strokeStyle=pick(['#b8303f','#741627','#d14b52','#a02638']);x.lineWidth=r(1,2.2);const X=fx+r(fw),y=fy+r(fh),a=r(TAU);x.beginPath();x.moveTo(X,y);x.lineTo(X+cos(a)*7,y+sin(a)*7);x.stroke()}
    for(let i=0;i<(fw+fh)/2.4;i++){const q=r(2*(fw+fh));let X,y,nx=0,ny=0;if(q<fw){X=fx+q;y=fy;ny=-1}else if(q<2*fw){X=fx+q-fw;y=fy+fh;ny=1}else if(q<2*fw+fh){X=fx;y=fy+q-2*fw;nx=-1}else{X=fx+fw;y=fy+q-2*fw-fh;nx=1}x.strokeStyle='#d9606a';x.lineWidth=1.3;x.beginPath();x.moveTo(X,y);x.lineTo(X+nx*5+r(-3,3),y+ny*5+r(-3,3));x.stroke()}x.globalAlpha=1}
  // floating shelves hang from something; exits leak the light of the room beyond
  const up=(X,y,d)=>{let t=8;while(t<520){const q=F(env,X,y+d*t);if(q<1)return t;t+=max(4,q*.8)}return 0};
  for(const op of b.ops){const B=op.bx;if(!B||op.m===NEEDLE||B[3]>2||B[2]>11||B[2]<2.4)continue;const X0=B[0]*T,y=B[1]*T,w=B[2]*T;if(F(env,X0-10,y+B[3]*12)<0||F(env,X0+w+10,y+B[3]*12)<0)continue;for(const q of[.16,.84]){const X=X0+w*q,t=up(X,y-4,-1);if(!t)continue;x.strokeStyle=p.solid2;x.lineWidth=3.4;x.globalAlpha=.75;x.beginPath();x.moveTo(X,y+4);x.lineTo(X,y-4-t);x.stroke();x.strokeStyle=hexA(p.rim,.22);x.lineWidth=1;x.beginPath();x.moveTo(X-1.2,y+4);x.lineTo(X-1.2,y-4-t);x.stroke();x.fillStyle=p.solid2;x.beginPath();x.arc(X,y+1,4,0,TAU);x.fill()}x.globalAlpha=1}
  for(const d of room.doors){const dx=d.side==='l'?-6:d.side==='r'?W+6:(d.o+d.s/2)*T,dy=d.side==='u'?-6:d.side==='d'?H+6:(d.o+d.s/2)*T,R=130;x.globalAlpha=p.pale?.5:.62;x.drawImage(glowS(PAL[ROOMS[d.to].rg].glow),dx-R,dy-R,R*2,R*2);x.globalAlpha=1}
  const path=new Path2D();path.rect(-20,-20,W+40,H+40);const smooth=(P,L)=>{const n=L.length;P.moveTo((L[0].x+L[1].x)/2,(L[0].y+L[1].y)/2);for(let i=1;i<=n;i++){const a=L[i%n],b=L[(i+1)%n];P.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)}P.closePath()};for(const L of v.loops)smooth(path,L);
  x.save();const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,p.solid2);g.addColorStop(.5,p.solid);g.addColorStop(1,p.solid);x.fillStyle=g;x.fill(path,'evenodd');x.clip(path,'evenodd');
  // interior texture
  x.lineCap='round';if(rg==='piano'||rg==='case'||rg==='hub'||rg==='belfry'||rg==='silk'){x.strokeStyle=p.rim;for(let i=0;i<W*H/3400;i++){x.globalAlpha=r(.02,.09);x.lineWidth=r(.6,1.6);const X=r(W),y=r(H),l=r(20,90),q=r(-6,6);x.beginPath();x.moveTo(X,y);x.quadraticCurveTo(X+l/2,y+q,X+l,y);x.stroke()}for(let i=0;i<W*H/60000;i++){const X=r(W),y=r(H);for(let k=1;k<4;k++){x.globalAlpha=.07;x.beginPath();x.ellipse(X,y,k*7,k*3,0,0,TAU);x.stroke()}}}
  else if(rg==='clock'){x.strokeStyle=p.rim;for(let i=0;i<W*H/26000;i++){x.globalAlpha=r(.04,.12);x.lineWidth=1.4;const R=r(10,34);gearPath(x,r(W),r(H),R,round(R/3),4,r(6));x.stroke()}}
  else if(rg==='organ'){x.strokeStyle=p.rim;for(let X=0;X<W;X+=r(14,30)){x.globalAlpha=r(.03,.1);x.lineWidth=r(1,4);x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke()}}
  else{x.strokeStyle=p.rim;for(let i=0;i<W*H/5200;i++){x.globalAlpha=r(.03,.12);x.lineWidth=1;x.beginPath();x.arc(r(W),r(H),r(2,14),0,TAU);x.stroke()}}
  x.globalAlpha=1;x.lineJoin='round';const edges=new Path2D();for(const L of v.loops)smooth(edges,L);
  x.strokeStyle=p.solid2;for(const[w,a]of[[46,.35],[28,.4],[14,.5]]){x.lineWidth=w;x.globalAlpha=a;x.stroke(edges)}x.globalAlpha=1;x.restore();
  // material edges
  const runs=(ok,off,cb)=>{for(const L of v.loops){let open=0,ox=0,oy=0;x.beginPath();for(let i=0;i<=L.length;i++){const n=L[i%L.length];if(ok(n)){const X=n.x-n.nx*off,y=n.y-n.ny*off;if(open){x.quadraticCurveTo(ox,oy,(ox+X)/2,(oy+y)/2)}else x.moveTo(X,y);ox=X;oy=y;open=1}else{if(open)x.lineTo(ox,oy);open=0}}if(open)x.lineTo(ox,oy);x.stroke()}};
  x.lineCap='round';x.lineJoin='round';
  x.strokeStyle=hexA(p.rim,.28);x.lineWidth=2;runs(n=>n.mat===WOOD,1);x.strokeStyle=p.rim;x.lineWidth=2.6;runs(n=>n.mat===WOOD&&n.ny<-.3,1.2);x.strokeStyle=hexA(p.rim,.18);x.lineWidth=8;runs(n=>n.mat===WOOD&&n.ny<-.5,5);
  x.strokeStyle=p.slick[0];x.lineWidth=9;runs(n=>n.mat===SLICK||n.mat===GATE,4.6);x.strokeStyle=p.slick[1];x.lineWidth=2.2;runs(n=>n.mat===SLICK||n.mat===GATE,2);x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2.4;for(const L of v.loops)for(let i=0;i<L.length;i++){const n=L[i],m=L[(i+1)%L.length];if(n.mat===SLICK&&m.mat===SLICK&&(i*7+round(n.x+n.y)/9|0)%9<2){x.beginPath();x.moveTo(n.x-n.nx*4.6,n.y-n.ny*4.6);x.lineTo(m.x-m.nx*4.6,m.y-m.ny*4.6);x.stroke()}}
  for(const op of env.gates){const[gx,gy,gw,gh]=op.box.map(q=>q*T);x.fillStyle='#2a1a08';x.beginPath();x.roundRect(gx,gy,gw,gh,5);x.fill();x.strokeStyle='#ffd98a';x.lineWidth=2;x.stroke();x.lineWidth=1.4;const n=max(1,round(max(gw,gh)/16));for(let i=0;i<=n;i++){x.beginPath();if(gw>gh){x.moveTo(gx+i*gw/n,gy);x.lineTo(gx+(n-i)*gw/n,gy+gh)}else{x.moveTo(gx,gy+i*gh/n);x.lineTo(gx+gw,gy+(n-i)*gh/n)}x.stroke()}x.drawImage(glowS('#ffcf7a'),gx+gw/2-40,gy+gh/2-40,80,80)}
  // needles
  for(const L of v.loops)for(const n of L)if(n.mat===NEEDLE){const l=r(9,17),a=r(-.35,.35),dx=n.nx*cos(a)-n.ny*sin(a),dy=n.nx*sin(a)+n.ny*cos(a);const bx=n.x-n.nx*4,by=n.y-n.ny*4;x.strokeStyle=p.pale?'#5b2f45':'#e9dcd0';x.lineWidth=2.4;x.beginPath();x.moveTo(bx,by);x.lineTo(n.x+dx*l*.55,n.y+dy*l*.55);x.stroke();x.lineWidth=1.2;x.strokeStyle='#ff5f58';x.beginPath();x.moveTo(n.x+dx*l*.5,n.y+dy*l*.5);x.lineTo(n.x+dx*l,n.y+dy*l);x.stroke()}
  // lint and tufts on ledges
  for(const L of v.loops)for(const n of L)if(n.mat===WOOD&&n.ny<-.8&&r()<.3){x.strokeStyle=hexA(p.rim,r(.25,.6));x.lineWidth=1;const k=1+(r(3)|0);for(let i=0;i<k;i++){x.beginPath();x.moveTo(n.x+r(-4,4),n.y);x.quadraticCurveTo(n.x+r(-6,6),n.y-r(3,8),n.x+r(-9,9),n.y-r(4,12));x.stroke()}}
  // etchings
  for(const e of b.ents)if((e.t==='etch'||e.t==='flipetch')&&!(e.need&&!env.ab[e.need])&&!(e.until&&env.ab[e.until])&&!(e.flag&&!G.st.flags[e.flag])){x.save();x.translate(e.x,e.y);if(e.t==='flipetch')x.rotate(PI);x.textAlign='center';x.font=`italic ${e.t==='flipetch'?19:16}px ${SERIF}`;const L=(e.txt||'').split('\n');x.fillStyle=p.pale?'rgba(80,40,60,.85)':hexA(p.glow,.8);L.forEach((l,i)=>x.fillText(l,0,i*20-(L.length-1)*10));x.restore()}
  BK.v=v}
const SERIF='"IM Fell DW Pica","Iowan Old Style",Palatino,"Palatino Linotype",Georgia,serif';
// ----- spider -----
const LOFF=[31,26,19,13,-15,-20,-28,-33];
function footAt(off){const P=G.P,n=P.n;const tx=-P.ny,ty=P.nx;let x=P.x+tx*off,y=P.y+ty*off;if(!n)return[x,y];
  if(n.kind===1){const s=n.s,u=clamp(((x-s.ax)*(s.bx-s.ax)+(y-s.ay)*(s.by-s.ay))/(s.L*s.L),0,1);return[lerp(s.ax,s.bx,u),lerp(s.ay,s.by,u)]}
  if(n.kind===2)return[n.x+off*.35,n.y+abs(off)*.3];
  if(n.kind===3){let b=n,bd=1e9;for(const q of n.mover.nodes){const d=hypot(q.x-x,q.y-y);if(d<bd){bd=d;b=q}}return[b.x,b.y]}
  const q=nearNode(G.env,x,y,30);if(q){const ax=-q.ny,ay=q.nx,k=clamp((x-q.x)*ax+(y-q.y)*ay,-6,6);return[q.x+ax*k,q.y+ay*k]}return [x-P.nx*3,y-P.ny*3]}
function initLegs(){const P=G.P;P.legs=LOFF.map(o=>{const[x,y]=P.st==='ground'?footAt(o):[P.x+o,P.y+8];return{x,y,sx:x,sy:y,tx:x,ty:y,t:1}})}
function stepLegs(dt){const P=G.P;if(!P.legs)initLegs();const run=P.st==='ground'&&P.path.length>0,lead=run?7*P.face:0;
  P.legs.forEach((l,i)=>{if(P.st==='ground'){const[x,y]=footAt(LOFF[i]+lead+(P.dance>0?sin(G.rt*14+i)*7:0)),d=hypot(x-l.x,y-l.y);if(l.t>=1&&(d>12+(i%3)*2||P.n&&P.n.kind===3||P.dance>0)){l.sx=l.x;l.sy=l.y;l.tx=x;l.ty=y;l.t=0}else if(l.t<1){l.tx=x;l.ty=y}
      if(l.t<1){l.t=min(1,l.t+dt/(run?.055:.09));const u=ease(l.t),h=sin(l.t*PI)*7;l.x=lerp(l.sx,l.tx,u)+P.nx*h;l.y=lerp(l.sy,l.ty,u)+P.ny*h;if(d>60){l.x=x;l.y=y}}}
    else{const vx=P.vx||0,vy=P.vy||0,s=hypot(vx,vy)||1,front=i<4,side=i%2?1:-1,g=G.env.gd;let tx,ty;if(P.f&&P.f.rope&&i<3){const a=atan2(P.f.rope.y-P.ry,P.f.rope.x-P.rx);tx=P.rx+cos(a)*(20+i*4);ty=P.ry+sin(a)*(20+i*4)}
      else if(P.f&&P.f.wet){const a=G.rt*7+i;tx=P.rx+LOFF[i]*.9;ty=P.ry+10*g+sin(a)*7}
      else{const ux=vx/s,uy=vy/s;const k=front?27:-29;tx=P.rx+ux*k-uy*side*(12+(i>>1)*3);ty=P.ry+uy*k+ux*side*(12+(i>>1)*3)}
      l.x=damp(l.x,tx,24,dt);l.y=damp(l.y,ty,24,dt);l.t=1}})}
function drawSpider(x){const P=G.P;if(P.st==='gone')return;const st=G.st,pale=PAL[G.room.rg].pale;let bx=P.rx,by=P.ry,nx=P.rnx,ny=P.rny;const l=hypot(nx,ny)||1;nx/=l;ny/=l;
  let dx=0,dy=0;if(P.st==='ground'&&P.n&&P.n.kind===1){const o=strandOff(P.n.s)*4*P.n.u*(1-P.n.u);dx=0;dy=o*G.env.gd}
  x.save();x.translate(dx,dy);const body=pale?'#3a2333':'#f3e7da',dark=pale?'#1d0f1a':'#7a5568',leg=pale?'#2a1624':'#e9d8cb';
  if(!pale){x.globalAlpha=.32;x.drawImage(glowS('#ffe9d0'),bx-52,by-52,104,104);x.globalAlpha=1}
  const blink=P.inv>0&&P.hurtT<=0&&floor(G.rt*16)%2;if(blink)x.globalAlpha=.45;
  const tx=-ny*P.face*(1),ty=nx*P.face;
  // legs: hit points you can count
  x.lineCap='round';x.lineJoin='round';const n=clamp(st.legs,0,8),ORD=[0,7,3,4,1,6,2,5];
  for(let pass=0;pass<2;pass++)for(let i=0;i<8;i++){if((i%2)!==pass)continue;const f=P.legs[i],alive=ORD.indexOf(i)<n;const hx=bx+tx*(LOFF[i]*.2*P.face)+0,hy=by+ty*(LOFF[i]*.2*P.face);
    if(!alive){x.strokeStyle=dark;x.lineWidth=2.4;x.beginPath();x.moveTo(hx,hy);x.lineTo(hx+(f.x-hx)*.2+nx*3,hy+(f.y-hy)*.2+ny*3);x.stroke();continue}
    const fx=f.x-(P.st==='ground'?0:0),fy=f.y,ddx=fx-hx,ddy=fy-hy,D=min(hypot(ddx,ddy),44),a=23,k=sqrt(max(0,a*a-D*D/4));let ux=-ddy,uy=ddx;const q=hypot(ux,uy)||1;ux/=q;uy/=q;if(ux*nx+uy*ny<0){ux=-ux;uy=-uy}const kx=hx+ddx/2+ux*k,ky=hy+ddy/2+uy*k;
    x.strokeStyle=pass?leg:(pale?'#53394a':'#bfa3a4');x.lineWidth=2.8;x.beginPath();x.moveTo(hx,hy);x.lineTo(kx,ky);x.stroke();x.lineWidth=1.8;x.beginPath();x.moveTo(kx,ky);x.lineTo(fx,fy);x.stroke();x.fillStyle=dark;x.beginPath();x.arc(kx,ky,1.6,0,TAU);x.fill()}
  // body frame: forward = tangent*face, up = normal
  const sq=(P.squash||0)*.22,br=1+sin(G.rt*3)*.02,bob=P.dance>0?sin(G.rt*18)*4:0;x.transform(tx,ty,-nx,-ny,bx+nx*(2+bob),by+ny*(2+bob)); // local: +x forward, +y toward surface
  x.scale(1+sq,1-sq);
  const rear=P.st==='air'?clamp(hypot(P.vx,P.vy)/900,0,.4):0;x.save();x.translate(-9.5,-1.5);x.rotate(-.18-rear*.5+(P.dance>0?-1+sin(G.rt*18)*.25:0));
  x.fillStyle=body;x.beginPath();x.ellipse(-2,0,11.5*br,9*br,0,0,TAU);x.fill();x.fillStyle=dark;x.globalAlpha*=.55;for(let i=0;i<3;i++){x.beginPath();x.ellipse(-6+i*4,-2.4,1.3,4.6-i*.8,.2,0,TAU);x.fill()}x.globalAlpha=blink?.45:1;
  if(P.dance>0&&st.met.maratus){const cs=['#ff5d8f','#ffb03a','#5de0c0','#6aa8ff'];for(let i=0;i<4;i++){x.fillStyle=cs[i];x.beginPath();x.ellipse(-4,-10,16-i*3.4,14-i*3,0,PI,TAU);x.fill()}}
  // sisters
  const S=st.sibs.length;for(let i=0;i<S;i++){const a=i*2.39996,q=sqrt(i+.5)*2.25;const jig=sin(G.rt*9+i*1.7)*.5+(P.st==='air'?-min(3,abs(P.vy)/200):0)-(P.joy>0?abs(sin(G.rt*14+i))*3:0);const X=-2+cos(a)*q*1.05,y=-5+sin(a)*q*.62+jig-(i/63)*3;x.fillStyle=pale?'#5b3a50':(i%5===0?'#ffd6b0':i%3?'#fff4e6':'#f0c6b0');x.beginPath();x.arc(X,y,2,0,TAU);x.fill();x.fillStyle='#26141f';x.fillRect(X+.5,y-.7,1,1.1)}
  if(S>=63){x.strokeStyle='#ffd27a';x.lineWidth=1.6;x.beginPath();x.moveTo(-8,-14);x.lineTo(-8,-19);x.lineTo(-5,-16);x.lineTo(-2,-20);x.lineTo(1,-16);x.lineTo(4,-19);x.lineTo(4,-14);x.closePath();x.fillStyle='#ffd27a';x.fill();x.strokeStyle='#8a5312';x.lineWidth=1;x.stroke()}
  x.restore();
  x.fillStyle=body;x.beginPath();x.ellipse(3.5,0,8,6.6,0,0,TAU);x.fill();
  // eyes: always looking where your thumb is
  P.blinkT=(P.blinkT||2)-1/60;if(P.blinkT<0)P.blinkT=rnd(1.5,5);const shut=P.blinkT<.1;x.fillStyle='#22101c';if(shut){x.fillRect(4,-2.6,7,1.2)}else{x.beginPath();x.arc(8,-1.6,3,0,TAU);x.arc(3.4,-3.4,2.1,0,TAU);x.fill();x.fillStyle='#fff';let ex=1,ey=-1;const I=G.I;if(I){const[wx,wy]=s2w(I.x,I.y),ddx=wx-bx,ddy=wy-by,q=hypot(ddx,ddy)||1;const lx=(ddx*tx+ddy*ty)/q,ly=-(ddx*nx+ddy*ny)/q;ex=lx*1.3;ey=ly*1.3}x.beginPath();x.arc(8+ex,-1.6+ey,1.15,0,TAU);x.arc(3.4+ex*.6,-3.4+ey*.6,.75,0,TAU);x.fill();x.fillStyle='#22101c';x.beginPath();x.arc(10.4,1.4,1,0,TAU);x.arc(0,-3.6,.9,0,TAU);x.fill()}
  x.restore();
  if(P.f&&P.f.wet){x.strokeStyle='rgba(220,240,255,.8)';x.lineWidth=1.6;x.fillStyle='rgba(200,230,255,.13)';x.beginPath();x.arc(bx,by,19+sin(G.rt*4)*1.2,0,TAU);x.fill();x.stroke();x.beginPath();x.arc(bx-6,by-8,4,3.6,5.2);x.stroke()}}
// ----- threads -----
function strandOff(s){const on=G.P.n&&G.P.n.s===s&&G.P.st==='ground';s.wt=damp(s.wt||0,on?7:0,12,1/60);return s.L*.018+s.wt+s.amp*sin(G.rt*(26+900/s.L))}
function drawStrand(x,s,al=1){const o=strandOff(s)*G.env.gd,mx=(s.ax+s.bx)/2,my=(s.ay+s.by)/2+o*2;x.moveTo(s.ax,s.ay);x.quadraticCurveTo(mx,my,s.bx,s.by)}
const HUES=['#ff9db0','#ffc07a','#ffe98a','#a8f0b8','#8fe3f0','#a9b8ff','#e6a8ff'],HUES2=['#b8405c','#b06a14','#8f7a10','#2f8a4c','#1f7f92','#4a58c0','#8a3fae'];
function strands(x,p){const S=G.env.strands;if(!S.length&&!G.dying.length)return;const pale=p.pale;x.lineCap='round';
  for(const gold of[0,1]){x.strokeStyle=pale?(gold?'rgba(184,120,30,.25)':'rgba(90,50,80,.16)'):gold?'rgba(255,200,110,.26)':'rgba(200,225,255,.2)';x.lineWidth=5;x.beginPath();for(const s of S)if(!!s.gold===!!gold)drawStrand(x,s);x.stroke();
    if(!gold&&G.st.sibs.length>=SIBTOTAL){x.lineWidth=2;for(let h=0;h<7;h++){x.strokeStyle=(pale?HUES2:HUES)[h];x.beginPath();for(const s of S)if(!s.gold&&(abs(round(s.ax+s.by*3))%7)===h)drawStrand(x,s);x.stroke()}continue}
    x.strokeStyle=pale?(gold?'#b5751c':'#6d4460'):gold?'#ffdf9e':'#f4f9ff';x.lineWidth=gold?2:1.5;x.beginPath();for(const s of S)if(!!s.gold===!!gold)drawStrand(x,s);x.stroke()}
  for(const s of S){if(s.glow>.08){x.globalAlpha=min(1,s.glow);x.strokeStyle=s.gold?'#fff':'#fff';x.lineWidth=2.6;x.beginPath();drawStrand(x,s);x.stroke()}}x.globalAlpha=1;
  x.fillStyle=pale?'#9a6a86':'#fff';for(const s of S){const n=s.L/46|0,o=strandOff(s)*G.env.gd;for(let i=1;i<n;i++){const u=i/n,q=4*u*(1-u)*o;const tw=.5+.5*sin(G.rt*2+i*2.1+s.ax);x.globalAlpha=.35+.6*tw;const z=1+tw*.9;x.fillRect(lerp(s.ax,s.bx,u)-z/2,lerp(s.ay,s.by,u)+q-z/2+1,z,z)}}x.globalAlpha=1;
  for(const d of G.dying){x.globalAlpha=d.t*1.6;x.strokeStyle=pale?'#6d4460':'#fff';x.lineWidth=1;x.beginPath();const k=(1-d.t*2)*40;x.moveTo(d.ax,d.ay);x.quadraticCurveTo((d.ax*3+d.bx)/4,(d.ay*3+d.by)/4+k,lerp(d.ax,d.bx,.42),lerp(d.ay,d.by,.42)+k);x.moveTo(d.bx,d.by);x.quadraticCurveTo((d.bx*3+d.ax)/4,(d.by*3+d.ay)/4+k,lerp(d.ax,d.bx,.58),lerp(d.ay,d.by,.58)+k);x.stroke()}x.globalAlpha=1}
