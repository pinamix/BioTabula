// Expresiones numéricas y lógicas (null = perdido)
const X = (() => {
let seed=(Date.now()>>>0)||1;const rnd=()=>{seed=(seed+0x6D2B79F5)>>>0;let t=seed;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};const setSeed=s=>{seed=s>>>0;};
const N=f=>(...a)=>a.some(x=>x==null)?null:(r=>typeof r==='number'&&!isFinite(r)?null:r)(f(...a));const val=a=>a.filter(x=>x!=null);
const st=(f,m=1)=>(...a)=>{const v=val(a);return v.length<m?null:f(v);};
const F={ABS:N(Math.abs),SQRT:N(Math.sqrt),EXP:N(Math.exp),LN:N(Math.log),LG10:N(Math.log10),SIN:N(Math.sin),COS:N(Math.cos),ARTAN:N(Math.atan),RND:N((x,m=1)=>+(Math.sign(x)*Math.floor(Math.abs(x)/m+.5+1e-10)*m).toPrecision(14)),TRUNC:N((x,m=1)=>+(Math.trunc(x/m+Math.sign(x)*1e-10)*m).toPrecision(14)),MOD:N((a,b)=>a%b),
MEAN:st(S.mean),SUM:st(S.sum),SD:st(S.sd,2),VARIANCE:st(S.variance,2),MEDIAN:st(v=>S.pctl(S.asc(v),.5)),MIN:st(v=>v.reduce((a,b)=>a<b?a:b)),MAX:st(v=>v.reduce((a,b)=>a>b?a:b)),NVALID:(...a)=>val(a).length,NMISS:(...a)=>a.length-val(a).length,
ANY:(x,...a)=>x==null?null:a.some(y=>y===x)?1:a.some(y=>y==null)?null:0,RANGE:(x,...a)=>{if(x==null)return null;for(let i=0;i<a.length;i+=2)if(x>=a[i]&&x<=a[i+1])return 1;return 0;},
'CDF.NORMAL':N((x,m,s)=>S.normCdf((x-m)/s)),'CDF.BINOM':N(S.binCdf),'CDF.POISSON':N(S.poisCdf),'CDF.T':N(S.tCdf),'CDF.CHISQ':N(S.chiCdf),'CDF.F':N(S.fCdf),CDFNORM:N(S.normCdf),'PDF.BINOM':N(S.binPmf),'PDF.POISSON':N(S.poisPmf),'PDF.NORMAL':N((x,m,s)=>S.normPdf((x-m)/s)/s),'IDF.NORMAL':N((p,m,s)=>m+s*S.normInv(p)),'IDF.T':N(S.tInv),'IDF.CHISQ':N(S.chiInv),'IDF.F':N(S.fInv),'SIG.CHISQ':N(S.chiSf),'SIG.F':N(S.fSf),
'RV.NORMAL':N((m,s)=>m+s*S.normInv(rnd()||.5)),'RV.UNIFORM':N((a,b)=>a+(b-a)*rnd()),'RV.BERNOULLI':N(p=>rnd()<p?1:0),'RV.BINOM':N((n,p)=>{let k=0;for(let i=0;i<n;i++)if(rnd()<p)k++;return k;}),'RV.POISSON':N(l=>{let u=rnd(),k=0,c=S.poisPmf(0,l);while(u>c&&k<1e5){k++;c+=S.poisPmf(k,l);}return k;}),
CONCAT:(...a)=>a.map(x=>x??'').join(''),UPCASE:N(s=>String(s).toUpperCase()),LOWER:N(s=>String(s).toLowerCase()),LENGTH:N(s=>String(s).length),LTRIM:N(s=>String(s).trimStart()),RTRIM:N(s=>String(s).trimEnd()),SUBSTR:N((s,a,l)=>String(s).substr(a-1,l)),INDEX:N((s,t)=>String(s).indexOf(t)+1),NUMBER:s=>{const v=parseFloat(String(s).replace(',','.'));return isNaN(v)?null:v;},STRING:N(x=>String(x))};
const KW={AND:'&',OR:'|',NOT:'~',EQ:'=',NE:'<>',LT:'<',GT:'>',LE:'<=',GE:'>='};
function lex(s){const t=[],re=/\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|"((?:[^"]|"")*)"|'((?:[^']|'')*)'|([\p{L}@#$][\p{L}\p{N}_.$#@]*)|(\*\*|<>|~=|!=|<=|>=|==|[-+*/=<>&|~(),]))/uy;let p=0;s=s.trim();while(p<s.length){re.lastIndex=p;const m=re.exec(s);if(!m)throw Error(`No se entiende «${s.slice(p,p+12)}».`);p=re.lastIndex;if(m[1]!=null)t.push({k:'n',v:Number(m[1])});else if(m[2]!=null||m[3]!=null)t.push({k:'s',v:(m[2]??m[3]).replace(/""/g,'"').replace(/''/g,"'")});else if(m[4]){const u=m[4].toUpperCase();t.push(KW[u]?{k:'o',v:KW[u]}:{k:'i',v:m[4]});}else t.push({k:'o',v:{'~=':'<>','!=':'<>','==':'='}[m[5]]||m[5]});while(/\s/.test(s[p]||''))p++;}return t;}
const eq=(a,b)=>typeof a==='string'&&typeof b==='string'?a.trimEnd()===b.trimEnd():a===b;
function compile(src,vars){ // devuelve f(row)
  const t=lex(src);let p=0;if(!t.length)throw Error('Escriba una expresión.');const pk=v=>t[p]&&t[p].k==='o'&&t[p].v===v,eat=v=>pk(v)&&(p++,true),need=v=>{if(!eat(v))throw Error(t[p]&&t[p].v===','?'Use el punto como separador decimal (por ejemplo, 1.5).':`Falta «${v}» en la expresión.`);};
  const ix={};vars.forEach((v,i)=>ix[v.name.toUpperCase()]=i);
  const bin=(sub,ops)=>()=>{let a=sub();for(;;){const o=Object.keys(ops).find(pk);if(!o)return a;p++;const l=a,r=sub(),f=ops[o];a=c=>f(l(c),r(c));}};
  const prim=()=>{const q=t[p++];if(!q)throw Error('La expresión está incompleta.');if(q.k==='n'||q.k==='s')return()=>q.v;if(q.k==='o'&&q.v==='('){const e=or();need(')');return e;}
    if(q.k==='i'){const u=q.v.toUpperCase();if(pk('(')){p++;const a=[],nm=[];if(!pk(')'))do{nm.push(t[p]);a.push(or());}while(eat(','));need(')');
        if(u==='MISSING'||u==='SYSMIS'){const v=nm[0],j=v&&v.k==='i'?ix[v.v.toUpperCase()]:-1;if(j==null||j<0)throw Error(u+' necesita el nombre de una variable.');return c=>(u==='SYSMIS'?c.raw[j]==null:c.get(j)==null)?1:0;}
        const m=/^(MEAN|SUM|SD|VARIANCE|MIN|MAX|MEDIAN)\.(\d+)$/.exec(u),f=F[m?m[1]:u];if(!f)throw Error(`La función «${q.v}» no existe.`);if(m)return c=>{const z=a.map(g=>g(c));return val(z).length<+m[2]?null:f(...z);};return c=>f(...a.map(g=>g(c)));}
      if(u==='$SYSMIS')return()=>null;if(u==='$CASENUM')return c=>c.i+1;const j=ix[u];if(j==null)throw Error(`La variable «${q.v}» no existe.`);return c=>c.get(j);}
    throw Error(`«${q.v}» no se esperaba en esa posición.`);};
  const pow=()=>{const a=prim();if(eat('**')){const b=un();return c=>N(Math.pow)(a(c),b(c));}return a;};const un=()=>eat('-')?(a=>c=>N(x=>-x)(a(c)))(un()):eat('+')?un():pow();
  const mul=bin(un,{'*':N((a,b)=>a*b),'/':N((a,b)=>a/b)}),add=bin(mul,{'+':N((a,b)=>a+b),'-':N((a,b)=>a-b)});const C=f=>(a,b)=>a==null||b==null?null:f(a,b)?1:0;
  const cmp=bin(add,{'=':C(eq),'<>':C((a,b)=>!eq(a,b)),'<=':C((a,b)=>a<=b),'>=':C((a,b)=>a>=b),'<':C((a,b)=>a<b),'>':C((a,b)=>a>b)});
  const not=()=>eat('~')?(a=>c=>{const v=a(c);return v==null?null:v?0:1;})(not()):cmp();
  const and=bin(not,{'&':(a,b)=>a===0||b===0?0:a==null||b==null?null:1}),or=bin(and,{'|':(a,b)=>a||b?1:a==null||b==null?null:0});
  const e=or();if(p<t.length)throw Error(t[p].v===','?'Use el punto como separador decimal (por ejemplo, 1.5).':`Sobra «${t[p].v}» en la expresión.`);return e;}
return{compile,rnd,setSeed,F};
})();
if(typeof module!=='undefined')module.exports=X;
