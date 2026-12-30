// ---------- The House. Rooms sit on one shared grid of phone-sized cells (18x36 tiles). ----------
const ROOMS={},CW=18,CH=36;
function room(id,n,rg,x,y,cw,ch,f){ROOMS[id]={id,n,rg,x,y,cw,ch,w:cw*CW,h:ch*CH,f,doors:[]}}
// slick wall linings
const slL=(r,y,h,t=2)=>r.s(-1,y,t+1,h,SLICK,.2),slR=(r,y,h,t=2)=>r.s(r.W-t,y,t+1,h,SLICK,.2);
const nd=(r,x,y,w,h=1.4)=>r.s(x,y,w,h,NEEDLE,.3);
const sib=(r,x,y,o)=>r.e('sib',x,y,o);

// ================= THE CASE =================
room('c1','The Keyhole','case',6,5,1,1,r=>{r.open();slL(r,17,17);slR(r,9,25);
  r.s(3,27,5,1.2);r.s(11,22,4.5,1.2);r.s(2,17,4.6,1.2);r.sc(14.2,8,1.6);
  r.e('start',9,33.5).e('etch',9,29.6,{txt:'touch where you\nwould like to be'}).e('etch',12.8,19.2,{txt:'drag to aim.\nlet go to leap.'}).e('etch',9,13.2,{txt:'every leap\nleaves a thread'});
  sib(r,14.2,5.6);r.e('gnat',7,20).decor.push({k:'keyhole',x:9,y:8,s:1})});
room('c2','Under the Lid','case',5,5,1,1,r=>{r.open();nd(r,1,33.3,16,2);
  r.s(12,15.5,6,1.5);r.s(1,24,5,1.2);r.s(12,27,5,1.2);r.sc(4,14,1.3);
  r.gate(5.6,1.6,4.8,.9,'h_c2');
  r.peg(5.2,20.6,12.8,20.6,9,15).strings('h_c2',[[0,1],[1,2],[2,0]]);
  r.e('cradle',14.6,14.6).e('etch',9,18,{txt:'pin to pin.\nstring what was\nunstrung.'}).e('gnat',10,24).e('gnat',6,9);sib(r,14.5,25.4)});
// ================= HUB =================
room('h1','The Soundbox','hub',5,4,2,1,r=>{r.open();
  r.s(0,30,5.6,8);r.s(10.2,30.6,1.8,7);r.s(0,14,7.2,1.4);r.s(6,24,4,1);
  nd(r,12.4,33.4,22.6,2);r.s(15.5,32.2,5,3);slR(r,5,30);r.s(30.5,14,6,1.6);r.s(3,1,12,1.4,SLICK);r.s(5.4,1,1.8,4.5,SLICK);r.s(12,1,1.8,4.5,SLICK);
  r.sp(1,9,4,6.5,1);r.sc(25,24,1.2);
  // the great harp frame
  r.e('harpframe',18,18).e('cradle',4,29).e('aunt',4,16.27,{who:'pholcus',hang:1}).e('portal',18,30.6,{to:'s1',need:5});
  r.e('gnat',12,20).e('gnat',26,14);sib(r,25,21.4)});
// a side ledge shut off by a door that only opens for a dance: roof, and a gate from roof to ledge (right=1: against the right wall)
function alcove(r,x,top,ledge,f,right){right?r.s(x-.6,top,40-x,1):r.s(-1,top,x+2,1);r.gate(x,top+.7,.8,ledge-top-.5,f)}
// ================= PIANO =================
room('p1','The Keybed','piano',4,4,1,1,r=>{r.open();
  r.s(0,33,18,4);r.s(-1,31.2,2.7,6);r.s(16.3,31.2,3,6);for(let i=0;i<5;i++)r.key(1.8+i*2.9,31.2,2.8,2.4,i);
  r.s(14.6,28,4,.9);r.s(1,22,8,1.3);r.s(11.6,23.4,3.2,1.1);r.s(10,18,5,1.2);r.s(0,18,3,1);
  r.gate(1.2,7.2,4,.8,'lamb');r.s(4.6,1,.9,7);
  r.e('cradle',14.6,17).e('etch',9,26.2,{txt:'a little lamb slept here.\nstep it out: 3 2 1 2 3 3 3'}).e('beetle',5.5,21.8,{pen:[3.9,7.2]}).e('etch',9.4,13.6,{txt:'land on a beetle, she tips over.\nland on her again, that’s lunch.\nlunch grows legs back'}).e('gnat',9,11);sib(r,3,4.4)});
room('p2','Ivory Row','piano',2,4,2,1,r=>{r.open();
  r.s(0,31,36,6);nd(r,12,30.4,11,1.2);
  r.s(23,18,14,1.4);r.s(24.6,18,1,16);r.s(30.4,18,1,16);r.c(25.6,17,4.8,20,.3);
  r.s(12,20,3,1.2);r.s(18,24,3.4,1.2);r.s(1,24.6,9,1.2);r.slam(3,14,3.4,3,7.6,3.2);r.slam(8,13.5,3.4,3,9.6,3.2,.4);
  r.s(5,24.6,6,8);r.c(5.8,20,4.4,17,.3);
  r.s(13,9,10,1.2);r.sc(8,8,1.4);
  r.e('beetle',28,17.8).e('etch',18,12.2,{txt:'wasps never see a thread'}).e('wasp',17,14.6).e('gnat',30,9).e('etch',18,27.4,{txt:'nothing here will fight you\nthat you cannot out-spin'});sib(r,18,7.6)});
room('p3','Hammer Gallery','piano',3,5,2,1,r=>{r.open();
  r.s(12,8,1.4,14);r.s(0,14,8,1.3);nd(r,13,33.4,22,2);
  r.s(4,20,5,1.2);r.s(14,28,4,1.2);r.s(22,25,3.4,1.2);r.s(29,21,6,1.2);r.s(26,13,4,1.2);r.s(17,14,4.6,1.2);
  r.slam(14.6,16,3,3.4,8.2,2.8);r.slam(22,13.2,3,3.4,8,2.8,.33);r.slam(29.5,10,3,3.4,7.2,2.8,.66);
  r.s(0,31,12.6,6);
  r.e('wasp',24,19).e('beetle',5,30.8).e('gnat',20,8).e('gnat',32,28);sib(r,32.6,19.4)});
