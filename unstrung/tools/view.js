// view.js name... : phone-size captures of scenes, live loop running
const S={
 swing:['p6',"G.st.ab.swing=1",async(p,s)=>{await p.evaluate(()=>__E("G.P.st==='ground'&&leap(.3,-.95,1)"));await p.waitForTimeout(260);await p.evaluate(()=>__E("(()=>{const f=G.P.f;if(f)for(let r=0;r<40;r++){const a=-PI/2+rnd(-.7,.7),d=ray(G.env,f.x,f.y,cos(a),sin(a),T*10);if(d>40){const q=nearNode(G.env,f.x+cos(a)*d,f.y+sin(a)*d,30);if(anchorable(q)){f.rope={x:q.x,y:q.y,L:d};break}}}})()"));for(let i=0;i<4;i++){await s();await p.waitForTimeout(160)}}],
 sisters:['h1',"G.st.sibs=Object.keys(ROOMS).slice(0,40).map((r,i)=>r+'x'+i);G.st.ab.swing=1",async(p,s)=>{await s();await p.touchscreen.tap(300,760);await p.waitForTimeout(400);await s()}],
 dialog:['h1',"",async(p,s)=>{await p.evaluate(()=>__E("(()=>{const e=G.ents.find(e=>e.t==='aunt');talk(e)})()"));await p.waitForTimeout(1500);await s();}],
 map:['p3',"G.st.ab.swing=1;for(const k of Object.keys(ROOMS).slice(0,30))G.st.seen[k]=1",async(p,s)=>{await p.tap('#mapb');await p.waitForTimeout(900);await s();await p.tap('#mopt');await p.waitForTimeout(500);await s()}],
 knock:['p7',"G.st.ab.swing=1",async(p,s)=>{await p.waitForTimeout(2600);await s();await p.waitForTimeout(1200);await s();await p.waitForTimeout(700);await s()}],
 vox:['o7',"G.st.ab.swing=1",async(p,s)=>{await p.waitForTimeout(2800);await s();await p.waitForTimeout(900);await s()}],
 cuckoo:['k7',"G.st.ab.grip=1",async(p,s)=>{await p.waitForTimeout(3600);await s();await p.waitForTimeout(700);await s()}],
 under:['w6',"G.st.ab.bell=1;G.st.ab.grip=1",async(p,s)=>{await p.waitForTimeout(2800);await s();await p.waitForTimeout(700);await s()}],
 pip:['b6',"G.st.ab.grip=1",async(p,s)=>{await p.waitForTimeout(2000);await p.evaluate(()=>__E("leap(.4,-.9,1)"));await p.waitForTimeout(1500);await s();await p.waitForTimeout(500);await s()}],
 hush:['s3',"for(const v of VORD){G.st.flags['v_'+v]=1;G.st.flags['s_'+v]=1}",async(p,s)=>{await p.waitForTimeout(4600);await s();await p.evaluate(()=>{while(__E('UI.dlg'))__E('UI.dlgTap()')});await p.waitForTimeout(1900);await s()}],
 chase:['s2',"for(const v of VORD)G.st.flags['v_'+v]=1;G.st.ab.grip=1",async(p,s)=>{await p.waitForTimeout(600);await p.evaluate(()=>__E("leap(.2,-.95,1)"));await p.waitForTimeout(2500);await s()}],
 concert:['h1',"Object.assign(G.st,JSON.parse(SAVEDATA));for(const v of VORD)G.st.flags['s_'+v]=1;G.st.done=5000",async(p,s)=>{await p.evaluate(()=>__E("startConcert()"));for(let i=0;i<4;i++){await p.waitForTimeout(4000);await s()}}],
};
const fs=require('fs');require('./shot')(async(p,c)=>{for(const k of process.argv.slice(2)){const[r,setup,fn]=S[k];const sv=fs.readFileSync(__dirname+'/../out/save_crit.json','utf8');
 await p.evaluate(([r,setup,sv])=>{self.SAVEDATA=sv;__E("begin(true);G.trans=null;G.mode='play';"+setup+`;G.env=null;G.room=null;enter('${r}',{x:12*T,y:30*T});UI.start&&0;document.getElementById('start').style.display='none';if(!${/^(p7|o7|w6|k7|b6|s3)$/.test(r)}){}`);document.querySelector('#start')&&0},[r,setup,sv]);await p.waitForTimeout(700);let i=0;await fn(p,async()=>{await p.screenshot({path:`shots/v/${k}${i++}.png`,timeout:20000})});console.log(k,await p.evaluate(()=>__E("G.mode+' '+G.P.st+' '+G.st.legs")))}},{dsf:1});
