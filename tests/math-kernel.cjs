const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const m=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../assets/math.js'),'utf8')+'\nDSLMath;');
const near=(x,y,t=1e-7)=>assert(Math.abs(x-y)<t,`${x} != ${y}`);
for(const [df,t] of [[3,3.182446305],[8,2.306004135],[18,2.100922040],[98,1.984467454]])near(m.t975(df),t);
const d=[[1,2],[2,4],[3,3],[4,6],[5,7]],f=m.ols(d);
near(f.a,1.2);near(f.b,.8);near(f.sse,2.8);near(m.mse(d,m.polynomial(d,1)),.56);
for(const [x,y] of d)near(m.polynomial(d,4)(x),y);
assert.throws(()=>m.leastSquares([[1,1],[2,2]],[1,2]),/rank deficient/);
assert.throws(()=>m.ols([[1,1],[1,2]]),/varying inputs/);
const c=m.intervals(f,3),edge=m.intervals(f,6);
assert(c.pi>c.ci);assert(edge.ci>c.ci);near(c.h,.2);
const r1=m.rng(73),r2=m.rng(73);for(let i=0;i<100;i++)near(r1(),r2());
const rows=Array.from({length:30},(_,i)=>[1,i,(i%3)-1]),y=rows.map(r=>m.dot(r,[.8,1.2,-.3])),b=m.leastSquares(rows,y);
[.8,1.2,-.3].forEach((v,i)=>near(b[i],v));
console.log('Pure math kernel: quantiles, rank, exact fit, intervals and reproducibility passed.');

/* Studio math, checked against independent expected values and NIST certified coefficients. */
{
 const S=require('../assets/studio.js'), f=S.stats(S.D), near=(a,b,t=1e-9)=>assert(Math.abs(a-b)<t,a+' != '+b);
 near(f.a,1.2);near(f.b,.8);near(S.metrics(S.D,f.a,f.b).mse,.56);
 near(S.metrics(S.D,f.a,f.b).ga,0);near(S.metrics(S.D,f.a,f.b).gb,0);
 near(S.ridge(S.D,0).a,f.a);near(S.lasso(S.D,0).a,f.a);near(S.lasso(S.D,8).a,0);
 near(S.ridge(S.D,2).a,.6);near(S.ridge(S.D,2).b,2.6);
 const e=S.eigen(S.D);near(e[0]+e[1],24);near(e[0]*e[1],8);
 const n=S.stats(S.NIST);assert.equal(S.NIST.length,36);
 near(n.a,1.00211681802045);near(n.b,-.262323073774029);
 near(S.metrics(S.NIST,n.a,n.b).mse*36,26.6173985294224,1e-7);
}

{
 const S=require('../assets/studio.js');
 const z=S.biasVariance(8,0,2);near(z.bias2,0);near(z.variance,0);near(z.risk,0);
 const v=S.biasVariance(8,1,1);assert(v.bias2>0&&v.variance>0);near(v.risk,v.bias2+v.variance+v.noise);
 assert.deepEqual(S.biasVariance(8,1,1),v);
 for(const offset of [-2,0,2])near(S.rankCoefficients(1.2,offset).reduce((a,b)=>a+b),1.2);
}