room('p4','The Action','piano',2,5,1,2,r=>{r.open();
  slL(r,22,16);slR(r,32,16);nd(r,1,69.4,16,2);
  r.s(5,6,1.2,9);r.s(11,3,1.2,9);
  r.s(8,31,10,1.4);r.s(0,21,6,1.2);r.lift(8,17,3.6,1.1,0,8,6);
  r.s(1,39,6,1.2);r.s(10,45,5,1.2);r.s(1,51,6,1.2);r.slam(10.6,33.4,3,3,8,3);r.s(0,64.6,6,1.2);r.s(12,66.6,6,1.2);r.sc(9,58,1.5);
  r.e('beetle',13,30.8).e('wasp',9,50).e('gnat',6,28).e('gnat',9,62).e('beetle',3,38.8);sib(r,14.2,43.6)});
room('p5','The Fishing Line','piano',0,5,2,1,r=>{r.open();
  // entry high right; aunt on far left; the way home needs a swing
  r.s(27,20.5,10,1.4);r.s(22,25,3,1.2);r.s(1,30,14,7);nd(r,15,33.4,20,2);slL(r,1,20);
  r.s(0,20,4,1.4);r.s(7.5,1,3,7.5);r.s(17,1,3,5);r.s(24.4,1,1.2,8);
  r.e('cradle',12.6,29).e('aunt',5,28.7,{who:'bola',give:'swing'}).e('etch',19,16,{txt:'in the air, touch and hold\nwhere the wood is.\nlet go at the top.',need:'swing'}).e('gnat',18,22).e('gnat',10,20);sib(r,2.6,18.6)});
room('p6','Long Strings','piano',0,4,2,1,r=>{r.open();
  nd(r,1,33.4,25,2);r.s(31,31,6,1.2);r.s(24,30,1.2,7);r.s(30.8,30,1.2,7);
  slR(r,3,16);slL(r,16,20);r.s(23,20,3,1.2);r.sc(16,14,1.3);r.s(10,22,2.6,1.2);r.sp(20,8,27,5,.6);r.sc(6,13,1.3);
  r.s(10.6,1,1.2,7);r.s(0,12,4,1.2);
  r.s(28.4,16.5,9,1.3);alcove(r,31,11.2,16.5,'d_p6',1);r.e('dancefloor',29.8,15.55,{f:'d_p6'}).e('etch',26.4,9.6,{txt:'this door is bored'});
  r.e('latch',33.6,24.6,{f:'sc_p6'}).e('wasp',18,18).e('gnat',28,12).e('gnat',9,17).e('beetle',24.4,19.8);sib(r,33.6,14.8);r.s(31.5,25.5,5,1.2)});
room('p7','The Soundboard','piano',0,3,2,1,r=>{r.open(2);
  r.s(0,31,40,6);r.c(5.8,28,4.4,9,.3);r.s(12,22,4,1.3);r.s(21,17,4.4,1.3);r.s(9,12,4,1.3);r.s(27,25,3.4,1.2);
  r.e('boss',26,30,{k:'knock',v:'piano'}).e('etch',18,8,{txt:'he only stumbles\non what you tied down'})});
room('p8','Damper Loft','piano',2,3,1,1,r=>{r.open();
  r.s(0,22,6,1.3);r.s(11,26,7,1.2);r.s(6,14,6,1.2);r.sc(4,8,1.4);r.s(0,31,5,6);r.s(11,31,8,6);
  r.e('latch',14,30,{f:'sc_p2'}).e('cradle',14,24.9).e('gnat',9,18).e('moth',9,8);sib(r,9,12.6)});
room('p9','Una Corda','piano',3,3,1,1,r=>{r.open();nd(r,1,33.4,16,2);slR(r,2,30);
  r.s(0,26,5,1.2);r.s(7,29,3,1);r.gate(5,5,8,.8,'h_p9');r.s(4,1,1,5);r.s(13,1,1,5);
  r.peg(4.4,18,13.6,18,9,11.6,9,23.6).strings('h_p9',[[3,0],[0,2],[2,1],[1,3],[3,2]]);
  sib(r,7.4,3.2);sib(r,10.6,3.2)});
room('p10','The Leaking Pipe','piano',0,6,2,1,r=>{r.open();
  r.s(0,33,36,4);r.s(20,12,2,24,SLICK);r.s(9,1,2,24,SLICK);r.up(22.4,8,11,25);r.up(11.4,12,8.4,21);nd(r,11,32.2,9,1.2);
  r.s(22,1,1.4,7);slR(r,1,21);r.s(0,25,5,1.3);r.s(30,28,6,1.2);
  r.e('aunt',4,31.7,{who:'tizzie',give:'burrow'}).e('cradle',7,32).e('gnat',28,20).e('etch',28,30.6,{txt:'too heavy yet\nfor weather',until:'balloon'});sib(r,2.4,23.8);r.felt(1,14,8.4,4);sib(r,4.5,11.4)});
room('p11','Moth Cupboard','piano',3,6,2,1,r=>{r.open();
  r.s(8,1,1.4,28);r.s(18,8,1.4,30);r.s(27,1,1.4,26);r.felt(1,14,7.6,4);r.felt(9,20,9.6,3.6);r.felt(19,10,8.4,3);r.felt(28,18,7,4);r.felt(19,26,8,3);
  r.s(0,29,5,1.2);nd(r,9,33.6,9,1.6);
  r.s(23.6,1,1.4,5,SLICK);r.s(29.4,1,1.4,5,SLICK);
  r.e('moth',14,14).e('moth',23,18).e('moth',31,12).e('beetle',3,28.8).e('gnat',22,6).e('etch',4.6,11,{txt:'felt parts\nfor the brave'});sib(r,4.4,7);sib(r,23,31.6)});
// ================= ORGAN =================
room('o1','The Windchest','organ',7,4,1,1,r=>{r.open();
  r.s(0,15,7,1.3);r.s(10,20,3,1.2,SLICK);r.s(11,29,8,8);r.s(0,31,7,6);r.s(4,24,4,1.2);r.s(13,10,2,6,SLICK);
  r.e('cradle',3.4,29.9).e('etch',9,7,{txt:'the House breathed\nthrough here once'}).e('gnat',10,14).e('wasp',9,24);sib(r,15.4,27.4)});
