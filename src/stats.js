// Motor estadístico: funciones puras, sin dependencias.
const S = (() => {
const EPS = 1e-15;
function lgamma(x){
  if (x < 0.5) return Math.log(Math.PI/Math.abs(Math.sin(Math.PI*x))) - lgamma(1-x);
  x -= 1;
  const g=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
  let a=g[0]; const t=x+7.5;
  for(let i=1;i<9;i++) a+=g[i]/(x+i);
  return 0.5*Math.log(2*Math.PI)+(x+0.5)*Math.log(t)-t+Math.log(a);
}
function betacf(x,a,b){
  const F=1e-300; let c=1,d=1-(a+b)*x/(a+1); if(Math.abs(d)<F)d=F; d=1/d; let h=d;
  for(let m=1;m<=3000;m++){
    const m2=2*m; let aa=m*(b-m)*x/((a-1+m2)*(a+m2));
    d=1+aa*d; if(Math.abs(d)<F)d=F; c=1+aa/c; if(Math.abs(c)<F)c=F; d=1/d; h*=d*c;
    aa=-(a+m)*(a+b+m)*x/((a+m2)*(a+1+m2));
    d=1+aa*d; if(Math.abs(d)<F)d=F; c=1+aa/c; if(Math.abs(c)<F)c=F; d=1/d; const del=d*c; h*=del;
    if(Math.abs(del-1)<EPS) break;
  }
  return h;
}
function ibeta(x,a,b){
  if(isNaN(x)) return NaN; if(x<=0) return 0; if(x>=1) return 1;
  const bt=Math.exp(lgamma(a+b)-lgamma(a)-lgamma(b)+a*Math.log(x)+b*Math.log1p(-x));
  return x<(a+1)/(a+b+2) ? bt*betacf(x,a,b)/a : 1-bt*betacf(1-x,b,a)/b;
}
// gamma incompleta regularizada superior Q(a,x) e inferior P(a,x)
function gammaPQ(a,x){
  if(isNaN(x)||isNaN(a)) return [NaN,NaN]; if(x<=0) return [0,1]; if(x===Infinity) return [1,0];
  if(x<a+1){ let s=1/a,d=s,n=a; for(let i=0;i<10000;i++){n++;d*=x/n;s+=d;if(Math.abs(d)<Math.abs(s)*1e-16)break;}
    const p=s*Math.exp(-x+a*Math.log(x)-lgamma(a)); return [p,1-p]; }
  let b=x+1-a,c=1e300,d=1/b,h=d;
  for(let i=1;i<10000;i++){const an=-i*(i-a);b+=2;d=an*d+b;if(Math.abs(d)<1e-300)d=1e-300;c=b+an/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;const del=d*c;h*=del;if(Math.abs(del-1)<1e-16)break;}
  const q=Math.exp(-x+a*Math.log(x)-lgamma(a))*h; return [1-q,q];
}
const normPdf=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
function normCdf(z){ if(z===Infinity)return 1; if(z===-Infinity)return 0; if(isNaN(z))return NaN;
  const [p,q]=gammaPQ(0.5,z*z/2); return z>=0? 1-q/2 : q/2; }
const normSf=z=>normCdf(-z);
function normInv(p){
  if(p<=0) return -Infinity; if(p>=1) return Infinity;
  const a=[-39.69683028665376,220.9460984245205,-275.9285104469687,138.357751867269,-30.66479806614716,2.506628277459239],b=[-54.47609879822406,161.5858368580409,-155.6989798598866,66.80131188771972,-13.28068155288572],c=[-0.007784894002430293,-0.3223964580411365,-2.400758277161838,-2.549732539343734,4.374664141464968,2.938163982698783],d=[0.007784695709041462,0.3224671290700398,2.445134137142996,3.754408661907416];
  let x; if(p<0.02425){const q=Math.sqrt(-2*Math.log(p));x=(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);}
  else if(p<=0.97575){const q=p-0.5,r=q*q;x=(((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);}
  else {const q=Math.sqrt(-2*Math.log(1-p));x=-(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);}
  for(let i=0;i<2;i++){const e=normCdf(x)-p,u=e*Math.sqrt(2*Math.PI)*Math.exp(x*x/2);x-=u/(1+x*u/2);}
  return x;
}
const tSf2=(t,df)=>df===Infinity?2*normSf(Math.abs(t)):ibeta(df/(df+t*t),df/2,0.5); // bilateral
const tCdf=(t,df)=>t>0?1-tSf2(t,df)/2:tSf2(t,df)/2;
const chiSf=(x,df)=>df<=0?NaN:gammaPQ(df/2,Math.max(0,x)/2)[1];
const chiCdf=(x,df)=>gammaPQ(df/2,Math.max(0,x)/2)[0];
const fSf=(f,a,b)=>isNaN(f)?NaN:f===Infinity?0:f<=0?1:ibeta(b/(b+a*f),b/2,a/2);
const fCdf=(f,a,b)=>1-fSf(f,a,b);
function invert(cdf,p,lo,hi){ // cdf creciente
  while(cdf(hi)<p){ if(hi>1e12) return Infinity; hi=hi*2+1; }
  while(cdf(lo)>p){ if(lo<-1e12) return -Infinity; lo=lo*2-1; }
  for(let i=0;i<200;i++){const m=(lo+hi)/2;if(cdf(m)<p)lo=m;else hi=m;if(hi-lo<1e-13*Math.max(1,Math.abs(m)))break;}
  return (lo+hi)/2;
}
const tInv=(p,df)=>df===Infinity?normInv(p):p===0.5?0:p<0.5?-tInv(1-p,df):invert(t=>tCdf(t,df),p,0,10);
const chiInv=(p,df)=>p<=0?0:invert(x=>chiCdf(x,df),p,0,df+10);
const fInv=(p,a,b)=>p<=0?0:invert(x=>fCdf(x,a,b),p,0,10);
const betaInv=(p,a,b)=>{let lo=0,hi=1;for(let i=0;i<100;i++){const m=(lo+hi)/2;if(ibeta(m,a,b)<p)lo=m;else hi=m;}return(lo+hi)/2;};
const lchoose=(n,k)=>lgamma(n+1)-lgamma(k+1)-lgamma(n-k+1);
const binPmf=(k,n,p)=>k<0||k>n||k%1?0:p<=0?(k===0?1:0):p>=1?(k===n?1:0):Math.exp(lchoose(n,k)+k*Math.log(p)+(n-k)*Math.log1p(-p));
const binCdf=(k,n,p)=>{k=Math.floor(k);if(k<0)return 0;if(k>=n)return 1;let s=0;for(let i=0;i<=k;i++)s+=binPmf(i,n,p);return Math.min(1,s);};
const poisPmf=(k,l)=>k<0||k%1?0:l===0?(k===0?1:0):Math.exp(-l+k*Math.log(l)-lgamma(k+1));
const poisCdf=(k,l)=>{k=Math.floor(k);if(k<0)return 0;let s=0;for(let i=0;i<=k;i++)s+=poisPmf(i,l);return Math.min(1,s);};
// Rango estudentizado
const GL=(()=>{const n=24,x=[],w=[];for(let i=1;i<=n;i++){let z=Math.cos(Math.PI*(i-0.25)/(n+0.5)),pp;for(let it=0;it<50;it++){let p1=1,p2=0;for(let j=1;j<=n;j++){const p3=p2;p2=p1;p1=((2*j-1)*z*p2-(j-1)*p3)/j;}pp=n*(z*p1-p2)/(z*z-1);const z1=z;z=z1-p1/pp;if(Math.abs(z-z1)<1e-15)break;}x.push(z);w.push(2/((1-z*z)*pp*pp));}return{x,w};})();
function gl(f,a,b,parts){let s=0;const h=(b-a)/parts;for(let p=0;p<parts;p++){const c=a+h*(p+0.5);for(let i=0;i<GL.x.length;i++)s+=GL.w[i]*f(c+h/2*GL.x[i]);}return s*h/2;}
function wrange(w,k){ if(w<=0)return 0; return Math.min(1,k*gl(z=>normPdf(z)*Math.pow(Math.max(0,normCdf(z)-normCdf(z-w)),k-1),-8,8,4)); }
function tukeySf(q,k,df){
  if(isNaN(q)) return NaN; if(q<=0) return 1; if(df>25000) return 1-wrange(q,k);
  const c=Math.log(2)+(df/2)*Math.log(df/2)-lgamma(df/2);
  const sd=1/Math.sqrt(2*df),lo=Math.max(0,1-10*sd),hi=1+12*sd;
  const p=gl(s=>s<=0?0:Math.exp(c+(df-1)*Math.log(s)-df*s*s/2)*wrange(q*s,k),lo,hi,df<5?6:3);
  return Math.min(1,Math.max(0,1-p));
}
const tukeyInv=(p,k,df)=>{let lo=0,hi=10;while(1-tukeySf(hi,k,df)<p&&hi<1e4)hi*=2;for(let i=0;i<40;i++){const m=(lo+hi)/2;if(1-tukeySf(m,k,df)<p)lo=m;else hi=m;}return(lo+hi)/2;};

// ---------- descriptivos
const sum=a=>{let s=0,c=0;for(const x of a){const y=x-c,t=s+y;c=(t-s)-y;s=t;}return s;};
const mean=a=>a.length?sum(a)/a.length:NaN;
const ss=(a,m=mean(a))=>{let s=0;for(const x of a)s+=(x-m)*(x-m);return s;};
const variance=a=>a.length>1?ss(a)/(a.length-1):NaN;
const sd=a=>Math.sqrt(variance(a));
const asc=a=>Float64Array.from(a).sort();
// Percentil HAVERAGE: posición p(n+1)
function pctl(sorted,p){const n=sorted.length;if(!n)return NaN;const t=(n+1)*p,k=Math.floor(t+1e-12),g=t-k;if(k<1)return sorted[0];if(k>=n)return sorted[n-1];return sorted[k-1]+Math.max(0,g)*(sorted[k]-sorted[k-1]);}
function tukeyHinges(s){const n=s.length;const d=(Math.floor((n+1)/2)+1)/2;const at=q=>(s[Math.floor(q)-1]+s[Math.ceil(q)-1])/2;return[at(d),at((n+1)/2),at(n+1-d)];}
function describe(a){
  const n=a.length,s=asc(a),m=mean(a),v=variance(a),s_=Math.sqrt(v);
  let m3=0,m4=0;for(const x of a){const z=x-m;m3+=z**3;m4+=z**4;}
  const skew=n>2&&v>0?n*m3/((n-1)*(n-2)*s_**3):NaN;
  const kurt=n>3&&v>0?(n*(n+1)*m4-3*(n-1)*ss(a,m)**2)/((n-1)*(n-2)*(n-3)*v*v):NaN;
  const seSkew=n>2?Math.sqrt(6*n*(n-1)/((n-2)*(n+1)*(n+3))):NaN;
  const seKurt=n>3?Math.sqrt(4*(n*n-1)*seSkew**2/((n-3)*(n+5))):NaN;
  return {n,mean:m,var:v,sd:s_,se:s_/Math.sqrt(n),min:n?s[0]:NaN,max:n?s[n-1]:NaN,range:n?s[n-1]-s[0]:NaN,sum:sum(a),median:pctl(s,.5),q1:pctl(s,.25),q3:pctl(s,.75),iqr:pctl(s,.75)-pctl(s,.25),skew,kurt,seSkew,seKurt,sorted:s};
}
function trimmed(sorted,p=.05){const n=sorted.length,g=n*p,k=Math.floor(g),f=g-k;let s=0;if(n-2*k<2)return mean(sorted);
  s=(1-f)*(sorted[k]+sorted[n-1-k]);for(let i=k+1;i<n-1-k;i++)s+=sorted[i];return s/(n-2*g);}
function ranks(a){const n=a.length,idx=Array.from(a,(_,i)=>i).sort((i,j)=>a[i]-a[j]),r=new Array(n),ties=[];
  for(let i=0;i<n;){let j=i;while(j+1<n&&a[idx[j+1]]===a[idx[i]])j++;for(let k=i;k<=j;k++)r[idx[k]]=(i+j)/2+1;if(j>i)ties.push(j-i+1);i=j+1;}
  return {r,ties,tie3:ties.reduce((s,t)=>s+t**3-t,0)};}

// ---------- normalidad
function shapiro(x){
  const s=asc(x),n=s.length;if(n<3||n>5000||s[0]===s[n-1])return{w:NaN,p:NaN,n};
  const nn2=Math.floor(n/2),a=new Array(nn2+1);const poly=(c,x)=>c.reduceRight((r,k)=>r*x+k,0);
  if(n===3)a[1]=Math.SQRT1_2;else{
    const m=[];let summ2=0;for(let i=1;i<=nn2;i++){m[i]=normInv((i-.375)/(n+.25));summ2+=m[i]**2;}summ2*=2;
    const ssumm2=Math.sqrt(summ2),rsn=1/Math.sqrt(n),a1=poly([0,.221157,-.147981,-2.07119,4.434685,-2.706056],rsn)-m[1]/ssumm2;
    let i1,fac;if(n>5){i1=3;const a2=-m[2]/ssumm2+poly([0,.042981,-.293762,-1.752461,5.682633,-3.582633],rsn);fac=Math.sqrt((summ2-2*m[1]**2-2*m[2]**2)/(1-2*a1*a1-2*a2*a2));a[2]=a2;}
    else{i1=2;fac=Math.sqrt((summ2-2*m[1]**2)/(1-2*a1*a1));}
    a[1]=a1;for(let i=i1;i<=nn2;i++)a[i]=-m[i]/fac;}
  let b=0;for(let i=1;i<=nn2;i++)b+=a[i]*(s[n-i]-s[i-1]);
  const w=Math.min(1,b*b/ss(s));let p;
  if(n===3){p=Math.max(0,1.90985931710274*(Math.asin(Math.sqrt(w))-1.04719755119660));}
  else{let y=Math.log(1-w);const xx=Math.log(n);let mu,sg;
    if(n<=11){const g=poly([-2.273,.459],n);if(y>=g)return{w,p:0,n};y=-Math.log(g-y);mu=poly([.544,-.39978,.025054,-6.714e-4],n);sg=Math.exp(poly([1.3822,-.77857,.062767,-.0020322],n));}
    else{mu=poly([-1.5861,-.31082,-.083751,.0038915],xx);sg=Math.exp(poly([-.4803,-.082676,.0030302],xx));}
    p=normSf((y-mu)/sg);}
  return{w,p,n};
}
function ksD(sorted,cdf){const n=sorted.length;let dp=0,dn=0;for(let i=0;i<n;i++){const F=cdf(sorted[i]);dp=Math.max(dp,(i+1)/n-F);dn=Math.max(dn,F-i/n);}return{d:Math.max(dp,dn),pos:dp,neg:-dn};}
function lillieforsP(D,n){
  let Kd=D,nd=n;if(n>100){Kd=D*Math.pow(n/100,.49);nd=100;}
  let p=Math.exp(-7.01256*Kd*Kd*(nd+2.78019)+2.99587*Kd*Math.sqrt(nd+2.78019)-.122119+.974598/Math.sqrt(nd)+1.67997/nd);
  if(p>.1){const K=(Math.sqrt(n)-.01+.85/Math.sqrt(n))*D;
    p=K<=.302?1:K<=.5?2.76773-19.828315*K+80.709644*K*K-138.55152*K**3+81.218052*K**4:K<=.9?-4.901232+40.662806*K-97.490286*K*K+94.029866*K**3-32.355711*K**4:K<=1.31?6.198765-19.558097*K+23.186922*K*K-12.234627*K**3+2.423045*K**4:0;}
  return Math.min(p,1);
}
function lilliefors(a){const s=asc(a),m=mean(a),d=sd(a);const k=ksD(s,x=>normCdf((x-m)/d));return{...k,n:a.length,p:lillieforsP(k.d,a.length)};}
function kolmP(z){if(z<.2)return 1;let s=0;for(let k=1;k<=100;k++)s+=(k%2?1:-1)*Math.exp(-2*k*k*z*z);return Math.max(0,Math.min(1,2*s));}

// ---------- comparación de medias
function t1(a,mu=0,cl=.95){const n=a.length,m=mean(a),se=sd(a)/Math.sqrt(n),df=n-1,t=(m-mu)/se,q=tInv(.5+cl/2,df);return{n,mean:m,sd:sd(a),se,df,t,p:tSf2(t,df),diff:m-mu,lo:m-mu-q*se,hi:m-mu+q*se};}
function levene(groups,center=mean){const z=groups.map(g=>{const c=center(g);return g.map(x=>Math.abs(x-c));});const r=anova1(z);return{F:r.F,df1:r.dfb,df2:r.dfw,p:r.p};}
function t2(a,b,cl=.95){const n1=a.length,n2=b.length,m1=mean(a),m2=mean(b),v1=variance(a),v2=variance(b);return t2s(n1,m1,v1,n2,m2,v2,cl);}
function t2s(n1,m1,v1,n2,m2,v2,cl=.95){const d=m1-m2,mk=(se,df)=>{const t=d/se,q=tInv(.5+cl/2,df);return{t,df,p:tSf2(t,df),diff:d,se,lo:d-q*se,hi:d+q*se};};
  const sp=((n1-1)*v1+(n2-1)*v2)/(n1+n2-2),a1=v1/n1,a2=v2/n2;
  return{eq:mk(Math.sqrt(sp*(1/n1+1/n2)),n1+n2-2),ne:mk(Math.sqrt(a1+a2),(a1+a2)**2/(a1*a1/(n1-1)+a2*a2/(n2-1))),sp:Math.sqrt(sp),dcohen:d/Math.sqrt(sp)};}
function anova1(groups){const all=groups.flat(),N=all.length,k=groups.length,gm=mean(all);let sb=0,sw=0;for(const g of groups){const m=mean(g);sb+=g.length*(m-gm)**2;sw+=ss(g,m);}
  const dfb=k-1,dfw=N-k,msb=sb/dfb,msw=sw/dfw,F=msb/msw;return{ssb:sb,ssw:sw,sst:sb+sw,dfb,dfw,msb,msw,F,p:fSf(F,dfb,dfw),eta2:sb/(sb+sw),N};}
function welch(groups){const k=groups.length,w=groups.map(g=>g.length/variance(g)),W=sum(w),m=groups.map(mean),mm=sum(w.map((x,i)=>x*m[i]))/W;
  const A=sum(w.map((x,i)=>x*(m[i]-mm)**2))/(k-1),L=sum(w.map((x,i)=>(1-x/W)**2/(groups[i].length-1)));const F=A/(1+2*(k-2)*L/(k*k-1)),df2=(k*k-1)/(3*L);return{F,df1:k-1,df2,p:fSf(F,k-1,df2)};}
function brownForsythe(groups){const N=groups.flat().length,gm=mean(groups.flat()),c=groups.map(g=>(1-g.length/N)*variance(g)),C=sum(c);const F=sum(groups.map(g=>g.length*(mean(g)-gm)**2))/C;const df2=1/sum(c.map((x,i)=>(x/C)**2/(groups[i].length-1)));return{F,df1:groups.length-1,df2,p:fSf(F,groups.length-1,df2)};}
function posthoc(groups,method,cl=.95){const a=anova1(groups),k=groups.length,m=k*(k-1)/2,out=[],al=1-cl;
  let cq=null;if(method==='tukey')cq=tukeyInv(cl,k,a.dfw)/Math.SQRT2;
  for(let i=0;i<k;i++)for(let j=0;j<k;j++)if(i!==j){const ni=groups[i].length,nj=groups[j].length,d=mean(groups[i])-mean(groups[j]);let se=Math.sqrt(a.msw*(1/ni+1/nj)),df=a.dfw,p,c;
    if(method==='lsd'){p=tSf2(d/se,df);c=tInv(1-al/2,df);}
    else if(method==='bonferroni'){p=Math.min(1,m*tSf2(d/se,df));c=tInv(1-al/2/m,df);}
    else if(method==='sidak'){p=1-(1-tSf2(d/se,df))**m;c=tInv(1-(1-(1-al)**(1/m))/2,df);}
    else if(method==='scheffe'){p=fSf((d/se)**2/(k-1),k-1,df);c=Math.sqrt((k-1)*fInv(cl,k-1,df));}
    else if(method==='tukey'){p=tukeySf(Math.abs(d)/se*Math.SQRT2,k,df);c=cq;}
    else if(method==='games'){const vi=variance(groups[i])/ni,vj=variance(groups[j])/nj;se=Math.sqrt(vi+vj);df=(vi+vj)**2/(vi*vi/(ni-1)+vj*vj/(nj-1));p=tukeySf(Math.abs(d)/se*Math.SQRT2,k,df);c=i<j?tukeyInv(cl,k,df)/Math.SQRT2:out.find(o=>o.i===j&&o.j===i).c;}
    out.push({i,j,diff:d,se,p,c,lo:d-c*se,hi:d+c*se});}
  return out;}

// ---------- tablas de contingencia
function crosstab(O){ // matriz de frecuencias
  const R=O.length,C=O[0].length,r=O.map(sum),c=O[0].map((_,j)=>sum(O.map(x=>x[j]))),N=sum(r),E=O.map((x,i)=>x.map((_,j)=>r[i]*c[j]/N));
  let x2=0,g2=0,low=0,minE=Infinity;O.forEach((x,i)=>x.forEach((o,j)=>{const e=E[i][j];x2+=(o-e)**2/e;if(o>0)g2+=2*o*Math.log(o/e);if(e<5)low++;minE=Math.min(minE,e);}));
  const df=(R-1)*(C-1);const res={R,C,r,c,N,E,df,x2,p:chiSf(x2,df),g2,pg:chiSf(g2,df),low,minE,phi:Math.sqrt(x2/N),V:Math.sqrt(x2/N/Math.min(R-1,C-1)),cc:Math.sqrt(x2/(x2+N))};
  if(R===2&&C===2){const[a,b]=O[0],[c1,d]=O[1];const num=Math.max(0,Math.abs(a*d-b*c1)-N/2);res.yates=N*num*num/(r[0]*r[1]*c[0]*c[1]);res.py=chiSf(res.yates,1);res.phi=(a*d-b*c1)/Math.sqrt(r[0]*r[1]*c[0]*c[1]);
    const f=fisher(a,b,c1,d);res.fisher2=f.two;res.fisher1=f.one;
    const z=normInv(.975);const ci=(e,se)=>({e,lo:Math.exp(Math.log(e)-z*se),hi:Math.exp(Math.log(e)+z*se)});
    res.or=ci(a*d/(b*c1),Math.sqrt(1/a+1/b+1/c1+1/d));res.rr1=ci((a/r[0])/(c1/r[1]),Math.sqrt(1/a-1/r[0]+1/c1-1/r[1]));res.rr2=ci((b/r[0])/(d/r[1]),Math.sqrt(1/b-1/r[0]+1/d-1/r[1]));}
  return res;
}
function fisher(a,b,c,d){const r1=a+b,r2=c+d,c1=a+c,n=r1+r2,lo=Math.max(0,c1-r2),hi=Math.min(r1,c1);const lp=k=>lchoose(r1,k)+lchoose(r2,c1-k)-lchoose(n,c1);const p0=Math.exp(lp(a));let two=0,le=0,ge=0;for(let k=lo;k<=hi;k++){const p=Math.exp(lp(k));if(p<=p0*(1+1e-7))two+=p;if(k<=a)le+=p;if(k>=a)ge+=p;}return{two:Math.min(1,two),one:Math.min(1,le,ge)};}
function kappa(O){const t=crosstab(O),N=t.N,k=O.length;let po=0,pe=0,s=0;for(let i=0;i<k;i++){po+=O[i][i]/N;pe+=t.r[i]*t.c[i]/N/N;}for(let i=0;i<k;i++)s+=t.r[i]*t.c[i]/N/N*(t.r[i]+t.c[i])/N;
  const kp=(po-pe)/(1-pe),se0=Math.sqrt((pe+pe*pe-s)/(N*(1-pe)**2));
  let A=0,B=0;for(let i=0;i<k;i++){A+=O[i][i]/N*(1-(t.r[i]+t.c[i])/N*(1-kp))**2;for(let j=0;j<k;j++)if(i!==j)B+=O[i][j]/N*(t.c[i]/N+t.r[j]/N)**2;}
  B*=(1-kp)**2;const C=(kp-pe*(1-kp))**2;const se=Math.sqrt((A+B-C)/N)/(1-pe);const z=kp/se0;return{k:kp,se,z,p:2*normSf(Math.abs(z))};}
function mcnemar(b,c){const n=b+c;let p=0;for(let i=0;i<=Math.min(b,c);i++)p+=binPmf(i,n,.5);const x2=n?(Math.abs(b-c)-1)**2/n:NaN;return{n,exact:n?Math.min(1,2*p):1,x2,px:chiSf(x2,1)};}
function ordinal(O){ // gamma, tau-b, tau-c
  const R=O.length,C=O[0].length;let P=0,Q=0;for(let i=0;i<R;i++)for(let j=0;j<C;j++){let c=0,d=0;for(let k=0;k<R;k++)for(let l=0;l<C;l++){if((k-i)*(l-j)>0)c+=O[k][l];else if((k-i)*(l-j)<0)d+=O[k][l];}P+=O[i][j]*c;Q+=O[i][j]*d;}
  const t=crosstab(O),dr=t.N**2-sum(t.r.map(x=>x*x)),dc=t.N**2-sum(t.c.map(x=>x*x)),m=Math.min(R,C);return{gamma:(P-Q)/(P+Q),taub:(P-Q)/Math.sqrt(dr*dc),tauc:m*(P-Q)/(t.N**2*(m-1))};}
// ---------- proporciones
function propCI(x,n,cl=.95){const p=x/n,z=normInv(.5+cl/2),se=Math.sqrt(p*(1-p)/n),d=1+z*z/n,c=(p+z*z/2/n)/d,h=z*Math.sqrt(p*(1-p)/n+z*z/4/n/n)/d,a=1-cl;
  return{p,se,wald:[p-z*se,p+z*se],wilson:[c-h,c+h],cp:[x===0?0:betaInv(a/2,x,n-x+1),x===n?1:betaInv(1-a/2,x+1,n-x)]};}
function binomTest(x,n,p0){const pr=binPmf(x,n,p0);let two=0;for(let i=0;i<=n;i++){const q=binPmf(i,n,p0);if(q<=pr*(1+1e-7))two+=q;}const lo=binCdf(x,n,p0),hi=1-binCdf(x-1,n,p0);return{two:Math.min(1,two),one:Math.min(lo,hi),lower:lo<=hi};}

// ---------- correlación
function pearson(x,y){const n=x.length,mx=mean(x),my=mean(y);let a=0,b=0,c=0;for(let i=0;i<n;i++){const u=x[i]-mx,v=y[i]-my;a+=u*v;b+=u*u;c+=v*v;}const r=Math.max(-1,Math.min(1,a/Math.sqrt(b*c))),df=n-2,t=r*Math.sqrt(df/(1-r*r));return{r,n,t,df,p:Math.abs(r)===1?0:tSf2(t,df),sxy:a,cov:a/(n-1)};}
const spearman=(x,y)=>pearson(ranks(x).r,ranks(y).r);
function kendall(x,y){const n=x.length;let P=0;for(let i=0;i<n;i++)for(let j=0;j<i;j++)P+=Math.sign(x[i]-x[j])*Math.sign(y[i]-y[j]);
  const tx=ranks(x).ties,ty=ranks(y).ties,n0=n*(n-1)/2,T=t=>sum(t.map(a=>a*(a-1)/2)),A=t=>sum(t.map(a=>a*(a-1)*(2*a+5))),B=t=>sum(t.map(a=>a*(a-1)*(a-2))),D=t=>sum(t.map(a=>a*(a-1)));
  const v=(n*(n-1)*(2*n+5)-A(tx)-A(ty))/18+B(tx)*B(ty)/(9*n*(n-1)*(n-2))+D(tx)*D(ty)/(2*n*(n-1));const z=P/Math.sqrt(v);return{r:P/Math.sqrt((n0-T(tx))*(n0-T(ty))),n,z,p:2*normSf(Math.abs(z))};}
function inv(M){const n=M.length,A=M.map((r,i)=>[...r,...r.map((_,j)=>i===j?1:0)]);const sc=M.map((r,i)=>Math.abs(r[i])||1);
  for(let i=0;i<n;i++){let p=i;for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[p][i]))p=k;if(!(Math.abs(A[p][i])>1e-11*sc[i]))return null;[A[i],A[p]]=[A[p],A[i]];const d=A[i][i];for(let j=0;j<2*n;j++)A[i][j]/=d;for(let k=0;k<n;k++)if(k!==i&&A[k][i]){const f=A[k][i];for(let j=0;j<2*n;j++)A[k][j]-=f*A[i][j];}}
  return A.map(r=>r.slice(n));}
function partial(cols,k){ // cols: x,y,controles...
  const R=cols.map(a=>cols.map(b=>pearson(a,b).r)),I=inv(R);if(!I)return{r:NaN,df:NaN,p:NaN};const r=-I[0][1]/Math.sqrt(I[0][0]*I[1][1]),df=cols[0].length-2-k,t=r*Math.sqrt(df/(1-r*r));return{r,df,t,p:tSf2(t,df)};}
// ---------- regresión lineal (centrada para estabilidad)
function ols(y,X,cl=.95){ // X: columnas sin constante
  const n=y.length,k=X.length,my=mean(y),mx=X.map(mean),sx=X.map(sd),sy=sd(y),Z=X.map((x,j)=>x.map(v=>(v-mx[j])/sx[j]));
  const C=Z.map(a=>Z.map(b=>sum(a.map((v,i)=>v*b[i]))/(n-1))),I=inv(C);if(!I)return null;
  const cy=Z.map(z=>sum(z.map((v,i)=>v*(y[i]-my)))/(n-1)),bs=I.map(r=>sum(r.map((v,j)=>v*cy[j]))),b=bs.map((v,j)=>v/sx[j]),b0=my-sum(b.map((v,j)=>v*mx[j]));
  const pred=y.map((_,i)=>b0+sum(b.map((v,j)=>v*X[j][i]))),res=y.map((v,i)=>v-pred[i]),sse=sum(res.map(e=>e*e)),sst=ss(y),ssr=sst-sse,dfe=n-k-1,mse=sse/dfe,q=tInv(.5+cl/2,dfe);
  const seb=b.map((_,j)=>Math.sqrt(mse*I[j][j]/(n-1))/sx[j]);
  let q0=1/n;const u=mx.map((m,j)=>m/sx[j]);for(let i=0;i<k;i++)for(let j=0;j<k;j++)q0+=u[i]*u[j]*I[i][j]/(n-1);const se0=Math.sqrt(mse*q0);
  const lev=y.map((_,i)=>{let h=1/n;for(let a=0;a<k;a++)for(let c=0;c<k;c++)h+=Z[a][i]*Z[c][i]*I[a][c]/(n-1);return h;});
  const coef=[{b:b0,se:se0,beta:null},...b.map((v,j)=>({b:v,se:seb[j],beta:bs[j]/sy,tol:1/I[j][j],vif:I[j][j]}))];for(const c of coef){c.t=c.b/c.se;c.p=tSf2(c.t,dfe);c.lo=c.b-q*c.se;c.hi=c.b+q*c.se;}
  let dw=0;for(let i=1;i<n;i++)dw+=(res[i]-res[i-1])**2;const R2=ssr/sst,F=ssr/k/mse;
  return{n,k,coef,pred,res,lev,ssr,sse,sst,dfe,mse,msr:ssr/k,F,p:fSf(F,k,dfe),R2,R:Math.sqrt(Math.max(0,R2)),R2a:1-(1-R2)*(n-1)/dfe,see:Math.sqrt(mse),dw:dw/sse,zres:res.map(e=>e/Math.sqrt(mse)),sres:res.map((e,i)=>e/Math.sqrt(mse*(1-lev[i])))};}
// ---------- regresión logística (Newton-Raphson)
function logit(y,X,cl=.95){
  const n=y.length,k=X.length,m=X.map(mean),s=X.map(x=>sd(x)||1),Z=[new Array(n).fill(1),...X.map((x,j)=>x.map(v=>(v-m[j])/s[j]))],K=k+1;let b=new Array(K).fill(0),V,ll=0,it=0,conv=false,P;
  const p0=mean(y);b[0]=Math.log(p0/(1-p0));const ll0=n*(p0*Math.log(p0)+(1-p0)*Math.log(1-p0));
  const eta=b=>y.map((_,i)=>{let e=0;for(let j=0;j<K;j++)e+=b[j]*Z[j][i];return e;});
  for(it=1;it<=50;it++){P=eta(b).map(e=>1/(1+Math.exp(-e)));const g=Z.map(z=>sum(z.map((v,i)=>v*(y[i]-P[i])))),H=Z.map(a=>Z.map(c=>sum(a.map((v,i)=>v*c[i]*P[i]*(1-P[i])))));V=inv(H);if(!V)return null;const d=V.map(r=>sum(r.map((v,j)=>v*g[j])));b=b.map((v,j)=>v+d[j]);if(Math.max(...d.map(Math.abs))<1e-9){conv=true;break;}if(Math.max(...b.map(Math.abs))>60)break;}
  const E=eta(b);P=E.map(e=>1/(1+Math.exp(-e)));ll=sum(y.map((v,i)=>v?-Math.log1p(Math.exp(-E[i])):-Math.log1p(Math.exp(E[i]))));
  // deshacer la tipificación
  const T=[[1,...m.map((v,j)=>-v/s[j])],...s.map((v,j)=>[0,...s.map((_,l)=>l===j?1/v:0)])],B=T.map(r=>sum(r.map((v,j)=>v*b[j]))),VB=T.map(r=>T.map(q=>{let t=0;for(let a=0;a<K;a++)for(let c=0;c<K;c++)t+=r[a]*V[a][c]*q[c];return t;}));
  const z=normInv(.5+cl/2),coef=B.map((v,j)=>{const se=Math.sqrt(VB[j][j]),w=(v/se)**2;return{b:v,se,wald:w,p:chiSf(w,1),or:Math.exp(v),lo:Math.exp(v-z*se),hi:Math.exp(v+z*se)};});
  const cs=1-Math.exp(2*(ll0-ll)/n),x2=2*(ll-ll0);
  return{n,k,coef,V:VB,ll,ll0,it,conv,P,x2,p:chiSf(x2,k),cs,nag:cs/(1-Math.exp(2*ll0/n))};}
function hosmer(y,P){const n=y.length,ix=P.map((_,i)=>i).sort((a,b)=>P[a]-P[b]),G=[],per=Math.round(n/10);let cur=null;
  for(let i=0;i<n;){let j=i;while(j+1<n&&Math.abs(P[ix[j+1]]-P[ix[i]])<1e-12)j++;const blk=ix.slice(i,j+1);if(!cur||(cur.length>=per&&G.length<10)||(G.length<10&&cur.length+blk.length/2>per&&cur.length>0)){cur=[];G.push(cur);}cur.push(...blk);i=j+1;}
  const rows=G.map(g=>{const o=sum(g.map(i=>y[i])),e=sum(g.map(i=>P[i]));return{n:g.length,o1:o,e1:e,o0:g.length-o,e0:g.length-e};});const x2=sum(rows.map(r=>(r.o1-r.e1)**2/r.e1+(r.o0-r.e0)**2/r.e0)),df=rows.length-2;return{rows,x2,df,p:chiSf(x2,df)};}
// ---------- no paramétricas
function mannWhitney(a,b){const n1=a.length,n2=b.length,N=n1+n2,{r,tie3}=ranks([...a,...b]),R1=sum(r.slice(0,n1)),R2=sum(r.slice(n1)),U1=n1*n2+n1*(n1+1)/2-R1,U2=n1*n2-U1,U=Math.min(U1,U2),v=n1*n2/12*((N+1)-tie3/(N*(N-1))),z=(U-n1*n2/2)/Math.sqrt(v);
  let exact=null;if(n1*n2<=400){exact=mwExact(U,n1,n2);}
  const W=n1<=n2?R1:R2;return{n1,n2,R1,R2,U,W,z,p:2*normSf(Math.abs(z)),exact};}
function mwExact(U,m,n){ // distribución exacta de U (sin corregir por empates)
  const mx=m*n;let f=[];for(let j=0;j<=n;j++){f[j]=new Float64Array(mx+1);f[j][0]=1;}
  for(let i=1;i<=m;i++){const g=[];g[0]=new Float64Array(mx+1);g[0][0]=1;for(let j=1;j<=n;j++){g[j]=new Float64Array(mx+1);for(let u=0;u<=i*j;u++)g[j][u]=(u>=j?f[j][u-j]:0)+g[j-1][u];}f=g;}
  const t=sum(f[n]);let s=0;for(let u=0;u<=Math.floor(U+1e-9);u++)s+=f[n][u];return Math.min(1,2*s/t);}
function kruskal(groups){const all=groups.flat(),N=all.length,{r,tie3}=ranks(all);let i=0,H=0;const mr=groups.map(g=>{const R=sum(r.slice(i,i+g.length));i+=g.length;H+=R*R/g.length;return R/g.length;});H=12/(N*(N+1))*H-3*(N+1);H/=1-tie3/(N**3-N);return{H,df:groups.length-1,p:chiSf(H,groups.length-1),mr};}
function wilcoxon(x,y){const d=y.map((v,i)=>v-x[i]),nz=d.filter(v=>Math.abs(v)>1e-12),{r,tie3}=ranks(nz.map(v=>+Math.abs(v).toPrecision(12)));let pos=0,neg=0,np=0,nn=0;nz.forEach((v,i)=>{if(v>0){pos+=r[i];np++;}else{neg+=r[i];nn++;}});const n=nz.length,T=Math.min(pos,neg),z=(T-n*(n+1)/4)/Math.sqrt(n*(n+1)*(2*n+1)/24-tie3/48);return{pos,neg,np,nn,ties:d.length-n,n:d.length,z,p:2*normSf(Math.abs(z)),onNeg:neg<=pos};}
function signTest(np,nn){const n=np+nn,k=Math.min(np,nn);if(n<=25)return{exact:Math.min(1,2*binCdf(k,n,.5))};const z=(k+.5-n/2)/Math.sqrt(n/4);return{z,p:Math.min(1,2*normSf(Math.abs(z)))};}
function friedman(cols){const n=cols[0].length,k=cols.length,R=new Array(k).fill(0);let tie=0;for(let i=0;i<n;i++){const q=ranks(cols.map(c=>c[i]));tie+=q.tie3;q.r.forEach((v,j)=>R[j]+=v);}const x2=(12/(n*k*(k+1))*sum(R.map(v=>v*v))-3*n*(k+1))/(1-tie/(n*k*(k*k-1)));return{x2,df:k-1,p:chiSf(x2,k-1),mr:R.map(v=>v/n),n,W:x2/(n*(k-1))};}
function cochranQ(cols){const k=cols.length,n=cols[0].length,G=cols.map(sum),L=cols[0].map((_,i)=>sum(cols.map(c=>c[i])));const Q=(k-1)*(k*sum(G.map(g=>g*g))-sum(G)**2)/(k*sum(L)-sum(L.map(l=>l*l)));return{Q,df:k-1,p:chiSf(Q,k-1),n};}
function chiGof(obs,exp){const x2=sum(obs.map((o,i)=>(o-exp[i])**2/exp[i])),df=obs.length-1;return{x2,df,p:chiSf(x2,df),low:exp.filter(e=>e<5).length,minE:Math.min(...exp)};}
function runsTest(a,cut){const s=a.map(x=>x>=cut?1:0),n1=s.filter(x=>x).length,n0=s.length-n1,n=s.length;let r=1;for(let i=1;i<n;i++)if(s[i]!==s[i-1])r++;const mu=2*n0*n1/n+1,sg=Math.sqrt(2*n0*n1*(2*n0*n1-n)/(n*n*(n-1)));let d=r-mu;if(n<50)d=Math.abs(d)<=.5?0:d-Math.sign(d)*.5;const z=d/sg;return{r,n0,n1,z,p:2*normSf(Math.abs(z))};}
// ---------- supervivencia
function kaplan(t,e,cl=.95){const ix=t.map((_,i)=>i).sort((a,b)=>t[a]-t[b]||e[b]-e[a]);let S_=1,g=0,nr=t.length;const rows=[],n=t.length;for(let i=0;i<n;){let j=i,d=0;while(j<n&&t[ix[j]]===t[ix[i]]){if(e[ix[j]])d++;j++;}const c=j-i-d;if(d){S_*=1-d/nr;g+=nr>d?d/(nr*(nr-d)):0;}rows.push({t:t[ix[i]],nr,d,c,s:S_,se:S_*Math.sqrt(g)});nr-=j-i;i=j;}
  const z=normInv(.5+cl/2),ev=rows.filter(r=>r.d),last=rows[rows.length-1].t;
  let mu=0,pt=0,ps=1;const areas=[];for(const r of rows){areas.push({t:pt,a:ps*(r.t-pt)});mu+=ps*(r.t-pt);pt=r.t;ps=r.s;}
  let vm=0;for(const r of ev){let A=0;for(let i=0;i<rows.length;i++){const a=i?rows[i-1].t:0,b=rows[i].t,s=i?rows[i-1].s:1;if(a>=r.t)A+=s*(b-a);}if(r.nr>r.d)vm+=A*A*r.d/(r.nr*(r.nr-r.d));}
  const D=sum(ev.map(r=>r.d));const seM=Math.sqrt(vm); 
  const q=p=>{const r=rows.find(r=>r.s<=p+1e-12);if(!r)return{q:NaN,se:NaN};const up=rows.filter(o=>o.d&&o.s>=p+.05-1e-12).pop(),lo=rows.find(o=>o.d&&o.s<=p-.05+1e-12);const f=up&&lo?(up.s-lo.s)/(lo.t-up.t):NaN;return{q:r.t,se:r.se/f};};
  return{n,D,rows,ev,last,mean:mu,seMean:seM,mLo:mu-z*seM,mHi:mu+z*seM,lastCens:!!rows[rows.length-1].c&&rows[rows.length-1].s>0,q,z};}
function logrank(groups,kind='logrank'){ // groups: [{t,e}]
  const k=groups.length,T=[...new Set(groups.flatMap(g=>g.t.filter((_,i)=>g.e[i])))].sort((a,b)=>a-b),O=new Array(k).fill(0),V=Array.from({length:k},()=>new Array(k).fill(0));
  for(const t of T){const n=groups.map(g=>g.t.filter(x=>x>=t).length),d=groups.map(g=>g.t.filter((x,i)=>x===t&&g.e[i]).length),N=sum(n),D=sum(d),w=kind==='breslow'?N:kind==='tarone'?Math.sqrt(N):1;for(let i=0;i<k;i++){O[i]+=w*(d[i]-n[i]*D/N);if(N>1)for(let j=0;j<k;j++)V[i][j]+=w*w*D*(N-D)/(N-1)*(n[i]/N)*((i===j?1:0)-n[j]/N);}}
  const m=k-1,I=inv(V.slice(0,m).map(r=>r.slice(0,m)));if(!I)return{x2:NaN,df:m,p:NaN};let x2=0;for(let i=0;i<m;i++)for(let j=0;j<m;j++)x2+=O[i]*O[j]*I[i][j];return{x2,df:m,p:chiSf(x2,m)};}
// ---------- ROC
function roc(score,pos,higher=true,cl=.95){const sg=higher?1:-1,P=score.filter((_,i)=>pos[i]),Q=score.filter((_,i)=>!pos[i]),n1=P.length,n0=Q.length;const psi=(a,b)=>sg*(a-b)>0?1:a===b?.5:0;
  const V10=P.map(a=>sum(Q.map(b=>psi(a,b)))/n0),V01=Q.map(b=>sum(P.map(a=>psi(a,b)))/n1),auc=mean(V10),se=Math.sqrt(variance(V10)/n1+variance(V01)/n0);const q1=auc/(2-auc),q2=2*auc*auc/(1+auc);
  const seH=Math.sqrt((auc*(1-auc)+(n1-1)*(q1-auc*auc)+(n0-1)*(q2-auc*auc))/(n1*n0)),se0=Math.sqrt((n0+n1+1)/(12*n0*n1)),z=normInv(.5+cl/2);
  const u=[...new Set(score)].sort((a,b)=>a-b),cuts=[u[0]-1,...u.slice(1).map((v,i)=>(v+u[i])/2),u[u.length-1]+1],pts=cuts.map(c=>({c,se:P.filter(a=>higher?a>=c:a<=c).length/n1,fp:Q.filter(a=>higher?a>=c:a<=c).length/n0}));
  return{auc,se,seH,lo:Math.max(0,auc-z*se),hi:Math.min(1,auc+z*se),p:2*normSf(Math.abs((auc-.5)/se0)),pts,n1,n0};}
function cronbach(cols){const k=cols.length,tot=cols[0].map((_,i)=>sum(cols.map(c=>c[i]))),f=cs=>{const q=cs.length,t=cs[0].map((_,i)=>sum(cs.map(c=>c[i])));return q/(q-1)*(1-sum(cs.map(variance))/variance(t));};
  const z=cols.map((_,i)=>cols.map((_,j)=>i<j?pearson(cols[i],cols[j]).r:null).filter(v=>v!==null)).flat(),rb=mean(z);
  return{alpha:f(cols),std:k*rb/(1+(k-1)*rb),k,n:tot.length,total:describe(tot),items:cols.map((c,i)=>{const rest=cols.filter((_,j)=>j!==i),t=tot.map((v,q)=>v-c[q]);return{mean:mean(t),var:variance(t),r:pearson(c,t).r,alpha:rest.length>1?f(rest):NaN};})};}
return{lgamma,ibeta,gammaPQ,normPdf,normCdf,normSf,normInv,tSf2,tCdf,chiSf,chiCdf,fSf,fCdf,tInv,chiInv,fInv,betaInv,lchoose,binPmf,binCdf,poisPmf,poisCdf,tukeySf,tukeyInv,sum,mean,ss,variance,sd,asc,pctl,tukeyHinges,describe,trimmed,ranks,shapiro,ksD,lilliefors,kolmP,t1,levene,t2,t2s,anova1,welch,brownForsythe,posthoc,crosstab,fisher,kappa,mcnemar,ordinal,propCI,binomTest,pearson,spearman,kendall,partial,inv,ols,logit,hosmer,mannWhitney,kruskal,wilcoxon,signTest,friedman,cochranQ,chiGof,runsTest,kaplan,logrank,roc,cronbach};
})();
if(typeof module!=='undefined')module.exports=S;
