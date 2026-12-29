// Muestras complejas y modelos espaciales: vuelca los datos y los resultados para compararlos con R (ref7.R)
const fs=require('fs'),S=require('../src/stats7.js');require('../src/stats2.js');const D=JSON.parse(fs.readFileSync(__dirname+'/../datos/datos.json'));const dir=process.argv[2];
const B=D.nhanes_dis,c={};B.vars.forEach((v,i)=>c[v.n]=B.data[i].split(',').map(z=>z===''?null:+z));const N=c.edad.length;
fs.writeFileSync(dir+'/n.csv',Object.keys(c).join(',')+'\n'+c.edad.map((_,i)=>Object.values(c).map(v=>v[i]==null?'NA':v[i]).join(',')).join('\n'));
const sel=(...v)=>[...Array(N).keys()].filter(i=>v.every(k=>c[k][i]!=null)),d=S.diseno({st:c.estrato,cl:c.estrato.map((z,i)=>z+'-'+c.upm[i]),w:c.peso_muestral},N),o={},se=V=>V.map((r,i)=>Math.sqrt(r[i]));const z0=k=>c[k].map(z=>z??0);
let I=sel('imc'),r=S.razonC(d,I,[z0('imc')]);o.media=[r.b[0],se(r.V)[0],r.V[0][0]/S.vsrs(d,I,z0('imc'),r.b[0]),d.df];
r=S.totalC(d,sel('diabetes'),[z0('diabetes')]);o.total=[r.b[0],se(r.V)[0]];
I=sel('diabetes').filter(i=>c.sexo[i]===2&&c.edad[i]>=60);r=S.razonC(d,I,[z0('diabetes')]);o.dominio=[r.b[0],se(r.V)[0],...S.icProp(r.b[0],se(r.V)[0],S.tInv?S.tInv(.975,d.df):0)];
I=sel('colesterol','hdl');r=S.razonC(d,I,[z0('colesterol')],z0('hdl'));o.razon=[r.b[0],se(r.V)[0]];
I=sel('salud','grupo_edad');r=S.raoScott(d,I,c.grupo_edad.map(z=>z-1),c.salud.map(z=>z-1),3,5);o.rs=[r.X2,r.Fx,r.df1,r.df2,r.p,r.Fg];
I=sel('pas','edad','sexo','imc');const uno=new Array(N).fill(1),mu=c.sexo.map(z=>z===2?1:0);r=S.regC(d,I,z0('pas'),[uno,z0('edad'),mu,z0('imc')]);o.lin=[...r.b,...se(r.V)];{const w=S.waldC(r.b,r.V,[1,2,3],d.df);o.wald=[w.W];}
I=sel('diabetes','edad','sexo','imc');r=S.regC(d,I,z0('diabetes'),[uno,z0('edad'),mu,z0('imc')],1);o.log=[...r.b,...se(r.V)];
I=sel('salud','edad','sexo');r=S.ordC(d,I,z0('salud').map(z=>z-1),[z0('edad'),mu],5);o.ord=[...r.b.slice(4),...r.b.slice(0,4),...[4,5,0,1,2,3].map(j=>se(r.V)[j])];
I=sel('edad_diab','diabetes','sexo','imc');r=S.coxC(d,I,z0('edad_diab'),z0('diabetes'),[mu,z0('imc')]);o.cox=[...r.b,...se(r.V)];
const df=S.diseno({st:c.estrato,cl:c.estrato.map((z,i)=>z+'-'+c.upm[i]),w:c.peso_muestral,f:uno.map(()=>10)},N);I=sel('imc');r=S.razonC(df,I,[z0('imc')]);o.fpc=[r.b[0],se(r.V)[0]];
// espacial: rejilla irregular, contigüidad por cercanía
let sem=7;const u=()=>{sem=(sem*16807)%2147483647;return sem/2147483647;};const n=120,P=[...Array(n)].map(()=>[u()*10,u()*10]),V=S.cercanos(P,{k:4});const x1=P.map(()=>S.normInv(u())),x2=P.map(p=>p[0]+S.normInv(u()));let e=P.map(()=>S.normInv(u())),y=x1.slice();for(let t=0;t<200;t++){const w=S.enW(V,y);y=w.map((z,i)=>.5*z+1+x1[i]-.3*x2[i]+e[i]);}
fs.writeFileSync(dir+'/e.csv','y,x1,x2\n'+y.map((z,i)=>[z,x1[i],x2[i]].join(',')).join('\n'));fs.writeFileSync(dir+'/v.txt',V.map(v=>v.map(j=>j+1).join(' ')).join('\n'));
const m=S.moranE(y,V,{B:999,rnd:u});o.moran=[m.I,m.EI,m.VR,m.VN,m.C];o.lisa=m.L.map(q=>q.I);const Xe=[y.map(()=>1),x1,x2],R=S.espReg(y,Xe,V);o.lm=[R.LM.err,R.LM.lag,R.LM.rerr,R.LM.rlag];o.mres=[R.Ie,R.EI,R.zI];const L=R.ajusta('lag'),Er=R.ajusta('err');o.lag=[L.ro,L.ll,...L.b,L.sr,...L.se,L.s2];o.err=[Er.ro,Er.ll,...Er.b,Er.sr,...Er.se,Er.s2];o.imp=L.imp.slice(1).flatMap(q=>[q.d,q.t]);
fs.writeFileSync(dir+'/js.json',JSON.stringify(o));