room('o2','Rank of Pipes','organ',8,4,2,1,r=>{r.open();
  nd(r,1,33.4,34,2);
  r.s(0,28.4,6,1.3);r.s(9,16,2.6,20,SLICK,1);r.s(14,22,2.6,14,SLICK,1);r.s(19,1,2.6,12,SLICK,1);r.s(19,13,2.6,1.2);r.s(24.4,20,1.2,16);r.s(30.4,20,1.2,8);
  r.s(31.6,20,6,1.3);r.c(25.6,18,4.8,20,.3);r.s(9.2,15,2.2,1.4);r.s(14.2,21,2.2,1.4);r.s(4.6,1,1,8);r.s(12.4,1,1.2,8);
  r.s(29,16.5,7,1.2);r.sc(24,9,1.2);
  r.e('wasp',17,17).e('wasp',28,12).e('gnat',6,20).e('gnat',22,26);sib(r,32,31)
  ;r.s(31.6,32,5,1.5)});
room('o3','Reed Loft','organ',8,3,1,1,r=>{r.open();
  r.s(0,31,7,6);r.s(11,31,8,6);r.s(5,25,8,1);r.s(1,17,5,1.2);r.s(12,25,6,1.2);r.sc(9,10,2);
  for(let i=0;i<4;i++)r.s(7+i*1.6,1,.8,3+i*1.2,SLICK,.3);
  r.e('wasp',9,18).e('beetle',14,24.8).e('gnat',5,8).e('moth',12,14);sib(r,2.8,30)});
room('o4','The Thirty-Two Foot','organ',10,3,1,2,r=>{r.open();
  slL(r,1,70,2.4);slR(r,1,70,2.4);r.up(3,38,11.6,33,290);r.up(3,6,11.6,30,290);
  r.s(0,53,4.4,1.3);r.s(13.6,55,5,1.3);r.s(0,25,4.6,1.3);r.s(13.4,29,5,1.3);
  r.s(5.5,44,7,1.3);r.s(6.5,34.6,5,1.2);r.s(6,15,6,1.2);nd(r,6.2,45.2,5.6,.9);nd(r,6.2,16.1,5.6,.9);
  r.s(0,68,6.4,6);r.s(12,68,7,6);
  r.e('gnat',9,40).e('gnat',9,20).e('wasp',9,30).e('wasp',9,62)});
room('o5','The Bellows','organ',8,5,2,1,r=>{r.open();
  nd(r,13,33.4,22,2);r.s(0,31,6.6,6);r.s(11.4,31,3,6);r.s(24.6,1,1.2,8);r.s(30,1,1.2,8);
  r.s(0,25,5,1.2);r.lift(8,14,5,1.2,0,12,6);r.lift(16,14,5,1.2,0,12,6,.33);r.lift(24,14,5,1.2,0,12,6,.66);
  r.s(31,23,6,1.3);r.s(1,10,5,1.2);r.sc(20,8,1.3);
  r.e('wasp',14,20).e('wasp',28,20).e('beetle',34,22.8).e('gnat',10,10);r.e('latch',3,24,{f:'sc_o5'});sib(r,3,8.6)});
room('o6','The Money Spider','organ',10,5,2,1,r=>{r.open();
  r.s(0,23,8,1.3);r.s(0,31,36,6);r.s(14,18,4,14,SLICK,1);r.s(14.2,17.4,3.6,1.3);
  r.s(4.8,1,1.4,16,SLICK);r.s(12,1,1.4,14,SLICK);r.up(6.2,-1,5.8,24,300);r.up(18,9,8,22,240);slR(r,8,14);r.s(26,16,1.4,16,SLICK);
  r.e('aunt',30.6,29.7,{who:'erigone',give:'balloon'}).e('cradle',33.6,30).e('etch',22,6.6,{txt:'be small.\nbe carried.',need:'balloon'}).e('gnat',10,27).e('beetle',8,30.8);sib(r,33,6);r.s(30,7.2,6,1.2)});
room('o7','Vox Humana','organ',10,2,2,1,r=>{r.open(2);
  r.s(0,32,40,6);r.c(7.8,28,4.4,9,.3);r.s(1,20,5,1.3);r.s(30,20,5,1.3);r.s(15,25,6,1.3);r.s(10,12,3,1.3);r.s(23,12,3,1.3);
  r.s(6.8,1,1,5);r.s(12.2,1,1,5);
  r.e('boss',18,10,{k:'vox',v:'organ'}).e('etch',18,29.6,{txt:'she flies straight\nwhen she is angry'}).e('latch',32.4,18.8,{f:'sc_o7'})});
room('o8','Mixture','organ',9,3,1,1,r=>{r.open();nd(r,1,33.4,16,2);
  r.s(0,24.5,4.4,1.3);r.s(13.6,24.5,5,1.3);r.s(4,1,1,7);r.s(13,1,1,7);r.gate(5,7,8,.8,'h_o8');
  r.peg(5,20,13,20,3.4,13,14.6,13,9,27).strings('h_o8',[[0,3],[3,2],[2,1],[1,4],[4,0]]);
  r.e('cradle',2.6,23.4);sib(r,7.4,3.4);sib(r,10.6,3.4);r.e('gnat',9,16)});
room('o9','Stop Knobs','organ',7,5,1,1,r=>{r.open();nd(r,1,33.4,16,2);
  r.s(13,25,6,1.3);r.s(0,27,5,1.3);r.lift(1,14,4,1.2,7,0,5);r.lift(13,20,4,1.2,-7,0,5,.2);r.s(5.4,1,1.4,7);r.s(12,1,1.4,7);
  r.e('gnat',9,12).e('moth',9,24);sib(r,15.5,31.8);r.s(13,32,6,3)});
room('o10','Whistle','organ',11,3,1,1,r=>{r.open();slR(r,1,34);r.s(0,29,6,1.3);r.s(0,12,11,1.4,SLICK);
  r.up(8,14,8,20,300);nd(r,6,33.4,12,2);r.s(4,20,3,1.2,SLICK);r.blow(1.6,4,14.6,7,-240);
  sib(r,3,9);r.s(1,10.6,4,1.4);r.e('wasp',11,20)});
