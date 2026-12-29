# Muestras complejas, simulación, modelado espacial y marketing directo: los 19 cuadros de diálogo en el navegador
import os
from playwright.sync_api import sync_playwright
F=[]
def ok(n,c,x=''):
  print('OK ' if c else 'FALLA',n,x);None if c else F.append(n)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport=dict(width=1366,height=768)).new_page();g.set_default_timeout(15000);E=[]
  g.on('pageerror',lambda e:E.append(str(e)));g.on('console',lambda m:E.append(m.text) if m.type=='error' else None);g.on('dialog',lambda d:d.accept());g.goto('file://'+os.getcwd()+'/dist/BioTabula.html')
  g.evaluate("()=>{window.ejemplo=(id,x)=>{const p=PROCS.list.find(q=>q.id===id),H=HELP[id];if(H.s){for(const z in mem)delete mem[z];const b=baseReal(H.s);dirty=false;load(b,b.name);refresh();dirty=false;}mem[id]=Object.assign(defaults(p),structuredClone(H.x||{}),x||{});analyze(p);};}")
  def acepta():
    n=g.locator('#out .blk').count();g.locator('.dlg').get_by_text('Aceptar',exact=True).click();g.wait_for_function(f"document.querySelectorAll('#out .blk').length>{n}");return g.locator('#out .blk').last.inner_text()
  for i in 'csm csp csf csd cst csr csg csl cso csx simu ajd mor espr rfm perf cpos prop camp'.split():
    g.evaluate("i=>ejemplo(i)",i);h=g.locator('.dlg').last.bounding_box();t=acepta();ok(i,len(t)>150 and 'NaN' not in t and 'undefined' not in t and h['height']<=768,f"{len(t)} caracteres, alto {h['height']:.0f}")
  # un plan creado en el cuadro de diálogo se puede elegir en los demás y da lo mismo que el del ejemplo
  g.evaluate("ejemplo('csd')");a=acepta();g.evaluate("ejemplo('csd')");L=g.locator('.dlg select').first.locator('option').all_inner_texts();ok('el plan guardado aparece en la lista','Mi plan' in L,L);g.locator('.dlg select').first.select_option(label='Mi plan');t=acepta();ok('mismos resultados con el plan guardado',a==t)
  # subpoblación en un modelo: la lista de valores se llena al pasar la variable
  g.evaluate("ejemplo('csl',{q:[],s:['sexo'],sv:1})");t=acepta();ok('subpoblación','Subpoblación: Sexo' in t)
  # quedarse con la muestra y deshacer
  g.evaluate("ejemplo('csm')");n0=g.evaluate("[ds.rows.length,ds.vars.length]");g.locator('.dlg').get_by_text('Conservar sólo los casos elegidos').click();acepta();g.wait_for_timeout(300);n1=g.evaluate("[ds.rows.length,ds.vars.length]");g.evaluate("setView('data')");g.wait_for_timeout(200);g.keyboard.press('Control+z');g.wait_for_timeout(400);n2=g.evaluate("[ds.rows.length,ds.vars.length]");ok('conservar la muestra y deshacer',n1==[30,n0[1]+2] and n2==n0,[n0,n1,n2])
  # simulación con distribuciones relacionadas, y un error explicado
  g.evaluate("setView('out')");g.evaluate("ejemplo('simu')");T=g.locator('.dlg textarea');T.nth(0).fill('a = normal(10; 2)\nb = gamma(5; 2)\ncor(a; b) = 0,5');T.nth(1).fill('t = a * b');t=acepta();ok('entradas relacionadas','Correlación entre a y b: 0,5' in t)
  g.evaluate("ejemplo('simu')");g.locator('.dlg textarea').nth(0).fill('a = norma(10; 2)');g.locator('.dlg').get_by_text('Aceptar',exact=True).click();g.wait_for_timeout(400);ok('error explicado','no existe' in g.locator('body').inner_text())
  ok('sin errores de JavaScript',not E,E[:3]);b.close()
print('FALLOS',F);raise SystemExit(bool(F or E))
