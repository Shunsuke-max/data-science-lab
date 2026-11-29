/* Pure numerical helpers; no DOM or external dependencies. */
function makeMath(){
 const sum=x=>x.reduce((a,b)=>a+b,0),dot=(x,y)=>sum(x.map((v,i)=>v*y[i])),mean=x=>sum(x)/x.length;
 function rng(seed){let s=seed>>>0;return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return(s+.5)/4294967296}}
 function normal(r){return Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r())}
 function ols(data){const n=data.length,x=data.map(p=>p[0]),y=data.map(p=>p[1]),mx=mean(x),my=mean(y),sxx=sum(x.map(v=>(v-mx)**2));if(n<2||sxx===0)throw Error("OLS needs varying inputs");const a=sum(x.map((v,i)=>(v-mx)*(y[i]-my)))/sxx,b=my-a*mx,sse=sum(data.map(([x,y])=>(y-a*x-b)**2));return {a,b,mx,my,sxx,sse,n}}
 // Regularized incomplete beta via continued fraction (Lanczos log-gamma).
 function logGamma(z){const p=[676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7];if(z<.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*z))-logGamma(1-z);z--;let x=.99999999999980993;for(let i=0;i<p.length;i++)x+=p[i]/(z+i+1);const t=z+p.length-.5;return .5*Math.log(2*Math.PI)+(z+.5)*Math.log(t)-t+Math.log(x)}
 function betaCF(a,b,x){let c=1,d=1-(a+b)*x/(a+1);const safe=v=>Math.abs(v)<1e-30?1e-30:v;d=1/safe(d);let h=d;for(let m=1;m<=200;m++){let k=2*m,v=m*(b-m)*x/((a+k-1)*(a+k));d=1/safe(1+v*d);c=safe(1+v/c);h*=d*c;v=-(a+m)*(a+b+m)*x/((a+k)*(a+k+1));d=1/safe(1+v*d);c=safe(1+v/c);let q=d*c;h*=q;if(Math.abs(q-1)<1e-13)break}return h}
 function beta(x,a,b){if(x<=0)return 0;if(x>=1)return 1;const t=Math.exp(logGamma(a+b)-logGamma(a)-logGamma(b)+a*Math.log(x)+b*Math.log1p(-x));return x<(a+1)/(a+b+2)?t*betaCF(a,b,x)/a:1-t*betaCF(b,a,1-x)/b}
 const tCache=new Map();
 function t975(df){if(tCache.has(df))return tCache.get(df);if(!(df>0&&Number.isFinite(df)))throw Error('positive degrees of freedom required');let lo=0,hi=20;for(let i=0;i<65;i++){const m=(lo+hi)/2,tail=.5*beta(df/(df+m*m),df/2,.5);if(tail>.025)lo=m;else hi=m}const t=(lo+hi)/2;tCache.set(df,t);return t}
 function intervals(f,x){const h=1/f.n+(x-f.mx)**2/f.sxx,s=Math.sqrt(f.sse/(f.n-2)),t=t975(f.n-2),y=f.a*x+f.b;return {y,ci:t*s*Math.sqrt(h),pi:t*s*Math.sqrt(1+h),h,s,t}}
 // Reorthogonalized modified Gram-Schmidt; avoids squaring condition number.
 function leastSquares(rows,y){const n=rows.length,p=rows[0].length;if(n<p)throw Error("underdetermined");const Q=[],R=Array.from({length:p},()=>Array(p).fill(0));for(let j=0;j<p;j++){let v=rows.map(r=>r[j]);for(let pass=0;pass<2;pass++)for(let i=0;i<j;i++){const d=dot(Q[i],v);R[i][j]+=d;v=v.map((x,k)=>x-d*Q[i][k])}const norm=Math.hypot(...v);if(norm<1e-10)throw Error("rank deficient");R[j][j]=norm;Q.push(v.map(x=>x/norm))}const c=Q.map(q=>dot(q,y));for(let i=p-1;i>=0;i--){for(let j=i+1;j<p;j++)c[i]-=R[i][j]*c[j];c[i]/=R[i][i]}return c}
 const basis=(x,d)=>Array.from({length:d+1},(_,i)=>((x-3)/3)**i);
 function polynomial(data,d){const c=leastSquares(data.map(([x])=>basis(x,d)),data.map(p=>p[1]));return x=>dot(c,basis(x,d))}
 const mse=(d,f)=>mean(d.map(([x,y])=>(y-f(x))**2));
 return {sum,dot,mean,rng,normal,ols,t975,intervals,leastSquares,polynomial,mse};
}
const DSLMath = makeMath();