room('o11','Tremulant','organ',11,4,1,1,r=>{r.open();slR(r,1,34);slL(r,18,16);nd(r,1,33.4,16,2);
  r.s(0,18.6,5,1.3);r.blow(1.6,20,14.6,6,150,-90);r.blow(1.6,5,14.6,6,-200);r.up(12,4,5,20,240);
  r.s(4.4,11.6,9,1.1,SLICK);sib(r,3,8.6);r.s(1,10.4,7,1.2);alcove(r,4,5,10.4,'d_o11');r.e('dancefloor',6.4,9.45,{f:'d_o11'}).e('etch',10,7.6,{txt:'well?\ndo something'});r.s(6,28,4,1.2);sib(r,8,26.6);r.up(5,20,3,8,200)});
// ================= CISTERN =================
room('w1','The Drip','cistern',6,6,1,1,r=>{r.open();
  r.s(0,15,6,1.3);r.s(12,20,6,1.3);r.s(0,26.6,6,1.3);r.s(14,27,4,1.3);r.wet(0,29,18,8);
  r.s(0,33,7.4,4);r.s(12.6,33,6,4);
  r.e('cradle',15.4,18.9).e('etch',9,24.4,{txt:'the skin of the water\nwill hold you up.\nit will not let you in.',until:'bell'}).e('gnat',8,18).e('beetle',3,26.4);sib(r,14.8,31.6)});
room('w2','Goblet Shelf','cistern',6,7,2,1,r=>{r.open();r.wet(0,10.5,36,28);
  r.s(0,17,7,1.2);r.s(13,1,1.4,20);r.s(14.4,20,8,1.2);r.s(27,8,1.4,14);r.s(20,28,16,1.2);r.c(25.6,27,4.8,3,.3);r.s(6,24,9,1.2);
  r.sc(10,31,2);r.s(31,13.4,6,1.2);nd(r,13.2,32.8,4,1.4);nd(r,1.5,27.2,3,1.2);
  r.e('nymph',18,25).e('nymph',32,24).e('gnat',30,6);sib(r,18,18.6);sib(r,3,33)});
room('w3','Bell and Bubble','cistern',5,6,1,1,r=>{r.open();
  r.s(12,26.6,6,1.3);r.s(0,24,7.6,1.3);r.s(0,14,5,1.3);r.wet(0,29,18,8);r.sc(9,20,1.3);r.s(0,34,7.8,3);r.s(12.2,34,6,3);
  r.e('aunt',5.7,22.8,{who:'argie',give:'bell'}).e('cradle',14.6,25.4).e('gnat',9,12).e('gnat',13,20);sib(r,3,12.6);r.e('etch',9,9,{txt:'she keeps the sky\nin a drop'})});
room('w4','The Drowned Stair','cistern',4,7,2,1,r=>{r.open();r.wet(0,0,36,38);r.dark=.72;
  r.s(6,6,1.4,20);r.s(0,24.6,3.6,1.4);r.s(12,12,1.4,26);r.s(18,1,1.4,24);r.s(24,10,1.4,28);r.s(24,17,8,1.3);r.s(13,30,6,1.2);
  nd(r,7.4,14,1.4,6);nd(r,16.6,18,1.4,6);nd(r,25.4,24,1.4,5);
  r.e('nymph',15,8).e('nymph',21,28).e('nymph',30,30).e('nymph',10,30);sib(r,33,33.5);sib(r,15.6,33);r.e('cradle',29,15.9)});
room('w5','Glass Choir','cistern',4,8,2,1,r=>{r.open();r.wet(0,27,36,12);
  r.s(7,1,1,6);r.s(12.6,1,1,6);r.s(0,20,5,1.3);r.s(31,16,6,1.3);r.s(31,23.4,6,1.3);r.s(0,29,5,1.3);r.s(16,24,4,1.3);
  r.peg(10,20,26,20,14,11,22,11,18,16).strings('h_w5',[[0,4],[4,1],[1,3],[3,4],[4,2],[2,0]]);
  r.e('cradle',18,22.8).e('nymph',12,31).e('nymph',26,31).e('gnat',18,6);sib(r,2.6,18.6)});
room('w6','The Deep End','cistern',6,8,2,1,r=>{r.open(2);r.wet(0,0,36,38);r.dark=.45;
  r.sc(10,14,2);r.sc(26,14,2);r.sc(18,24,2.4);r.sc(9,28,1.6);r.sc(27,28,1.6);
  r.e('boss',18,10,{k:'nymphq',v:'glass'}).e('etch',18,17.6,{txt:'pillars are harder\nthan she is'}).e('latch',28,6.4,{f:'sc_w6'})});
room('w7','The Wall-Walker','cistern',2,7,2,1,r=>{r.open();r.wet(18,18,20,20);r.s(16.6,16.6,1.6,20);
  r.s(0,31,17,6);r.s(24,1,1.4,9,SLICK);r.s(30.6,1,1.4,9,SLICK);slL(r,1,26);r.s(8,1,1.4,18,SLICK);r.s(12.6,10,4,1.2,SLICK);r.s(24,22,12,1.3);r.c(25.6,30,5,8,.3);
  r.e('aunt',5,29.7,{who:'hunt',give:'grip'}).e('cradle',12,30).e('nymph',30,28).e('latch',26.4,6.5,{f:'sc_w7'}).e('gnat',22,12).e('etch',12.6,23,{txt:'polish is only\na kind of fear'});sib(r,6.2,4);r.s(4.6,5.2,3.8,1.2,SLICK)});
room('w8','The Overflow','cistern',8,7,1,1,r=>{r.open();r.wet(0,17,18,22);slL(r,1,8);slR(r,1,16);
  r.s(0,14.4,5,1.3);r.s(11,12,3,1.2);r.s(5.4,1,1.2,7);r.s(12,1,1.2,5);nd(r,5,26,8,1.3);r.s(0,24,6,1.2);
  r.e('nymph',12,22).e('gnat',9,8).e('wasp',9,10);sib(r,9,31)});
room('w9','Settling Tank','cistern',3,8,1,1,r=>{r.open();r.wet(0,12,18,26);r.dark=.6;
  r.s(6,1,1,9);r.s(12,1,1,9);r.s(0,19,12,1.2);r.s(6,28.4,12,1.2);nd(r,1.4,20,8,1);
  r.e('nymph',12,16).e('nymph',5,30);sib(r,4,33);sib(r,14.6,32.6)});
