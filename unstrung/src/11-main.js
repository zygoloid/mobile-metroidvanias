// ---------- boot, input, loop ----------
C=$('c');X=C.getContext('2d',{alpha:false});
function load(d){try{const s=localStorage.getItem(SAVE)||(d&&d.s);if(s){const o=JSON.parse(s);if(o.v===1){G.st=Object.assign(newSave(),o);if(G.st.seen.w6)G.st.flags.sc_w6=1; /* been in by the old way: keep it */return true}}}catch(e){}return false}
function pos(e){return[(e.clientX-G.ox)/SC,e.clientY/SC]}
const PT=new Map();let pinch0=0;
C.addEventListener('pointerdown',e=>{e.preventDefault();auInit();const[x,y]=pos(e);PT.set(e.pointerId,[x,y]);try{C.setPointerCapture(e.pointerId)}catch(_){}
  if(PT.size===2){G.I=null;const[a,b]=[...PT.values()];pinch0=hypot(a[0]-b[0],a[1]-b[1]);return}
  if(G.mode==='title'){TITLE.p=[x,y];if(TITLE.sib&&hypot(TITLE.sib[0]-x,TITLE.sib[1]-y)<34){G.st.sibs.push('title');save();A.chord();TITLE.sib=null;$('tnote').textContent='she’d been on the title screen the whole time.'}return}
  if(G.mode==='dialog'){UI.dlgTap();return}if(G.mode==='map'){mapTap(x,y);return}if(G.mode==='concert'){endConcert();return}if(G.mode==='reunion'){endReunion();return}
  if(UI.glassTap(x,y))return;
  G.I={id:e.pointerId,x,y,sx:x,sy:y,t0:G.rt,mode:null}},{passive:false});
C.addEventListener('pointermove',e=>{if(!PT.has(e.pointerId))return;e.preventDefault();const[x,y]=pos(e);if(G.mode==='title'&&TITLE.p){strum(TITLE.p[0],TITLE.p[1],x,y);TITLE.p=[x,y]}PT.set(e.pointerId,[x,y]);
  if(PT.size===2&&G.mode==='play'){const[a,b]=[...PT.values()],d=hypot(a[0]-b[0],a[1]-b[1]);if(d<pinch0-40)openMap();return}
  const I=G.I;if(I&&I.id===e.pointerId){I.x=x;I.y=y}},{passive:false});
const up=e=>{PT.delete(e.pointerId);const I=G.I;if(I&&I.id===e.pointerId){G.I=null;if(e.type==='pointerup')onUp(I);else if(G.P&&G.P.f&&G.P.f.rope)G.P.f.rope=null}};
C.addEventListener('pointerup',up);C.addEventListener('pointercancel',up);
document.addEventListener('touchmove',e=>{if(!e.target.closest('.scroll'))e.preventDefault()},{passive:false});document.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('gesturestart',e=>e.preventDefault());
const tap=(id,f)=>$(id).addEventListener('click',e=>{auInit();f(e)});
function begin(fresh){if(fresh)G.st=newSave();A.sync(G.st);$('start').classList.remove('on');G.fade=0;const st=G.st;G.trans=null;const go=()=>{G.mode='play';$('hud').classList.add('on');G.room=null;G.env=null;if(fresh)enter('c1',{x:9*T,y:33.6*T});else if(st.pos&&ROOMS[st.pos[0]])enter(st.pos[0],{x:st.pos[1],y:st.pos[2]});else enter(st.cradle.room,{x:st.cradle.x,y:st.cradle.y});G.fadeOut=1;G.fade=1;try{document.documentElement.requestFullscreen&&!matchMedia('(display-mode: standalone)').matches&&innerWidth<800&&document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{})}catch(e){}};go()}
tap('bnew',()=>{if(TITLE.has&&!TITLE.sure){TITLE.sure=1;$('bnew').textContent='unpick everything? tap again';return}begin(true)});tap('bcont',()=>begin(false));
tap('mapb',()=>G.mode==='map'?closeMap():openMap());tap('mclose',closeMap);tap('mopt',()=>$('opts').classList.toggle('on'));
tap('ohome',()=>{if(G.boss)G.boss=null;closeMap();G.trans={t:0,d:.4,slow:1,f:()=>{const c=G.st.cradle;G.st.legs=8;enter(c.room,{x:c.x,y:c.y})}}});
const optTxt=()=>{const o=G.st.opt||{};$('opull').textContent='aim: '+(o.pull?'pull back, like a slingshot':'push, the way you’ll go');$('osnd').textContent='sound: '+(AU.on?'on':'off');$('obuz').textContent='buzz: '+(o.nobuzz?'off':'on')};
tap('opull',()=>{const o=G.st.opt=G.st.opt||{};o.pull=!o.pull;optTxt();save()});tap('osnd',()=>{AU.on=!AU.on;if(AU.m)AU.m.gain.value=AU.on?.9:0;optTxt()});tap('obuz',()=>{const o=G.st.opt=G.st.opt||{};o.nobuzz=!o.nobuzz;optTxt();save()});
$('dlg').addEventListener('pointerdown',e=>{e.preventDefault();auInit();UI.dlgTap()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G.mode!=='title')save();AU.ctx&&AU.ctx.suspend()}else AU.ctx&&AU.ctx.resume()});addEventListener('pagehide',()=>{if(G.mode!=='title')save()});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{resize();if(G.mode==='map')mapGeom()},120)});
const PF={n:0,s:0,slow:0,last:0};
function frame(now){requestAnimationFrame(frame);const raw=(now-(PF.last||now))/1000;PF.last=now;const dt=clamp(raw,0,.05);tickAll(dt);
  // adaptive resolution: if the phone can't hold ~50fps, drop pixel density a notch
  if(G.mode==='play'&&!document.hidden){PF.n++;PF.s+=raw;if(PF.n>=90){const a=PF.s/PF.n;PF.fps=1/a;if(a>.0205&&QUAL>.62&&!PF.lock){PF.slow++;if(PF.slow>=2){QUAL*=.82;PF.slow=0;resize()}}else PF.slow=0;PF.n=PF.s=0}}}
function tickAll(dt){schedule();if(G.mode==='title'){G.rt+=dt;drawTitle(dt);return}if(G.mode==='map'){drawMap(dt);return}if(G.mode==='concert'){drawConcert(dt);return}if(G.mode==='reunion'){drawReunion(dt);return}
  if(G.mode==='dialog')UI.dlgTick(dt);if(!G.P)return;step(dt);if(G.room)draw(dt)}
function boot(d){TITLE.has=load(d&&d.s?d:null);resize();optTxt();if(TITLE.has&&(G.st.t>15||G.st.log.length+G.st.sibs.length>0)){$('bcont').style.display='';$('bnew').textContent='begin again'}else{TITLE.has=false;$('bcont').style.display='none'}$('start').classList.add('on');requestAnimationFrame(frame)}
if(self.claude&&self.claude.hot&&self.claude.hot.ready)self.claude.hot.ready(boot);else boot(self.claude&&self.claude.hot&&self.claude.hot.data||{});
self.__U={G,ROOMS,AU,PF,UI,enter,save,step,tickAll,leap,walkTo,resize,get QUAL(){return QUAL},set QUAL(v){QUAL=v;resize()},simulate,pathTo,startConcert,openMap,rebuild,CO};
