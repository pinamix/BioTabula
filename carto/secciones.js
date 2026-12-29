// Parte la topología de secciones censales por provincias, para que el programa cargue sólo las que hacen falta. Lo llama secciones.sh
const fs=require('fs'),z=require('zlib'),[,,ft,fm,anyo]=process.argv,T=JSON.parse(fs.readFileSync(ft)),M=JSON.parse(fs.readFileSync(fm)),O=Object.values(T.objects)[0].geometries,P={};
for(const g of O)(P[g.id.slice(0,2)]??=[]).push(g);
const out={};let n=0;
for(const p of Object.keys(P).sort()){const nu=new Map(),arcs=[],re=a=>Array.isArray(a)?a.map(re):(i=>{if(!nu.has(i)){nu.set(i,arcs.length);arcs.push(T.arcs[i]);}return a<0?~nu.get(i):nu.get(i);})(a<0?~a:a);
  const geometries=P[p].sort((a,b)=>a.id<b.id?-1:1).map(g=>({type:g.type,arcs:re(g.arcs),id:g.id}));n+=geometries.length;
  const m=Object.fromEntries(M.filter(q=>q.CUMUN.startsWith(p)).map(q=>[q.CUMUN,q.NMUN]));for(const g of geometries)if(!m[g.id.slice(0,5)])throw Error('Sin nombre: '+g.id);
  out[p]=z.gzipSync(JSON.stringify({m,t:{type:'Topology',transform:T.transform,arcs,objects:{secc:{type:'GeometryCollection',geometries}}}}),{level:9}).toString('base64');}
const s=`// Generado por carto/secciones.sh: no se edita a mano\nconst CARTO_SECC={anyo:${+anyo},p:${JSON.stringify(out)}};\nif(typeof module!=='undefined')module.exports=CARTO_SECC;\n`;
fs.writeFileSync(__dirname+'/../src/carto-secc.js',s);console.log(Object.keys(out).length,'provincias',n,'secciones',s.length>>10,'KB');
