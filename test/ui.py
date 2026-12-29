import sys,time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport=dict(width=1280,height=800),accept_downloads=True);g=c.new_page();E=[]
  g.on('pageerror',lambda e:E.append('PAGE '+str(e)));g.on('console',lambda m:E.append(m.text) if m.type=='error' else None);g.on('dialog',lambda d:d.accept())
  g.goto('file://'+__import__('os').getcwd()+'/dist/BioTabula.html');g.locator('.ibt button').nth(2).click();sh=lambda n:g.screenshot(path=f'/tmp/s_{n}.png')
  g.add_script_tag(path='./test/sim.js')
  g.evaluate("delete window.showSaveFilePicker;delete window.showOpenFilePicker")
  def menu(*L):
    g.click(f'#menu>.m>button:text-is("{L[0]}")')
    for i,l in enumerate(L[1:]):
      q=g.locator('#menu .m.open .it:visible').filter(has_text=l).first;(q.hover if i<len(L)-2 else q.click)()
  def ok(): g.locator('.dlg').last.locator('.btn.p').click()
  def mv(var,t):
    g.locator('.dlg .vl div',has_text=f'[{var}]').click();g.click(f'.dlg .ar[data-t="{t}"]')
  # escribir en una rejilla vacía
  g.click('#grid .gc[data-r="0"][data-c="0"]');
  for k in ['3,5','4','x']: g.keyboard.type(k);g.keyboard.press('Enter')
  g.keyboard.press('Escape');print('tecleado',g.evaluate("JSON.stringify([ds.rows,ds.vars.map(v=>v.name)])"))
  g.evaluate("pasteText('a\\t1,5\\nb\\t2')");print('pegado',g.evaluate("JSON.stringify([ds.rows,ds.vars.map(v=>v.str)])"));g.keyboard.press('Control+z');print('deshecho',g.evaluate("ds.vars.length"))
  g.evaluate("dirty=false");g.evaluate("load(sampleData(),'e');labels=true;refresh()");g.wait_for_timeout(200);menu('Ver','Etiquetas de valor');sh('data')
  g.click('#tabs button:text("Vista de variables")');sh('vars')
  menu('Analizar','Estadísticos descriptivos');g.wait_for_timeout(100);sh('menu');g.keyboard.press('Escape')
  menu('Analizar','Comparar medias','Prueba T para muestras independientes');mv('peso','v');mv('sexo','f');g.wait_for_timeout(100);sh('dlg');ok();g.wait_for_timeout(200);sh('out')
  menu('Analizar','Comparar medias','ANOVA de un factor');mv('dolor','v');mv('tratamiento','f');g.click('.dlg .btn:text("Post hoc")');g.locator('.dlg').last.get_by_text('HSD de Tukey').click();ok();g.click('.dlg .btn:text("Opciones")');g.locator('.dlg').last.get_by_text('Gráfico de las medias').click();ok();ok();g.wait_for_timeout(200);sh('anova')
  menu('Datos','Segmentar');mv('sexo','v');ok();menu('Analizar','Estadísticos descriptivos','Explorar');mv('imc','v');ok();g.wait_for_timeout(200);sh('split');menu('Datos','Segmentar');g.get_by_text('Analizar todos los casos').click();ok()
  menu('Datos','Seleccionar casos');g.fill('.dlg textarea','edad >= 65 & sexo = 2');sh('sel');ok();print('filtro',g.inner_text('#stat'))
  menu('Datos','Seleccionar casos');g.get_by_text('Todos los casos').click();ok()
  menu('Transformar','Calcular variable');g.locator('.dlg input').first.fill('imc2');g.locator('.dlg textarea').fill('peso/(talla/100)**2');sh('comp');ok();print(g.evaluate("ds.vars.at(-1).name+ds.rows[0].at(-1)+'|'+ds.rows[36].at(-1)"))
  menu('Transformar','Recodificar en distintas');mv('edad','v');g.locator('.dlg input[type=text]').nth(0).fill('edad65');ok();g.get_by_text('Rango: del menor hasta A').click();d=g.locator('.dlg').last;d.locator('input[type=text]').nth(0).fill('64');d.locator('input[type=text]').nth(2).fill('0');d.get_by_text('Añadir').click();g.get_by_text('Todos los demás').click();d.locator('input[type=text]').nth(2).fill('1');d.get_by_text('Añadir').click();sh('rec');ok();g.wait_for_timeout(200);print('recod',g.evaluate("JSON.stringify([ds.vars.at(-1).name,ds.rows.filter(r=>r.at(-1)==1).length,ds.rows.filter(r=>r[2]>64).length])"))
  menu('Bioestadística','Calculadora de distribuciones');g.wait_for_timeout(200);sh('dist');g.select_option('.dlg select','bin');g.wait_for_timeout(100);g.locator('.dlg').get_by_text('P(X = a)').click();g.locator('.dlg input[type=text]').last.fill('3');g.wait_for_timeout(100);sh('bin');g.click('.dlg .btn:text("Enviar")')
  menu('Bioestadística','Pruebas diagnósticas');sh('dx');ok()
  menu('Gráficos','Dispersión');mv('pas_antes','y');mv('edad','x');g.locator('.dlg').get_by_text('línea de ajuste').click();ok();g.wait_for_timeout(100);sh('scat')
  menu('Analizar','Curva COR');mv('glucosa','v');mv('diabetes','e');ok();menu('Analizar','Supervivencia','Kaplan');mv('meses','t');mv('evento','e');mv('tratamiento','f');ok();g.wait_for_timeout(200);sh('km')
  with g.expect_download() as d: (menu('Archivo','Guardar resultados como'),g.locator('.dlg label.fmt',has_text='Word').click(),g.click('.dlg .btn:text-is("Guardar")'))
  d.value.save_as('/tmp/res.docx')
  with g.expect_download() as d: g.keyboard.press('Control+s')
  d.value.save_as('/tmp/ui.sav');print('título',g.inner_text('#dsn'))
  g.set_input_files('#file','/tmp/i.xlsx') if 0 else None
  t=time.time();g.evaluate("(()=>{const n=60000,V=[...Array(60)].map((_,i)=>IO.newVar('v'+i));load({...emptyDs(),vars:V,rows:[...Array(n)].map((_,i)=>V.map((_,j)=>(i*7+j)%97))},'grande')})()");g.evaluate("$('#grid').scrollTo(3000,900000)");g.wait_for_timeout(300);print('grande',round(time.time()-t,2),'s');t=time.time();g.evaluate("runProc(PROCS.list.find(p=>p.id=='lin'),{...defaults(PROCS.list.find(p=>p.id=='lin')),y:['v0'],x:['v1','v2']})")if 0 else None;g.evaluate("setCell(5,5,1);mutate(()=>setCell(5,5,2))");print('edición',round(time.time()-t,2))
  g.evaluate("dirty=false");g.evaluate("load(SAMPLES.meta[1](),'m')");menu('Analizar','Metanálisis','Resultados binarios')
  for a,b in(('ev_trat','a'),('n_trat','b'),('ev_ctrl','c'),('n_ctrl','d'),('estudio','l')):mv(a,b)
  g.click('.dlg .btn:text("Opciones")');g.locator('.dlg').last.get_by_text('embudo').click();ok();sh('mdlg');ok();g.wait_for_timeout(200)
  g.evaluate("dirty=false;load(sampleData(),'e');blocks=[blocks.at(-1)]")
  menu('Analizar','Modelo lineal general','Univariante');mv('peso','y');mv('sexo','f');mv('tratamiento','f');mv('edad','c');g.wait_for_timeout(100);sh('uni')
  g.click('.dlg .btn:text("Gráficos")');g.locator('.dlg').last.get_by_text('Gráfico de perfil').click();ok();ok();g.wait_for_timeout(200)
  menu('Analizar','Supervivencia','Regresión de Cox');mv('meses','t');mv('evento','e');mv('edad','x');mv('tratamiento','q');g.click('.dlg .btn:text("Gráficos")');g.locator('.dlg').last.get_by_text('Líneas separadas').click();ok();sh('cox');ok();g.wait_for_timeout(200)
  g.evaluate("ds.rows=ds.rows.slice(0,40)");menu('Analizar','Clasificar','jerárquico');mv('edad','v');mv('imc','v');ok();g.wait_for_timeout(200);g.evaluate("load(sampleData(),'e')")
  menu('Bioestadística','Concordancia');mv('pas_antes','a');mv('pas_despues','b');ok();menu('Bioestadística','Remuestreo');mv('dolor','v');ok();g.wait_for_timeout(1500)
  menu('Analizar','Regresión','curvilínea');mv('peso','y');mv('talla','x');ok();g.wait_for_timeout(200)
  import json;json.dump(g.evaluate("blocks.flatMap(b=>b.items).filter(i=>i.type=='chart').map(i=>[i.alt,i.svg])"),open('/tmp/svgs.json','w'))
  menu('Ayuda','técnica uso');sh('guide');g.keyboard.press('Escape');menu('Analizar','Regresión');g.wait_for_timeout(100);sh('menu2');g.keyboard.press('Escape')
  g.evaluate("dirty=false")
  menu('Ayuda','Índice de la ayuda');g.wait_for_timeout(100);sh('h1');g.fill('.hq','comparar medias dos grupos');g.wait_for_timeout(100);sh('h2');print('búsqueda',g.locator('.hnav button').all_inner_texts()[:6])
  for t in ['comparar medias dos grupos','tamaño de la muestra','intervalo de confianza','agrupar edad','odds ratio','normalidad','perdidos','antes y después','kappa','xyzq']:g.fill('.hq',t);print(t,'→',g.locator('.hnav button').all_inner_texts()[:4])
  g.fill('.hq','medidas repetidas');g.locator('.hnav button',has_text='Medidas repetidas').first.click();sh('h3');g.click('.hart .btn.p');g.wait_for_timeout(200);sh('h4');g.keyboard.press('F1');g.wait_for_timeout(100);print('F1',g.inner_text('.hart h2'));g.keyboard.press('Escape');ok();g.wait_for_timeout(300);sh('h5');g.locator('.mini:text("Cómo leerlo")').last.click();print(g.inner_text('.hart h2'))
  with g.expect_download() as d: g.click('.dlg .btn:text("Guardar en HTML")')
  d.value.save_as('/tmp/ayuda.html');g.keyboard.press('Escape')
  for i in g.evaluate("Object.keys(HELP)"):
    g.evaluate(f"dirty=false;runExample(hP('{i}'))");g.wait_for_timeout(30);ok();g.wait_for_timeout(60)
    if g.locator('.dlg').count():print('EJEMPLO FALLA',i,g.locator('.err').last.inner_text());g.evaluate("open_.slice().forEach(d=>d._close())")
  print('ejemplos',g.evaluate("blocks.length"));g.evaluate("dirty=false;blocks=[]")
  import re
  menu('Archivo','Bases de datos reales');g.wait_for_timeout(200);sh('b1');ks=g.evaluate("Object.keys(DATOS)");D=[]
  for k in ks:
    g.locator(f'.hnav button[data-id="{k}"]').click()
    if g.locator('.hart').inner_text().find('undefined')>=0:print('UNDEFINED',k)
    for f in (('sav','xlsxl','csv') if k in('covid_bcn','sibilancias') else ()):
      g.select_option('.hart select[aria-label=Formato]',f)
      with g.expect_download() as d: g.click('.hart .btn:has-text("Guardar archivo")')
      d.value.save_as('/tmp/bases/'+k+'|'+d.value.suggested_filename)
  g.fill('.hq','supervivencia');g.wait_for_timeout(50);print('buscar base',g.locator('.hnav button').all_inner_texts());g.fill('.hq','');g.locator('.hnav button:text-is("España")').click();g.wait_for_timeout(50);sh('b2');print('enlaces',g.locator('.hart a').count())
  g.locator('.hnav button[data-id="esofago"]').click();sh('b3');g.click('.hart .btn.p');g.wait_for_timeout(200);sh('b4');print(g.inner_text('#stat'),'|',g.inner_text('#dsn'),'|',g.locator('.dlg').count())
  # muestras
  g.evaluate("dirty=false");menu('Archivo','Bases de datos reales');M=[]
  for sem in('2027','2027','5'):
    if not g.locator('.dlg').count():menu('Archivo','Bases de datos reales')
    g.locator('.hnav button[data-id="covid_bcn"]').click();g.select_option('.hart select[aria-label=Casos]','50');g.fill('.hart input[aria-label=Semilla]',sem);sh('b5')
    g.click('.hart .btn.p');g.wait_for_timeout(100);M.append(g.evaluate("JSON.stringify(ds.rows)"));print(g.inner_text('#stat'),'|',g.inner_text('#dsn'))
  print('misma semilla',M[0]==M[1],'otra',M[0]!=M[2])
  print('muestreo',g.evaluate("(()=>{const b=baseReal('regicor'),m=x=>x.reduce((a,z)=>a+z,0)/x.length,j=2,A=[];for(let i=1;i<=400;i++)A.push(m(muestra(b,100,i).rows.map(r=>r[j])));const M=m(A),d=Math.sqrt(A.reduce((s,z)=>s+(z-M)**2,0)/399),X=b.rows.map(r=>r[j]),mu=m(X),sd=Math.sqrt(X.reduce((s,z)=>s+(z-mu)**2,0)/(X.length-1));const s=muestra(baseReal('sibilancias'),100,7,'id'),c={};s.rows.forEach(r=>c[r[0]]=(c[r[0]]||0)+1);return[M,mu,d,sd/10*Math.sqrt(1-100/X.length),s.rows.length,[...new Set(Object.values(c))],new Set(muestra(b,100,3).rows).size]})()"))
  menu('Datos','Muestra aleatoria');g.locator('.dlg input').first.fill('10');g.click('.dlg .btn:text("Aceptar")');g.wait_for_timeout(100);print(g.inner_text('#stat'))
  menu('Archivo','Guardar como');g.wait_for_timeout(100);sh('fmt2');g.locator('.dlg label.fmt',has_text='CSV con etiquetas').click()
  with g.expect_download() as d: g.click('.dlg .btn:text-is("Guardar")')
  print('guardado',d.value.suggested_filename);g.evaluate("dirty=false;load(baseReal('esofago'),'e')")
  # botón derecho
  c.grant_permissions(['clipboard-read','clipboard-write']);clip=lambda:g.evaluate("navigator.clipboard.readText()")
  def ctx(sel,txt,**k):
    g.locator(sel).first.click(button='right',**k);g.wait_for_timeout(60);op=g.locator('.ctx button').all_inner_texts();g.locator('.ctx button',has_text=txt).first.click();g.wait_for_timeout(150);return op
  g.click('#grid .gc[data-r="1"][data-c="0"]');g.click('#grid .gc[data-r="3"][data-c="2"]',modifiers=['Shift']);print('ctx datos',ctx('#grid .gc[data-r="2"][data-c="1"]','Copiar con los nombres'),repr(clip()))
  print(ctx('#grid .gc[data-r="2"][data-c="1"]','Copiar toda'),len(clip().split('\n')),repr(clip()[:60]))
  g.evaluate("addBlock('T',runProc(PROCS.list.find(p=>p.id=='expl'),{...defaults(hP('expl')),v:['edad'],f:[]}).items,'','expl')");g.evaluate("setView('out')");g.wait_for_timeout(100)
  print('ctx tabla',ctx('#out .item table','Copiar la tabla'),repr(clip()[:90]));print('ctx gráfico',ctx('#out .item svg','Copiar el gráfico'),g.wait_for_timeout(2500),g.evaluate("navigator.clipboard.read().then(x=>x[0].types)"))
  g.locator('#out .item table').first.click(button='right');g.wait_for_timeout(80);sh('ctx');g.keyboard.press('Escape');print('ctx cerrado',g.locator('.ctx').count())
  with g.expect_download() as d: (menu('Archivo','Guardar resultados como'),g.locator('.dlg label.fmt',has_text='Página').click(),sh('fmt'),g.click('.dlg .btn:text-is("Guardar")'))
  d.value.save_as('/tmp/resultados.html')
  menu('Ayuda','Descargar datos');g.wait_for_timeout(100);sh('bajar');print('ctx ayuda',ctx('.hart p','Copiar toda'),repr(clip()[:60]));g.keyboard.press('Escape')
  g.evaluate("setView('data')")
  # todos los diálogos se abren y se pueden rechazar sin variables
  g.evaluate("dirty=false;load(sampleData(),'e')")
  for i in g.evaluate("PROCS.list.map(p=>p.id)"):
    g.evaluate(f"analyze(PROCS.list.find(p=>p.id=='{i}'))");x=g.evaluate("(()=>{const r=open_[0].getBoundingClientRect();return r.bottom>innerHeight||r.right>innerWidth})()")
    if x:print('no cabe',i)
    if i=='m2':sh('m2')
    g.locator('.dlg .btn.p').click();g.keyboard.press('Escape')if g.locator('.dlg').count() else None
  c.set_default_timeout(3000);print('ERRORES',E)