room('w10','Weir','cistern',8,6,1,1,r=>{r.open();r.s(0,14,10,1.3);r.s(8,24,10,1.3);r.wet(0,28,18,10);r.s(0,32,7,6);r.s(12,32,8,6);
  alcove(r,4.9,8.8,14,'d_w10');r.e('dancefloor',7.6,13.05,{f:'d_w10'}).e('etch',9,17.4,{txt:'it has seen drips.\nit wants a show'});
  r.e('beetle',9,13.8).e('beetle',13,23.8).e('wasp',9,18).e('gnat',14,10);sib(r,3,12.6)});
// ================= CLOCK =================
room('k1','The Weights','clock',5,3,1,1,r=>{r.open();slL(r,12,25);slR(r,19,18);r.s(3.6,31,3.2,6,SLICK);r.s(11.2,31,8,6,SLICK);
  r.lift(4,8,3,5,0,13,7,0,{mat:SLICK});r.lift(11,8,3,5,0,13,7,.5,{mat:SLICK});r.s(12.6,18.5,6,1.3);r.s(0,10,5,1.3);
  r.e('cradle',15.4,17.4).e('gnat',9,16).e('cricket',3,9.4);sib(r,2.8,8.6)});
room('k2','The Escapement','clock',6,3,1,1,r=>{r.open();nd(r,1,33.4,16,2);
  r.s(0,18.4,4,1.3);r.gear(9,22,3,.9);r.gear(13.6,14.4,2.6,-1);r.gear(6,10.5,2.4,1.1);r.s(14,24.4,5,1.3);r.s(12,1,1.2,5);r.s(6,1,1.2,5);
  r.e('cricket',15.4,23.8).e('gnat',11,8).e('wasp',9,28);sib(r,9,31.4);r.s(7,32.4,4,2)});
room('k3','Going Train','clock',5,2,2,1,r=>{r.open();
  r.s(0,31,7,6,SLICK);r.s(11,31,14,6,SLICK);r.s(29,31,8,6,SLICK);nd(r,13,30.2,10,1.2);
  slL(r,21,10);slR(r,1,18);slL(r,1,14);r.gear(18,20,5,.5);r.gear(9,14,3.2,-.8);r.gear(27.4,14.6,3.4,-.75);r.gear(26,26,2.4,1.1);r.gear(10,24.6,2.6,1);
  r.s(0,20.4,4,1.3);r.s(32,24.4,5,1.3);r.s(6.4,1,1.2,6,NEEDLE);r.s(12.4,1,1.2,6,NEEDLE);
  r.e('cricket',34,23.8).e('wasp',18,11).e('gnat',14,9).e('gnat',22,28).e('cradle',2.6,19.3);sib(r,33,4);r.s(30.6,5.2,6,1.2)});
room('k4','The Hourglass','clock',7,2,2,1,r=>{r.open();r.turn=1;
  // two bulbs; the neck is slick. turn the House over.
  slL(r,1,18);slR(r,1,34);r.s(0,1,36,1,SLICK);
  r.s(0,24.4,8,1.3);r.s(16,1,4,14,SLICK,1.5);r.s(16,21,4,15,SLICK,1.5);r.s(4.6,1,1.2,7,SLICK);r.s(12.2,1,1.2,7,SLICK);
  r.s(0,31,7,6);r.s(11.6,31,6,6);r.s(21,29,5,1.3);r.s(30,24,4,1.3);r.s(24,17,4,1.3);r.s(30,10,4.4,1.3);r.s(22,8,4,1.2);
  r.e('lever',14,29.4).e('lever',23.5,7.2,{up:1}).e('etch',9,18,{txt:'if you cannot go up,\nturn the House over'}).e('cricket',24,28.6).e('gnat',26,20).e('wasp',28,14);sib(r,32,22.6);sib(r,32.4,33)});
room('k5','The Second Thought','clock',4,2,1,1,r=>{r.open();
  r.s(12,20.4,6,1.3);r.s(0,31,18,6);nd(r,8,30.2,4,1.2);r.s(0,26.4,4,1.3);slL(r,1,24);slR(r,1,14);r.s(5.4,1,1.2,8,SLICK);r.s(12,1,1.2,8,SLICK);r.s(6,14,1.6,1.2);
  r.e('aunt',4,29.7,{who:'portia',give:'double'}).e('cradle',15,29.9).e('etch',9,11.4,{txt:'leap.\nchange your mind.',need:'double'}).e('gnat',9,18);sib(r,15.6,18.8)});
room('k6','The Turned Room','clock',3,1,2,1,r=>{r.open();r.turn=1;
  r.s(0,31,6,6);r.s(11.4,31,13,6);r.s(29.4,31,8,6);nd(r,12,30.2,11,1.2);r.s(1,1,34,1.6,SLICK);nd(r,10,1.6,16,1.2);
  r.gear(18,18,4,.6);r.s(8,14,4,1.2);r.s(25,12,4,1.2);r.s(31,22.4,6,1.3);r.s(0,20,4,1.3);r.s(12,24,3,1.2);
  r.e('lever',32,29.7).e('lever',33,3.6,{up:1}).e('cricket',34,21.8).e('wasp',12,9).e('gnat',22,24).e('flipetch',9,8,{txt:'turn your phone over.\n\nhello, thumb.\nwe can see you\nfrom here.'});sib(r,3,4.4)});
room('k7','Striking Train','clock',5,1,2,1,r=>{r.open(2);
  r.s(0,31,40,7);r.c(7.8,28,4.4,9,.3);r.s(0,22.4,5,1.3);r.s(31,18.4,6,1.3);r.gear(18,22,3.6,.6);r.s(9,16,4,1.2);r.s(24,14,4,1.2);r.s(16,9,4,1.2);
  r.e('boss',18,14,{k:'cuckoo',v:'clock'}).e('etch',18,28.8,{txt:'he comes out on the hour.\nleave something\nacross the door'})});
