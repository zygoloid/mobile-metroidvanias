import fs from 'fs';const d='src/';const js=fs.readdirSync(d).filter(f=>/^\d.*\.js$/.test(f)).sort().map(f=>`// ===== ${f} =====\n`+fs.readFileSync(d+f,'utf8')).join('\n');
let font='';if(fs.existsSync('font.woff2'))font=['normal','italic'].map(s=>{const f=s==='italic'?'font-italic.woff2':'font.woff2';return fs.existsSync(f)?`@font-face{font-family:"IM Fell DW Pica";font-style:${s};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(f).toString('base64')}) format("woff2")}`:''}).join('\n');
const h=fs.readFileSync(d+'index.html','utf8').replace('/*FONT*/',()=>font).replace('/*JS*/',()=>js);fs.writeFileSync('index.html',h);console.log('index.html',(h.length/1024).toFixed(0)+'KB');
try{new Function(js)}catch(e){console.log('SYNTAX',e.message);process.exit(1)}
// test build: same game, plus an eval hook (__E) and a way to stop the loop (__stop)
fs.mkdirSync('out',{recursive:true});fs.writeFileSync('out/test.html',h.replace('self.__U={','self.__E=s=>eval(s);self.__U={').replace(/requestAnimationFrame\(frame\);const raw/,'if(!self.__stop)requestAnimationFrame(frame);const raw'));
