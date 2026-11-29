const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'),script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const els={};const doc={getElementById:(id)=>els[id]??=({value:id==='lr'?'0.025':'',textContent:'',innerHTML:''}),documentElement:{},querySelectorAll:()=>[]};
vm.runInNewContext(script,{document:doc});assert.equal(els.mse.textContent,'2.750');
els.optimal.onclick();assert.equal(els.av.textContent,'1.200');assert.equal(els.bv.textContent,'0.800');assert.equal(els.mse.textContent,'0.560');
els.reset.onclick();els.many.onclick();assert(Number(els.mse.textContent)<2.75);
els.lang.onclick();assert.equal(doc.documentElement.lang,'en');els.reset.onclick();els.lr.value='0.1';els.many.onclick();assert(els.warning.textContent.includes('divergence'));console.log('JS interaction smoke checks passed (mock DOM)');
