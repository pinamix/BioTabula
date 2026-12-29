# Transformar, Ver y Utilidades: resultados frente a pandas, sintaxis que se repite igual y archivo .sav con comentarios y conjuntos
import os,json,numpy as np,pandas as pd,pyreadstat,base64
from playwright.sync_api import sync_playwright
rng=np.random.default_rng(3);n=60
D=pd.DataFrame(dict(id=np.repeat(np.arange(1,7),10),x=np.round(rng.normal(50,10,n),1),s1=rng.integers(0,2,n).astype(float),s2=rng.integers(0,4,n).astype(float),dia=rng.integers(1,29,n),mes=rng.integers(1,13,n),anio=rng.integers(1940,2020,n)));D.loc[[3,17,18,40],'x']=np.nan;D.loc[[5,9],'s1']=np.nan;D['gr']=np.where(D.x.fillna(0)>52,'enfermo','sano');D['txt']=[f'{d:02d}/{m:02d}/{a}' for d,m,a in zip(D.dia,D.mes,D.anio)]
csv=D.to_csv(index=False,sep=';',decimal=',')
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport=dict(width=1280,height=800),accept_downloads=True).new_page();g.set_default_timeout(6000);E=[];F=0
  g.on('pageerror',lambda e:E.append(str(e)));g.on('console',lambda m:E.append(m.text) if m.type=='error' else None);g.on('dialog',lambda d:d.accept());g.goto('file://'+os.getcwd()+'/dist/BioTabula.html');g.evaluate("delete window.showSaveFilePicker;delete window.showOpenFilePicker")
  g.evaluate("c=>{window.CSV=c;window.nuevo=()=>{dirty=false;blocks=[];load(IO.fromTable(IO.parseCsv(CSV)),'prueba')};nuevo();}",csv)
  # ejecuta una orden, comprueba que su sintaxis la repite y devuelve las variables nuevas
  def orden(id,v):
    r=g.evaluate("""async([id,v])=>{const J=()=>JSON.stringify([ds.vars,ds.rows,blocks.map(b=>[b.title,b.items,b.syn])]);nuevo();const n0=ds.vars.length;let P;const pd=procDialog;replay_={id,v};try{await DATA[OPD[id]]();}finally{replay_=null;}const a=J(),t=textoSin(blocks),syn=blocks[0].syn;const nv=ds.vars.slice(n0).map((q,i)=>({n:q.name,l:q.label,lab:q.labels,c:ds.rows.map(r=>r[n0+i])}));const it=blocks[0].items;nuevo();const e=await ejecutaSin(leeSin(t));return{nv,it,syn,igual:J()===a,F:e.F}}""",[id,v]);
    if not r['igual'] or r['F']: print('NO SE REPITE',id,r['F'])
    if any(s in json.dumps(r) for s in('NaN','undefined')): print('RARO',id)
    print('  ',r['syn'].replace('\n',' | ')[:230]);return r
  def ig(nom,a,b):
    global F
    a=np.array([np.nan if x is None else x for x in a],float);b=np.array(pd.Series(b).astype(float));o=a.shape==b.shape and np.allclose(a,b,equal_nan=True,atol=1e-9);F+=not o;print('OK ' if o else 'FALLA',nom)
    if not o:print(a[:12],b[:12])
  V=lambda r,i=0:r['nv'][i]['c']
  ig('contar',V(orden('d_count',dict(v=['s1','s2'],n='c',l='',q='1; perdido'))),((D[['s1','s2']]==1)|D[['s1','s2']].isna()).sum(axis=1))
  ig('contar rango',V(orden('d_count',dict(v=['s2'],n='c',l='E',q='2 a 3'))),(D.s2>=2).astype(int))
  ig('retardo por persona',V(orden('d_shift',dict(v=['x'],g=['id'],t='a',k=2))),D.groupby('id').x.shift(2));ig('adelanto',V(orden('d_shift',dict(v=['x'],g=[],t='p',k=1))),D.x.shift(-1))
  r=orden('d_auto',dict(v=['gr'],o='a',b=True));ig('recod. automática',V(r),(D.gr=='sano')+1);print('  ',r['nv'][0]['lab'])
  r=orden('d_dummy',dict(v=['s2'],r='p'));[ig('auxiliar %d'%(i+1),V(r,i),(D.s2==i+1).astype(int)) for i in range(3)]
  r=orden('d_bin',dict(v=['x'],t='cu',c='45; 55',n='',inc='s'));ig('agrupar',V(r),pd.cut(D.x,[-1e9,45,55,1e9],labels=False)+1);print('  ',r['nv'][0]['lab'])
  ig('agrupar <',V(orden('d_bin',dict(v=['x'],t='ig',k=5,n='',inc='i'))),(lambda s:(1+sum((D.x>=s.min()+(s.max()-s.min())*i/5).astype(int) for i in range(1,5))).where(D.x.notna()))(D.x))
  r=orden('d_opt',dict(v=['x'],g=['gr'],s=True));print('  ',[i.get('text') or i['body'] for i in r['it']])
  ig('puntuación z',V(orden('d_norm',dict(v=['x'],t='z'))),(D.x-D.x.mean())/D.x.std());ig('0 a 1',V(orden('d_norm',dict(v=['x'],t='r'))),(D.x-D.x.min())/(D.x.max()-D.x.min()));ig('logaritmo',V(orden('d_norm',dict(v=['x'],t='l'))),np.log(D.x))
  f=pd.to_datetime(dict(year=D.anio,month=D.mes,day=D.dia));sec=lambda s:pd.Series([(x-pd.Timestamp('1582-10-14').to_pydatetime()).total_seconds() for x in s.dt.to_pydatetime()])
  ig('fecha d-m-a',V(orden('d_f1',dict(a=['dia'],b=['mes'],c=['anio'],n='f'))),sec(f));r=orden('d_f2',dict(a=['txt'],o='dma',n='f'));ig('texto a fecha',V(r),sec(f))
  g.evaluate("()=>{const o=nuevo;window.nuevo=()=>{o();const r=ds;const j=vix('txt');addVar('f',{fmt:38,width:10,dec:0},ds.rows.map(q=>IO.parseDate(String(q[j]))));};}")
  ref=pd.Timestamp('2024-06-15');ed=[ref.year-a-((ref.month,ref.day)<(m,d)) for a,m,d in zip(D.anio,D.mes,D.dia)]
  ig('edad cumplida',V(orden('d_f3',dict(a=['f'],b=[],h='15/06/2024',u='a',r='c',n='edad'))),ed);ig('días',V(orden('d_f3',dict(a=['f'],b=[],h='15/06/2024',u='d',r='c',n='d'))),(ref-f).dt.days);ig('meses',V(orden('d_f3',dict(a=['f'],b=[],h='15/06/2024',u='m',r='c',n='d'))),[(ref.year-a)*12+ref.month-m-(ref.day<d) for a,m,d in zip(D.anio,D.mes,D.dia)])
  for u,e in dict(a=f.dt.year,t=f.dt.quarter,m=f.dt.month,d=f.dt.day,s=f.dt.dayofweek+1).items(): ig('parte '+u,V(orden('d_f4',dict(a=['f'],u=u,n=''))),e)
  ig('sumar 7 meses',V(orden('d_f5',dict(a=['f'],k=7,u='m',n=''))),sec(f+pd.DateOffset(months=7)));ig('restar 3 semanas',V(orden('d_f5',dict(a=['f'],k=-3,u='s',n=''))),sec(f-pd.Timedelta(days=21)));ig('restar 1 año',V(orden('d_f5',dict(a=['f'],k=-1,u='a',n=''))),sec(f-pd.DateOffset(years=1)))
  y=D.s2;q=dict(v=['s2'],g=[],o=1,p=12,w=3,al=.3)
  for t,e in dict(dif=y.diff(),est=y.diff(12),mc=y.rolling(3,center=True).mean(),ma=y.rolling(3).mean().shift(1),med=y.rolling(3,center=True).median(),ac=y.cumsum(),sua=y.ewm(alpha=.3,adjust=False).mean()).items(): ig('serie '+t,V(orden('d_ts',{**q,'t':t})),e)
  ig('media móvil 4',V(orden('d_ts',{**q,'t':'mc','w':4})),y.rolling(4).mean().shift(-1).add(y.rolling(4).mean().shift(-2)).div(2));ig('dif. por persona',V(orden('d_ts',{**q,'t':'dif','g':['id']})),D.groupby('id').s2.diff())
  ig('perdidos media',V(orden('d_rmv',dict(v=['x'],t='m',s=2))),D.x.fillna(D.x.mean()));ig('interpolación',V(orden('d_rmv',dict(v=['x'],t='l',s=2))),D.x.interpolate());k=D.x.dropna();c=np.polyfit(k.index+1,k,1);ig('tendencia',V(orden('d_rmv',dict(v=['x'],t='t',s=2))),D.x.fillna(pd.Series(np.polyval(c,D.index+1))))
  ig('puntos cercanos',[V(orden('d_rmv',dict(v=['x'],t='mp',s=2)))[i] for i in(3,17)],[D.x[[1,2,4,5]].mean(),D.x[[15,16,19,20]].mean()])
  # errores claros
  for id,v in [('d_count',dict(v=['x'],n='c',l='',q='a')),('d_f3',dict(a=['x'],b=[],h='1/1/2024',u='a',r='c',n='q')),('d_norm',dict(v=['s2'],t='l')),('d_bin',dict(v=['x'],t='cu',c='',n='',inc='s'))]: print('  error:',g.evaluate("async([id,v])=>{nuevo();replay_={id,v};try{await DATA[OPD[id]]();return 'SIN ERROR'}catch(e){return e.message}finally{replay_=null}}",[id,v]))
  # menús y cuadros
  def menu(*L):
    g.click(f'#menu>.m>button:text-is("{L[0]}")')
    for i,l in enumerate(L[1:]):
      q=g.locator('#menu .m.open .it:visible').filter(has_text=l).first;(q.hover if i<len(L)-2 else q.click)()
  ok=lambda:g.locator('.dlg').last.locator('.btn.p').click()
  g.evaluate("nuevo()");g.click('#menu>.m>button:text-is("Transformar")');g.wait_for_timeout(100);g.screenshot(path='/tmp/m1.png');g.keyboard.press('Escape')
  menu('Transformar','Agrupación visual');g.locator('.dlg .vl div',has_text='x').first.click();g.click('.dlg .ar[data-t="v"]');g.get_by_text('Los que yo escriba').click();g.locator('.dlg input[placeholder="18; 40; 65"]').fill('45; 55');g.wait_for_timeout(150);g.screenshot(path='/tmp/m2.png');ok()
  menu('Ver','Líneas de cuad');menu('Ver','Barra de herr');menu('Ver','Fuentes');g.locator('.dlg select').nth(0).select_option('"Verdana"');g.locator('.dlg select').nth(1).select_option('15');ok();g.screenshot(path='/tmp/m3.png');menu('Ver','Líneas de cuad');menu('Ver','Barra de herr');g.evaluate("ponVer({fu:'',tam:13.5})")
  menu('Utilidades','Variables…');g.wait_for_timeout(100);g.screenshot(path='/tmp/m4.png');ok();menu('Utilidades','Comentarios');g.fill('.dlg textarea','Datos de prueba con una línea larguísima '*4+'\n\nSegundo párrafo: año, niño.');ok()
  menu('Utilidades','Definir conj');g.fill('.dlg input[type=text]','Básicas');g.keyboard.press('Enter');g.locator('.dlg label',has_text='x').first.click();g.locator('.dlg label',has_text='gr').first.click();g.screenshot(path='/tmp/m5.png');ok();menu('Utilidades','Usar conj');g.locator('.dlg label').first.click();ok();print('estado',g.inner_text('#stat'));menu('Analizar','Estadísticos descriptivos','Frecuencias');print('lista',g.locator('.dlg .vl div').all_inner_texts());g.keyboard.press('Escape');menu('Utilidades','Mostrar todas')
  menu('Ayuda','Diagnóstico');print(g.inner_text('.dlg table').replace('\t',': ').replace('\n',' / '));g.keyboard.press('Escape')
  s=g.evaluate("()=>{const b=IO.writeSav(ds);let s='';for(const x of b)s+=String.fromCharCode(x);return btoa(s)}");open('/tmp/m.sav','wb').write(base64.b64decode(s));d,m=pyreadstat.read_sav('/tmp/m.sav');print('sav',d.shape,m.notes)
  print('releído',g.evaluate("async()=>{const d=await IO.readSav(IO.writeSav(ds).buffer);return[d.notes===ds.notes,JSON.stringify(d.sets)===JSON.stringify(ds.sets),d.sets]}"));print('FALLOS',F,'ERRORES',E)
