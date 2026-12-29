# Mapas: unión con todas las bases, cifras frente a pandas, lectura de Shapefile, GeoJSON, TopoJSON y KML, cuadro de diálogo y sintaxis
import os,io,json,zipfile,re,tempfile,numpy as np,pandas as pd,shapefile
from playwright.sync_api import sync_playwright
T=tempfile.mkdtemp();F=[]
def ok(n,c,x=''):
  print('OK ' if c else 'FALLA',n,x);None if c else F.append(n)
# cartografía de prueba: 12 secciones de 1 km en UTM 30, una con un hueco y otra formada por dos partes
def cuad(x,y,s=1000): return [[x,y],[x,y+s],[x+s,y+s],[x+s,y],[x,y]]
Z=[(f'0301401{i+1:03d}',f'Barrio Ñ{i+1}' if i else 'La Unión',[cuad(718000+1000*(i%4),4247000+1000*(i//4))]) for i in range(12)];Z[5][2].append(cuad(719300,4248300,300)[::-1]);Z[11][2].append(cuad(722500,4249000,400))
def shp(enc,cpg):
  b=[io.BytesIO() for _ in range(3)]
  with shapefile.Writer(shp=b[0],shx=b[1],dbf=b[2],encoding=enc) as w:
    w.field('CUSEC','C',10);w.field('BARRIO','C',30);w.field('POB','N',10,0)
    for i,(c,n,r) in enumerate(Z): w.poly(r);w.record(c,n,1000+i)
  return dict(zip(['shp','shx','dbf'],[x.getvalue() for x in b]))|({'cpg':cpg.encode()} if cpg else {})|{'prj':b'PROJCS["ETRS89_UTM_zone_30N"]'}
def zipa(n,d,sub='SECC/'):
  with zipfile.ZipFile(f'{T}/{n}','w',zipfile.ZIP_DEFLATED) as z:
    for k,v in d.items(): z.writestr(f'{sub}secc.{k}',v)
zipa('utf.zip',shp('utf-8','UTF-8'));zipa('latin.zip',shp('latin1',None));
for k,v in shp('latin1','1252').items(): open(f'{T}/suelto.{k}','wb').write(v)
def geo(f): return [[f(p) for p in r] for r in f_]
fc={'type':'FeatureCollection','features':[{'type':'Feature','properties':{'CUSEC':c,'BARRIO':n,'POB':1000+i},'geometry':{'type':'Polygon','coordinates':[[[-.5+(x-718000)/88000,38.3+(y-4247000)/111000] for x,y in r[0]]]}} for i,(c,n,r) in enumerate(Z)]};json.dump(fc,open(f'{T}/barrios.geojson','w'),ensure_ascii=False)
open(f'{T}/barrios.kml','w').write('<?xml version="1.0"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document>'+''.join(f"<Placemark><name>{q['properties']['BARRIO']}</name><ExtendedData><SchemaData><SimpleData name=\"CUSEC\">{q['properties']['CUSEC']}</SimpleData></SchemaData></ExtendedData><Polygon><outerBoundaryIs><LinearRing><coordinates>{' '.join(f'{x},{y},0' for x,y in q['geometry']['coordinates'][0])}</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark>" for q in fc['features'])+'</Document></kml>')
with zipfile.ZipFile(f'{T}/barrios.kmz','w') as z: z.write(f'{T}/barrios.kml','doc.kml')
json.dump({'type':'Topology','transform':{'scale':[.01,.01],'translate':[-1,38]},'arcs':[[[0,0],[10,0],[0,10],[-10,0],[0,-10]],[[10,0],[10,0],[0,10],[-10,0],[0,-10]]],'objects':{'barrios':{'type':'GeometryCollection','geometries':[{'type':'Polygon','arcs':[[0]],'properties':{'BARRIO':'La Unión'}},{'type':'Polygon','arcs':[[-2]],'properties':{'BARRIO':'Barrio Ñ2'}}]},'distritos':{'type':'GeometryCollection','geometries':[{'type':'MultiPolygon','arcs':[[[0]],[[1]]],'properties':{'BARRIO':'todo'}}]}}},open(f'{T}/topo.json','w'),ensure_ascii=False)
open(f'{T}/x.gpkg','wb').write(b'SQLite format 3\0');open(f'{T}/roto.json','w').write('{"type":');open(f'{T}/puntos.geojson','w').write('{"type":"FeatureCollection","features":[{"type":"Feature","properties":{},"geometry":{"type":"Point","coordinates":[0,0]}}]}')
rows=[[c,n,10+i*3] for i,(c,n,_) in enumerate(Z)];pd.DataFrame(rows,columns=['seccion','barrio','casos']).to_csv(f'{T}/datos.csv',index=False)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport=dict(width=1366,height=768)).new_page();g.set_default_timeout(8000);E=[]
  g.add_init_script("delete window.showOpenFilePicker;Object.defineProperty(window,'showOpenFilePicker',{value:undefined})")
  g.on('pageerror',lambda e:E.append(str(e)));g.on('console',lambda m:E.append(m.text) if m.type=='error' else None);g.on('dialog',lambda d:d.accept());g.goto('file://'+os.getcwd()+'/dist/BioTabula.html')
  g.evaluate("""()=>{window.mp=async(s,o)=>{if(s)load(baseReal(s),s);const v={...defaults(MAPA.P),...o};await CARTO.pide(v.m);const C=makeCtx(activeCases()),R=MAPA.une(v,C),q=MAPA.svg(v,C,R);return{n:R.val.size,z:R.Z.length,sin:R.sin,campo:R.campo,tit:R.tit,cortes:R.clases&&R.clases.c,val:Object.fromEntries([...R.val].map(([i,x])=>[R.Z[i].p.codigo||R.Z[i].p.CUSEC||R.Z[i].p.nombre||R.Z[i].p.BARRIO,x])),malo:/NaN|undefined|Infinity/.test(q),svg:q};}}""")
  mp=lambda base,**o:g.evaluate("([s,o])=>mp(s,o)",[base,o])
  for s,o,n in [('covid_prov',dict(m='prov',k=['provincia'],v=['t_def']),52),('covid_prov',dict(m='prov',k=['codigo'],v=['t_def']),52),('mortalidad',dict(m='ccaa',k=['comunidad'],v=['todas']),19),('esde_ccaa',dict(m='ccaa',k=['comunidad'],v=['tabaco']),19),('municipios',dict(m='mun',k=['codigo'],v=['poblacion']),542),('municipios',dict(m='mun',k=['municipio'],v=['poblacion'],ff='comunidad',fv='Comunitat Valenciana'),542),('tuberculosis',dict(m='mundo',k=['pais'],v=['tasa']),188)]:
    r=mp(s,**o);ok(f'unión {s} por {o["k"][0]}',r['n']==n and not r['sin'] and not r['malo'],[r['n'],r['sin']])
  r=mp('europa',m='mundo',k=['pais'],v=['obesidad'],reg='europa');ok('países en español',not r['sin'],r['n'])
  for q in ['Vizcaya','Guipúzcoa','Gerona','Lérida','Orense','La Coruña','Baleares','Alicante','Castellón','Valencia','Álava','Navarra','Las Palmas','Santa Cruz de Tenerife','Tenerife','Madrid','PROVINCIA DE JAÉN','Ávila','Bizkaia','Araba/Álava','Rioja, La','08','8']:
    a=g.evaluate("async q=>{await CARTO.pide('prov');const c=CARTO.capas.get('prov'),r=CARTO.une(c,c.zonas,'',[[q]]).R[0];return r&&r.map(i=>c.zonas[i].p.nombre)}",q);ok('provincia «'+q+'»',a and len(a)==1,a)
  for q in ['Comunidad de Madrid','Madrid (Comunidad de)','Valencia','Comunidad Valenciana','C. Valenciana','País Vasco','Euskadi','Castilla y León','Castilla-La Mancha','Castilla - La Mancha','Principado de Asturias','Asturias, Principado de','Región de Murcia','Murcia','Navarra','Comunidad Foral de Navarra','Islas Baleares','Islas Canarias','Cataluña','Catalunya','Ceuta','Melilla','Aragón']:
    a=g.evaluate("async q=>{await CARTO.pide('ccaa');const c=CARTO.capas.get('ccaa'),r=CARTO.une(c,c.zonas,'',[[q]]).R[0];return r&&r.map(i=>c.zonas[i].p.nombre)}",q);ok('comunidad «'+q+'»',a and len(a)==1,a)
  for q in ['España','ESP','es','EE. UU.','Estados Unidos','USA','Reino Unido','UK','Alemania','Holanda','Países Bajos','Corea del Sur','Rusia','Irán','Siria','Vietnam','Bolivia','Venezuela','Turquía','Czech Republic','Costa de Marfil','República Dominicana','República Democrática del Congo','Moldavia','Tanzania','Laos','Níger','Nigeria','Guinea','Guinea Ecuatorial','Sudán','Sudán del Sur']:
    a=g.evaluate("async q=>{await CARTO.pide('mundo');const c=CARTO.capas.get('mundo'),r=CARTO.une(c,c.zonas,'',[[q]]).R[0];return r&&r.map(i=>c.zonas[i].p.nombre)}",q);ok('país «'+q+'»',a and len(a)==1,a)
  # cifras
  g.evaluate("load(baseReal('covid_prov'),'c')");D=pd.DataFrame(g.evaluate("ds.rows"),columns=g.evaluate("ds.vars.map(v=>v.name)"));igual=lambda r,s:set(r['val'])==set(map(str,s.index)) and np.allclose([r['val'][str(k)] for k in s.index],s.values)
  C=D.groupby('comunidad');cc=lambda s:s.rename(lambda x:x)
  r=mp(None,m='ccaa',k=['comunidad'],v=['hosp'],d=['poblacion'],s='t',fa=1e5);t=(C.hosp.sum()/C.poblacion.sum()*1e5).sort_values();ok('tasa por comunidades frente a pandas',np.allclose(sorted(r['val'].values()),t.values),len(t))
  for s,f in dict(m='mean',md='median',sum='sum',min='min',max='max').items(): ok('estadístico '+s,np.allclose(sorted(mp(None,m='ccaa',k=['comunidad'],v=['hosp'],s=s)['val'].values()),sorted(C.hosp.agg(f).values)))
  ok('recuento',sorted(mp(None,m='ccaa',k=['comunidad'],s='n')['val'].values())==sorted(C.size().values))
  x=D.t_def.dropna().values;r=mp(None,m='prov',k=['provincia'],v=['t_def'],cl='i',nc=4);ok('intervalos iguales',np.allclose(r['cortes'],np.linspace(x.min(),x.max(),5)[1:-1],atol=1),r['cortes'])
  r=mp(None,m='prov',k=['provincia'],v=['t_def'],cl='j',nc=4);import itertools;s=np.sort(x);sse=lambda c:sum(((q-q.mean())**2).sum() for q in np.split(s,c) if len(q));best=min((sse(c),c) for c in itertools.combinations(range(1,len(s)),3));mio=sse([int((s<=k+1e-9).sum()) for k in r['cortes']]);ok('Jenks es el óptimo',abs(mio-best[0])/best[0]<.02,[r['cortes'],round(mio,1),round(best[0],1)])
  # formatos
  lee=lambda *n:g.evaluate("""async L=>{try{const C=await CARTO.lee(L.map(([name,s])=>({name,b:Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer})));return C.map(c=>({n:c.n,z:c.zonas.length,campos:c.campos,plano:c.plano,p:c.zonas[0].p,an:c.zonas.map(z=>z.r().length),pt:c.zonas.map(z=>z.r().flat().length)}))}catch(e){return e.message}}""",[[q,__import__('base64').b64encode(open(f'{T}/{q}','rb').read()).decode()] for q in n])
  for n in [('utf.zip',),('latin.zip',),('suelto.shp','suelto.dbf','suelto.cpg','suelto.prj')]:
    r=lee(*n)[0];ok('Shapefile '+n[0],r['z']==12 and r['p']=={'CUSEC':'0301401001','BARRIO':'La Unión','POB':1000} and r['plano'] and r['an'][5]==2 and r['an'][11]==2,r['campos'])
  for n in ['barrios.geojson','barrios.kml','barrios.kmz']:
    r=lee(n)[0];ok(n,r['z']==12 and r['p']['CUSEC']=='0301401001' and not r['plano'] and r['pt'][0]==5,r['campos'])
  r=lee('topo.json');ok('TopoJSON con dos capas',[(q['n'],q['z']) for q in r]==[('barrios',2),('distritos',1)] and r[1]['an']==[2])
  for n in ['x.gpkg','roto.json','puntos.geojson','suelto.dbf']: r=lee(n);ok('mensaje claro: '+n,isinstance(r,str),r)
  # cuadro de diálogo: abrir datos, abrir cartografía, unir y aceptar
  g.evaluate("s=>openFile(new File([s],'datos.csv'))",open(f'{T}/datos.csv').read());g.wait_for_timeout(300)
  if g.locator('.dlg').count(): g.locator('.dlg footer .p').click();g.wait_for_timeout(200)
  print('datos',g.evaluate("[ds.rows.length,ds.vars.map(v=>v.name+(v.str?'$':''))]"))
  g.click('#menu>.m>button:text-is("Gráficos")');g.wait_for_timeout(60);print(g.locator('#menu .m.open .it:visible').all_inner_texts());g.locator('#menu .m.open .it',has_text='Mapas').click();g.wait_for_timeout(500);g.screenshot(path='/tmp/m0.png');ok('el cuadro cabe en 1366×768',g.evaluate("(()=>{const r=document.querySelector('.dlg').getBoundingClientRect();return r.bottom<=innerHeight&&r.right<=innerWidth})()"))
  with g.expect_file_chooser() as fc_: g.locator('.dlg button',has_text='Abrir cartografía').click()
  fc_.value.set_files(f'{T}/utf.zip');g.wait_for_timeout(400);ok('cartografía elegida',g.locator('#v_m').input_value()=='secc (archivo)',g.locator('#v_m').input_value())
  g.locator('#v_k').select_option('seccion');g.wait_for_timeout(50);g.locator('#v_v').select_option('casos');g.wait_for_timeout(400);print(g.locator('.mder .hnote').inner_text());ok('12 de 12 secciones','12 de 12' in g.locator('.mder .hnote').inner_text());g.screenshot(path='/tmp/m1.png')
  g.locator('#v_ff').select_option('BARRIO');g.wait_for_timeout(300);ok('filtro','1 de 1 zonas' in g.locator('.mder .hnote').inner_text(),g.locator('.mder .hnote').inner_text()[:60]);g.locator('#v_ff').select_option('');g.locator('#i_ti').select_option('cir');g.wait_for_timeout(300)
  g.locator('summary',has_text='Títulos').click();g.fill('#i_tit','Casos por sección');g.locator('.dlg footer .p').click();g.wait_for_timeout(400);print(g.evaluate("[blocks.length,blocks[0]?.items.map(i=>i.type+':'+(i.text||i.title))]"));g.screenshot(path='/tmp/m2.png')
  ok('la sintaxis repite el mapa',g.evaluate("async()=>{const n=s=>s.replace(/m[a-z0-9]{3,6}(?=[\")])/g,'');const a=blocks[0].items[0].svg,t=textoSin(blocks);blocks=[];const r=await ejecutaSin(leeSin(t));return r.F.length===0&&n(blocks[0].items[0].svg)===n(a)}"))
  g.evaluate("drawOut()");g.locator('.item svg').first.dblclick();g.wait_for_timeout(300);print('editor:',g.locator('.dlg legend').all_inner_texts());g.keyboard.press('Escape')
  # puntos, provincias con la base de ejemplo y zonas a los datos
  r=g.evaluate("""async()=>{load({...emptyDs(),vars:[IO.newVar('lon',{dec:2}),IO.newVar('lat',{dec:2}),IO.newVar('g',{dec:0,labels:[[1,'A'],[2,'B']]})],rows:[[-3.7,40.4,1],[-.48,38.35,2],[-15.4,28.1,1],[2.17,41.4,2]]},'p');const v={...defaults(MAPA.P),ti:'pun',lo:['lon'],la:['lat'],v:['g']};const C=makeCtx(activeCases()),R=MAPA.une(v,C);return[MAPA.svg(v,C,R),R.puntos,R.fuera]}""");open('/tmp/m3.html','w').write(r[0]);ok('puntos, también en Canarias',r[1:]==[4,0])
  g.evaluate("load(baseReal('covid_prov'),'covid_prov')");g.evaluate("setView('data')");g.click('#menu>.m>button:text-is("Gráficos")');g.locator('#menu .m.open .it',has_text='Mapas').click();g.locator('#v_m').select_option('prov');g.locator('#i_ti').select_option('cor');g.locator('#v_k').select_option('provincia');g.locator('#v_v').select_option('t_def');g.wait_for_timeout(500);g.screenshot(path='/tmp/m4.png');g.locator('#v_v').select_option('comunidad');g.wait_for_timeout(400);print('categorías:',g.locator('.mder .hnote').inner_text());g.locator('.dlg footer button',has_text='Pasar las zonas').click();g.wait_for_timeout(500);ok('zonas a los datos',g.evaluate("[ds.rows.length,ds.vars.length]")==[52,4],g.evaluate("ds.vars.map(v=>v.name)"));g.screenshot(path='/tmp/m5.png')
  g2=b.new_page(viewport=dict(width=800,height=560));g2.set_content(r[0]);g2.screenshot(path='/tmp/m3.png')
  # secciones censales incluidas
  S_=pd.DataFrame(g.evaluate("()=>{const b=baseReal('secciones');return b.rows.map(r=>[r[0],r[7]])}"),columns=['c','y']).dropna();S_['c']=S_.c.map(lambda x:f'{int(x):010d}')
  for m,o,n,pre in [('secc46',dict(ff='cod_municipio',fv='46250'),588,'46250'),('secc46',dict(ff='distrito',fv='4625011'),41,'4625011'),('secc03',{},None,'03'),('seccC10',{},3527,('03','12','46')),('secc',{},36669,'')]:
    r=mp('secciones',m=m,k=['seccion'],v=['pct_mayor64'],**o);q=S_[S_.c.str.startswith(pre)].set_index('c').y;ok(f'secciones {m} {o.get("fv","")}',(n is None or r['z']==n) and not r['malo'] and r['campo']=='codigo' and r['n']+len(r['sin'])==len(q) and r['n']>.9*len(q) and all(q[k]==x for k,x in r['val'].items()),[r['n'],r['z'],len(r['sin'])])
  ok('secciones por municipio',mp('secciones',m='secc46',k=['municipio'],v=['personas'],s='sum')['campo']=='cod_municipio')
  ok('municipio detectado por los códigos',g.evaluate("[CARTO.dondeSecc([4625001003,4625001004,301401001]),CARTO.dondeSecc(['0301401001']),CARTO.dondeSecc([1,2,3]),CARTO.dondeSecc(['9999901001'])]")==[dict(m='secc46',ff='cod_municipio',fv='46250'),dict(m='secc03',ff='cod_municipio',fv='03014'),None,None])
  r=g.evaluate("""async()=>{const b=baseReal('secciones');b.rows=b.rows.filter(r=>r[2]===46250&&r[7]!=null);load(b,'v');const P=PROCS.list.find(p=>p.id==='mor'),v={...defaults(P),y:['pct_mayor64'],z:['seccion'],m:'secc'};await P.prep(v);const t=performance.now(),q=runProc(P,v).items;return[q.map(i=>i.type+':'+(i.title||i.text||'')),q.filter(i=>i.type==='chart').map(i=>/NaN/.test(i.svg)),Math.round(performance.now()-t),q[0].svg?.length]}""");print('Moran',r);ok('Moran por secciones',not any(r[1]) and len(r[1])==2)
  print('FALLOS',F,'ERRORES',E)
