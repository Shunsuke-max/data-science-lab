/* Bilingual Explore labs; existing regression state is shared by the residual table. */
function explore(doc, data, state, setModel) {
  const $=id=>doc.getElementById(id);
  const blue="#315c9e",teal="#087e83",orange="#b75a16",purple="#8552b1",gray="#64748b";
  const get=id=>Number($(id).value);
  const set=(id,value)=>{$(id).textContent=value};
  const nice=(v,d=2)=>Math.abs(v)<1e-10?(0).toFixed(d):v.toFixed(d);
  const eq=(a,b)=>`${nice(a,2)}x ${b<0?"−":"+"} ${nice(Math.abs(b),2)}`;
  const tr=(j,e)=>state().lang==="ja"?j:e;
  const line=(x1,y1,x2,y2,c="#dce5e5",w=1,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
  const text=(x,y,s,anchor="middle",color="#52656c")=>`<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:${color}">${s}</text>`;
  const dot=(x,y,c=blue,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  function plot(id,{xmin=0,xmax=6,ymin=0,ymax=10,xticks=[0,1,2,3,4,5,6],yticks=[0,2,4,6,8,10],xLabel=x=>x,yLabel=y=>y,xname="x",yname="y"}={},draw){
    const X=x=>44+(x-xmin)/(xmax-xmin)*370,Y=y=>248-(y-ymin)/(ymax-ymin)*220;
    let s="";
    for(const x of xticks)s+=line(X(x),28,X(x),248)+text(X(x),265,xLabel(x));
    for(const y of yticks)s+=line(44,Y(y),414,Y(y))+text(37,Y(y)+4,yLabel(y),"end");
    s+=line(44,248,414,248,gray)+line(44,28,44,248,gray);
    if(ymin<0&&ymax>0)s+=line(44,Y(0),414,Y(0),gray);
    s+=text(426,265,xname)+text(16,17,yname);
    const clip=id+"-clip";
    s+=`<defs><clipPath id="${clip}"><rect x="44" y="28" width="370" height="220"/></clipPath></defs><g clip-path="url(#${clip})">${draw(X,Y)}</g>`;
    $(id).innerHTML=s;
  }
  const obs=(X,Y)=>data.map(([x,y])=>dot(X(x),Y(y))).join("");
  const curve=(X,Y,f,c=teal,dash="")=>`<polyline points="${Array.from({length:121},(_,i)=>{const x=6*i/120;return `${X(x)},${Y(f(x))}`}).join(" ")}" fill="none" stroke="${c}" stroke-width="2.5" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
  let minutes=false,standard=false,revealed=false;
  function observe(){
    const x=get("ex-x"),found=data.find(p=>Math.abs(p[0]-x)<1e-8);
    set("ex-xv",nice(x,1));
    set("ex-observe-note",found?tr(`観測値 y = ${found[1]} が存在します。`,`Observed value y = ${found[1]}.`):x<1||x>5?tr("観測範囲外：外挿。ここでの値は観測されていません。","Outside the observed range: extrapolation. No observation here."):tr("観測範囲内：内挿。ここでの値は観測されていません。","Inside the observed range: interpolation. No observation here."));
    plot("ex-observe",{},(X,Y)=>`<rect x="${X(1)}" y="${Y(10)}" width="${X(5)-X(1)}" height="${Y(0)-Y(10)}" fill="${teal}" opacity=".05"/>`+obs(X,Y)+line(X(x),28,X(x),248,orange,2,"4 3")+(found?`<circle cx="${X(x)}" cy="${Y(found[1])}" r="9" fill="none" stroke="${orange}" stroke-width="2"/>`:text(X(x),Y(5),"?", "middle",orange)));
  }
  function models(){
    plot("ex-models",{ymin:-2,ymax:12,yticks:[-2,0,2,4,6,8,10,12]},(X,Y)=>( $("ex-constant").checked?curve(X,Y,()=>4.4,gray,"5 4"):"") + ($("ex-linear").checked?curve(X,Y,x=>1.2*x+.8):"") + ($("ex-quadratic").checked?curve(X,Y,x=>4.4-2/7+1.2*(x-3)+(x-3)**2/7,purple,"5 3"):"")+obs(X,Y));
  }
  const signedPlot={ymin:-12,ymax:12,yticks:[-12,-8,-4,0,4,8,12]};
  function prediction(){
    const a=get("ex-pa"),b=get("ex-pb"),x=get("ex-px"),y=a*x+b;
    for(const [id,v] of [["ex-pav",a],["ex-pbv",b],["ex-pxv",x]])set(id,nice(v,1));
    set("ex-pred-eq",`ŷ = ${eq(a,b)}; x = ${nice(x,1)} → ŷ = ${nice(y)}`);
    plot("ex-pred",signedPlot,(X,Y)=>curve(X,Y,t=>a*t+b)+line(X(x),Y(0),X(x),Y(y),orange,2,"5 3")+line(X(0),Y(y),X(x),Y(y),orange,1,"5 3")+dot(X(x),Y(y),orange,6));
  }
  function rates(){
    const a=get("ex-ra"),dx=get("ex-dx"),y1=a+1,y2=a*(1+dx)+1;
    set("ex-rav",nice(a,1));set("ex-dxv",nice(dx,1));set("ex-rate-eq",`Δŷ = ${nice(a,1)} × ${nice(dx,1)} = ${nice(a*dx)}`);
    plot("ex-rate",signedPlot,(X,Y)=>curve(X,Y,x=>a*x+1)+line(X(1),Y(y1),X(1+dx),Y(y1),blue,3)+line(X(1+dx),Y(y1),X(1+dx),Y(y2),orange,3)+dot(X(1),Y(y1),teal)+dot(X(1+dx),Y(y2),teal)+text(X(1+dx/2),Y(y1)+15,"Δx","middle",blue)+text(X(1+dx)+8,(Y(y1)+Y(y2))/2,"Δŷ","start",orange));
    const x=get("ex-cx"),q=x=>.2*x*x;set("ex-cxv",nice(x,1));set("ex-curve-eq",`Δŷ (ŷ=x) = 1.00; Δŷ (ŷ=0.2x²) = ${nice(q(x+1)-q(x))}`);
    plot("ex-curve",{ymax:8,yticks:[0,2,4,6,8]},(X,Y)=>curve(X,Y,t=>t)+curve(X,Y,q,purple,"5 3")+[t=>t,q].map((f,i)=>line(X(x),Y(f(x)),X(x+1),Y(f(x)),i?purple:teal,2,"3 3")+line(X(x+1),Y(f(x)),X(x+1),Y(f(x+1)),orange,2)+dot(X(x),Y(f(x)),i?purple:teal)+dot(X(x+1),Y(f(x+1)),i?purple:teal)).join(""));
  }
  function sensitivity(){
    const da=get("ex-da"),db=get("ex-db");
    set("ex-dav",nice(da,1));set("ex-dbv",nice(db,1));set("ex-sensitivity",`Δŷ = ${eq(da,db)}; x=1 → ${nice(da+db)}; x=5 → ${nice(5*da+db)}`);
    plot("ex-sensitive",{ymin:-4,ymax:16,yticks:[-4,0,4,8,12,16]},(X,Y)=>curve(X,Y,x=>x+1,gray,"5 4")+curve(X,Y,x=>(1+da)*x+1+db)+[0,1,2,3,4,5,6].map(x=>line(X(x),Y(x+1),X(x),Y((1+da)*x+1+db),orange,3)).join(""));
  }
  function coordinates(){
    $("ex-hours").setAttribute("aria-pressed",String(!minutes));$("ex-minutes").setAttribute("aria-pressed",String(minutes));
    set("ex-unit-eq",minutes?tr("ŷ = x/12 + 40; 240分 → 60点","ŷ = x/12 + 40; 240 min → 60 points"):tr("ŷ = 5x + 40; 4時間 → 60点","ŷ = 5x + 40; 4 hours → 60 points"));
    plot("ex-units",{xmax:10,xticks:[0,2,4,6,8,10],xLabel:x=>minutes?60*x:x,ymax:100,yticks:[0,20,40,60,80,100],xname:minutes?"min":"h"},(X,Y)=>line(X(0),Y(40),X(10),Y(90),teal,3)+line(X(4),Y(0),X(4),Y(60),orange,2,"4 3")+dot(X(4),Y(60),orange,6));
    const c=get("ex-c");set("ex-cv",nice(c,0));set("ex-center-eq",`z = x − ${c}; ŷ = 1.2z + ${nice(1.2*c+.8,1)}`);
    plot("ex-center",{xLabel:x=>x-c,xname:"z"},(X,Y)=>curve(X,Y,x=>1.2*x+.8)+obs(X,Y)+line(X(c),28,X(c),248,orange,1.8,"4 3")+dot(X(c),Y(1.2*c+.8),orange,6));
    $("ex-raw").setAttribute("aria-pressed",String(!standard));$("ex-std").setAttribute("aria-pressed",String(standard));
    set("ex-std-eq",standard?"μ = 0, σ = 1":"μ = 3, σ = √2 ≈ 1.414");
    const vals=data.map(p=>standard?(p[0]-3)/Math.sqrt(2):p[0]);
    plot("ex-standard",{xmin:standard?-3:0,xmax:standard?3:6,xticks:standard?[-3,-2,-1,0,1,2,3]:[0,1,2,3,4,5,6],ymax:2,yticks:[],xname:standard?"z":"x",yname:""},(X,Y)=>line(X(standard?0:3),28,X(standard?0:3),248,orange,2,"4 3")+vals.map(v=>dot(X(v),Y(1))+text(X(v),Y(1)-12,nice(v,2))).join(""));
  }
  function cancellation(){
    plot("ex-cancel",{xmin:0,xmax:10,ymin:-6,ymax:6,xticks:[],yticks:[-6,-3,0,3,6],xname:"",yname:"e"},(X,Y)=>[[1,-1,1,-1],[5,-5,5,-5]].map((arr,k)=>arr.map((v,i)=>`<rect x="${X(k*5+i+1)-11}" y="${Math.min(Y(0),Y(v))}" width="22" height="${Math.abs(Y(v)-Y(0))}" rx="2" fill="${v>0?blue:orange}"/>`).join("")+text(X(k*5+2.5),Y(-5.7),k?"B":"A")).join(""));
    set("ex-cancel-note",revealed?tr("総和が0でもズレの大きさは異なります。MAE: A=1, B=5。MSE: A=1, B=25。","Both sums are zero, but magnitudes differ. MAE: A=1, B=5. MSE: A=1, B=25."):"");
  }
  function residuals(){
    const {a,b}=state(),rows=data.map(([x,y])=>{const pred=a*x+b,e=y-pred;return [x,y,pred,e,Math.abs(e),e*e]});
    const sums=rows.reduce((r,p)=>[r[0]+p[3],r[1]+p[4],r[2]+p[5]],[0,0,0]);
    const n=rows.length,mse=sums[2]/n;
    $("ex-res-table").innerHTML=rows.map(r=>`<tr>${r.map((v,i)=>`<td class="${["","cell-observed","cell-predicted","cell-residual","","cell-square"][i]}">${i<2?v:nice(v,3)}</td>`).join("")}</tr>`).join("");
    set("ed-sse",nice(sums[2],3));set("ed-mse",nice(mse,3));set("ex-totals",`Σe = ${nice(sums[0],3)}; MAE = ${nice(sums[1]/n,3)}; SSE = ${nice(sums[2],3)}; MSE = ${nice(mse,3)}`);
    const key=$("ex-metric").value;
    const values={mse,mae:sums[1]/n,sse:sums[2],sum:sums[0],rmse:Math.sqrt(mse)};
    set("ex-metric-value",`${key==="sum"?"Σe":key.toUpperCase()} = ${nice(values[key],3)}`);
    const notes={mse:["平均二乗残差","Mean squared residual"],mae:["平均絶対残差","Mean absolute residual"],sse:["二乗残差の総和","Sum of squared residuals"],sum:["正負が相殺されるため、精度指標には不適切","Signed errors cancel; not a valid accuracy measure"],rmse:["出力と同じ単位の二乗平均平方根誤差","Root mean squared error in output units"]};
    set("ex-metric-note",tr(...notes[key]));set("ex-measure-chart",tr("MSE最小の直線：MSE 0.560 / MAE 0.560 ｜ MAE最小の直線：MSE 0.575 / MAE 0.500","Minimum-MSE line: MSE 0.560 / MAE 0.560 | Minimum-MAE line: MSE 0.575 / MAE 0.500"));
    plot("ed-measure-plot",{ymin:Math.min(-2,b,a*6+b),ymax:Math.max(10,b,a*6+b),yticks:[0,2,4,6,8,10]},(X,Y)=>curve(X,Y,x=>1.2*x+.8,gray,"5 4")+curve(X,Y,x=>1.25*x+.75,purple,"2 3")+curve(X,Y,x=>a*x+b,teal)+obs(X,Y));
    return values;
  }

  function inspectPoint(){
    const {a,b}=state(),i=Number($("ex-point").value),[x,y]=data[i],pred=a*x+b,e=y-pred;
    set("ex-point-eq",`e = ${nice(y)} − (${nice(pred)}) = ${nice(e)}`);set("ed-observed",nice(y));set("ed-predicted",nice(pred));set("ed-residual",nice(e));
    set("ex-point-note",Math.abs(e)<1e-10?tr("観測値と予測値が一致します。","Observation matches prediction."):e>0?tr("正の残差：過小予測です。","Positive residual: underprediction."):tr("負の残差：過大予測です。","Negative residual: overprediction."));
    const lo=Math.min(-2,pred,a*6+b,b),hi=Math.max(12,pred,a*6+b,b),ymin=Math.floor(lo/4)*4,ymax=Math.ceil(hi/4)*4;
    plot("ex-point-plot",{ymin,ymax,yticks:Array.from({length:5},(_,k)=>Math.round((ymin+(ymax-ymin)*k/4)*100)/100)},(X,Y)=>curve(X,Y,t=>a*t+b)+data.map(([u,w],k)=>k===i?"":`<circle cx="${X(u)}" cy="${Y(w)}" r="4" fill="${blue}" opacity=".45"/>`).join("")+line(X(x),Y(y),X(x),Y(pred),orange,3,"4 3")+dot(X(x),Y(y),blue,7)+`<circle cx="${X(x)}" cy="${Y(pred)}" r="5" fill="white" stroke="${teal}" stroke-width="2.5"/>`+text(X(x)+(x>3?-12:12),Y(y)-10,"y","middle",blue)+text(X(x)+(x>3?-12:12),Y(pred)+15,"ŷ","middle",teal));
  }
  function spaces(){
    const {a:aa,b:bb}=state(); $("ex-sa").value=aa;$("ex-sb").value=bb;
    set("ex-sav",nice(aa));set("ex-sbv",nice(bb));set("ex-space-eq",`ŷ = ${eq(aa,bb)}  ↔  (a,b) = (${nice(aa)}, ${nice(bb)})`+(aa<-.5||aa>2.5||bb< -2||bb>4?tr("（表示範囲外）"," (outside plot range)"):""));
    plot("ex-input-space",{ymin:-6,ymax:20,yticks:[-4,0,4,8,12,16,20]},(X,Y)=>curve(X,Y,t=>aa*t+bb)+obs(X,Y));
    plot("ex-param-space",{xmin:-.5,xmax:2.5,ymin:-2,ymax:4,xticks:[-.5,0,.5,1,1.5,2,2.5],yticks:[-2,-1,0,1,2,3,4],xname:"a",yname:"b"},(X,Y)=>line(X(aa),Y(-2),X(aa),Y(bb),orange,2,"4 3")+line(X(-.5),Y(bb),X(aa),Y(bb),orange,2,"4 3")+dot(X(aa),Y(bb),orange,6));
  }
  function updateShared(){residuals();inspectPoint();spaces();$("ex-a-number").value=state().a;$("ex-b-number").value=state().b} function update(){observe();models();prediction();rates();sensitivity();coordinates();cancellation();updateShared()}
  for(const [ids,fn] of [[["ex-x"],observe],[["ex-pa","ex-pb","ex-px"],prediction],[["ex-ra","ex-dx","ex-cx"],rates],[["ex-da","ex-db"],sensitivity],[["ex-c"],coordinates]])for(const id of ids)$(id).oninput=fn;
  for(const id of ["ex-constant","ex-linear","ex-quadratic"])$(id).onchange=models;$("ex-metric").onchange=residuals;$("ex-point").onchange=inspectPoint;
  $("ex-sa").oninput=()=>setModel(Number($("ex-sa").value),state().b);$("ex-sb").oninput=()=>setModel(state().a,Number($("ex-sb").value));
  for(const [id,lo,hi,key] of [["ex-a-number",-.5,2.5,"a"],["ex-b-number",-2,4,"b"]])$(id).onchange=()=>{const v=Number($(id).value),s=state();if($(id).value!==""&&Number.isFinite(v)&&v>=lo&&v<=hi)setModel(key==="a"?v:s.a,key==="b"?v:s.b);else $(id).value=s[key];};
  $("ex-preset").onclick=()=>{$("ex-pa").value=1;$("ex-pb").value=1;$("ex-px").value=3;update()};
  $("ex-hours").onclick=()=>{minutes=false;update()};$("ex-minutes").onclick=()=>{minutes=true;update()};
  $("ex-raw").onclick=()=>{standard=false;update()};$("ex-std").onclick=()=>{standard=true;update()};
  $("ex-reveal").onclick=()=>{revealed=!revealed;update()};
  update();
  return {update,updateShared,residuals};
}
const exploreLabs = explore(document,data,()=>({a,b,lang}),set);
const baseRender = render;
let lastLang=lang;
function renderGradient(){const ga=2/n*data.reduce((s,[x,y])=>s+x*(a*x+b-y),0),gb=2/n*data.reduce((s,[x,y])=>s+(a*x+b-y),0);document.getElementById("ex-grad-info").textContent="∇L = ("+ga.toFixed(4)+", "+gb.toFixed(4)+") · L − L* = "+Math.max(0,loss(a,b)-loss(oa,ob)).toExponential(3);}
render = function(){baseRender();if(lastLang!==lang){lastLang=lang;exploreLabs.update()}else exploreLabs.updateShared();renderGradient();};
document.getElementById("ex-lad").onclick=()=>set(1.25,.75);
document.getElementById("ex-return").onclick=()=>set(.7,1);
document.getElementById("ex-opt-reset").onclick=()=>set(.7,1);
document.getElementById("ex-back").onclick=()=>{if(hist.length>1){hist.pop();[a,b]=hist.at(-1);stopped=false;stopReason="";render()}};
render();
