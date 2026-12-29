// Prepara src/carto-datos.js: municipios, provincias y comunidades (IGN, a través de es-atlas), países (Natural Earth, a través de world-atlas) y sus nombres (i18n-iso-countries)
const fs=require('fs'),z=require('zlib'),J=f=>JSON.parse(fs.readFileSync(__dirname+'/'+f)),q=o=>z.gzipSync(JSON.stringify(o),{level:9}).toString('base64');
const e=J('es-atlas-municipios.json');delete e.objects.border;const w=J('countries-50m.json');delete w.objects.land;
const es=J('es.json').countries,en=J('en.json').countries,A=x=>Array.isArray(x)?x:x?[x]:[],N={};for(const[a2,a3,num]of J('codes.json'))N[num]=[a2,a3,A(es[a2])[0]||A(en[a2])[0],...new Set([...A(es[a2]).slice(1),...A(en[a2])])];
w.objects.countries.geometries=w.objects.countries.geometries.filter(g=>g.id!=='010');
fs.writeFileSync(__dirname+'/../src/carto-datos.js',`// Generado por carto/prepara.js: no se edita a mano\nconst CARTO_DATOS={esp:'${q(e)}',mundo:'${q(w)}',nombres:'${q(N)}'};\nif(typeof module!=='undefined')module.exports=CARTO_DATOS;\n`);
