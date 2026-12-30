// Offline reachability solver. Random skilled rollouts through the *real* flight physics, room by room,
// carrying abilities forward. Proves the critical path exists and reports what each ability opens.
const L=require('./load')(['01-util.js','02-geom.js','03-world.js'],'return {ROOMS,buildEnv,T,G0,VMAX,airStep,launch,cling,anchorable,ray,los,F,nearNode,updMovers,doorAt,doorPos,rng,nbrs,inZone}');
const {ROOMS,buildEnv,T,VMAX,airStep,launch,cling,anchorable,ray,los,F,nearNode,updMovers,doorAt,doorPos,nbrs}=L;
const R=L.rng(+process.env.SEED||5),TAU=Math.PI*2;
const N0=+process.env.N||2500,STR=process.env.STRANDS!=='0';
const ab={},flags={},rooms={},events=[];
const st=()=>({ab,flags});
function get(id){const r=ROOMS[id];let q=rooms[id];const key=JSON.stringify([ab,flags]);if(q&&q.key===key)return q;const old=q;q=rooms[id]={key,env:buildEnv(r,st()),gds:[1],entry:old?old.entry:new Set(),got:old?old.got:new Set(),stale:true};
  q.b=q.env.b;q.reach={'1':new Set(),'-1':new Set()};q.strs={'1':[],'-1':[]};return q}
function flood(env,S,n){if(S.has(n))return 0;const st=[n];S.add(n);let c=1;const nb=[];while(st.length){const a=st.pop();for(const q of nbrs(env,a,nb))if(!S.has(q)){S.add(q);st.push(q);c++}}return c}
function explore(id){const q=get(id),{env}=q,room=env.room,out=new Set(),newGot=[];
  const near=(x,y)=>{const d=doorAt(room,x,y);if(d)out.add(d);for(let i=0;i<env.b.ents.length;i++){const e=env.b.ents[i];if(q.got.has(i))continue;const rr=e.t==='sib'?24:e.t==='lever'||e.t==='latch'?30:44;if(Math.hypot(e.x-x,e.y-y)<rr){q.got.add(i);newGot.push(e)}}};
  const seeds=[...q.entry];
  for(let gi=0;gi<q.gds.length;gi++){const gd=q.gds[gi];env.gd=gd;const S=q.reach[gd];let arr=[],stag=0,air=[];
    const add=n=>{const c=flood(env,S,n);if(c){arr=[...S];stag=0;for(const m of S)if(!m._s){m._s=1;near(m.x+m.nx*9,m.y+m.ny*9)}}};
    for(const n of S)n._s=0;
    if(gi===0)for(const s of seeds){const n=s==='start'?nearNode(env,9*T,33.5*T,80,n=>cling(env,n)):nearNode(env,...doorPos(room,s),60,n=>cling(env,n));if(n)add(n);else air.push(doorPos(room,s))}
    else for(const e of env.b.ents)if(e.t==='lever'&&q.got.has(env.b.ents.indexOf(e))){air.push([e.x,e.y])}
    // water is walkable in every direction, so flood it on a grid instead of hoping random strokes find the way
    const wet=(x,y)=>env.water.some(w=>L.inZone(w,x,y))&&F(env,x,y)>=9,seen=new Set(),C=8;
    const swim=(x,y)=>{const i0=Math.round(x/C),j0=Math.round(y/C),k0=i0+','+j0;if(seen.has(k0)||!wet(i0*C,j0*C))return;const Q=[[i0,j0]];seen.add(k0);
      while(Q.length){const[i,j]=Q.pop();near(i*C,j*C);const n=nearNode(env,i*C,j*C,16,n=>cling(env,n));if(n&&!S.has(n))add(n);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(i+a)+','+(j+b);if(!seen.has(k)&&wet((i+a)*C,(j+b)*C)){seen.add(k);Q.push([i+a,j+b])}}}};
    const lev=new Set();
    let it=0;const LIM=N0*(room.cw*room.ch>1?2:1);
    while(stag<LIM&&it<LIM*12){it++;stag++;let p;env.time=R(20);
      if(air.length&&(R()<.05||!arr.length)){const a=air[R(air.length)|0];p={x:a[0],y:a[1],vx:0,vy:0,t:0}}
      else if(arr.length){const a=R(-Math.PI,Math.PI),pw=R()<.6?1:R(.4,1);let n;
        const strs=q.strs[gd];
        if(STR&&strs.length&&R()<.35){const s=strs[R(strs.length)|0],u=R(.1,.9);p={x:s[0]+(s[2]-s[0])*u,y:s[1]+(s[3]-s[1])*u,vx:Math.cos(a)*VMAX*pw,vy:Math.sin(a)*VMAX*pw,t:0}}
        else{n=R()<.5?arr[arr.length-1-(R(Math.min(arr.length,120))|0)]:arr[R(arr.length)|0];p=launch(env,n,Math.cos(a),Math.sin(a),pw);p.from=n;p.fx=n.x;p.fy=n.y}}
      else break;
      let dbl=!!ab.double,rel=0,nextAct=R(.05,.7),k=0;
      for(let i=0;i<540;i++){
        if(p.t>nextAct){nextAct=p.t+R(.1,.6);
          if(p.rope){p.rope=null;p.vx*=1.12;p.vy*=1.12}
          else if(p.wet){const a=R(TAU);p.swim=R()<.8?{x:Math.cos(a),y:Math.sin(a)}:null;if(R()<.25){p.vx=Math.cos(a)*430;p.vy=Math.sin(a)*430}}
          else if(p.windy){p.steer=[-1,0,1][R(3)|0];p.steerY=[-1,0,1][R(3)|0];if(R()<.3){const a=R(TAU);p.vx=Math.cos(a)*VMAX;p.vy=Math.sin(a)*VMAX}}
          else if(ab.swing&&R()<.6){const a=-Math.PI/2+R(-1.2,1.2),dx=Math.cos(a),dy=Math.sin(a)*gd,d=ray(env,p.x,p.y,dx,dy,T*10);if(d){const n=nearNode(env,p.x+dx*d,p.y+dy*d,30);if(anchorable(n))p.rope={x:p.x+dx*d,y:p.y+dy*d,L:d}}}
          else if(dbl&&R()<.7){const a=R(-Math.PI,0)*gd;dbl=false;p.vx=Math.cos(a)*VMAX*.9;p.vy=Math.sin(a)*VMAX*.9}}
        const h=airStep(p,env,1/90);
        if(i%3===0){near(p.x,p.y);if(p.wet)swim(p.x,p.y)}
        if(h){if(h.t==='hurt')break;const n=h.n;add(n);near(n.x,n.y);
          if(STR&&p.from&&anchorable(p.from)&&anchorable(n)&&q.strs[gd].length<240&&!p.wet){const d=Math.hypot(n.x-p.fx,n.y-p.fy);if(d>50&&d<470&&los(env,p.fx,p.fy,n.x,n.y))q.strs[gd].push([p.fx,p.fy,n.x,n.y])}
          break}}
    }
    if(env.b.ents.some((e,i)=>e.t==='lever'&&q.got.has(i))&&!q.gds.includes(-1))q.gds.push(-1);
  }
  env.gd=1;q.stale=false;q.cov=q.env.nodes.filter(n=>n.kind===0).length;
  return{out:[...out],newGot,q}}
