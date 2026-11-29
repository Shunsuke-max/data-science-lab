/* Advanced learning experiments. All data are synthetic; no network access. */
function advanced(doc,data,state,setModel){
  const $=id=>doc.getElementById(id),tr=(j,e)=>state().lang==="ja"?j:e, num=id=>Number($(id).value),put=(id,s)=>{$(id).textContent=s},fmt=(x,d=3)=>Math.abs(x)<1e-10?(0).toFixed(d):x.toFixed(d);
  const blue="#315c9e",teal="#087e83",orange="#b75a16",gray="#64748b",purple="#8552b1";
  function ols(d){const f=DSLMath.ols(d);return [f.a,f.b]}
  function mse(d,a,b){return DSLMath.mse(d,x=>a*x+b)}
  function lad(d){let best=[0,0],v=Infinity;for(let i=0;i<d.length;i++)for(let j=i+1;j<d.length;j++){let [x,y]=d[i],[u,w]=d[j];if(x===u)continue;let a=(w-y)/(u-x),b=y-a*x,l=d.reduce((s,[t,z])=>s+Math.abs(z-a*t-b),0);if(l<v-1e-10){best=[a,b];v=l}}return best}
  const line=(x,y,u,v,c=gray,w=1,d="")=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" ${d?'stroke-dasharray="'+d+'"':""}/>`;
  const dot=(x,y,c=blue,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const txt=(x,y,s,c=gray,align="middle")=>`<text x="${x}" y="${y}" text-anchor="${align}" style="fill:${c}">${s}</text>`;
  function plot(id,xlo,xhi,ylo,yhi,draw){
    const X=x=>44+370*(x-xlo)/(xhi-xlo),Y=y=>248-220*(y-ylo)/(yhi-ylo);
    let s="";for(let i=0;i<=5;i++){let x=xlo+(xhi-xlo)*i/5,y=ylo+(yhi-ylo)*i/5;s+=line(X(x),28,X(x),248,"#e3e9e9")+txt(X(x),265,Number(x.toPrecision(3)))+line(44,Y(y),414,Y(y),"#e3e9e9")+txt(37,Y(y)+4,Number(y.toPrecision(3)),gray,"end")}
    s+=line(44,28,44,248)+line(44,248,414,248);
    if(xlo<0&&xhi>0)s+=line(X(0),28,X(0),248,gray);if(ylo<0&&yhi>0)s+=line(44,Y(0),414,Y(0),gray);
    $(id).innerHTML=s+`<defs><clipPath id="${id}-clip"><rect x="44" y="28" width="370" height="220"/></clipPath></defs><g clip-path="url(#${id}-clip)">${draw(X,Y)}</g>`;
  }
  function poly(X,Y,lo,hi,f,c,dash=""){return `<polyline points="${Array.from({length:181},(_,i)=>{const x=lo+(hi-lo)*i/180;return `${X(x)},${Y(f(x))}`}).join(" ")}" fill="none" stroke="${c}" stroke-width="2.3" ${dash?'stroke-dasharray="'+dash+'"':""}/>`}
  const points=(d,X,Y)=>d.map(([x,y])=>dot(X(x),Y(y))).join("");
  let selected=2,seed=1;
  function table(){ $("adv-data-rows").innerHTML=data.map(([x,y],i)=>`<tr ${i===selected?'class="advanced-highlight"':""}><td><button type="button" data-row="${i}" aria-pressed="${i===selected}">${i+1}</button></td><td>${x}</td><td>${y}</td></tr>`).join("");const [x,y]=data[selected];put("adv-data-note",`(x${selected+1}, y${selected+1}) = (${x}, ${y})`);plot("adv-data",0,6,0,8,(X,Y)=>points(data,X,Y)+line(X(x),Y(0),X(x),Y(y),orange,1.5,"3 3")+line(X(0),Y(y),X(x),Y(y),orange,1.5,"3 3")+dot(X(x),Y(y),orange,7));}
  $("adv-data-rows").onclick=e=>{const i=e.target?.dataset?.row;if(i!==undefined){selected=Number(i);table()}};
  const interpolation=x=>data.reduce((s,[xi,yi],i)=>s+yi*data.reduce((p,[xj],j)=>j===i?p:p*(x-xj)/(xi-xj),1),0);
  const product=x=>data.reduce((p,[xi])=>p*(x-xi),1);
  function unknown(){const c=num("adv-c");put("adv-c-v",fmt(c));const f=x=>interpolation(x);put("adv-unknown-note",`x=6: ${[-c,0,c].map(k=>fmt(f(6)+k*product(6),2)).join(" / ")}`);plot("adv-unknown",0,6,-12,15,(X,Y)=>[-c,0,c].map((k,i)=>poly(X,Y,0,6,x=>f(x)+k*product(x),[orange,teal,purple][i],i===1?"":"5 3")).join("")+points(data,X,Y));}
  function modelTable(){const models=[[tr("定数","Constant"),1,x=>4.4],[tr("直線","Line"),2,x=>1.2*x+.8],[tr("二次","Quadratic"),3,x=>4.4-2/7+1.2*(x-3)+(x-3)**2/7]];$("adv-model-rows").innerHTML=models.map(([name,k,f])=>`<tr><td>${name}</td><td>${k}</td><td>${fmt(data.reduce((s,[x,y])=>s+(y-f(x))**2,0)/data.length)}</td><td>${fmt(f(6))}</td></tr>`).join("")}
  const huber=e=>Math.abs(e)<=1?.5*e*e:Math.abs(e)-.5;
  function lossPlot(){let e=num("adv-e");put("adv-e-v",fmt(e,1));put("adv-loss-note",`|e| = ${fmt(Math.abs(e))} · e² = ${fmt(e*e)} · Huber = ${fmt(huber(e))}`);plot("adv-loss",-4,4,0,16,(X,Y)=>[[Math.abs,blue],[x=>x*x,teal],[huber,purple]].map(([f,c])=>poly(X,Y,-4,4,f,c,c===purple?"5 3":"")+dot(X(e),Y(f(e)),c,5)).join("")+line(X(e),Y(0),X(e),Y(e*e),orange,1.5,"4 3"))}
  function randFactory(s){return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return (s+.5)/4294967296}}
  function sample(){const n=num("adv-n"),sigma=num("adv-sigma"),r=randFactory(seed);return Array.from({length:n},()=>{const x=.1+5.8*r(),z=Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r());return [x,1.2*x+.8+sigma*z]})}
  function stat(){let d=sample(),[a,b]=ols(d),n=d.length,sigma=num("adv-sigma");put("adv-n-v",n);put("adv-sigma-v",fmt(sigma,1));$("adv-i").max=n;if(num("adv-i")>n)$("adv-i").value=n;const i=Math.max(0,Math.min(n-1,num("adv-i")-1)),[x,y]=d[i],pred=a*x+b,m=1.2*x+.8;
    put("adv-i-v",i+1);put("adv-stat-note",`â = ${fmt(a)} · b̂ = ${fmt(b)} · MSE = ${fmt(mse(d,a,b))}`);put("adv-error-note",`ε = ${fmt(y-m)} · e = ${fmt(y-pred)} · ŷ = ${fmt(pred)}`);
    const lo=Math.floor(Math.min(-2,...d.map(p=>p[1]),b,a*6+b)),hi=Math.ceil(Math.max(10,...d.map(p=>p[1]),b,a*6+b));
    plot("adv-stat",0,6,lo,hi,(X,Y)=>($("adv-truth").checked?poly(X,Y,0,6,t=>1.2*t+.8,gray,"5 4"):"")+poly(X,Y,0,6,t=>a*t+b,teal)+points(d,X,Y));
    plot("adv-error",0,6,lo,hi,(X,Y)=>poly(X,Y,0,6,t=>1.2*t+.8,gray,"5 4")+poly(X,Y,0,6,t=>a*t+b,teal)+points(d,X,Y)+line(X(x)-3,Y(y),X(x)-3,Y(m),purple,3,"4 2")+line(X(x)+3,Y(y),X(x)+3,Y(pred),orange,3)+dot(X(x),Y(y),blue,7)+dot(X(x),Y(m),purple,4)+dot(X(x),Y(pred),teal,4))
  }
  function outlier(){const x=num("adv-ox"),y=num("adv-oy"),d=[...data,[x,y]],[a,b]=ols(d),[c,v]=lad(d);put("adv-ox-v",fmt(x,1));put("adv-oy-v",fmt(y,1));put("adv-outlier-note",`OLS: ŷ=${fmt(a)}x + (${fmt(b)}) · LAD: ŷ=${fmt(c)}x + (${fmt(v)})`);plot("adv-outlier",0,10,Math.min(-5,y,b,v,a*10+b,c*10+v),Math.max(20,y,b,v,a*10+b,c*10+v),(X,Y)=>poly(X,Y,0,10,t=>1.2*t+.8,gray,"5 3")+poly(X,Y,0,10,t=>a*t+b,teal)+poly(X,Y,0,10,t=>c*t+v,purple,"5 3")+points(data,X,Y)+dot(X(x),Y(y),orange,7))}
  function geometry(){const {a,b}=state(),n=data.length,mx=data.reduce((s,p)=>s+p[0],0)/n,my=data.reduce((s,p)=>s+p[1],0)/n;const [aa,bb]=ols(data),sxx=data.reduce((s,p)=>s+(p[0]-mx)**2,0),e=data.map(([x,y])=>y-a*x-b),eStar=data.map(([x,y])=>y-aa*x-bb),r=Math.hypot(...eStar),yp=[Math.sqrt(n)*my,aa*Math.sqrt(sxx),r],fit=[Math.sqrt(n)*(a*mx+b),a*Math.sqrt(sxx),0],opt=[yp[0],yp[1],0],origin=[0,0,0];
    const scale=12/Math.max(1,Math.hypot(...fit)/15);const P=([x,y,z])=>[100+scale*(x+.7*y),225+scale*(-.25*x+.35*y-z*2.6)];
    const seg=(p,q,c,w=2,d="")=>line(...P(p),...P(q),c,w,d);
    $("adv-geometry").innerHTML=`<polygon points="${[[0,0,0],[14,0,0],[14,8,0],[0,8,0]].map(p=>P(p).join(",")).join(" ")}" fill="${teal}" opacity=".09" stroke="${teal}"/>`+seg(origin,[14,0,0],gray)+seg(origin,[0,8,0],gray)+seg(origin,yp,blue,2.5)+seg(origin,fit,teal,2.5)+seg(opt,yp,purple,2,"4 3")+seg(fit,yp,orange,2.5,"5 3")+dot(...P(yp),blue,5)+dot(...P(fit),teal,5)+dot(...P(opt),purple,4)+txt(P(yp)[0]+8,P(yp)[1]-7,"y",blue,"start")+txt(P(fit)[0]+8,P(fit)[1]+15,"ŷ",teal,"start")+txt(P(opt)[0]+5,P(opt)[1]-10,"ŷ*",purple,"start")+txt(190,268,tr("列空間","Column space"),teal);
    put("adv-geo-note",`Σe = ${fmt(e.reduce((s,t)=>s+t,0))} · Σxe = ${fmt(e.reduce((s,t,i)=>s+t*data[i][0],0))} · ‖e‖² = ${fmt(e.reduce((s,t)=>s+t*t,0))}`);
  }
  function conditioning(){const eta=num("adv-eta");put("adv-eta-v",fmt(eta));let svg="";const max=2.5,scale=32;for(let k=0;k<2;k++){let cx=110+220*k,cy=142;const X=x=>cx+scale*x,Y=y=>cy-scale*y;const H=k?[2,0,2]:[22,6,2];const delta=(x,y)=>[H[0]*x+H[1]*y,H[1]*x+H[2]*y];svg+=line(cx-80,cy,cx+80,cy,"#dce5e5")+line(cx,cy-80,cx,cy+80,"#dce5e5")+txt(cx,30,k?tr("標準化後","Standardized"):tr("変換前","Original"),teal);
    for(const level of [.15,.5,1,2]){let arr=Array.from({length:181},(_,i)=>{const t=i/180*Math.PI*2,u=Math.cos(t),v=Math.sin(t),d=Math.sqrt(2*level/(H[0]*u*u+2*H[1]*u*v+H[2]*v*v));return `${X(u*d)},${Y(v*d)}`});svg+=`<polyline points="${arr.join(" ")}" stroke="${teal}" opacity=".55" fill="none"/>`}
    let x=k?-.5*Math.sqrt(2):-.5,y=k?-1.3:.2,trace=[];for(let i=0;i<=30;i++){if(Math.abs(x)>max||Math.abs(y)>max)break;trace.push(`${X(x)},${Y(y)}`);let [gx,gy]=delta(x,y);x-=eta*gx;y-=eta*gy}
    svg+=`<polyline points="${trace.join(" ")}" fill="none" stroke="${orange}" stroke-width="2"/>`+dot(cx,cy,teal,3);if(trace.length)svg+=`<circle cx="${trace.at(-1).split(",")[0]}" cy="${trace.at(-1).split(",")[1]}" r="4" fill="${orange}"/>`;svg+=txt(cx,255,k?"κ=1":"κ≈69.99");
    }$("adv-condition").innerHTML=svg;put("adv-condition-note",tr("同じ初期予測・30反復。範囲外に出た経路は描画を終了。","Same initial predictions; 30 iterations. Paths stop being drawn outside the plot.")+` η=${fmt(eta)}`)}
  function update(){table();unknown();modelTable();lossPlot();stat();outlier();geometry();conditioning()}
  for(const [ids,fn] of [[["adv-c"],unknown],[["adv-e"],lossPlot],[["adv-n","adv-sigma","adv-i"],stat],[["adv-ox","adv-oy"],outlier],[["adv-eta"],conditioning]])for(const id of ids)$(id).oninput=fn;
  $("adv-truth").onchange=stat;$("adv-resample").onclick=()=>{seed++;stat()};$("adv-geo-opt").onclick=()=>setModel(...ols(data));
  update();return {update,geometry,ols,lad,mse,interpolation,product,sample};
}
const advancedLabs = advanced(document,data,()=>({a,b,lang}),set);
const previousRender=render;
let advancedLang=lang;
render=function(){previousRender();if(advancedLang!==lang){advancedLang=lang;advancedLabs.update()}else advancedLabs.geometry()};
(function setupNavigation(){
 const sections=Array.from(document.querySelectorAll("main > section[id]"));if(!sections.length)return;
 let index=Math.max(0,sections.findIndex(s=>"#"+s.id===location.hash)),presenting=false;const visited=new Set();try{JSON.parse(localStorage.getItem("dsl-visited")||"[]").forEach(id=>{if(sections.some(s=>s.id===id))visited.add(id)})}catch{}
 const btn=document.getElementById("adv-present"),prev=document.getElementById("adv-prev"),next=document.getElementById("adv-next"),progress=document.getElementById("adv-progress");
 function display(){sections.forEach((s,i)=>s.classList.toggle("presenting",i===index));document.body.classList.toggle("presentation-mode",presenting);btn.setAttribute("aria-pressed",String(presenting));prev.disabled=index===0;next.disabled=index===sections.length-1;visited.add(sections[index].id);try{localStorage.setItem("dsl-visited",JSON.stringify([...visited]))}catch{}progress.textContent=(index+1)+" / "+sections.length+" · "+visited.size+"/"+sections.length;updateChapterNav()}
 const chapterIds=["observations","parameters","measure","optimize","derive","coordinates","statistics","implement"];
 function updateChapterNav(){let group=chapterIds[0];for(const id of chapterIds){const p=sections.findIndex(s=>s.id===id);if(p>=0&&p<=index)group=id}document.querySelectorAll(".nav-inner a").forEach(a=>a.setAttribute("aria-current",a.getAttribute("href")==="#"+group?"true":"false"));const start=sections.findIndex(s=>s.id===group),end=sections.findIndex(s=>chapterIds.includes(s.id)&&sections.indexOf(s)>start),subset=sections.slice(start,end<0?sections.length:end);const sub=document.getElementById("ed-subnav");sub.replaceChildren();for(const s of subset){const a=document.createElement("a");a.href="#"+s.id;const heading=s.querySelector("h2,h3,summary");a.textContent=heading?.textContent||s.id;if(s.id===sections[index].id)a.setAttribute("aria-current","location");a.addEventListener("click",()=>{index=sections.indexOf(s);display()});sub.appendChild(a)}}
 document.getElementById("lang").addEventListener("click",()=>updateChapterNav());
 function go(i){index=Math.max(0,Math.min(sections.length-1,i));display();sections[index].scrollIntoView({block:"start"})}
 btn.onclick=()=>{presenting=!presenting;display()};prev.onclick=()=>go(index-1);next.onclick=()=>go(index+1);
 document.querySelectorAll(".chapter-nav a").forEach(a=>a.addEventListener("click",()=>{const i=sections.findIndex(s=>"#"+s.id===a.getAttribute("href"));if(i>=0){index=i;display()}}));display();if(typeof IntersectionObserver!=="undefined"){const observer=new IntersectionObserver(entries=>{if(presenting)return;const hit=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(hit){const i=sections.indexOf(hit.target);if(i>=0&&i!==index){index=i;display()}}},{rootMargin:"-15% 0px -55% 0px"});sections.forEach(s=>observer.observe(s));}
})();
