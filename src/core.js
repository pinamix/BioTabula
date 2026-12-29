// Estado del conjunto de datos y contexto de análisis
let ds=null;
const emptyDs=()=>({vars:[],rows:[],weight:null,filter:null,split:[],name:'Sin título',notes:'',sets:{},mr:{},uso:null});
const vix=n=>ds.vars.findIndex(v=>v.name===n);
const isMiss=(v,x)=>x==null||v.miss.d.includes(x)||(!v.str&&v.miss.lo!=null&&x>=v.miss.lo&&x<=v.miss.hi);
const valLab=(v,x)=>{if(x==null)return'.';const l=v.labels.find(q=>q[0]===x);return l?l[1]:v.str?(x===''?'(en blanco)':x):IO.cellText(v,x)||'.';};
const sortVals=(a,str)=>[...a].sort(str?(x,y)=>x.localeCompare(y,'es'):(x,y)=>x-y);
function makeCtx(cases){ // cases: índices de fila (repetidos según la ponderación)
  const saves=[],IX=n=>{const j=vix(n);if(j<0)throw Error(`La variable ${n} ya no existe.`);return j;};
  const C={n:cases.length,mr:ds.mr||{},idxs:()=>cases,fila:i=>ds.rows[i],vars:()=>ds.vars,raw(n,i){const j=IX(n),x=ds.rows[i][j];return isMiss(ds.vars[j],x)?null:x;},saves,v:n=>ds.vars[IX(n)],lab:n=>C.v(n).label||n,vl:(n,x)=>valLab(C.v(n),x),sort:(a,n)=>sortVals(a,C.v(n).str),
    get(ns){const J=ns.map(IX),V=J.map(j=>ds.vars[j]),cols=ns.map(()=>[]),idx=[];for(const i of cases){const r=ds.rows[i];if(J.some((j,q)=>isMiss(V[q],r[j])))continue;J.forEach((j,q)=>cols[q].push(r[j]));idx.push(i);}return{cols,idx,n:idx.length};},
    cats:n=>C.sort([...new Set(C.get([n]).cols[0])],n),count:(n,x)=>{const j=IX(n);let k=0;for(const i of cases)if(ds.rows[i][j]===x)k++;return k;},
    missList(n){const j=IX(n),v=ds.vars[j],m=new Map();for(const i of cases){const x=ds.rows[i][j];if(isMiss(v,x))m.set(x??null,(m.get(x??null)||0)+1);}return[...m].sort((a,b)=>a[0]===null?1:b[0]===null?-1:a[0]>b[0]?1:-1);},
    save(name,label,idx,vals,dec){saves.push({name,label,idx,vals,dec});}};
  return C;}
function activeCases(){const fj=ds.filter?vix(ds.filter):-1,wj=ds.weight?vix(ds.weight):-1,a=[];const fv=ds.vars[fj],wv=ds.vars[wj];for(let i=0;i<ds.rows.length;i++){const r=ds.rows[i];if(fj>=0&&(isMiss(fv,r[fj])||!r[fj]))continue;if(wj>=0){const w=isMiss(wv,r[wj])?0:Math.round(r[wj]);for(let k=0;k<w;k++)a.push(i);if(a.length>3e6)throw Error('La ponderación genera demasiados casos.');}else a.push(i);}return a;}
function splitGroups(cases){const J=ds.split.map(vix).filter(j=>j>=0);if(!J.length)return[{l:null,cases}];const m=new Map();for(const i of cases){const key=J.map(j=>ds.rows[i][j]);const k=JSON.stringify(key);if(!m.has(k))m.set(k,{key,cases:[]});m.get(k).cases.push(i);}
  return[...m.values()].sort((a,b)=>{for(let q=0;q<J.length;q++){const x=a.key[q],y=b.key[q];if(x===y)continue;if(x==null)return-1;if(y==null)return 1;return typeof x==='string'?x.localeCompare(y,'es'):x-y;}return 0;}).map(g=>({l:J.map((j,q)=>`${ds.vars[j].label||ds.vars[j].name} = ${valLab(ds.vars[j],g.key[q])}`).join(', '),cases:g.cases}));}
