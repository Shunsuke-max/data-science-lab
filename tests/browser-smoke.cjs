const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script src="([^"]+)"[^>]*><\/script>/g)].map(m=>fs.readFileSync(path.join(root,m[1]),'utf8'));
assert.equal(scripts.length,5);
const els={},writes={};
for(const m of html.matchAll(/<(input|select|button|svg|output|div|p|tbody|small|label|span)\b[^>]*\bid="([^"]+)"[^>]*>/g)){
 const tag=m[0],id=m[2];let inner="";
 els[id]={value:tag.match(/\bvalue="([^"]+)"/)?.[1]??"",checked:tag.includes(" checked"),textContent:"",get innerHTML(){return inner},set innerHTML(v){writes[id]=(writes[id]||0)+1;inner=v},setAttribute(){}};
}
els["ex-point"].value="2";els["ex-metric"].value="mse";
const document={getElementById:id=>{assert(els[id],"Missing "+id);return els[id]},documentElement:{},querySelectorAll:()=>[]};
const ctx=vm.createContext({document,console});
vm.runInContext(scripts.join("\n")+"\nthis.lab={step,read:()=>({a,b,stopReason,hist:hist.length}),advancedLabs,exploreLabs,statisticalLabs,DSLMath};",ctx);
const {lab}=ctx,near=(a,b)=>assert(Math.abs(a-b)<1e-8,a+" != "+b);
assert.equal(els.mse.textContent,"2.750");
els.optimal.onclick();assert.equal(els.mse.textContent,"0.560");assert.match(els["ex-space-eq"].textContent,/\(1.20, 0.80\)/);
lab.step(1);assert.equal(lab.read().stopReason,"converged");
els["ex-lad"].onclick();assert.equal(els.mse.textContent,"0.575");els["ex-metric"].value="mae";els["ex-metric"].onchange();assert.match(els["ex-metric-value"].textContent,/0.500/);
els["ex-sa"].value="1.1";els["ex-sa"].oninput();near(lab.read().a,1.1);
els["ex-a-number"].value="0.9";els["ex-a-number"].onchange();near(lab.read().a,.9);
els["ex-a-number"].value="99";els["ex-a-number"].onchange();near(lab.read().a,.9);
els.reset.onclick();els.lr.value="0.025";els.many.onclick();assert(Number(els.mse.textContent)<2.75);
els["ex-back"].onclick();assert.equal(lab.read().hist,50);
els.reset.onclick();els.lr.value="0.1";els.many.onclick();assert.equal(lab.read().stopReason,"diverged");
els.reset.onclick();els["ex-x"].value="2.7";const before=writes["ex-models"];els["ex-x"].oninput();assert.equal(writes["ex-models"],before);
els.lang.onclick();assert.equal(document.documentElement.lang,"en");assert.match(els["ex-observe-note"].textContent,/interpolation/);
els["adv-sigma"].value="0";els["adv-sigma"].oninput();assert.match(els["adv-stat-note"].textContent,/1.200.*0.800.*0.000/);
const d=[[1,2],[2,4],[3,3],[4,6],[5,7]];
for(const [x,y] of d){near(lab.advancedLabs.interpolation(x),y);near(lab.advancedLabs.product(x),0)}
near(lab.advancedLabs.mse(d,...lab.advancedLabs.ols(d)),.56);near(lab.advancedLabs.lad(d)[0],1.25);
els.optimal.onclick();assert.match(els["adv-geo-note"].textContent,/Σe = 0.000 · Σxe = 0.000/);
assert(Object.values(els).every(e=>!e.innerHTML.includes("NaN")));
near(lab.DSLMath.t975(18),2.100922040);const result=lab.statisticalLabs.inference();assert(result.q.pi>result.q.ci);const models=lab.statisticalLabs.general();for(let i=1;i<models.length;i++)assert(models[i].train<=models[i-1].train+1e-8);assert(models.every(m=>Number.isFinite(m.test)));assert.equal(lab.statisticalLabs.collinear().length,3);assert(Object.values(els).every(e=>!e.innerHTML.includes("NaN")));assert.equal(els["ed-mse"].textContent,"0.560");assert.equal(els["ed-sse"].textContent,"2.800");assert.equal(els["ed-residual"].textContent,"-1.40");assert.match(els["ed-measure-plot"].innerHTML,/polyline/);assert.match(els["ed-ci-range"].textContent,/\[/);assert(Number.isFinite(Number(els["ed-test"].textContent)));const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);for(const match of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(match[1]),match[1]);assert(html.indexOf('id="residual-table"')<html.indexOf('id="measure"'));assert(html.indexOf('id="coordinates"')<html.indexOf('id="conditioning"'));console.log("Integrated regression, statistical learning and editorial readouts: passed.");
