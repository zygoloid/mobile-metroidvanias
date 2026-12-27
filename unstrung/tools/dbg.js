const fs=require('fs');require('./shot')(async p=>{await p.evaluate(()=>{self.__stop=1});await p.evaluate(s=>__E(s),fs.readFileSync(__dirname+'/bot.js','utf8'));
console.log(await p.evaluate(s=>__E(s),process.argv[2]))});
