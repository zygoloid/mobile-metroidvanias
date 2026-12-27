const fs=require('fs');require('./shot')(async(p,c)=>{await p.waitForTimeout(300);await p.tap('#bnew');await p.waitForTimeout(700);const cdp=await c.newCDPSession(p);const T=(t,x,y)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x,y}]});
 let k=0;const clip={x:0,y:380,width:390,height:460};const S=async()=>p.screenshot({path:`shots/m${k++}.png`,clip});
 await T('touchStart',120,790);await T('touchEnd');await p.waitForTimeout(250);await S();await p.waitForTimeout(300);await S(); // walking
 await p.waitForTimeout(500);
 await T('touchStart',200,600);for(let i=1;i<=8;i++){await T('touchMove',200+i*1,600-i*9);await p.waitForTimeout(20)}await p.waitForTimeout(150);await S();await T('touchEnd');for(let i=0;i<6;i++){await p.waitForTimeout(40);await S()}
 await p.waitForTimeout(900);await S();await S();await S();
 console.log(await p.evaluate(()=>JSON.stringify({st:__U.G.P.st,x:__U.G.P.x/24,y:__U.G.P.y/24,str:__U.G.env.strands.length,leaps:__U.G.st.leaps})))},{dsf:2});