function pegPairs(env){const bad=[];for(const[a,b]of env.b.ghost){let ok=0;for(const[i,j]of[[a,b],[b,a]])for(let k=0;k<720;k++)for(const pw of[1,.85,.7,.55]){const an=k*TAU/720,p=launch(env,env.pegs[i],Math.cos(an),Math.sin(an),pw);for(let s=0;s<300;s++){const h=airStep(p,env,1/90);if(h){if(h.n===env.pegs[j])ok++;break}}}
  if(!ok||!los(env,env.pegs[a].x,env.pegs[a].y,env.pegs[b].x,env.pegs[b].y))bad.push([a,b,ok])}return bad}
module.exports={ROOMS,ab,flags,get,explore,events,rooms,pegPairs,buildEnv};
if(require.main===module){
  get('c1').entry.add('start');let q=['c1'],voices=0,order=[],vis=new Set(),pend=new Set(['c1']);
  const log=(...a)=>console.log(...a);
  for(let phase=0;phase<40;phase++){let changed=false;const work=new Set([...pend,...vis]);pend.clear();
    while(work.size){const id=[...work][0];work.delete(id);const first=!vis.has(id);vis.add(id);const{out,newGot,q}=explore(id);if(first)order.push(id);
      if(!q.outs)q.outs=new Set();for(const d of out)if(!q.outs.has(d)){q.outs.add(d);const o=ROOMS[d.to],od=o.doors.find(x=>x.id===d.id),Q=get(d.to);if(!Q.entry.has(od)){Q.entry.add(od);work.add(d.to)}}
      for(const e of newGot){
        if(e.t==='aunt'&&e.give&&!ab[e.give]){ab[e.give]=1;changed=true;log(`\n** ${e.give} from ${id}   [rooms so far ${vis.size}] new: ${order.join(' ')}`);order=[]}
        if(e.t==='latch'&&!flags[e.f]){flags[e.f]=1;changed=true}
        if(e.t==='boss'&&!flags['v_'+e.v]){flags['v_'+e.v]=1;voices++;log(`   voice ${e.v} in ${id}`)}
        if(e.t==='portal'&&voices>=5&&!flags.portal){flags.portal=1}
        if(e.t==='dancefloor'&&!flags[e.f||'dance']){flags[e.f||'dance']=1;changed=true}
      }
      if(id==='h1'&&voices>=5&&[...q.got].some(e=>q.b.ents[e].t==='portal')&&!vis.has('s1')){const Q=get('s1');Q.entry.add(ROOMS.s1.doors[0]);work.add('s1')}
      const env=q.env;
      if(env.b.harp&&env.b.harp.id&&!flags[env.b.harp.id]&&!q.hp){q.hp=1;const bad=pegPairs(env);if(bad.length)log('   !! harp',id,'infeasible',JSON.stringify(bad));flags[env.b.harp.id]=1;changed=true}
      if(id==='p1'&&!flags.lamb){flags.lamb=1;changed=true}
      if(changed){for(const w of work)if(!vis.has(w))pend.add(w);break}}
    if(!changed)break}
  log('\nfinal new:',order.join(' '));log('unvisited:',Object.keys(ROOMS).filter(r=>!vis.has(r)).join(' ')||'none');
  let tot=0,got=0;for(const id of vis){const Q=rooms[id];const miss=Q.env.b.ents.filter(e=>['sib','aunt','latch','boss','cradle','lever'].includes(e.t)&&!Q.got.has(Q.env.b.ents.indexOf(e)));tot+=Q.env.b.ents.filter(e=>e.t==='sib').length;got+=[...Q.got].filter(e=>Q.b.ents[e].t==='sib').length;if(miss.length)log('miss',id,miss.map(e=>`${e.t}@${(e.x/T).toFixed(1)},${(e.y/T).toFixed(1)}`).join(' '));
    const dm=ROOMS[id].doors.filter(d=>!(Q.outs&&Q.outs.has(d)));if(dm.length)log('doors not reachable from inside',id,dm.map(d=>d.side+':'+d.to).join(' '))}
  log('sibs',got,'/',tot);
}
