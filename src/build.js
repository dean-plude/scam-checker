const fs=require('fs');
const eng=fs.readFileSync(__dirname+'/engine.js','utf8').replace("if(typeof module!=='undefined')module.exports=SC;\n","");
const page=fs.readFileSync(__dirname+'/page.html','utf8');
const i=page.indexOf('/*ENGINE*/');if(i<0)throw new Error('no marker');
fs.writeFileSync(__dirname+'/scam-checker.html',page.slice(0,i)+eng+page.slice(i+10));
console.log('built',fs.statSync(__dirname+'/scam-checker.html').size);
