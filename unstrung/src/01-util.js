'use strict';
const T=24, CS=8, G0=900, VMAX=565, SW=1.0;
const {PI,sin,cos,abs,min,max,sqrt,floor,round,random,hypot,atan2,sign,ceil,exp,pow}=Math;
const TAU=PI*2, clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t), damp=(a,b,k,dt)=>lerp(a,b,1-exp(-k*dt));
const rnd=(a=1,b)=>b===undefined?random()*a:a+random()*(b-a), pick=a=>a[floor(random()*a.length)];
const dist=(a,b)=>hypot(a.x-b.x,a.y-b.y);
function rng(seed){let s=seed>>>0||1;return(a=1,b)=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;const r=((t^t>>>14)>>>0)/4294967296;return b===undefined?r*a:a+r*(b-a)}}
const hashStr=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy,t=l?clamp(((px-ax)*dx+(py-ay)*dy)/l,0,1):0;return{d:hypot(px-ax-dx*t,py-ay-dy*t),t}}
function segCross(ax,ay,bx,by,cx,cy,dx,dy){const r=(bx-ax)*(dy-cy)-(by-ay)*(dx-cx);if(abs(r)<1e-9)return null;
  const t=((cx-ax)*(dy-cy)-(cy-ay)*(dx-cx))/r,u=((cx-ax)*(by-ay)-(cy-ay)*(bx-ax))/r;return t>=0&&t<=1&&u>=0&&u<=1?{t,u}:null}
// materials
const WOOD=1,SLICK=2,FELT=3,NEEDLE=4,GATE=5,WTOP=6;
