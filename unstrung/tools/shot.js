for(const d of ['out','shots/v'])require('fs').mkdirSync(__dirname+'/../'+d,{recursive:true});
const{chromium,devices}=require('playwright');
module.exports=async(fn,o={})=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:o.dsf||1,viewport:{width:390,height:844}});const p=await c.newPage();p.setDefaultTimeout(5000);const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});await p.goto('file://'+(o.file||__dirname+'/../out/test.html')+'');await p.waitForTimeout(300);
 try{await fn(p,c)}finally{if(errs.length)console.log('ERRORS',[...new Set(errs)].slice(0,8));await b.close()}};
