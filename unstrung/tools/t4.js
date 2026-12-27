require('./shot')(async(p,c)=>{const E=s=>p.evaluate(s=>__E(s),s),W=ms=>p.waitForTimeout(ms);const ok=(n,v)=>console.log(v?'PASS':'FAIL',n,v===true?'':v);
 await p.tap('#bnew');await W(800);ok('audio context running',await E("AU.ctx?AU.ctx.state:JSON.stringify(Object.keys(AU))"));
 await E("G.st.ab.swing=1;G.st.ab.grip=1;G.st.flags.v_piano=1;G.st.sibs.push('c2.0');enter('h1',{x:18*T,y:30*T});G.trans=null");await W(500);
 await E("leap(.5,-.86,1)");await W(1200);const n=await E("G.env.strands.length");await E("save()");
 await p.reload();await W(700);ok('continue button shown',await p.isVisible('#bcont'));await p.screenshot({path:'shots/v/title.png'});await p.tap('#bcont');await W(900);
 ok('restored room',(await E("G.room.id"))==='h1');ok('restored ability+voice',await E("!!G.st.ab.swing&&!!G.st.flags.v_piano"));ok('restored threads '+n,(await E("G.env.strands.length"))===n);
 // hint pricks map
 await E("G.st.met.pholcus=1;talk(G.ents.find(e=>e.t==='aunt'))");for(let i=0;i<12;i++){await E("UI.dlg&&UI.dlgTap()");await W(60)}ok('hint',await E("G.mode+' '+G.st.hint"));
 await E("G.st.flags.s_piano=1;G.unstrung();talk(G.ents.find(e=>e.t==='aunt'))");for(let i=0;i<12;i++){await E("UI.dlg&&UI.dlgTap()");await W(60)}ok('hint2',await E("G.st.hint"));await W(200);await p.tap('#mapb');await W(500);await p.screenshot({path:'shots/v/hint.png'});await p.tap('#mclose');await W(200);ok('map closes',(await E("G.mode"))==='play');
 // lever flip
 const lr=await E("Object.values(ROOMS).filter(r=>{const b=new RB(r.w,r.h);r.f(b);return b.ents.some(e=>e.t==='lever')}).map(r=>r.id).join()");console.log('lever rooms',lr);
 await E(`enter('${lr.split(',')[0]}',{x:9*T,y:30*T});G.trans=null`);await W(300);await E("interact(G.ents.find(e=>e.t==='lever'))");await W(120);await p.screenshot({path:'shots/v/flip0.png'});await W(200);await p.screenshot({path:'shots/v/flip1.png'});await W(900);await p.screenshot({path:'shots/v/flip2.png'});ok('gravity flipped',(await E("G.env.gd"))===-1);ok('lands on ceiling',await E("G.P.st+' ny'+(G.P.n?G.P.n.ny.toFixed(1):'')"));
 // real touch aim while flipped goes where the finger goes
 const cdp=await c.newCDPSession(p);const T=(t,x,y)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x,y}]});
 const a=JSON.parse(await E("JSON.stringify([G.P.x,G.P.y,G.st.leaps])"));await T('touchStart',200,600);for(let i=1;i<9;i++){await T('touchMove',200,600-i*9);await W(16)}await T('touchEnd');await W(250);const b=JSON.parse(await E("JSON.stringify([G.P.x,G.P.y,G.st.leaps])"));ok('flipped swipe-up leaps up on screen',b[1]>a[1]+20&&b[2]>a[2]);
 // swim
 await E("G.st.ab.bell=1;enter('w6',{x:12*T,y:20*T});G.trans=null");await W(500);await T('touchStart',300,200);await W(500);await p.screenshot({path:'shots/v/swim0.png'});await T('touchEnd');
 await E("G.st.ab.balloon=1;G.boss=null;UI.boss(null);enter('o6',{x:9*T,y:30*T});G.trans=null");await W(300);await E("G.P.st==='ground'&&leap(.1,-1,1)");await W(700);await p.screenshot({path:'shots/v/bal.png'});
 await E("enter('b4',{x:18*T,y:30*T});G.trans=null");await W(400);await p.screenshot({path:'shots/v/dark.png'});
 // begin again wipes
 await E("save()");await p.reload();await W(500);await p.tap('#bnew');await W(300);console.log('after begin-again tap:',await p.evaluate(()=>document.querySelector('#bnew').textContent),await E("G.mode+' sibs'+G.st.sibs.length"));
});