room('k8','Sand','clock',7,3,1,1,r=>{r.open();nd(r,1,33.4,16,2);
  r.s(0,24.4,4.6,1.3);r.s(14,16.6,5,1.3);r.gear(10,20,2.6,-1.2);r.s(6,1,1.2,7);r.s(12,1,1.2,7);r.gear(9,11.4,2,1.4);r.s(12,29,6,1.2);
  r.e('cricket',16,28.6).e('gnat',5,14).e('wasp',9,27);sib(r,15.6,27.6)});
room('k9','Dead Beat','clock',3,2,1,1,r=>{r.open();nd(r,1,33.4,16,2);slL(r,1,34);slR(r,1,20);
  r.s(13,26.4,5,1.3);r.pend(9,2,17,1.8,.42,3.4);r.s(6,1,1.2,4,SLICK);r.s(12,1,1.2,4,SLICK);r.s(0,24,4,1.3);r.s(0,12,7.6,1.2);alcove(r,3.8,6.8,12,'d_k9');r.e('dancefloor',6,11.05,{f:'d_k9'}).e('etch',12.4,14.6,{txt:'impress me'});
  r.e('cricket',2.6,23.4).e('gnat',9,28);sib(r,2.8,10.6);sib(r,3,31.8);r.s(1,32.6,4,2)});
// ================= BELFRY =================
room('b1','Ladder of Bells','belfry',7,1,1,1,r=>{r.open();slL(r,20,16);slR(r,24,12);
  r.s(0,31,6.6,6,SLICK);r.s(12,31,7,6,SLICK);r.s(0,18.4,4.6,1.3);r.s(6.4,25.6,4.6,1.2);r.s(13.4,22.4,5,1.3);nd(r,1,22,1.4,8);nd(r,15.6,24.4,1.6,6);
  r.pend(9,3,12,2,.35,4,0,{bell:1});r.s(3,9,3,1.2);r.s(13,8,3,1.2);
  r.e('cradle',15.6,21.3).e('moth',9,22).e('gnat',9,8);sib(r,14.5,6.6)});
room('b2','Carillon','belfry',8,1,2,1,r=>{r.open();nd(r,1,33.4,34,2);r.s(1,1,34,1.4,SLICK);
  r.s(0,22.4,4.6,1.3);r.s(31,24.4,6,1.3);r.pend(10,3,16,2,.17,3.6,0,{bell:1,n:0});r.pend(18,3,12,1.8,.22,3.2,.3,{bell:1,n:2});r.pend(26,3,17,2.1,.17,3.8,.6,{bell:1,n:4});
  r.s(4,1,1.4,9);r.s(12.8,1,1.4,6);r.s(17,28,3,1.2);r.sc(6,14,1.1);
  r.e('wasp',14,24).e('wasp',22,10).e('gnat',30,14).e('moth',20,20);sib(r,18.5,26.6)});
room('b3','Louvres','belfry',10,1,1,1,r=>{r.open();
  r.blow(1.6,12,14.8,6,220);r.blow(1.6,20,14.8,5,-220);r.s(4,18.4,9,1.1,SLICK);r.s(4,25.4,14,1.2);r.s(0,24.4,4.6,1.3);r.s(0,31,6.6,6);r.s(12,31,7,6);r.s(5.4,1,1.2,6);r.s(12,1,1.2,6);r.s(13.6,20.4,5,1.2);
  r.e('latch',3.6,30,{f:'sc_o7'}).e('gnat',9,9).e('cricket',14,24.8).e('moth',8,15);sib(r,15,29.8)});
room('b4','The Rope Walk','belfry',8,0,2,1,r=>{r.open();nd(r,1,33.4,34,2);r.dark=.55;
  r.s(0,20.4,5,1.3);r.s(31,24.4,6,1.3);r.s(6.6,30,1.2,6);r.s(12,30,1.2,6);r.c(7.8,28,4.2,10,.3);
  r.sp(10,2,10,11,.35);r.sp(18,2,18,17,.35);r.sp(26,2,26,13,.35);r.sc(10,11.6,.9);r.sc(18,17.6,.9);r.sc(26,13.6,.9);
  r.e('cradle',3.4,19.3).e('wasp',14,14).e('wasp',22,20).e('gnat',30,12).e('moth',18,8);sib(r,18,25)});
room('b5','Weathercock','belfry',10,0,2,1,r=>{r.op(0,RB.box(1.5,-3,40,40,1));r.sky=1;
  r.s(0,26,9,12);r.c(7.8,24,4.4,14,.3);r.s(12.2,28,24,10);r.sp(22,28,22,12,.5);r.sp(17,14,27,14,.4);r.sc(22,11,1);r.s(28,22,3,1.2);r.sc(33,14,1.2);
  r.blow(12,2,22,9,-200,-20);r.up(31,12,5,16,220);r.s(0,24.4,4,2);
  r.e('aunt',18,26.7,{who:'maratus'}).e('gnat',14,18).e('gnat',30,18).e('gnat',26,8);sib(r,33,11.6);sib(r,22,8.8)});
room('b6','The Bourdon','belfry',5,0,3,1,r=>{r.open(2);r.dark=.4;
  r.s(0,32,60,6);r.c(43.8,29,4.4,9,.3);r.s(0,22.4,6,1.3);r.s(48,20.4,8,1.3);r.s(7.5,25,4,1.2);r.s(43,24.5,4,1.2);r.s(9.5,14,4,1.2);r.s(40,14,4,1.2);
  r.pend(26.5,3,18.5,3.4,.12,5,0,{bell:2,mat:SLICK});r.pend(16,3,20.5,2,.09,4,.2,{bell:2,mat:SLICK});r.pend(37,3,20.5,2,.09,4,.6,{bell:2,mat:SLICK});
  r.e('boss',27,8,{k:'pip',v:'bells'}).e('etch',27,28.6,{txt:'he goes where the string sang.\nput a bell in his way'})});
room('b7','Pigeon Loft','belfry',11,1,1,1,r=>{r.open();nd(r,1,33.4,16,2);slL(r,24,10);slR(r,1,32);
  r.s(0,20.4,5,1.3);r.s(1,1,16,1.4,SLICK);r.blow(1.6,22,15,8,60,-190);r.s(12,17,4,1.2);r.s(2,9,4,1.2);r.gate(1,5.6,6,.8,'dance');r.s(6.3,-1,.9,7.4);
  r.e('etch',9,13.4,{txt:'dance, and the door\nwill want to watch'});sib(r,4,3.6);sib(r,14,15.6);r.e('dancefloor',4,8)});