function runProc(P,v){ // devuelve los elementos de salida
  const items=[],cs=P.nodata?[]:activeCases();if(!P.nodata&&!cs.length)throw Error('No hay casos activos. Revise los datos, el filtro y la ponderación.');const O={table:(title,head,body,notes=[])=>items.push({type:'table',title,head,body,notes}),chart:(svg,alt)=>items.push({type:'chart',svg,alt}),text:text=>items.push({type:'text',text})};
  let syn='';const saved=[];
  if(P.nodata)P.run(null,v,O);else{const gr=splitGroups(cs);const C0=makeCtx(cs);syn=P.syn?P.syn(v,C0):'';const S_=[];for(const g of gr){if(g.l)items.push({type:'sub',text:g.l});const C=makeCtx(g.cases);try{P.run(C,v,O);}catch(e){if(gr.length===1)throw e;O.text(e.message);}S_.push(...C.saves);if(C.nuevo){if(gr.length>1)throw Error('Desactive antes la segmentación del archivo.');const N=C.nuevo;mutate(()=>{ds.vars=N.vars;ds.rows=N.rows;ds.weight=ds.filter=null;ds.split=[];ds.name=N.name;});}}
    const by=new Map();for(const s of S_){if(!by.has(s.name))by.set(s.name,[]);by.get(s.name).push(s);}
    if(by.size)mutate(()=>{for(const[name,L]of by){let n=name;if(/_1$/.test(n)){let k=1;while(vix(n)>=0)n=name.replace(/_1$/,'_'+(++k));}else{let k=1;while(vix(n)>=0)n=name+(++k);}ds.vars.push(IO.newVar(n,{label:L[0].label,width:11,dec:L[0].dec??5,cols:11}));const col=new Array(ds.rows.length).fill(null);L.forEach(s=>s.idx.forEach((i,q)=>col[i]=isFinite(s.vals[q])?s.vals[q]:null));ds.rows=ds.rows.map((r,i)=>[...r,col[i]]);saved.push(n);}});
    if(saved.length)O.text('Variables nuevas en el conjunto de datos: '+saved.join(', ')+'.');}
  return{items,syn};}
// deshacer / rehacer: las filas son inmutables, basta con copiar referencias
let undoS=[],redoS=[],dirty=false;
const snap=()=>({vars:structuredClone(ds.vars),rows:ds.rows.slice(),weight:ds.weight,filter:ds.filter,split:ds.split.slice()});
function mutate(f){const s=snap();try{f();}catch(e){Object.assign(ds,s);throw e;}undoS.push(s);if(undoS.length>40)undoS.shift();redoS=[];dirty=true;fixRefs();if(typeof refresh==='function')refresh();}
function fixRefs(){if(ds.weight&&vix(ds.weight)<0)ds.weight=null;if(ds.filter&&vix(ds.filter)<0)ds.filter=null;ds.split=ds.split.filter(n=>vix(n)>=0);}
function undo(){if(!undoS.length)return;redoS.push(snap());Object.assign(ds,undoS.pop());dirty=true;refresh();}
function redo(){if(!redoS.length)return;undoS.push(snap());Object.assign(ds,redoS.pop());dirty=true;refresh();}
const blank=v=>v.str?'':null;
function ensure(r,c){while(ds.vars.length<=c){let k=ds.vars.length+1,n;do n='VAR'+String(k++).padStart(5,'0');while(vix(n)>=0);const v=IO.newVar(n);ds.vars.push(v);ds.rows=ds.rows.map(q=>[...q,null]);}while(ds.rows.length<=r)ds.rows.push(ds.vars.map(blank));}
function setCell(r,c,val){const q=ds.rows[r].slice();q[c]=val;ds.rows[r]=q;}
function parseCell(v,s){s=String(s);const l=v.labels.find(q=>q[1].toLowerCase()===s.trim().toLowerCase());if(l)return l[0];if(v.str)return s;s=s.trim();if(s===''||s==='.')return null;const k=IO.DATEF[v.fmt];if(k==='date'){const d=IO.parseDate(s);return d==null?undefined:d;}let x=IO.toNum(s);if(isNaN(x)&&/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))x=Number(s.replace(/\./g,'').replace(',','.'));return isNaN(x)?undefined:x;}
function dispCell(v,x,labels){if(x==null)return v.str?'':'.';if(labels){const l=v.labels.find(q=>q[0]===x);if(l)return l[1];}if(v.str)return x;if(IO.DATEF[v.fmt])return IO.cellText(v,x);return x.toFixed(Math.min(16,v.dec)).replace('.',',');}
if(typeof module!=='undefined')global.emptyDs=emptyDs;
if(typeof module!=='undefined')module.exports={get ds(){return ds;},set ds(x){ds=x;},runProc,emptyDs,makeCtx,activeCases};
