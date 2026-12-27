require('./shot')(async p=>{await p.waitForTimeout(2600);await p.screenshot({path:'shots/a0.png'});await p.tap('#bnew');await p.waitForTimeout(900);await p.screenshot({path:'shots/a1.png'});
 await p.evaluate(()=>{const U=__U;U.enter('h1',{x:4*24,y:29.8*24})});await p.waitForTimeout(700);await p.screenshot({path:'shots/a2.png'});
 await p.evaluate(()=>{__U.enter('p2',{x:30*24,y:17*24})});await p.waitForTimeout(700);await p.screenshot({path:'shots/a3.png'})});