room('b8','The Observatory','belfry',3,0,2,1,r=>{r.open();r.dark=.35;r.s(0,31,36,6);r.sc(18,31,6);r.sp(18,20,27,9,1.4,SLICK);r.sp(18,20,14,25,1,SLICK);
  r.s(30,22.4,6,1.3);r.s(1,16,5,1.3);r.s(8,9,4,1.2);
  r.e('quiet',6,29.7).e('etch',11,20,{txt:'some of them only come\nwhen it is very still'}).e('gnat',24,18).e('gnat',10,14);sib(r,10,7.6);sib(r,28.6,6.4)});
// ================= THE SILK ROOMS =================
room('s1','The Cocoonery','silk',9,9,2,1,r=>{r.open();r.s(0,31,36,6);
  for(let i=0;i<6;i++){r.sc(5+i*5.4,10+((i*7)%4)*2.6,1.5)}
  r.s(8,22,5,1.2);r.s(22,20,5,1.2);r.s(30,24.4,7,1.3);
  r.e('portal',2.9,30.6,{to:'h1',need:0}).e('etch',4.6,27.6,{txt:'back down\nto the harp'}).e('cradle',9,30).e('etch',14,26.6,{txt:'every string in the House\nwas somebody’s bed'}).e('etch',26,14.6,{txt:'three thousand cocoons\nto the octave.\nnobody asked them.'}).e('moth',12,15).e('moth',20,12).e('moth',28,16)});
room('s2','The Reeling Room','silk',11,6,1,4,r=>{r.open();
  r.s(0,132.4,6,1.3);const g=rng(77);r.s(0,140,20,6);
  let y=126;const x0=[11,3,9,2,12,6];
  for(let i=0;y>14;i++){const x=x0[i%6];
    if(i%7===2){r.gear(9,y-1,2.6,i%2?1.1:-1.1)}
    else if(i%7===4){r.lift(2,y,3.6,1.1,9.4,0,4.4)}
    else r.s(x,y,4.4,1.2);
    y-=5.2}
  slL(r,20,108);slR(r,20,108);r.s(5,60,8,1.2);r.s(0,14.4,6,1.3);r.s(0,90,4,1.2);r.s(14,40,5,1.2);
  nd(r,1,104,2.4,5);nd(r,14.6,72,2.4,5);nd(r,1,48,2.4,5);nd(r,14.6,28,2.4,5);
  r.e('ck',9,59).e('gnat',9,100).e('gnat',9,75).e('gnat',9,40)});ROOMS.s2.rise=1; // the Quiet climbs after you
room('s3','The Hush','silk',9,6,2,1,r=>{r.open(2);r.s(0,31,40,6);r.s(30,16.4,7,1.3);r.s(1,24,5,1.2);
  r.peg(11,24,12.5,13.5,23.5,13.5,25,24,18,27,18,8.5);r.e('hush',18,17).e('portal',18,30.6,{to:'h1',need:0,flag:'sung'}).e('etch',18,28,{txt:'the quiet way home',flag:'sung'})});


// ---------- density pass: architecture that breaks up the open boxes ----------
const EXTRA={
 p2:r=>{r.sp(12,13.4,20,16.6,.5);r.s(29.5,6,1.2,7);r.s(4,11,4,1.1);r.sc(27,14.4,.9)},
 p3:r=>{r.sp(3,5.4,9,9.4,.55);r.s(19,4,1.2,6);r.s(27,4.6,6,1.1);r.sc(19.6,21,1);r.s(5.6,26,1.2,5.2);r.sp(25,30,30,27.6,.5)},
 p4:r=>{r.s(7,26.4,3.4,1.1);r.sp(2,43.4,7,47,.5);r.s(12,53,1.2,6.4);r.s(4.6,60,1.2,4.8);r.sc(13,37.6,.9)},
 p6:r=>{r.s(13.4,4.6,1.2,6);r.sp(23.4,11.4,26.8,14,.45);r.sc(20,25.6,1)},
 p8:r=>{r.s(12,5,1.2,8);r.sp(3,18.6,7,17,.5);r.sc(13.4,20,1.1)},
 p11:r=>{r.s(3,20,3.4,1.1);r.s(12,9,3.6,1.1);r.s(12.6,28.4,1.2,5);r.s(29.6,8,3.4,1.1);r.s(30,27,3.4,1.1);r.sc(23,23,.9)},
 o1:r=>{r.s(4,10,1.6,1.6,SLICK,.8);r.sp(3,19.6,7,21,.5);r.s(9.6,5,1.4,9,SLICK,.7);r.s(14,16.6,4,1.1)},
 o2:r=>{r.s(5,14.6,3,1.1);r.s(26,4,1.4,8,SLICK,.7);r.sp(20,18.6,23.4,20,.45)},
 o3:r=>{r.s(4,8,1.6,6,SLICK,.8);r.s(13.6,16,4,1.1);r.sp(5,20.6,9,22,.5)},
 o5:r=>{r.s(12.6,3,1.6,9,SLICK,.8);r.s(21.6,18,1.6,8,SLICK,.8);r.s(6,18,1.2,5)},
 o6:r=>{r.s(20,27.4,4,1.1);r.s(9,27,4,1.1)},
 o9:r=>{r.s(8.2,17,1.6,7,SLICK,.8);r.s(4,30,4,1.1)},
 w1:r=>{r.s(8,8,1.4,7,SLICK,.7);r.s(3,20.4,4,1.1);r.sc(12.6,12,1.3)},
 w2:r=>{r.s(22,5.4,4,1.1);r.sc(24,16,1.3);r.s(8.4,20,1.2,9)},
 w5:r=>{r.s(3.4,10,4,1.1);r.s(28,6,4,1.1);r.s(9.4,31,1.2,4);r.s(25,31,1.2,4)},
 w10:r=>{r.s(12,6,1.4,6,SLICK,.7);r.sc(6,20,1.2)},
 k2:r=>{r.s(3,26.4,4,1.1);r.s(14.4,7.6,3,1.1)},
 k5:r=>{r.sc(10,24.4,1.1);r.s(8.4,16.6,3,1.1)},
 k7:r=>{r.sc(27.6,24,1.1);r.sc(6.6,12,1.1)},
 k8:r=>{r.s(2,10,3.6,1.1);r.s(5.6,28.4,3,1.1);r.sc(13.4,22.4,1)},
 k9:r=>{r.s(13.4,16,3.4,1.1);r.s(3.6,17.6,3,1.1);r.s(6,29,3,1.1)},
 b1:r=>{r.sp(4,13.4,6.4,15,.45);r.s(12.6,16,3,1.1)},
 b2:r=>{r.s(8,25.6,3,1.1);r.s(26.6,26,3,1.1);r.sp(30,8,34,11,.5);r.sp(2,9,3,15,.45)},
 b3:r=>{r.s(8.4,6,1.2,5);r.sc(4,9,1);r.s(9,28,1.2,4)},
 b4:r=>{r.s(17,28.6,3,1.1);r.s(8,16.6,3,1.1);r.s(24.6,20.6,3,1.1);r.sp(29,8,33,10,.5)},
 b7:r=>{r.s(7,25,3,1.1);r.sc(9.6,17.4,1.1)},
 b8:r=>{r.s(25.4,26,3,1.1);r.s(13,4.6,1.2,8);r.sp(22,4,30,3,.5);r.s(4,22.6,4,1.1);r.sc(31,13,1.2)},
 s1:r=>{r.s(14,27,4,1.1);r.s(15.4,3,1.1,8);r.s(27,25.6,1.1,6);r.sp(4,17.4,8,16,.5)}
};
// walls you cannot simply stroll around: strips of needles, thicker the deeper you go
const THORN={piano:.35,organ:.5,cistern:.35,clock:.55,belfry:.6},NOTHORN=new Set(['p1','p5','p7','o7','o4','o6','w3','w4','w6','w7','k1','k7','k4','b5','b6','b8']);

