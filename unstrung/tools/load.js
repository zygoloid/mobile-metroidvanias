const fs=require('fs'),path=require('path');
module.exports=(files,extra='')=>{const d=path.join(__dirname,'../src/');const src=files.map(f=>fs.readFileSync(d+f,'utf8')).join('\n');return new Function(src+'\n'+extra)()};
