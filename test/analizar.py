# Informes, tablas, respuesta múltiple, orden de categorías y encuadre del mapa: cifras frente a pandas y cuadros de diálogo
import os,json,base64,numpy as np,pandas as pd
from playwright.sync_api import sync_playwright
F=[]
def ok(n,c,x=''):
  print('OK ' if c else 'FALLA',n,x);None if c else F.append(n)
num=lambda s:float(s.replace(' %','').replace('.','').replace(',','.')) if s else np.nan
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport=dict(width=1366,height=768)).new_page();g.set_default_timeout(8000);E=[]
  g.on('pageerror',lambda e:E.append(str(e)));g.on('console',lambda m:E.append(m.text) if m.type=='error' else None);g.on('dialog',lambda d:d.accept());g.goto('file://'+os.getcwd()+'/dist/BioTabula.html')
  g.evaluate("()=>{window.co=(id,o)=>{const P=PROCS.list.find(p=>p.id===id);return runProc(P,{...defaults(P),...o}).items.filter(i=>i.type==='table').map(i=>({t:i.title,b:i.body.map(r=>r.map(c=>c.t)),h:i.head.map(r=>r.map(c=>c.t))}))}}")
  g.evaluate("load(baseReal('regicor'),'r')");df=lambda:pd.DataFrame(g.evaluate("ds.rows"),columns=g.evaluate("ds.vars.map(v=>v.name)"));D=df();co=lambda i,**o:g.evaluate("([i,o])=>co(i,o)",[i,o])
  # tablas
  t=co('ctab',r=['tabaco'],c=['sexo'],cn=True,pc=True,pf=True,pt=True,to=False,tc=False)[0];q=D.dropna(subset=['tabaco','sexo']);x=pd.crosstab(q.tabaco,q.sexo);R=np.array([[num(z) for z in r[2:]] for r in t['b']]);
  ok('tabla: recuentos',np.array_equal(R[:,[0,4]],x.values));ok('tabla: % columna',np.allclose(R[:,[1,5]],x/x.sum()*100,atol=.051));ok('tabla: % fila',np.allclose(R[:,[2,6]],x.div(x.sum(axis=1),axis=0)*100,atol=.051));ok('tabla: % total',np.allclose(R[:,[3,7]],x/x.to_numpy().sum()*100,atol=.051))
  t=co('ctab',r=['grupo_edad','tabaco'],c=['sexo','hta'],d='n',dc='n',v=['imc'],m=True,sd=True,md=True,n=True,to=True,tc=True)[0];q=D.dropna(subset=['grupo_edad','tabaco','sexo','hta']);G=q.groupby(['grupo_edad','tabaco','sexo','hta']).imc;m=G.agg(['count','mean','median','std']).unstack([2,3]);R=np.array([[num(z) for z in r[3:]] for r in t['b'][:-1]]);ok('tabla anidada con estadísticos',R.shape==(12,20) and all(np.allclose(R[:,4*j+k_],m[(s,)+c].values,atol=.00051,equal_nan=True) for j,c in enumerate([(1,0),(1,1),(2,0),(2,1)]) for k_,s in enumerate(['count','mean','median','std'])),R.shape);print(t['h'][0][:8],t['h'][1][:4])
  r=[num(z) for z in t['b'][-1][2:]][-4:];ok('tabla anidada: total',np.allclose(r,[q.imc.count(),q.imc.mean(),q.imc.median(),q.imc.std()],atol=.00051),r)
  t=co('ctab',r=['tabaco'],o='fd')[0];ok('orden por frecuencia',[num(r[2]) for r in t['b']][:3]==sorted(D.tabaco.value_counts().tolist(),reverse=True))
  t=co('olap',v=['imc'],g=['sexo','tabaco'])[0]['b'];x=D.dropna(subset=['imc','sexo','tabaco']);ok('cubo OLAP',np.allclose([num(t[0][3]),num(t[3][3]),num(t[-1][3])],[x[(x.sexo==x.sexo.min())&(x.tabaco==x.tabaco.min())].imc.mean(),x[x.sexo==x.sexo.min()].imc.mean(),x.imc.mean()],atol=.00051))
  t=co('infc',v=['pas'],g=['sexo','grupo_edad'])[0]['b'];x=D.groupby(['sexo','grupo_edad']).pas.agg(['count','mean','std']);ok('informe en columnas',np.allclose([[num(z) for z in r[2:]] for r in t[:-1]],x.values,atol=.00051));t=co('inff',v=['pas'],g=['sexo'])[0]['b'];ok('informe en filas',np.allclose([num(r[2]) for r in t[:6]],D.groupby('sexo').pas.agg(['count','mean','std']).values.ravel(),atol=.00051))
  # razón: mediana, media ponderada, dispersión
  t=co('razon',a=['pas'],b=['pad'],f=[]);r=(D.pas/D.pad).dropna();ok('razón',np.allclose([num(t[0]['b'][0][2]),num(t[0]['b'][0][5]),num(t[0]['b'][0][8]),num(t[1]['b'][0][6])],[r.mean(),r.median(),D.dropna(subset=['pas','pad']).pas.sum()/D.dropna(subset=['pas','pad']).pad.sum(),(r-r.median()).abs().mean()/r.median()],atol=.00051))
  # respuesta múltiple con las dos codificaciones
  g.evaluate("load(baseReal('covid_bcn'),'c')");D=df();V=['diabetes','hta','pulmonar','demencia'];B=(D[V]==1);n=B.any(axis=1).sum();t=co('rmf',v=V,ev=1)[1]['b'];ok('respuesta múltiple',[num(r[1]) for r in t[:4]]==B.sum().tolist() and np.allclose([num(r[3]) for r in t[:4]],B.sum()/n*100,atol=.051))
  a=co('rmc',v=V,ev=1,c=['sexo'],pf=True,ch=True);ok('respuesta múltiple cruzada',[num(a[0]['b'][0][1]),num(a[0]['b'][0][4])]==[((D.sexo==s)&B.diabetes).sum() for s in sorted(D.sexo.dropna().unique())])
  c=g.evaluate("""()=>{const V=['diabetes','hta','pulmonar','demencia'].map(vix);const rows=ds.rows.map(r=>{const q=V.map((j,k)=>r[j]===1?k+1:0).filter(Boolean);return[0,1,2,3].map(i=>q[i]||null);});load({...emptyDs(),vars:[1,2,3,4].map(i=>IO.newVar('r'+i,{dec:0,labels:[[1,'D'],[2,'H'],[3,'P'],[4,'Dem']]})),rows},'x');return co('rmf',{v:['r1','r2','r3','r4'],tp:'c'})[1].b}""");ok('misma tabla con categorías',[r[1:] for r in c]==[r[1:] for r in t])
  # definir conjuntos con el ratón, guardarlos en el .sav y usarlos
  g.evaluate("load(baseReal('covid_bcn'),'c')")
  def menu(*L):
    g.click('#menu>.m>button:text-is("Analizar")');g.wait_for_timeout(60)
    for i,x in enumerate(L):
      q=g.locator('#menu .m.open button.it:visible').filter(has_text=x).first;q.hover();g.wait_for_timeout(60)
      if i==len(L)-1: q.click()
    g.wait_for_timeout(200)
  menu('Respuesta múltiple','Definir conjuntos');g.fill('#mrn','cronicas');g.locator('.dlg button',has_text='Añadir conjunto').click()
  for n_ in ['Diabetes tipo 2','Hipertensión','Enfermedad pulmonar','Demencia']: g.locator('.dosc label',has_text=n_).locator('input').check()
  g.fill('#i_l','Enfermedades crónicas');g.wait_for_timeout(50);g.screenshot(path='/tmp/a1.png');g.locator('.dlg footer .p').click();g.wait_for_timeout(200);print(g.evaluate("JSON.stringify(ds.mr)"),g.locator('.dlg .err:visible').all_inner_texts())
  ok('conjuntos en el .sav',g.evaluate("async()=>{const a=JSON.stringify(ds.mr);const d=await IO.readSav(await new Blob([IO.writeSav(ds)]).arrayBuffer());return JSON.stringify(d.mr)===a}"))
  menu('Respuesta múltiple','Frecuencias');g.locator('#i_cj').select_option('cronicas');g.wait_for_timeout(100);g.screenshot(path='/tmp/a2.png');g.locator('.dlg footer .p').click();g.wait_for_timeout(300);ok('frecuencias del conjunto',g.evaluate("blocks[0]?.items.map(i=>i.title||'').join('|')").count('Enfermedades crónicas')>0);ok('la sintaxis lo repite',g.evaluate("async()=>{const a=JSON.stringify(blocks[0].items),t=textoSin(blocks);blocks=[];const r=await ejecutaSin(leeSin(t));return r.F.length===0&&JSON.stringify(blocks[0].items)===a}"))
  # orden de categorías
  g.evaluate("load(baseReal('regicor'),'r')");menu('Tablas','Definir orden');g.evaluate("closeDlg?.()") if False else None;g.keyboard.press('Escape')
  r=g.evaluate("""async()=>{const S0=ds.vars[vix('tabaco')].labels.map(q=>q[1]);replay_={id:'d_ord',v:{v:['tabaco'],o:'p',t:[S0[2],S0[0]].join('; ')}};try{await DATA.ordcat();}finally{replay_=null;}const v=ds.vars.at(-1);return[S0,v.name,v.labels.map(q=>q[1]),ds.rows.slice(0,400).every(r=>r[vix('tabaco')]==null?r.at(-1)==null:v.labels[r.at(-1)-1][1]===S0[r[vix('tabaco')]-1])]}""") ;ok('orden de categorías',r[2]==[r[0][2],r[0][0],r[0][1]] and r[3],r[1:3])
  # todos los cuadros nuevos caben y se abren
  mal=[]
  for i in g.evaluate("PROCS.list.map(p=>p.id)"):
    g.set_viewport_size(dict(width=1100,height=640)) if i=='freq' else None
    g.evaluate("i=>{document.querySelectorAll('.dlg footer button').forEach(b=>b.textContent==='Cancelar'&&b.click());analyze(PROCS.list.find(p=>p.id===i));}",i);g.wait_for_timeout(15)
    if not g.evaluate("()=>{const d=[...document.querySelectorAll('.dlg')].at(-1);if(!d)return false;const r=d.getBoundingClientRect();return r.bottom<=innerHeight+1&&r.right<=innerWidth+1&&r.top>=0}"): mal.append(i)
  ok('todos los cuadros caben en 1100×640',not mal,mal);g.keyboard.press('Escape');g.set_viewport_size(dict(width=1366,height=768))
  for i in ('by1','ctab','cas','nolin','mlp','arbo','esco'): g.evaluate("i=>{document.querySelectorAll('.dlg footer button').forEach(b=>b.textContent==='Cancelar'&&b.click());analyze(PROCS.list.find(p=>p.id===i));}",i);g.wait_for_timeout(100);g.screenshot(path=f'/tmp/a_{i}.png')
  g.evaluate("document.querySelectorAll('.dlg footer button').forEach(b=>b.textContent==='Cancelar'&&b.click())")
  # encuadre del mapa y gráficos
  S_=g.evaluate("""async()=>{load(baseReal('municipios'),'m');const v={...defaults(MAPA.P),m:'mun',k:['codigo'],v:['pct_mujeres'],ff:'comunidad',fv:'Comunitat Valenciana'};await CARTO.pide('mun');const f=z=>{const C=makeCtx(activeCases()),w={...v,zo:z},R=MAPA.une(w,C);return MAPA.svg(w,C,R,'z'+z)};const o=[f('t'),f('c')];const ej=(b,i,x)=>{load(baseReal(b),b);const P=PROCS.list.find(p=>p.id===i);return runProc(P,{...defaults(P),...x}).items.filter(q=>q.type==='chart').map(q=>q.svg);};for(const i of['pp','turf','by1','by2','by3','by5','by6','rmf']){const H=HELP[i];o.push(...ej(H.s,i,H.x).slice(0,1));}o.push(...ej('polipos','by1',{v:['edad'],mu:20,pr:'nig',m0:40,k0:5,s0:10,v0:5}));return o;}""");ok('gráficos sin errores',not any(x in s for s in S_ for x in('NaN','undefined','Infinity')))
  g2=b.new_page(viewport=dict(width=1700,height=1150));g2.set_content('<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;background:#ccc">'+''.join(S_)+'</div>');g2.evaluate("document.querySelectorAll('svg').forEach(s=>{s.setAttribute('width','100%');s.removeAttribute('height')})");g2.screenshot(path='/tmp/a_g.png',full_page=True)
  print('FALLOS',F,'ERRORES',E)