// ---------- doors: [a,b,offset along the shared edge in room a's tiles, options] ----------
const DOORS=[
['c1','c2',11],['c2','h1',6],['h1','p1',24],['h1','o1',10],['h1','k1',8],['c1','w1',7,{felt:1}],['c1','o9',22,{felt:1}],
['p1','p2',14],['p2','p3',26],['p2','p4',6],['p3','p4',26],['p4','p5',16],['p5','p6',26],['p6','p7',6],['p7','p8',18],['p8','p2',6,{gate:'sc_p2'}],['p8','p9',22,{felt:1}],['p4','p10',60],['p4','p11',62,{felt:1}],['p11','w3',22,{felt:1}],['p2','p6',20,{gate:'sc_p6'}],
['o1','o2',24],['o2','o3',8],['o2','o4',12],['o2','o5',26],['o5','o6',18],['o4','o6',8],['o4','o7',8],['o4','o11',50],['o4','o10',24],['o3','o8',20],['o8','o4',20],['o1','o9',8,{felt:1}],['o9','o5',20,{gate:'sc_o5'}],['o3','k8',12,{felt:1}],['o5','w10',8,{felt:1}],
['w1','w3',22],['w1','w2',8],['w3','w4',8],['w2','w4',12],['w2','w6',26,{gate:'sc_w6'}],['w2','w8',10],['w4','w7',20],['w4','w5',8],['w5','w6',18,{gate:'h_w5'}],['w5','w9',24],['w7','w9',26],['w7','p11',26,{gate:'sc_w7'}],['w8','w10',8],
['k1','k2',14],['k1','k3',8],['k2','k3',8],['k2','k8',20],['k3','k5',16],['k3','k4',20],['k3','k7',8],['k5','k9',22],['k5','k6',8],['k6','k9',8],['k6','k7',18],['k4','k8',8],['k4','b1',8],['k7','b1',14],
['b1','b2',18],['b1','b6',8],['b2','b4',8],['b2','b3',20],['b3','b5',8],['b3','b7',16],['b3','o7',8,{gate:'sc_o7'}],['b4','b5',20],['b4','b6',16],['b6','b8',18],
['s1','s2',20],['s2','s3',12]];
for(const[a,b,o,x={}]of DOORS){const A=ROOMS[a],B=ROOMS[b];let sa,sb,ob;
  if(A.x+A.cw===B.x&&A.y<B.y+B.ch&&B.y<A.y+A.ch){sa='r';sb='l';ob=o+(A.y-B.y)*CH}
  else if(B.x+B.cw===A.x&&A.y<B.y+B.ch&&B.y<A.y+A.ch){sa='l';sb='r';ob=o+(A.y-B.y)*CH}
  else if(A.y+A.ch===B.y){sa='d';sb='u';ob=o+(A.x-B.x)*CW}
  else if(B.y+B.ch===A.y){sa='u';sb='d';ob=o+(A.x-B.x)*CW}
  else throw new Error('door not adjacent '+a+' '+b);
  const la=sa==='l'||sa==='r'?B.h:B.w;if(ob<0||ob+DOOR>la)throw new Error('door off edge '+a+' '+b+' '+ob);
  const id=a+'-'+b;A.doors.push({id,to:b,side:sa,o,s:DOOR,...x});B.doors.push({id,to:a,side:sb,o:ob,s:DOOR,...x})}
{const u=new Map();for(const r of Object.values(ROOMS))for(let i=0;i<r.cw;i++)for(let j=0;j<r.ch;j++){const k=(r.x+i)+','+(r.y+j);if(u.has(k))throw new Error('overlap '+r.id+' '+u.get(k));u.set(k,r.id)}}
function doorPos(room,d){return d.side==='l'?[2.5*T,(d.o+d.s/2)*T]:d.side==='r'?[(room.w-2.5)*T,(d.o+d.s/2)*T]:d.side==='u'?[(d.o+d.s/2)*T,2.5*T]:[(d.o+d.s/2)*T,(room.h-2.5)*T]}
function doorAt(room,x,y,m=.9){for(const d of room.doors){const a=(d.side==='l'||d.side==='r'?y:x)/T;if(a<d.o-.6||a>d.o+d.s+.6)continue;
  if(d.side==='l'&&x<m*T||d.side==='r'&&x>(room.w-m)*T||d.side==='u'&&y<m*T||d.side==='d'&&y>(room.h-m)*T)return d}return null}
